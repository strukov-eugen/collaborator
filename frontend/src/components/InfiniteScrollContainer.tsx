"use client"

import React, { useEffect, useRef, useCallback } from "react"

interface InfiniteScrollContainerProps {
  onReachEnd: () => void
  threshold?: number
  className?: string
  children: React.ReactNode
}

const InfiniteScrollContainer: React.FC<InfiniteScrollContainerProps> = ({
  onReachEnd,
  threshold = 100,
  className = "",
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const isFetchingRef = useRef(false)

  const handleScroll = useCallback(() => {
    const container = containerRef.current
    if (!container || isFetchingRef.current) return

    const { scrollTop, scrollHeight, clientHeight } = container
    const distanceFromBottom = scrollHeight - scrollTop - clientHeight

    if (distanceFromBottom < threshold) {
      isFetchingRef.current = true
      Promise.resolve(onReachEnd()).finally(() => {
        setTimeout(() => {
          isFetchingRef.current = false
        }, 300)
      })
    }
  }, [onReachEnd, threshold])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    container.addEventListener("scroll", handleScroll, { passive: true })
    return () => container.removeEventListener("scroll", handleScroll)
  }, [handleScroll])

  return (
    <div
      ref={containerRef}
      className={`overflow-y-auto border border-border rounded-md ${className}`}
      style={{
        height: "100px",
        overflowY: "auto",
        position: "relative",
        flex: "0 0 auto",
        willChange: "scroll-position",
      }}
    >
      {children}
    </div>
  )
}

export default InfiniteScrollContainer;