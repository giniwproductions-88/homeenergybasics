'use client'

import { useEffect, useLayoutEffect } from 'react'
import { startSheets } from './sheets'

// Runs before the browser paints, so nobody sees every sheet open for a moment.
// React only warns about this on the server, where there is nothing to paint.
const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect

/**
 * Turns the plain page into the fold-out sheet. This covers visitors who arrive
 * through a link on our own site, where the small inline script never runs.
 */
export default function SheetScript({ rootId }: { rootId: string }) {
  useBeforePaint(() => {
    const root = document.getElementById(rootId)
    return root ? startSheets(root) : undefined
  }, [rootId])

  return null
}
