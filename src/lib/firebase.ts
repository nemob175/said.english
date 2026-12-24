import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  initializeFirestore,
  increment,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = initializeFirestore(
  app,
  { experimentalAutoDetectLongPolling: true },
  firebaseConfig.firestoreDatabaseId
);
export const auth = getAuth(app);

export const ADMIN_EMAIL = 'said.anwer.said@gmail.com';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: Array<{
      providerId?: string | null;
      email?: string | null;
    }>;
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

function isTransientOfflineError(error: unknown): boolean {
  if (!error) return false;
  const code = typeof (error as { code?: unknown }).code === 'string'
    ? (error as { code: string }).code
    : '';
  const message = error instanceof Error ? error.message : String(error);
  return (
    code === 'unavailable' ||
    /the client is offline|Could not reach Cloud Firestore backend|Failed to get document because the client is offline/i.test(
      message
    )
  );
}

export async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (isTransientOfflineError(error)) {
      console.warn('Firestore connection temporarily offline; operating in offline mode.');
    }
  }
}

export type TrackCategory =
  | 'module'
  | 'podcast'
  | 'phrase'
  | 'download'
  | 'copy'
  | 'checklist'
  | 'conversation'
  | 'quiz';

export type CourseScope = 'quran' | 'camp' | 'general';
export type TargetCourseChoice = 'camp' | 'quran' | 'both';
export type ProficiencyChoice = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'unsure';
export type RegistrationStatus = 'new' | 'contacted' | 'enrolled';
export type ContactMessageStatus = 'new' | 'replied' | 'archived';

export interface VisitorRegistrationItem {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: string;
  targetCourse: TargetCourseChoice;
  currentLevel: ProficiencyChoice;
  goalNote: string;
  status: RegistrationStatus;
  createdAtMs: number;
}

export interface ContactMessageItem {
  id: string;
  senderName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: ContactMessageStatus;
  createdAtMs: number;
}

export interface VisitorContributionItem {
  id: string;
  authorName: string;
  authorRole: string;
  courseId: CourseScope;
  message: string;
  status: 'published' | 'archived';
  likesCount: number;
  authorUid: string | null;
  createdAtMs: number;
}

const SESSION_VISIT_KEY = 'professor_platform_visit_recorded_v1';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function sanitizeItemId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '');
  return (cleaned || 'item').slice(0, 120);
}

export function inferCategoryFromId(cleanId: string): TrackCategory {
  if (cleanId.startsWith('module-')) return 'module';
  if (cleanId.startsWith('play-')) return 'podcast';
  if (cleanId.startsWith('download-')) return 'download';
  if (cleanId.startsWith('phrase-')) return 'phrase';
  if (cleanId.startsWith('copy-')) return 'copy';
  if (cleanId.startsWith('check-')) return 'checklist';
  if (cleanId.startsWith('quiz-')) return 'quiz';
  return 'conversation';
}

export async function recordSiteVisitOnce(): Promise<number> {
  const statsPath = 'site_stats/global';
  const statsRef = doc(db, 'site_stats', 'global');

  let alreadyRecorded = false;
  try {
    alreadyRecorded = sessionStorage.getItem(SESSION_VISIT_KEY) === '1';
  } catch {
    alreadyRecorded = false;
  }

  if (alreadyRecorded) {
    try {
      const snap = await getDoc(statsRef);
      return snap.exists() ? Number(snap.data().totalVisits || 0) : 0;
    } catch (error) {
      if (isTransientOfflineError(error)) return 0;
      handleFirestoreError(error, OperationType.GET, statsPath);
    }
  }

  try {
    const updatedVisits = await runTransaction(db, async (tx) => {
      const snap = await tx.get(statsRef);
      if (!snap.exists()) {
        tx.set(statsRef, {
          totalVisits: 1,
          updatedAt: serverTimestamp(),
        });
        return 1;
      }
      const next = Number(snap.data().totalVisits || 0) + 1;
      tx.update(statsRef, {
        totalVisits: increment(1),
        updatedAt: serverTimestamp(),
      });
      return next;
    });
    try {
      sessionStorage.setItem(SESSION_VISIT_KEY, '1');
    } catch {
      // Ignore storage quota restrictions
    }
    return updatedVisits;
  } catch (error) {
    if (isTransientOfflineError(error)) return 0;
    handleFirestoreError(error, OperationType.WRITE, statsPath);
  }
}

