'use client'

import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react'
import { TRACKS, Track } from '@/lib/tracks'

interface AudioContextType {
  isPlaying: boolean
  currentTrackIndex: number
  currentTrack: Track
  currentTime: number
  duration: number
  progress: number
  togglePlay: () => void
  playAudio: () => void
  pauseAudio: () => void
  seekAudio: (ratio: number) => void
  selectTrack: (index: number) => void
  nextTrack: () => void
  prevTrack: () => void
  audioRef: React.RefObject<HTMLAudioElement | null>
}

const AudioContext = createContext<AudioContextType | undefined>(undefined)

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const currentTrack = TRACKS[currentTrackIndex] || TRACKS[0]

  const playAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false))
    }
  }, [])

  const pauseAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      setIsPlaying(false)
    }
  }, [])

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return
    if (isPlaying) {
      pauseAudio()
    } else {
      playAudio()
    }
  }, [isPlaying, pauseAudio, playAudio])

  const seekAudio = useCallback((ratio: number) => {
    if (audioRef.current && audioRef.current.duration) {
      const targetTime = Math.max(0, Math.min(1, ratio)) * audioRef.current.duration
      audioRef.current.currentTime = targetTime
      setCurrentTime(targetTime)
    }
  }, [])

  const selectTrack = useCallback(
    (index: number) => {
      setCurrentTrackIndex(index)
      if (audioRef.current) {
        audioRef.current.src = TRACKS[index].audioSrc
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {})
      }
    },
    []
  )

  const nextTrack = useCallback(() => {
    const nextIdx = (currentTrackIndex + 1) % TRACKS.length
    selectTrack(nextIdx)
  }, [currentTrackIndex, selectTrack])

  const prevTrack = useCallback(() => {
    const prevIdx = (currentTrackIndex - 1 + TRACKS.length) % TRACKS.length
    selectTrack(prevIdx)
  }, [currentTrackIndex, selectTrack])

  const progress = duration > 0 ? currentTime / duration : 0

  return (
    <AudioContext.Provider
      value={{
        isPlaying,
        currentTrackIndex,
        currentTrack,
        currentTime,
        duration,
        progress,
        togglePlay,
        playAudio,
        pauseAudio,
        seekAudio,
        selectTrack,
        nextTrack,
        prevTrack,
        audioRef,
      }}
    >
      {/* Persistent global audio engine */}
      <audio
        ref={audioRef}
        src={currentTrack.audioSrc}
        loop
        preload="auto"
        onTimeUpdate={(e) => {
          const el = e.currentTarget
          setCurrentTime(el.currentTime)
          setDuration(el.duration || 0)
        }}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration || 0)
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      {children}
    </AudioContext.Provider>
  )
}

export function useAudio() {
  const context = useContext(AudioContext)
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider')
  }
  return context
}

