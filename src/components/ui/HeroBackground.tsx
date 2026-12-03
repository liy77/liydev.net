'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

interface HeroBackgroundProps {
  posterSrc?: string
  videoSrc?: string
}

/**
 * Full-bleed hero media: muted autoplay loop with poster fallback.
 * If the video fails or reduced-motion is preferred, only the poster shows.
 *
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
      <Image
        src={posterSrc}
        alt=""
        fill
        priority
        sizes="100vw"
        className={`object-cover object-[center_30%] sm:object-center transition-opacity duration-700 ${
          showVideo ? 'opacity-0' : 'opacity-60'
        }`}
      />

      <video
        ref={videoRef}
        className={`absolute inset-0 h-full w-full object-cover object-[center_30%] sm:object-center transition-opacity duration-700 ${
          showVideo ? 'opacity-55 sm:opacity-60' : 'opacity-0'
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

      {/* Stronger filmic scrim so faces/screens don't fight the type */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(105deg,
              color-mix(in srgb, var(--background-start) 92%, transparent) 0%,
              color-mix(in srgb, var(--background-start) 72%, transparent) 28%,
              color-mix(in srgb, var(--background-mid) 42%, transparent) 55%,
              color-mix(in srgb, var(--background-end) 58%, transparent) 100%
            ),
            linear-gradient(180deg,
              rgba(0,0,0,0.55) 0%,
              rgba(0,0,0,0.18) 32%,
              rgba(0,0,0,0.22) 58%,
              color-mix(in srgb, var(--background-end) 94%, transparent) 100%
            )
          `,
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-24 sm:h-28 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, color-mix(in srgb, var(--background-start) 70%, transparent), transparent)',
        }}
      />
    </div>
  )
}
