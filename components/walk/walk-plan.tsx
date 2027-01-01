/**
 * Mini plan of the hall shown on the 3D walk.
 * The gold dot is moved by the walk loop as the camera travels.
 */

import type { RefObject } from "react"

/**
 * Simplified block plan. The circle ref is updated from the animation loop, not from React state.
 */
export function WalkPlan({ dot }: { dot: RefObject<SVGCircleElement | null> }) {
  return (
    <svg className="walk-map" viewBox="0 0 100 100" role="img" aria-label="Plan of the hall with your position">
      <rect x="31" y="24" width="38" height="9" rx="1.5" />
      <rect x="22" y="34" width="9" height="31" rx="1.5" />
      <rect x="69" y="34" width="9" height="31" rx="1.5" />
      <rect x="31" y="64" width="13" height="9" rx="1.5" />
      <rect x="56" y="64" width="13" height="9" rx="1.5" />
      <circle ref={dot} cx="50" cy="96" r="2.6" />
    </svg>
  )
}
