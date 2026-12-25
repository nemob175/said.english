import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  HelpCircle,
  LogOut,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  X,
} from 'lucide-react';
import type { PoliticalTerm, PoliticalTermLine } from '../data/politicalEconomyData';
import { computeWordRanges, findActiveLineIndex } from '../lib/scriptSync';

interface PanoramicTermViewerProps {
  terms: PoliticalTerm[];
  audioPath: string;
  initialTermId?: string | null; // if provided, plays single-term panoramic mode
  singleTermMode?: boolean;
  onClose: () => void;
  onTrackClick?: (itemId: string) => void;
}

const _tmpVec = new THREE.Vector3();
const _targetColorA = new THREE.Color();
const _targetColorB = new THREE.Color();

const SPEED_PRESETS = [0.75, 0.85, 1, 1.15];

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function playFeedbackTone(isCorrect: boolean): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = isCorrect ? [523.25, 659.25, 783.99] : [349.23, 311.13];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = isCorrect ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);
      gain.gain.setValueAtTime(0.001, now + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.09 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 0.42);
    });
    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 900);
  } catch {
    // Ignore audio feedback errors silently
  }
}

function createDomeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, '#07111d');
  grad.addColorStop(0.32, '#0d1f30');
  grad.addColorStop(0.5, '#173342');
  grad.addColorStop(0.56, '#2e3834');
  grad.addColorStop(0.68, '#111924');
  grad.addColorStop(1.0, '#060a10');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle architectural meridian lines across panoramic sky
  ctx.strokeStyle = 'rgba(217, 178, 95, 0.14)';
  ctx.lineWidth = 1.5;
  for (let x = 0; x <= 1024; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 64; y < 512; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Soft warm horizon glow
  const hGlow = ctx.createRadialGradient(512, 265, 20, 512, 265, 420);
  hGlow.addColorStop(0, 'rgba(217, 170, 80, 0.22)');
  hGlow.addColorStop(0.5, 'rgba(15, 118, 110, 0.14)');
  hGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = hGlow;
  ctx.fillRect(0, 0, 1024, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function createParchmentFrameTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(256, 192, 40, 256, 192, 320);
  grad.addColorStop(0, '#f3e5c5');
  grad.addColorStop(0.7, '#d9c293');
  grad.addColorStop(1, '#9e8152');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 384);

  // Subtle organic paper grain fibers
  for (let i = 0; i < 650; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 384;
    const alpha = 0.03 + Math.random() * 0.05;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(74, 53, 25, ${alpha})` : `rgba(255, 248, 224, ${alpha})`;
    ctx.fillRect(x, y, 2 + Math.random() * 14, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const PanoramicTermViewer: React.FC<PanoramicTermViewerProps> = ({
  terms,
  audioPath,
  initialTermId = null,
  singleTermMode = false,
  onClose,
  onTrackClick,
}) => {
  const activeTerms = useMemo(() => {
    if (singleTermMode && initialTermId) {
      const found = terms.find((t) => t.id === initialTermId);
      return found ? [found] : terms;
    }
    return terms;
  }, [initialTermId, singleTermMode, terms]);

  const initialTerm = useMemo(() => {
    if (initialTermId) {
      return activeTerms.find((t) => t.id === initialTermId) || activeTerms[0];
    }
    return activeTerms[0];
  }, [activeTerms, initialTermId]);

  const rangeStart = singleTermMode ? initialTerm.startSec : 0;
  const rangeEnd = singleTermMode
    ? initialTerm.endSec
    : activeTerms[activeTerms.length - 1]?.endSec || 1;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const quizAudioRef = useRef<HTMLAudioElement | null>(null);
  const quizFollowupRef = useRef<'none' | 'replay-question'>('none');
  const canvasMountRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(rangeStart);
  const [duration, setDuration] = useState(rangeEnd);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [activeQuestionTermId, setActiveQuestionTermId] = useState<string | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState<number[]>([]);
  const [isQuizAudioPlaying, setIsQuizAudioPlaying] = useState(false);
  const [quizFeedbackPhase, setQuizFeedbackPhase] = useState<'idle' | 'hint' | 'correct'>('idle');
  const [askedTermIds, setAskedTermIds] = useState<Record<string, boolean>>({});
  const [autoStartAttempted, setAutoStartAttempted] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  // Refs shared with Three.js render loop so React state changes never rebuild the scene
  const currentTermIndexRef = useRef(0);
  const currentTermImageRef = useRef(initialTerm.image || '');
  const currentPaletteRef = useRef(initialTerm.panoramaPalette);
  const isPlayingRef = useRef(false);
  const isRepeatRef = useRef(false);
  const isQuestionOpenRef = useRef(false);
  const activeQuestionIdRef = useRef<string | null>(null);
  const dragTargetYawRef = useRef(0);
  const dragTargetPitchRef = useRef(0);

  // Determine current term & line based on currentTime
  const currentTermIdx = useMemo(() => {
    if (activeTerms.length === 1) return 0;
    const found = activeTerms.findIndex((t, idx) => {
      const nextStart = activeTerms[idx + 1]?.startSec ?? t.endSec + 10;
      return currentTime >= t.startSec - 0.5 && currentTime < nextStart;
    });
    return found >= 0 ? found : 0;
  }, [activeTerms, currentTime]);

  const currentTerm = activeTerms[currentTermIdx] || activeTerms[0];

  const currentLine: PoliticalTermLine | null = useMemo(() => {
    const lines = currentTerm.lines;
    if (!lines || lines.length === 0) return null;
    const idx = findActiveLineIndex(lines, currentTime, 0.08);
    return idx >= 0 ? lines[idx] : lines[0];
  }, [currentTerm, currentTime]);

  const lineWords = useMemo(() => {
    if (!currentLine) return [];
    return currentLine.text.split(/\s+/).filter(Boolean);
  }, [currentLine]);

  const lineWordRanges = useMemo(() => computeWordRanges(lineWords), [lineWords]);

  const lineProgress = useMemo(() => {
    if (!currentLine) return 0;
    const span = Math.max(0.2, currentLine.endSec - currentLine.startSec);
    return Math.min(1, Math.max(0, (currentTime - currentLine.startSec) / span));
  }, [currentLine, currentTime]);

  const activeQuestionTerm = useMemo(() => {
    if (!activeQuestionTermId) return null;
    return activeTerms.find((t) => t.id === activeQuestionTermId) || null;
  }, [activeQuestionTermId, activeTerms]);

  // Interleaved kinetic deck of key phrases & word families for rising/falling floating flanks
  const floatingDeck = useMemo(() => {
    const items: Array<{ badge: string; title: string; subtitle: string; note: string; isEn: boolean }> = [];
    const maxLen = Math.max(currentTerm.keyPhrases.length, currentTerm.derivatives.length);
    for (let i = 0; i < maxLen; i++) {
      const kp = currentTerm.keyPhrases[i];
      if (kp) {
        items.push({
          badge: 'عبارة محورية',
          title: kp.phrase,
          subtitle: kp.arabic,
          note: kp.simpleNote,
          isEn: true,
        });
      }
      const dv = currentTerm.derivatives[i];
      if (dv) {
        items.push({
          badge: dv.partOfSpeech,
          title: dv.word,
          subtitle: dv.meaningAr,
          note: dv.example,
          isEn: true,
        });
      }
    }
    return items;
  }, [currentTerm]);

  const termElapsed = Math.max(0, currentTime - currentTerm.startSec);
  const kineticCycle = Math.floor(termElapsed / 6.5);
  const leftKineticItem = floatingDeck.length
    ? floatingDeck[(kineticCycle * 2) % floatingDeck.length]
    : null;
  const rightKineticItem = floatingDeck.length > 1
    ? floatingDeck[(kineticCycle * 2 + 1) % floatingDeck.length]
    : floatingDeck[0] || null;

  const echoCycle = Math.floor(termElapsed / 14);
  const echoTermA = activeTerms[(currentTermIdx + echoCycle) % activeTerms.length] || currentTerm;
  const echoTermB =
    activeTerms[(currentTermIdx + 1 + echoCycle) % activeTerms.length] || currentTerm;
  const showEchoOverlay = !activeQuestionTerm && (isPlaying || currentTime > rangeStart + 0.5);

  // Keep refs updated
  useEffect(() => {
    currentTermIndexRef.current = currentTermIdx;
    currentTermImageRef.current = currentTerm.image || '';
    currentPaletteRef.current = currentTerm.panoramaPalette;
    isPlayingRef.current = isPlaying;
    isRepeatRef.current = Boolean(currentLine?.isRepeatCue);
    isQuestionOpenRef.current = Boolean(activeQuestionTermId);
    activeQuestionIdRef.current = activeQuestionTermId;
  }, [activeQuestionTermId, currentLine?.isRepeatCue, currentTerm, currentTermIdx, isPlaying]);

  // Smooth high-precision rAF audio clock while playing (~30Hz React updates for tight karaoke sync)
  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastEmit = 0;
    const syncClock = () => {
      const audio = audioRef.current;
      if (audio && !audio.paused) {
        const t = audio.currentTime;
        if (Math.abs(t - lastEmit) >= 0.032) {
          lastEmit = t;
          setCurrentTime(t);
        }
      }
      rafId = requestAnimationFrame(syncClock);
    };
    rafId = requestAnimationFrame(syncClock);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  // Lock body scroll while fullscreen panorama is open
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Seek helper
  const seekTo = useCallback(
    (t: number, autoPlay = true) => {
      const audio = audioRef.current;
      const clamped = Math.max(rangeStart, Math.min(rangeEnd, t));
      setCurrentTime(clamped);
      if (audio) {
        audio.currentTime = clamped;
        audio.playbackRate = playbackRate;
        if (autoPlay) {
          audio.play().catch(() => {});
        }
      }
    },
    [playbackRate, rangeEnd, rangeStart]
  );

  // Play / Pause toggle
  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (activeQuestionTermId) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      setUserPaused(true);
    } else {
      setUserPaused(false);
      if (audio.currentTime < rangeStart || audio.currentTime >= rangeEnd - 0.15) {
        audio.currentTime = rangeStart;
        setCurrentTime(rangeStart);
      }
      audio.playbackRate = playbackRate;
      audio.play().catch(() => {});
    }
  }, [activeQuestionTermId, isPlaying, playbackRate, rangeEnd, rangeStart]);

  const stopQuizAudio = useCallback(() => {
    quizFollowupRef.current = 'none';
    const qa = quizAudioRef.current;
    if (qa) {
      qa.pause();
      qa.currentTime = 0;
    }
    setIsQuizAudioPlaying(false);
  }, []);

  const playQuizClip = useCallback((src: string, onEndFollowup: 'none' | 'replay-question' = 'none') => {
    const qa = quizAudioRef.current;
    if (!qa) return;
    quizFollowupRef.current = onEndFollowup;
    qa.src = src;
    qa.currentTime = 0;
    qa.playbackRate = 1;
    qa.play().catch(() => {});
  }, []);

  // Jump to specific term
  const jumpToTerm = useCallback(
    (idx: number) => {
      const target = activeTerms[Math.max(0, Math.min(activeTerms.length - 1, idx))];
      if (!target) return;
      stopQuizAudio();
      setActiveQuestionTermId(null);
      setSelectedOption(null);
      setWrongAttempts([]);
      setQuizFeedbackPhase('idle');
      setUserPaused(false);
      seekTo(target.startSec, true);
    },
    [activeTerms, seekTo, stopQuizAudio]
  );

  // Trigger interactive question cleanly at the end of a term & read Q + options aloud
  const openQuestionForTerm = useCallback(
    (term: PoliticalTerm) => {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
      setUserPaused(false);
      setSelectedOption(null);
      setWrongAttempts([]);
      setQuizFeedbackPhase('idle');
      setActiveQuestionTermId(term.id);
      setAskedTermIds((prev) => ({ ...prev, [term.id]: true }));
      onTrackClick?.(`panorama-question-${term.id}`);
      window.setTimeout(() => {
        playQuizClip(term.panoramaQuestion.audioPromptPath, 'none');
      }, 180);
    },
    [onTrackClick, playQuizClip]
  );

  // Cleanup quiz audio on unmount
  useEffect(() => {
    return () => {
      quizAudioRef.current?.pause();
    };
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeQuestionTermId) {
          stopQuizAudio();
          setActiveQuestionTermId(null);
        } else {
          onClose();
        }
      } else if (e.key === ' ' && !activeQuestionTermId) {
        e.preventDefault();
        togglePlay();
      } else if (e.key.toLowerCase() === 'h') {
        setDockCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeQuestionTermId, onClose, stopQuizAudio, togglePlay]);

  // Watch audio time & trigger interactive question + single-term end stop
  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const t = audio.currentTime;
    setCurrentTime(t);

    // Check if we crossed the current term's question trigger point
    if (!activeQuestionTermId && !askedTermIds[currentTerm.id]) {
      const qTime = currentTerm.questionTriggerSec;
      if (t >= qTime - 0.35 && t <= currentTerm.endSec + 1.0) {
        openQuestionForTerm(currentTerm);
        return;
      }
    }

    if (singleTermMode && t >= rangeEnd) {
      audio.pause();
      setIsPlaying(false);
      if (!askedTermIds[currentTerm.id]) {
        openQuestionForTerm(currentTerm);
      }
    }
  };

  // Three.js Panoramic Diplomatic Chamber Initialization (mounts once)
  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setWebglFailed(true);
      return;
    }

    // Detect software WebGL cleanly from renderer string
    const isSoftwareGl = (() => {
      try {
        const testCanvas = document.createElement('canvas');
        const gl = testCanvas.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    const onContextRestored = () => {
      setWebglFailed(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#09131f');
    scene.fog = new THREE.FogExp2('#0c1a29', 0.032);

    const camera = new THREE.PerspectiveCamera(
      48,
      (container.clientWidth || window.innerWidth) / Math.max(1, container.clientHeight || window.innerHeight),
      0.1,
      120
    );
    camera.position.set(0, 0.35, 7.6);

    // Studio RoomEnvironment reflection for brass accents
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Panoramic background dome
    const domeGeo = new THREE.SphereGeometry(48, 36, 20);
    const domeTex = createDomeTexture();
    const domeMat = new THREE.MeshBasicMaterial({ map: domeTex, side: THREE.BackSide, fog: false });
    const dome = new THREE.Mesh(domeGeo, domeMat);
    scene.add(dome);

    // Balanced warm/cool lighting rig
    const hemiLight = new THREE.HemisphereLight('#60a5fa', '#1e1b18', 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#f8d58a', 1.45);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#2dd4bf', 0.95);
    rimLight.position.set(-7, 4, -6);
    scene.add(rimLight);

    // Warm gallery spotlight right in front of the parchment frame
    const parchmentSpot = new THREE.PointLight('#ffdf9b', 6.5, 14, 1.4);
    parchmentSpot.position.set(0, 1.25, 3.3);
    scene.add(parchmentSpot);

    // Ambient rotating diplomatic rotunda group (columns + brass meridian rings)
    const chamberGroup = new THREE.Group();
    scene.add(chamberGroup);

    const brassMat = new THREE.MeshStandardMaterial({
      color: '#c9a24f',
      metalness: 0.9,
      roughness: 0.22,
    });
    const darkStoneMat = new THREE.MeshStandardMaterial({
      color: '#182433',
      metalness: 0.15,
      roughness: 0.82,
    });
    const accentGlowMat = new THREE.MeshBasicMaterial({
      color: '#0d9488',
      transparent: true,
      opacity: 0.42,
    });

    // Sweeping meridian rings framing the panorama
    const ringOuterGeo = new THREE.TorusGeometry(6.6, 0.045, 12, 96);
    const ringOuter = new THREE.Mesh(ringOuterGeo, brassMat);
    ringOuter.rotation.x = Math.PI * 0.42;
    ringOuter.position.y = -0.6;
    chamberGroup.add(ringOuter);

    const ringInnerGeo = new THREE.TorusGeometry(8.2, 0.03, 10, 96);
    const ringInner = new THREE.Mesh(ringInnerGeo, accentGlowMat);
    ringInner.rotation.x = Math.PI * 0.56;
    ringInner.rotation.z = 0.2;
    ringInner.position.y = 0.4;
    chamberGroup.add(ringInner);

    // Tilted celestial diplomatic arc behind the parchment
    const arcGeo = new THREE.TorusGeometry(4.6, 0.032, 12, 72);
    const arcMesh = new THREE.Mesh(arcGeo, brassMat);
    arcMesh.position.set(0, 0.55, -2.1);
    arcMesh.rotation.y = 0.18;
    chamberGroup.add(arcMesh);

    // Architectural colonnade ring (12 slim fluted pillars around panoramic perimeter)
    const pillarGeo = new THREE.CylinderGeometry(0.14, 0.22, 10, 10);
    const pillars = new THREE.InstancedMesh(pillarGeo, darkStoneMat, 12);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const r = 13.5;
      dummy.position.set(Math.cos(ang) * r, -1.2, Math.sin(ang) * r);
      dummy.rotation.set(0, -ang, 0);
      dummy.updateMatrix();
      pillars.setMatrixAt(i, dummy.matrix);
    }
    pillars.instanceMatrix.needsUpdate = true;
    pillars.computeBoundingSphere();
    chamberGroup.add(pillars);

    // Floating warm luminous dust particles (InstancedMesh)
    const moteCount = 90;
    const moteGeo = new THREE.OctahedronGeometry(0.038, 0);
    const moteMat = new THREE.MeshBasicMaterial({
      color: '#fde68a',
      transparent: true,
      opacity: 0.72,
    });
    const motes = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
    const moteSeeds: Array<{ x: number; y: number; z: number; s: number; phase: number }> = [];
    for (let i = 0; i < moteCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 3.2 + Math.random() * 9.5;
      const y = -3.2 + Math.random() * 7.2;
      const s = 0.5 + Math.random() * 1.1;
      moteSeeds.push({
        x: Math.cos(angle) * radius,
        y,
        z: Math.sin(angle) * radius,
        s,
        phase: Math.random() * Math.PI * 2,
      });
      dummy.position.set(moteSeeds[i].x, y, moteSeeds[i].z);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      motes.setMatrixAt(i, dummy.matrix);
    }
    motes.instanceMatrix.needsUpdate = true;
    motes.frustumCulled = false;
    scene.add(motes);

    // Multi-part Illuminated Parchment Tablet Group (hero centerpiece)
    const parchmentGroup = new THREE.Group();
    parchmentGroup.position.set(0, 0.85, 0);
    scene.add(parchmentGroup);

    const walnutMat = new THREE.MeshStandardMaterial({
      color: '#342419',
      metalness: 0.08,
      roughness: 0.62,
    });

    // 1. Backing parchment scroll slab
    const parchmentBackTex = createParchmentFrameTexture();
    const parchmentBackMat = new THREE.MeshStandardMaterial({
      map: parchmentBackTex,
      roughness: 0.88,
      metalness: 0.02,
      emissive: '#6e4e20',
      emissiveIntensity: 0.22,
    });
    const slabGeo = new THREE.BoxGeometry(4.55, 3.35, 0.08);
    const slabMesh = new THREE.Mesh(slabGeo, parchmentBackMat);
    slabMesh.position.z = -0.05;
    parchmentGroup.add(slabMesh);

    // 2. Dark walnut outer frame behind parchment
    const frameGeo = new THREE.BoxGeometry(4.78, 3.55, 0.08);
    const frameMesh = new THREE.Mesh(frameGeo, walnutMat);
    frameMesh.position.z = -0.11;
    parchmentGroup.add(frameMesh);

    // 3. Top & Bottom antique scroll rollers with brass finials
    const rollerGeo = new THREE.CylinderGeometry(0.11, 0.11, 5.05, 18);
    rollerGeo.rotateZ(Math.PI / 2);
    const topRoller = new THREE.Mesh(rollerGeo, walnutMat);
    topRoller.position.set(0, 1.72, -0.02);
    parchmentGroup.add(topRoller);

    const bottomRoller = new THREE.Mesh(rollerGeo, walnutMat);
    bottomRoller.position.set(0, -1.72, -0.02);
    parchmentGroup.add(bottomRoller);

    const finialGeo = new THREE.SphereGeometry(0.15, 14, 10);
    [-2.58, 2.58].forEach((x) => {
      [1.72, -1.72].forEach((y) => {
        const cap = new THREE.Mesh(finialGeo, brassMat);
        cap.position.set(x, y, -0.02);
        parchmentGroup.add(cap);
      });
    });

    // 4. Illuminated artwork plane displaying the active term's generated editorial image
    const textureLoader = new THREE.TextureLoader();
    const loadedTextures = new Map<string, THREE.Texture>();
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const getOrLoadTexture = (url: string): THREE.Texture => {
      const existing = loadedTextures.get(url);
      if (existing) return existing;
      const tex = textureLoader.load(url, (t) => {
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = maxAniso;
        artMat.needsUpdate = true;
      });
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      loadedTextures.set(url, tex);
      return tex;
    };

    const artGeo = new THREE.PlaneGeometry(4.06, 3.04);
    const artMat = new THREE.MeshStandardMaterial({
      map: getOrLoadTexture(currentTermImageRef.current),
      roughness: 0.78,
      metalness: 0.04,
      emissive: '#47331a',
      emissiveMap: getOrLoadTexture(currentTermImageRef.current),
      emissiveIntensity: 0.48,
    });
    const artMesh = new THREE.Mesh(artGeo, artMat);
    artMesh.position.z = 0.005;
    parchmentGroup.add(artMesh);

    let lastArtUrl = currentTermImageRef.current;

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer drag for interactive panoramic looking around
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      dragTargetYawRef.current = THREE.MathUtils.clamp(
        dragTargetYawRef.current - dx * 0.0032,
        -0.55,
        0.55
      );
      dragTargetPitchRef.current = THREE.MathUtils.clamp(
        dragTargetPitchRef.current + dy * 0.0022,
        -0.22,
        0.24
      );
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = Math.max(1, container.clientHeight || window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Animation loop with software WebGL pacing guard
    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let yawCur = 0;
    let pitchCur = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      // Swap parchment term artwork cleanly when term changes
      if (lastArtUrl !== currentTermImageRef.current) {
        lastArtUrl = currentTermImageRef.current;
        const nextTex = getOrLoadTexture(lastArtUrl);
        artMat.map = nextTex;
        artMat.emissiveMap = nextTex;
        artMat.needsUpdate = true;
      }

      // Smooth panoramic color mood transition
      const pal = currentPaletteRef.current;
      _targetColorA.set(pal.bg);
      _targetColorB.set(pal.accent);
      if (scene.background instanceof THREE.Color) {
        scene.background.lerp(_targetColorA, Math.min(1, dt * 1.6));
      }
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(_targetColorA, Math.min(1, dt * 1.6));
      }
      rimLight.color.lerp(_targetColorB, Math.min(1, dt * 1.6));
      accentGlowMat.color.lerp(_targetColorB, Math.min(1, dt * 1.6));

      // Gently drift back if not dragging + subtle ambient panoramic sweep
      if (!isDragging) {
        dragTargetYawRef.current = THREE.MathUtils.damp(
          dragTargetYawRef.current,
          Math.sin(elapsed * 0.14) * 0.14,
          1.4,
          dt
        );
        dragTargetPitchRef.current = THREE.MathUtils.damp(
          dragTargetPitchRef.current,
          Math.cos(elapsed * 0.1) * 0.04,
          1.4,
          dt
        );
      }
      yawCur = THREE.MathUtils.damp(yawCur, dragTargetYawRef.current, 4, dt);
      pitchCur = THREE.MathUtils.damp(pitchCur, dragTargetPitchRef.current, 4, dt);

      // Panoramic camera arc
      const dist = isQuestionOpenRef.current ? 8.6 : 7.35;
      _tmpVec.set(Math.sin(yawCur) * dist, 0.45 + pitchCur * 3.0, Math.cos(yawCur) * dist);
      camera.position.lerp(_tmpVec, Math.min(1, dt * 3.5));
      camera.lookAt(0, 0.45, 0);

      // Gentle float & spotlight illumination pulse for parchment centerpiece
      const floatY = 0.92 + Math.sin(elapsed * 0.65) * 0.08;
      parchmentGroup.position.y = THREE.MathUtils.damp(
        parchmentGroup.position.y,
        isQuestionOpenRef.current ? floatY + 0.35 : floatY,
        3,
        dt
      );
      parchmentGroup.rotation.y = Math.sin(elapsed * 0.25) * 0.065;
      parchmentGroup.rotation.x = Math.cos(elapsed * 0.22) * 0.025;

      const targetEmissive = isQuestionOpenRef.current
        ? 0.22
        : isRepeatRef.current
          ? 0.72 + Math.sin(elapsed * 3.2) * 0.12
          : isPlayingRef.current
            ? 0.56 + Math.sin(elapsed * 1.4) * 0.06
            : 0.38;
      artMat.emissiveIntensity = THREE.MathUtils.damp(artMat.emissiveIntensity, targetEmissive, 3.5, dt);
      parchmentSpot.intensity = THREE.MathUtils.damp(
        parchmentSpot.intensity,
        isQuestionOpenRef.current ? 3.0 : isRepeatRef.current ? 8.5 : 6.5,
        3.5,
        dt
      );

      // Slow chamber rotation
      ringOuter.rotation.z = elapsed * 0.04;
      ringInner.rotation.z = -elapsed * 0.032;
      arcMesh.rotation.z = elapsed * 0.025;
      dome.rotation.y = elapsed * 0.008;

      // Update floating dust motes
      for (let i = 0; i < moteCount; i++) {
        const m = moteSeeds[i];
        dummy.position.set(
          m.x + Math.sin(elapsed * 0.25 + m.phase) * 0.22,
          m.y + Math.sin(elapsed * 0.4 + m.phase) * 0.28,
          m.z
        );
        dummy.rotation.set(elapsed * 0.3 + m.phase, elapsed * 0.2, 0);
        dummy.scale.setScalar(m.s);
        dummy.updateMatrix();
        motes.setMatrixAt(i, dummy.matrix);
      }
      motes.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      loadedTextures.forEach((t) => t.dispose());
      domeGeo.dispose();
      domeMat.dispose();
      domeTex.dispose();
      parchmentBackTex.dispose();
      parchmentBackMat.dispose();
      slabGeo.dispose();
      frameGeo.dispose();
      walnutMat.dispose();
      brassMat.dispose();
      darkStoneMat.dispose();
      accentGlowMat.dispose();
      rollerGeo.dispose();
      finialGeo.dispose();
      artGeo.dispose();
      artMat.dispose();
      pillarGeo.dispose();
      ringOuterGeo.dispose();
      ringInnerGeo.dispose();
      arcGeo.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const progressRatio = useMemo(() => {
    const span = Math.max(0.1, rangeEnd - rangeStart);
    return Math.min(1, Math.max(0, (currentTime - rangeStart) / span));
  }, [currentTime, rangeEnd, rangeStart]);

  const handleAnswerSelect = (optIdx: number) => {
    if (!activeQuestionTerm || quizFeedbackPhase === 'correct') return;
    if (wrongAttempts.includes(optIdx)) return;

    const isCorrect = optIdx === activeQuestionTerm.panoramaQuestion.correctIndex;
    setSelectedOption(optIdx);
    playFeedbackTone(isCorrect);

    if (isCorrect) {
      setQuizFeedbackPhase('correct');
      onTrackClick?.(`panorama-answer-${activeQuestionTerm.id}-ok`);
      playQuizClip(activeQuestionTerm.panoramaQuestion.audioPraisePath, 'none');
    } else {
      setQuizFeedbackPhase('hint');
      setWrongAttempts((prev) => [...prev, optIdx]);
      onTrackClick?.(`panorama-answer-${activeQuestionTerm.id}-retry`);
      // Play tailored hint encouraging retry, then automatically replay the question!
      playQuizClip(activeQuestionTerm.panoramaQuestion.audioHintPath, 'replay-question');
    }
  };

  const handleRevealAnswer = () => {
    if (!activeQuestionTerm) return;
    setSelectedOption(activeQuestionTerm.panoramaQuestion.correctIndex);
    setQuizFeedbackPhase('correct');
    playQuizClip(activeQuestionTerm.panoramaQuestion.audioPraisePath, 'none');
  };

  const handleContinueAfterQuestion = () => {
    stopQuizAudio();
    setActiveQuestionTermId(null);
    setSelectedOption(null);
    setWrongAttempts([]);
    setQuizFeedbackPhase('idle');
    if (!singleTermMode && currentTermIdx < activeTerms.length - 1) {
      jumpToTerm(currentTermIdx + 1);
    } else {
      seekTo(rangeStart, true);
    }
  };

  const cycleSpeed = () => {
    const curIdx = SPEED_PRESETS.findIndex((s) => Math.abs(s - playbackRate) < 0.01);
    const next = SPEED_PRESETS[(curIdx + 1) % SPEED_PRESETS.length];
    setPlaybackRate(next);
    if (audioRef.current) {
      audioRef.current.defaultPlaybackRate = next;
      audioRef.current.playbackRate = next;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="العرض البانورامي ثلاثي الأبعاد للمصطلحات السياسية والاقتصادية"
      className="fixed inset-0 z-[70] bg-[#07111d] text-slate-100 overflow-hidden select-none"
    >
      {/* Hidden unified audio track */}
      <audio
        ref={audioRef}
        src={audioPath}
        preload="auto"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration || rangeEnd;
          setDuration(d);
          if (!autoStartAttempted) {
            setAutoStartAttempted(true);
            e.currentTarget.currentTime = rangeStart;
            setCurrentTime(rangeStart);
            e.currentTarget.playbackRate = playbackRate;
            e.currentTarget.play().catch(() => {});
          }
        }}
        onPlay={() => {
          setIsPlaying(true);
          setUserPaused(false);
          onTrackClick?.(
            singleTermMode ? `panorama-play-${currentTerm.id}` : 'panorama-play-all'
          );
        }}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => {
          setIsPlaying(false);
          if (!askedTermIds[currentTerm.id]) {
            openQuestionForTerm(currentTerm);
          }
        }}
      />

      {/* Dedicated saved audio element for reading interactive question, praise, and hint+retry */}
      <audio
        ref={quizAudioRef}
        preload="none"
        onPlay={() => setIsQuizAudioPlaying(true)}
        onPause={() => setIsQuizAudioPlaying(false)}
        onEnded={() => {
          setIsQuizAudioPlaying(false);
          if (quizFollowupRef.current === 'replay-question' && activeQuestionTerm) {
            quizFollowupRef.current = 'none';
            // Short natural pause before re-reading the question aloud
            window.setTimeout(() => {
              if (activeQuestionIdRef.current === activeQuestionTerm.id) {
                playQuizClip(activeQuestionTerm.panoramaQuestion.audioPromptPath, 'none');
              }
            }, 350);
          }
        }}
      />

      {/* Dedicated Three.js WebGL Mount (isolated from React HUD overlays) */}
      <div
        ref={canvasMountRef}
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
      />

      {/* Graceful fallback if WebGL is unavailable or reduced motion is preferred */}
      {webglFailed && (
        <div
          className="absolute inset-0 flex items-center justify-center p-8"
          style={{
            background: `radial-gradient(circle at 50% 42%, ${currentTerm.panoramaPalette.accent}33, #07111d 70%)`,
          }}
        >
          <div className="max-w-lg w-full rounded-xl p-2 bg-[#2e2015] border border-amber-700/60 shadow-2xl">
            <img
              src={currentTerm.image}
              alt={currentTerm.term}
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover rounded-lg"
            />
          </div>
        </div>
      )}

      {/* Subtle top & bottom contrast scrims for legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32"
        style={{ background: 'linear-gradient(to bottom, rgba(7,17,29,0.88), rgba(7,17,29,0))' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-60"
        style={{ background: 'linear-gradient(to top, rgba(7,17,29,0.95), rgba(7,17,29,0.45) 55%, rgba(7,17,29,0))' }}
      />

      {/* Top minimal overlay bar: active term headline + IPA + close */}
      <header className="relative z-10 flex items-start justify-between gap-4 px-5 sm:px-8 pt-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-amber-200/85 mb-1">
            <span className="font-mono-num font-bold">
              {currentTerm.number} / {singleTermMode ? currentTerm.number : `0${activeTerms.length}`}
            </span>
            <span aria-hidden="true">·</span>
            <span>{currentTerm.arabic}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num" dir="ltr">
              {currentTerm.stressMap}
            </span>
          </div>
          <h2
            dir="ltr"
            className="font-display-en text-2xl sm:text-4xl font-bold text-amber-50 tracking-tight truncate"
            style={{ textShadow: '0 2px 18px rgba(217,170,80,0.4)' }}
          >
            {currentTerm.term}
          </h2>
          <p className="text-xs font-mono-num text-slate-300/90 mt-0.5" dir="ltr">
            {currentTerm.ipa}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق العرض البانورامي"
          className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg text-xs font-bold text-amber-50 bg-[#0f1d2e]/90 hover:bg-[#1a2e45] border border-amber-300/30 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <X className="w-4 h-4" />
          إغلاق العرض
        </button>
      </header>

      {/* Subtle appearing/disappearing secondary framed echo images (no backdrop-blur over WebGL) */}
      {showEchoOverlay && (
        <div aria-hidden="true" className="pointer-events-none hidden xl:block fixed inset-0 z-[8] overflow-hidden">
          <div
            key={`echo-a-${echoTermA.id}-${echoCycle}`}
            className="pano-breath-echo absolute top-24 left-8 w-44 rounded-xl overflow-hidden border border-amber-300/25 shadow-2xl"
          >
            <img
              src={echoTermA.image}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
          <div
            key={`echo-b-${echoTermB.id}-${echoCycle}`}
            className="pano-breath-echo absolute bottom-36 right-8 w-48 rounded-xl overflow-hidden border border-teal-300/25 shadow-2xl"
            style={{ animationDelay: '-5s' }}
          >
            <img
              src={echoTermB.image}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      )}

      {/* Rising & Falling Kinetic Text Flanks synced with term timeline */}
      {!activeQuestionTerm && (leftKineticItem || rightKineticItem) && (
        <>
          {leftKineticItem && (
            <div
              key={`k-left-${currentTerm.id}-${kineticCycle}`}
              aria-hidden="true"
              className="pano-float-up pointer-events-none hidden lg:flex fixed left-6 top-[46%] -translate-y-1/2 z-[12] w-60 flex-col gap-1.5 rounded-xl px-4 py-3.5 border border-amber-300/30 shadow-2xl"
              style={{ backgroundColor: 'rgba(10, 20, 33, 0.86)' }}
            >
              <span className="text-[11px] font-bold text-amber-300">{leftKineticItem.badge}</span>
              <p
                dir={leftKineticItem.isEn ? 'ltr' : 'rtl'}
                className="font-display-en text-lg font-bold text-amber-50 leading-snug"
              >
                {leftKineticItem.title}
              </p>
              <p className="text-xs font-bold text-teal-200 leading-relaxed">
                {leftKineticItem.subtitle}
              </p>
              <p className="text-[11px] text-slate-300/90 leading-relaxed line-clamp-2">
                {leftKineticItem.note}
              </p>
            </div>
          )}

          {rightKineticItem && (
            <div
              key={`k-right-${currentTerm.id}-${kineticCycle}`}
              aria-hidden="true"
              className="pano-float-down pointer-events-none hidden lg:flex fixed right-6 top-[46%] -translate-y-1/2 z-[12] w-60 flex-col gap-1.5 rounded-xl px-4 py-3.5 border border-teal-300/30 shadow-2xl"
              style={{ backgroundColor: 'rgba(10, 20, 33, 0.86)' }}
            >
              <span className="text-[11px] font-bold text-teal-300">{rightKineticItem.badge}</span>
              <p
                dir={rightKineticItem.isEn ? 'ltr' : 'rtl'}
                className="font-display-en text-lg font-bold text-amber-50 leading-snug"
              >
                {rightKineticItem.title}
              </p>
              <p className="text-xs font-bold text-amber-200 leading-relaxed">
                {rightKineticItem.subtitle}
              </p>
              <p className="text-[11px] text-slate-300/90 leading-relaxed line-clamp-2">
                {rightKineticItem.note}
              </p>
            </div>
          )}
        </>
      )}

      {/* Synchronized Glowing Script Stage (lower-third above dock) */}
      {!activeQuestionTerm && (
        <div
          className={`relative z-10 fixed inset-x-0 px-4 sm:px-8 transition-all duration-300 pointer-events-none ${
            dockCollapsed ? 'bottom-12' : 'bottom-28 sm:bottom-24'
          }`}
        >
          <div className="max-w-4xl mx-auto text-center">
            {currentLine?.isRepeatCue && (
              <div className="mb-2 inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-amber-950/90 border border-amber-400/50 text-amber-200 text-xs font-bold">
                <Volume2 className="w-4 h-4" />
                <span>دورك الآن — ردّد العبارة بصوت واضح!</span>
              </div>
            )}

            <div
              className="rounded-xl px-5 py-3.5 sm:px-7 sm:py-4 border border-amber-300/30 shadow-2xl"
              style={{ backgroundColor: 'rgba(10, 19, 31, 0.88)' }}
            >
              <div className="flex items-center justify-center gap-2 text-[11px] font-bold text-amber-300/95 mb-1.5">
                <span>{currentLine?.speaker || 'القراءة'}</span>
                <span aria-hidden="true">·</span>
                <span className="font-normal text-slate-300">
                  {currentLine?.phase === 'reading'
                    ? 'قراءة متأنية للمصطلح والتعريف'
                    : currentLine?.phase === 'repeat'
                      ? 'وقفة تدريب للتكرار والنطق'
                      : 'حوار الشرح والمشتقات'}
                </span>
              </div>

              <p
                dir={currentLine?.phase === 'reading' && !currentLine?.isRepeatCue ? 'ltr' : 'rtl'}
                className="text-sm sm:text-lg leading-relaxed font-medium"
              >
                {lineWords.map((word, wIdx) => {
                  const range = lineWordRanges[wIdx] || { start: 0, end: 1 };
                  const isActive = lineProgress >= range.start && lineProgress < range.end;
                  const isPast = lineProgress >= range.end;
                  return (
                    <span
                      key={wIdx}
                      className="transition-colors duration-100"
                      style={{
                        color: isActive
                          ? '#fef08a'
                          : isPast
                            ? '#fef3c7'
                            : 'rgba(203, 213, 225, 0.38)',
                        textShadow: isActive
                          ? '0 0 18px rgba(250, 204, 21, 0.92), 0 0 6px rgba(254, 240, 138, 0.8)'
                          : isPast
                            ? '0 0 10px rgba(245, 190, 80, 0.4)'
                            : 'none',
                        borderBottom: isActive ? '2px solid rgba(250, 204, 21, 0.85)' : '2px solid transparent',
                      }}
                    >
                      {word}{' '}
                    </span>
                  );
                })}
              </p>

              {/* Soft progress line inside repeat pause */}
              {currentLine?.isRepeatCue && (
                <div className="mt-2.5 h-1 w-full bg-amber-950 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 transition-all duration-150"
                    style={{ width: `${Math.round(lineProgress * 100)}%` }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Paused Action Overlay: gives immediate Resume or Exit choice whenever user pauses */}
      {userPaused && !isPlaying && !activeQuestionTerm && (
        <div className="fixed inset-0 z-20 flex items-center justify-center p-4 bg-[#07111d]/55">
          <div
            className="w-full max-w-sm rounded-2xl border border-amber-300/40 p-6 text-center shadow-2xl space-y-4"
            style={{ backgroundColor: 'rgba(13, 25, 39, 0.96)' }}
          >
            <div className="space-y-1">
              <p className="text-base font-extrabold text-amber-50">تم إيقاف العرض مؤقتاً</p>
              <p className="text-xs text-slate-300">
                يمكنك متابعة الشرح البانورامي أو الخروج للعودة إلى صفحة المصطلحات.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer transition-colors"
              >
                <Play className="w-4 h-4" />
                متابعة العرض
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-xl text-xs font-bold border border-amber-200/35 bg-[#17283b] hover:bg-[#1e334a] text-amber-50 cursor-pointer transition-colors"
              >
                <LogOut className="w-4 h-4" />
                الخروج من العرض
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Centered Interactive Question Overlay */}
      {activeQuestionTerm && (
        <div className="fixed inset-0 z-20 flex items-center justify-center p-4 sm:p-6 bg-[#07111d]/78">
          <div
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border border-amber-300/35 p-6 sm:p-7 shadow-2xl"
            style={{ backgroundColor: '#101d2d' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-amber-300 mb-3">
              <span className="font-bold">سؤال تفاعلي سريع · {activeQuestionTerm.term}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    playQuizClip(activeQuestionTerm.panoramaQuestion.audioPromptPath, 'none')
                  }
                  className="inline-flex items-center gap-1 h-7 px-2.5 rounded-lg border border-amber-300/35 bg-amber-950/70 hover:bg-amber-900/70 text-[11px] font-bold text-amber-100 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  {isQuizAudioPlaying ? 'إعادة القراءة' : 'سماع السؤال'}
                </button>
                <span className="font-mono-num text-slate-400">
                  {activeQuestionTerm.number}
                </span>
              </div>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-amber-50 leading-relaxed mb-5">
              {activeQuestionTerm.panoramaQuestion.prompt}
            </h3>

            <div className="space-y-2.5">
              {activeQuestionTerm.panoramaQuestion.options.map((opt, idx) => {
                const isCorrectOpt = idx === activeQuestionTerm.panoramaQuestion.correctIndex;
                const isWrongTried = wrongAttempts.includes(idx);
                const isSolved = quizFeedbackPhase === 'correct';

                let styleClass =
                  'border-slate-600/70 bg-[#17283b] text-slate-100 hover:border-amber-300/60 hover:bg-[#1e334a]';
                if (isSolved && isCorrectOpt) {
                  styleClass = 'border-emerald-400 bg-emerald-950/85 text-emerald-100 font-bold';
                } else if (isWrongTried) {
                  styleClass = 'border-rose-400/70 bg-rose-950/55 text-rose-100/80 line-through opacity-80';
                } else if (isSolved) {
                  styleClass = 'border-slate-700 bg-[#121f2e] text-slate-400 opacity-70';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    dir="ltr"
                    onClick={() => handleAnswerSelect(idx)}
                    disabled={isSolved || isWrongTried}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm leading-relaxed transition-colors cursor-pointer disabled:cursor-default font-body-en ${styleClass}`}
                  >
                    <span className="font-mono-num text-amber-300/85 mr-2">{idx + 1}.</span>
                    <span>{opt}</span>
                    {isWrongTried && (
                      <span className="ml-2 text-[11px] font-bold text-rose-300 font-sans" dir="rtl">
                        (غير دقيقة)
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Hint & Retry Feedback on Wrong Attempt */}
            {quizFeedbackPhase === 'hint' && (
              <div className="mt-5 p-4 rounded-xl border border-amber-400/45 bg-amber-950/45 text-sm space-y-2">
                <p className="font-bold text-amber-300">
                  تنبيه لطيف — هذه ليست الإجابة الأدق، حاول تاني!
                </p>
                <p className="text-amber-50/95 leading-relaxed">
                  <strong>تلميح يقرّبك للإجابة:</strong> {activeQuestionTerm.panoramaQuestion.hintText}
                </p>
                <p className="text-xs text-amber-200/80">
                  بعد سماع التلميح سيعاد السؤال تلقائياً — يمكنك اختيار إجابة أخرى الآن أو إعادة سماعه.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      playQuizClip(activeQuestionTerm.panoramaQuestion.audioPromptPath, 'none')
                    }
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-xs font-bold border border-amber-300/40 bg-[#0d1826] text-amber-100 hover:bg-[#152538] cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    إعادة السؤال صوتياً
                  </button>
                  {wrongAttempts.length >= 2 && (
                    <button
                      type="button"
                      onClick={handleRevealAnswer}
                      className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-xs font-bold border border-slate-500 text-slate-200 hover:bg-slate-800 cursor-pointer"
                    >
                      إظهار الإجابة الصحيحة
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Praise & Full Explanation on Correct Answer */}
            {quizFeedbackPhase === 'correct' && selectedOption !== null && (
              <div className="mt-5 p-4 rounded-xl border border-emerald-400/40 bg-emerald-950/35 text-sm space-y-1.5">
                <p className="font-bold text-emerald-300">
                  {activeQuestionTerm.panoramaQuestion.praiseMessage}
                </p>
                <p className="text-slate-100 leading-relaxed">
                  {activeQuestionTerm.panoramaQuestion.explanation}
                </p>

                <div className="pt-3 flex flex-wrap items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      stopQuizAudio();
                      setActiveQuestionTermId(null);
                      setSelectedOption(null);
                      setWrongAttempts([]);
                      setQuizFeedbackPhase('idle');
                      seekTo(activeQuestionTerm.startSec, true);
                    }}
                    className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg text-xs font-bold border border-slate-600 text-slate-200 hover:bg-slate-800 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    إعادة المصطلح
                  </button>
                  <button
                    type="button"
                    onClick={handleContinueAfterQuestion}
                    className="inline-flex items-center gap-1.5 h-10 px-5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer"
                  >
                    {!singleTermMode && currentTermIdx < activeTerms.length - 1
                      ? 'الانتقال للمصطلح التالي'
                      : 'إعادة الجولة'}
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Unified Collapsible Bottom Control Dock */}
      <div
        className={`fixed left-1/2 -translate-x-1/2 z-30 w-[min(940px,94vw)] transition-transform duration-300 ${
          dockCollapsed ? 'bottom-0 translate-y-[calc(100%-36px)]' : 'bottom-4 translate-y-0'
        }`}
      >
        {/* Collapse/Expand Toggle Tab */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setDockCollapsed((prev) => !prev)}
            aria-label={dockCollapsed ? 'إظهار شريط التحكم' : 'إخفاء شريط التحكم'}
            className="inline-flex items-center gap-1 px-4 h-7 rounded-t-lg text-[11px] font-bold text-amber-100 border border-b-0 border-amber-300/25 cursor-pointer"
            style={{ backgroundColor: 'rgba(12, 23, 36, 0.94)' }}
          >
            {dockCollapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>{dockCollapsed ? 'إظهار التحكم' : 'إخفاء للتركيز'}</span>
          </button>
        </div>

        <div
          className="rounded-xl border border-amber-300/25 px-3 sm:px-4 py-2.5 flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3 shadow-2xl"
          style={{ backgroundColor: 'rgba(12, 23, 36, 0.94)' }}
        >
          {/* Play / Pause */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
            className="w-10 h-10 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 mr-[-2px]" />}
          </button>

          {/* Prev/Next Term (multi-term mode) */}
          {!singleTermMode && (
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                disabled={currentTermIdx === 0}
                onClick={() => jumpToTerm(currentTermIdx - 1)}
                aria-label="المصطلح السابق"
                className="w-8 h-8 rounded-lg border border-slate-600/80 text-slate-200 hover:bg-slate-800 disabled:opacity-40 flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={currentTermIdx === activeTerms.length - 1}
                onClick={() => jumpToTerm(currentTermIdx + 1)}
                aria-label="المصطلح التالي"
                className="w-8 h-8 rounded-lg border border-slate-600/80 text-slate-200 hover:bg-slate-800 disabled:opacity-40 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Segmented Timeline Scrubber */}
          <div className="flex-1 min-w-[140px] flex items-center gap-2" dir="ltr">
            <span className="text-[11px] font-mono-num text-amber-100/85 w-9 text-right shrink-0">
              {formatTime(Math.max(0, currentTime - rangeStart))}
            </span>
            <input
              type="range"
              min={rangeStart}
              max={rangeEnd || duration || 1}
              step={0.1}
              value={Math.min(rangeEnd, Math.max(rangeStart, currentTime))}
              aria-label="مؤشر التقدم في العرض البانورامي"
              onChange={(e) => seekTo(Number(e.target.value), isPlaying)}
              style={{
                background: `linear-gradient(to right, #f59e0b ${progressRatio * 100}%, #334155 ${progressRatio * 100}%)`,
              }}
              className="flex-1 h-1.5 rounded-full appearance-none cursor-pointer accent-amber-400"
            />
            <span className="text-[11px] font-mono-num text-slate-300 w-9 shrink-0">
              {formatTime(Math.max(0, rangeEnd - rangeStart))}
            </span>
          </div>

          {/* Speed Button */}
          <button
            type="button"
            onClick={cycleSpeed}
            title="تغيير السرعة"
            className="h-8 px-2.5 rounded-lg border border-slate-600/80 text-[11px] font-mono-num font-bold text-amber-100 hover:bg-slate-800 cursor-pointer shrink-0"
            dir="ltr"
          >
            {Math.round(playbackRate * 100)}%
          </button>

          {/* Manual Question Trigger */}
          <button
            type="button"
            onClick={() => openQuestionForTerm(currentTerm)}
            className="inline-flex items-center gap-1 h-8 px-3 rounded-lg border border-amber-400/40 bg-amber-950/60 hover:bg-amber-900/70 text-[11px] font-bold text-amber-200 cursor-pointer whitespace-nowrap shrink-0"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>سؤال تفاعلي</span>
          </button>
        </div>
      </div>
    </div>
  );
};
