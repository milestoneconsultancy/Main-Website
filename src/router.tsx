import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // A new page opens at the top straight away instead of visibly scrolling up
    // (the site-wide smooth scrolling is meant for in-page links only).
    scrollRestorationBehavior: "instant",
    // Start loading a page's code and data as soon as the pointer rests on its link,
    // so the click itself feels instant.
    defaultPreload: "intent",
    defaultPreloadDelay: 60,
    defaultPreloadStaleTime: 30_000,
    // Cross-fade between pages (browsers without View Transitions just switch instantly).
    defaultViewTransition: true,
  });

  return router;
};
