import { useEffect } from "react";
import { useRouter, useRouterState } from "@tanstack/react-router";
import Lenis from "lenis";

/**
 * Eased wheel scrolling for mouse and trackpad users.
 *
 * - Touch devices keep their native momentum scrolling (Lenis leaves touch alone by default).
 * - Visitors who ask for reduced motion get plain native scrolling.
 * - The admin portal is skipped: it has its own scrolling panels and gains nothing from easing.
 * - Around page changes the easing is paused, so the router can place the new page
 *   (top of page, or the remembered position on Back) without a fight.
 */
export function SmoothScroll() {
  const router = useRouter();
  const isAdmin = useRouterState({ select: (s) => s.location.pathname.startsWith("/admin") });

  useEffect(() => {
    if (isAdmin) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      wheelMultiplier: 1,
      anchors: true,
    });

    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    const offBefore = router.subscribe("onBeforeNavigate", () => lenis.stop());
    const offResolved = router.subscribe("onResolved", () => {
      // Wait a frame so the router's own scroll placement lands first, then resume from there.
      requestAnimationFrame(() => {
        lenis.resize();
        lenis.start();
      });
    });

    return () => {
      offBefore();
      offResolved();
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [router, isAdmin]);

  return null;
}
