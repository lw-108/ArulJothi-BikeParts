import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Configuration
const TOTAL_FRAMES = 20; // Adjusted to match available frame images
const FRAME_PATH = `${import.meta.env.BASE_URL}Frames`; // public folder is served at root

interface Overlay {
  start: number; // progress (0‑1)
  end: number; // progress (0‑1)
  align: 'center' | 'left' | 'right';
  title: string;
  subtitle: string;
  positionClass: string; // Tailwind classes for positioning
}

const overlays: Overlay[] = [
  {
    start: 0,
    end: 0.2,
    align: 'center',
    title: 'Velocity X. Engineered Power.',
    subtitle: 'Premium performance motorbike components.',
    positionClass: 'flex flex-col items-center justify-center text-center',
  },
  {
    start: 0.25,
    end: 0.45,
    align: 'left',
    title: 'Precision Machined Parts.',
    subtitle: 'Built with aerospace‑grade materials.',
    positionClass: 'flex flex-col items-start justify-center pl-8',
  },
  {
    start: 0.55,
    end: 0.75,
    align: 'right',
    title: 'Titanium Performance System.',
    subtitle: 'Every component optimized for speed and durability.',
    positionClass: 'flex flex-col items-end justify-center pr-8',
  },
  {
    start: 0.85,
    end: 1,
    align: 'center',
    title: 'Build Your Machine.',
    subtitle: 'Explore every part in immersive detail.',
    positionClass: 'flex flex-col items-center justify-center text-center',
  },
];

export default function HeadphoneScroll() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [frames, setFrames] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });

  // Pre‑load frames
  useEffect(() => {
    const loadImages = async () => {
      const loadedFrames: HTMLImageElement[] = [];
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        const img = new Image();
        img.src = `${import.meta.env.BASE_URL}Frames/${i + 1}.png`; // Load frames as 1.png, 2.png, ...
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = () => { console.warn('Failed to load frame', i); resolve(); };
        });
        loadedFrames.push(img);
      }
      setFrames(loadedFrames);
      setLoaded(true);
    };
    loadImages()
      // Ensure any loading errors are logged without breaking the component
      .catch((e) => {
        console.error('Failed to load frame images', e);
      });
  }, []);

  // Resize canvas to fill viewport while keeping aspect ratio
  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const { innerWidth, innerHeight } = window;
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    canvas.style.width = `${innerWidth}px`;
    canvas.style.height = `${innerHeight}px`;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (ctx) {
      ctx.scale(dpr, dpr);
    }
  };

  useEffect(() => {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  // Render current frame on scroll
  useEffect(() => {
    if (!loaded) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animationFrameId: number;
    const render = () => {
      const progress = scrollYProgress.get(); // 0‑1
      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(progress * (TOTAL_FRAMES - 1))
      );
      const img = frames[frameIndex];
      if (img) {
        // Clear and draw
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Fit image while preserving aspect ratio
        const ratio = Math.min(
          canvas.width / img.width,
          canvas.height / img.height
        );
        const drawWidth = img.width * ratio;
        const drawHeight = img.height * ratio;
        const x = (canvas.width - drawWidth) / 2;
        const y = (canvas.height - drawHeight) / 2;
        ctx.drawImage(img, x, y, drawWidth, drawHeight);
      }
      animationFrameId = requestAnimationFrame(render);
    };
    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [loaded, frames, scrollYProgress]);

  // Helper to compute overlay opacity based on progress
  const getOpacity = (overlay: Overlay, progress: number) => {
    const { start, end } = overlay;
    if (progress < start) return 0;
    if (progress > end) return 0;
    const midpoint = (start + end) / 2;
    const distance = Math.abs(progress - midpoint);
    const range = (end - start) / 2;
    // Fade in to 1 at midpoint then fade out
    return 1 - distance / range;
  };

  return (
    <div ref={containerRef} className="relative h-[400vh]">
      {/* Loading overlay */}
      {!loaded && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 backdrop-blur-sm">
          <div className="text-center text-white">
            <div className="animate-spin rounded-full border-4 border-t-4 border-gray-300 border-t-white w-12 h-12 mx-auto mb-4" />
            <p className="text-lg font-medium">Loading Experience…</p>
          </div>
        </div>
      )}

      {/* Sticky canvas */}
      <canvas
        ref={canvasRef}
        className="sticky top-0 h-screen w-full object-contain bg-black"
      />

      {/* Text overlays */}
      {overlays.map((overlay, idx) => (
        <motion.div
          key={idx}
          className={`absolute inset-0 ${overlay.positionClass} pointer-events-none`}
          style={{ opacity: useTransform(scrollYProgress, (p) => getOpacity(overlay, p)) }}
          transition={{ duration: 0.1 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg mb-2">
            {overlay.title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 drop-shadow">
            {overlay.subtitle}
          </p>
          {/* CTA button appears on final overlay */}
          {idx === overlays.length - 1 && (
            <motion.button
              className="mt-6 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full text-lg font-medium shadow-lg hover:scale-105 transition-transform"
              whileHover={{ scale: 1.05, boxShadow: '0px 0px 15px rgba(255,255,255,0.6)' }}
              onClick={() => {
                // Placeholder navigation – replace with actual route when known
                window.location.href = '/parts';
              }}
            >
              Explore Parts
            </motion.button>
          )}
        </motion.div>
      ))}
    </div>
  );
}
