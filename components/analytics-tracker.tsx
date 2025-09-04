"use client"

import { useEffect } from "react"

interface AnalyticsEvent {
  event: string
  category: string
  action: string
  label?: string
  value?: number
}

export function AnalyticsTracker() {
  const trackEvent = (eventData: AnalyticsEvent) => {
    // Google Analytics 4 tracking
    if (typeof window !== "undefined" && (window as any).gtag) {
      ;(window as any).gtag("event", eventData.action, {
        event_category: eventData.category,
        event_label: eventData.label,
        value: eventData.value,
      })
    }

    // Console log for development
    console.log("[v0] Analytics Event:", eventData)
  }

  useEffect(() => {
    // Track page view
    trackEvent({
      event: "page_view",
      category: "engagement",
      action: "page_view",
      label: "landing_page",
    })

    // Track scroll depth
    const handleScroll = () => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100,
      )

      if (scrollPercent >= 25 && !sessionStorage.getItem("scroll_25")) {
        sessionStorage.setItem("scroll_25", "true")
        trackEvent({
          event: "scroll",
          category: "engagement",
          action: "scroll_depth",
          label: "25_percent",
          value: 25,
        })
      }

      if (scrollPercent >= 50 && !sessionStorage.getItem("scroll_50")) {
        sessionStorage.setItem("scroll_50", "true")
        trackEvent({
          event: "scroll",
          category: "engagement",
          action: "scroll_depth",
          label: "50_percent",
          value: 50,
        })
      }

      if (scrollPercent >= 75 && !sessionStorage.getItem("scroll_75")) {
        sessionStorage.setItem("scroll_75", "true")
        trackEvent({
          event: "scroll",
          category: "engagement",
          action: "scroll_depth",
          label: "75_percent",
          value: 75,
        })
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Expose trackEvent globally for other components
  useEffect(() => {
    ;(window as any).trackEvent = trackEvent
  }, [])

  return null
}
