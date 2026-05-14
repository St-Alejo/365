'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPANY_NAME, COMPANY_TAGLINE } from '@/lib/constants';

const SESSION_KEY = 'viajes-360-splash-seen';
const VIDEO_SRC = '/videos/splash.mp4';
const MAX_DURATION_MS = 3000; // máximo 3 segundos

export function SplashScreen() {
  const [show, setShow] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const seen = sessionStorage.getItem(SESSION_KEY);
    if (seen) return;
    setShow(true);
    sessionStorage.setItem(SESSION_KEY, '1');
    // Fallback: si el video por alguna razón no llega a 'ended', cerramos igual
    const t = setTimeout(() => setShow(false), MAX_DURATION_MS);
    return () => clearTimeout(t);
  }, []);

  // Algunos navegadores requieren llamar play() manualmente para autoplay con sonido bloqueado
  useEffect(() => {
    if (show && videoRef.current) {
      const v = videoRef.current;
      v.play().catch(() => {
        // Si no puede reproducir (política del navegador), cerramos el splash
        setShow(false);
      });
    }
  }, [show]);

  // Hard-stop: si el video pasa de 3s, lo pausamos al toque
  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.currentTime >= 3) {
      videoRef.current.pause();
      setShow(false);
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3, ease: 'easeInOut' } }}
          onClick={() => setShow(false)}
          className="fixed inset-0 z-[200] cursor-pointer overflow-hidden bg-black"
          role="status"
          aria-label="Cargando 360° Viajes y Turismo"
        >
          {/* Video de fondo */}
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            autoPlay
            muted
            playsInline
            onEnded={() => setShow(false)}
            onTimeUpdate={handleTimeUpdate}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Overlay sutil para acentuar el texto */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />

          {/* Logo + nombre arriba a la izquierda */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
            className="pointer-events-none absolute left-6 top-6 text-white drop-shadow-2xl md:left-12 md:top-12"
          >
            <div className="mb-2 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-br from-brand-yellow-400 to-brand-yellow-600 px-3 py-1.5 font-display text-xl font-extrabold tracking-tight text-slate-950 shadow-2xl ring-2 ring-brand-yellow-300/40 md:text-2xl">
              360
              <sup className="text-sm font-bold md:text-base">°</sup>
            </div>
            <h1 className="font-display text-xl font-bold md:text-2xl">{COMPANY_NAME}</h1>
            <p className="text-sm text-white/85 md:text-base">{COMPANY_TAGLINE}</p>
          </motion.div>

          {/* Loader inferior */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-x-0 bottom-16 flex flex-col items-center text-white drop-shadow-xl"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-white/80">Embarcando</p>
            <div className="mt-3 flex gap-1.5">
              {[0, 1, 2].map(i => (
                <motion.span
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-brand-yellow-400"
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
          </motion.div>

          {/* Saltar */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShow(false);
            }}
            className="absolute bottom-6 right-6 rounded-full bg-white/15 px-3 py-1.5 text-xs text-white/90 backdrop-blur-sm transition-colors hover:bg-white/25"
            aria-label="Saltar intro"
          >
            Saltar →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
