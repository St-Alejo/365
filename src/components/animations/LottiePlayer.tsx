'use client';

/**
 * Wrapper liviano para Lottie. Como no tenemos archivos .json reales bundleados,
 * exponemos un componente que acepta `animationData` y, opcionalmente, una URL
 * remota. Para los estados de éxito usamos un CSS-fallback de checkmark.
 */
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const Lottie = dynamic(() => import('lottie-react'), { ssr: false });

type Props = {
  src?: string;
  animationData?: unknown;
  loop?: boolean;
  autoplay?: boolean;
  className?: string;
};

export function LottiePlayer({ src, animationData, loop = true, autoplay = true, className }: Props) {
  const [data, setData] = useState<unknown | null>(animationData ?? null);

  useEffect(() => {
    if (!src || animationData) return;
    fetch(src).then(r => r.json()).then(setData).catch(() => setData(null));
  }, [src, animationData]);

  if (!data) {
    return <div className={`animate-pulse rounded-lg bg-muted ${className ?? ''}`} />;
  }
  return <Lottie animationData={data} loop={loop} autoplay={autoplay} className={className} />;
}
