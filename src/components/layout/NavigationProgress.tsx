import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";

/**
 * Thin progress bar at the very top of the window while a page is loading.
 * It waits a moment before appearing, so instant navigations show nothing at all.
 */
export function NavigationProgress() {
  const isPending = useRouterState({ select: (s) => s.status === "pending" });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isPending) {
      setVisible(false);
      return;
    }
    const timer = setTimeout(() => setVisible(true), 120);
    return () => clearTimeout(timer);
  }, [isPending]);

  return (
    <div
      className="nav-progress"
      data-active={visible ? "true" : "false"}
      role="progressbar"
      aria-label="Loading page"
      aria-hidden={!visible}
    />
  );
}
