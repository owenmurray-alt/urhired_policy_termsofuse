'use client'

import posthog from 'posthog-js'
import { PostHogProvider as PostHogReactProvider } from 'posthog-js/react'
import { useEffect } from 'react'
import { CONSENT_CHANGE_EVENT, readConsent } from '@/components/cookie-consent'

const POSTHOG_TOKEN = 'phc_Cpk7k8WCkdngpnBTAinj77ZvTqm7sD5Wt9hniLq7Tkgu'

// Nothing is stored on the visitor's device unless they chose "Accept all" in the cookie banner.
function persistenceForConsent() {
  return readConsent()?.value === 'all' ? 'localStorage+cookie' : 'memory'
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (!posthog.__loaded) {
      posthog.init(POSTHOG_TOKEN, {
        api_host: 'https://eu.i.posthog.com',
        ui_host: 'https://eu.posthog.com',
        // 'history_change' captures the first pageview and every App Router navigation.
        capture_pageview: 'history_change',
        capture_pageleave: true,
        persistence: persistenceForConsent(),
      })
    }

    const applyConsent = () => posthog.set_config({ persistence: persistenceForConsent() })
    window.addEventListener(CONSENT_CHANGE_EVENT, applyConsent)
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, applyConsent)
  }, [])

  return <PostHogReactProvider client={posthog}>{children}</PostHogReactProvider>
}
