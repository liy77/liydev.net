'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

interface HeroBackgroundProps {
  posterSrc?: string
  videoSrc?: string
}

/**
 * Full-bleed hero media: muted autoplay loop with poster fallback.
 * Video: Pexels #13522186 by Raddy — see public/media/ATTRIBUTION.md
 */
export default function HeroBackground({
  posterSrc = '/media/hero-poster.jpg',
  videoSrc = '/media/hero-loop.mp4',
}: HeroBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [showVideo, setShowVideo] = useState(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const video = videoRef.current
    if (!video) return

    let cancelled = false

    const tryPlay = async () => {
      try {
        video.muted = true
        video.defaultMuted = true
        await video.play()
        if (!cancelled) setShowVideo(true)
      } catch {
        if (!cancelled) setShowVideo(false)
      }
    }

    const onCanPlay = () => {
      void tryPlay()
    }
    const onError = () => {
      setShowVideo(false)
    }

    video.addEventListener('canplay', onCanPlay)
    video.addEventListener('error', onError)
    if (video.readyState >= 2) void tryPlay()

    return () => {
      cancelled = true
      video.removeEventListener('canplay', onCanPlay)
      video.removeEventListener('error', onError)
    }
  }, [videoSrc])

  return (
    <div className="absolute inset-0 -z-[1] overflow-hidden" aria-hidden="true">
      <div className="hero-parallax-layer absolute inset-[-6%] will-change-transform">
        <Image
          src={posterSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          className={`object-cover object-[center_28%] sm:object-[center_35%] transition-opacity duration-700 ${
            showVideo ? 'opacity-0' : 'opacity-50'
          }`}
        />

        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover object-[center_28%] sm:object-[center_35%] transition-opacity duration-700 ${
            showVideo ? 'opacity-45 sm:opacity-50' : 'opacity-0'
          }`}
          poster={posterSrc}
          muted
          playsInline
          loop
          autoPlay
          preload="metadata"
          tabIndex={-1}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      </div>

      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(100deg,
              color-mix(in srgb, var(--background-start) 94%, transparent) 0%,
              color-mix(in srgb, var(--background-start) 78%, transparent) 26%,
              color-mix(in srgb, var(--background-mid) 38%, transparent) 58%,
              color-mix(in srgb, var(--background-end) 52%, transparent) 100%
            ),
            linear-gradient(180deg,
              rgba(0,0,0,0.5) 0%,
              rgba(0,0,0,0.12) 36%,
              rgba(0,0,0,0.28) 72%,
              color-mix(in srgb, var(--background-end) 96%, transparent) 100%
            )
          `,
        }}
      />
    </div>
  )
}