export async function loadItemStats(): Promise<Record<string, number>> {
  const path = 'item_stats';
  try {
    const q = query(
      collection(db, path),
      where('clickCount', '>=', 1),
      orderBy('clickCount', 'desc'),
      limit(200)
    );
    const snap = await getDocs(q);
    const out: Record<string, number> = {};
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      if (typeof d.clickCount === 'number') {
        out[docSnap.id] = d.clickCount;
      }
    });
    return out;
  } catch (error) {
    if (isTransientOfflineError(error)) return {};
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function trackItemClick(
  rawItemId: string,
  explicitCategory?: TrackCategory
): Promise<number> {
  const itemId = sanitizeItemId(rawItemId);
  const category = explicitCategory ?? inferCategoryFromId(itemId);
  const itemRef = doc(db, 'item_stats', itemId);
  const path = `item_stats/${itemId}`;

  try {
    return await runTransaction(db, async (tx) => {
      const snap = await tx.get(itemRef);
      if (!snap.exists()) {
        tx.set(itemRef, {
          itemId,
          category,
          clickCount: 1,
          updatedAt: serverTimestamp(),
        });
        return 1;
      }
      const next = Number(snap.data().clickCount || 0) + 1;
      tx.update(itemRef, {
        clickCount: increment(1),
        updatedAt: serverTimestamp(),
      });
      return next;
    });
  } catch (error) {
    if (isTransientOfflineError(error)) return 0;
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function loadPublishedContributions(): Promise<VisitorContributionItem[]> {
  const path = 'contributions';
  try {
    const q = query(
      collection(db, path),
      where('status', '==', 'published'),
      orderBy('createdAt', 'desc'),
      limit(40)
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const d = docSnap.data();
      const ts = d.createdAt as Timestamp | undefined;
      return {
        id: docSnap.id,
        authorName: String(d.authorName || ''),
        authorRole: String(d.authorRole || ''),
        courseId: (d.courseId as CourseScope) || 'general',
        message: String(d.message || ''),
        status: (d.status as 'published' | 'archived') || 'published',
        likesCount: Number(d.likesCount || 0),
        authorUid: typeof d.authorUid === 'string' ? d.authorUid : null,
        createdAtMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : Date.now(),
      };
    });
  } catch (error) {
    if (isTransientOfflineError(error)) return [];
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createContribution(input: {
  authorName: string;
  authorRole: string;
  courseId: CourseScope;
  message: string;
}): Promise<VisitorContributionItem> {
  const authorName = input.authorName.trim().slice(0, 60);
  const authorRole = input.authorRole.trim().slice(0, 50);
  const message = input.message.trim().slice(0, 800);

  if (authorName.length < 2) {
    throw new Error('يرجى كتابة الاسم (حرفان على الأقل).');
  }
  if (authorRole.length < 2) {
    throw new Error('يرجى تحديد الصفة.');
  }
  if (message.length < 4) {
    throw new Error('يرجى كتابة مشاركة واضحة (4 أحرف على الأقل).');
  }

  const newId = `c_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `contributions/${newId}`;
  const currentUser = auth.currentUser;
  const authorUid =
    currentUser && currentUser.emailVerified ? currentUser.uid : null;

  try {
    await setDoc(doc(db, 'contributions', newId), {
      authorName,
      authorRole,
      courseId: input.courseId,
      message,
      status: 'published',
      likesCount: 0,
      authorUid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return {
      id: newId,
      authorName,
      authorRole,
      courseId: input.courseId,
      message,
      status: 'published',
      likesCount: 0,
      authorUid,
      createdAtMs: Date.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function upvoteContribution(id: string): Promise<void> {
  const path = `contributions/${id}`;
  try {
    await updateDoc(doc(db, 'contributions', id), {
      likesCount: increment(1),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteContribution(id: string): Promise<void> {
  const path = `contributions/${id}`;
  try {
    await deleteDoc(doc(db, 'contributions', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function subscribeAuth(cb: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, cb);
}

export async function signInWithGoogle(): Promise<User | null> {
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  return result.user;
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

// ================= VISITOR REGISTRATIONS (PII-ISOLATED) =================
export async function createRegistration(input: {
  fullName: string;
  email: string;
  phone?: string;
  role: string;
  targetCourse: TargetCourseChoice;
  currentLevel: ProficiencyChoice;
  goalNote?: string;
}): Promise<string> {
  const fullName = input.fullName.trim().slice(0, 80);
  const email = input.email.trim().toLowerCase().slice(0, 120);
  const phone = (input.phone ?? '').trim().slice(0, 30);
  const role = input.role.trim().slice(0, 50);
  const goalNote = (input.goalNote ?? '').trim().slice(0, 600);

  if (fullName.length < 2) {
    throw new Error('يرجى كتابة الاسم الكامل (حرفان على الأقل).');
  }
  if (!EMAIL_REGEX.test(email)) {
    throw new Error('يرجى إدخال بريد إلكتروني صحيح.');
  }
  if (role.length < 2) {
    throw new Error('يرجى اختيار الصفة.');
  }

  const newId = `reg_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `registrations/${newId}`;

  try {
    await setDoc(doc(db, 'registrations', newId), {
      fullName,
      email,
      phone,
      role,
      targetCourse: input.targetCourse,
      currentLevel: input.currentLevel,
      goalNote,
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return newId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function loadRegistrationsAdmin(): Promise<VisitorRegistrationItem[]> {
  const path = 'registrations';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const d = docSnap.data();
      const ts = d.createdAt as Timestamp | undefined;
      return {
        id: docSnap.id,
        fullName: String(d.fullName || ''),
        email: String(d.email || ''),
        phone: String(d.phone || ''),
        role: String(d.role || ''),
        targetCourse: (d.targetCourse as TargetCourseChoice) || 'both',
        currentLevel: (d.currentLevel as ProficiencyChoice) || 'unsure',
        goalNote: String(d.goalNote || ''),
        status: (d.status as RegistrationStatus) || 'new',
        createdAtMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : Date.now(),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateRegistrationStatusAdmin(
  id: string,
  status: RegistrationStatus
): Promise<void> {
  const path = `registrations/${id}`;
  try {
    await updateDoc(doc(db, 'registrations', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteRegistrationAdmin(id: string): Promise<void> {
  const path = `registrations/${id}`;
  try {
    await deleteDoc(doc(db, 'registrations', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ================= CONTACT MESSAGES (PII-ISOLATED) =================
export async function createContactMessage(input: {
  senderName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}): Promise<string> {
  const senderName = input.senderName.trim().slice(0, 80);
  const email = input.email.trim().toLowerCase().slice(0, 120);
  const phone = (input.phone ?? '').trim().slice(0, 30);
  const subject = input.subject.trim().slice(0, 120);
  const message = input.message.trim().slice(0, 1200);

  if (senderName.length < 2) {
    throw new Error('يرجى كتابة الاسم (حرفان على الأقل).');
  }
  if (!EMAIL_REGEX.test(email)) {
    throw new Error('يرجى إدخال بريد إلكتروني صحيح.');
  }
  if (subject.length < 2) {
    throw new Error('يرجى كتابة موضوع الرسالة.');
  }
  if (message.length < 5) {
    throw new Error('يرجى كتابة نص رسالة واضح (5 أحرف على الأقل).');
  }

  const newId = `msg_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `contact_messages/${newId}`;

  try {
    await setDoc(doc(db, 'contact_messages', newId), {
      senderName,
      email,
      phone,
      subject,
      message,
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return newId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function loadContactMessagesAdmin(): Promise<ContactMessageItem[]> {
  const path = 'contact_messages';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const d = docSnap.data();
      const ts = d.createdAt as Timestamp | undefined;
      return {
        id: docSnap.id,
        senderName: String(d.senderName || ''),
        email: String(d.email || ''),
        phone: String(d.phone || ''),
        subject: String(d.subject || ''),
        message: String(d.message || ''),
        status: (d.status as ContactMessageStatus) || 'new',
        createdAtMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : Date.now(),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateContactMessageStatusAdmin(
  id: string,
  status: ContactMessageStatus
): Promise<void> {
  const path = `contact_messages/${id}`;
  try {
    await updateDoc(doc(db, 'contact_messages', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteContactMessageAdmin(id: string): Promise<void> {
  const path = `contact_messages/${id}`;
  try {
    await deleteDoc(doc(db, 'contact_messages', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
