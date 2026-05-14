"use client";

import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

type GsapSetup = (context: gsap.Context) => void | (() => void);

type UseGsapViewportCleanupOptions = {
  dependencies?: unknown[];
  root?: Element | Document | null;
  rootMargin?: string;
  threshold?: number | number[];
  revertOnUpdate?: boolean;
};

export function useGsapViewportCleanup<TElement extends HTMLElement>(
  setup: GsapSetup,
  options: UseGsapViewportCleanupOptions = {},
): RefObject<TElement | null> {
  const {
    dependencies = [],
    root = null,
    rootMargin = "0px",
    threshold = 0,
    revertOnUpdate = true,
  } = options;

  const scopeRef = useRef<TElement>(null);
  const cleanupRef = useRef<(() => void) | null>(null);
  const hasEnteredViewportRef = useRef(false);
  const thresholdKey = Array.isArray(threshold) ? threshold.join(",") : String(threshold);

  const { context } = useGSAP(
    (gsapContext) => {
      const cleanup = setup(gsapContext);
      cleanupRef.current = typeof cleanup === "function" ? cleanup : null;

      return () => {
        cleanupRef.current?.();
        cleanupRef.current = null;
      };
    },
    {
      dependencies,
      revertOnUpdate,
      scope: scopeRef,
    },
  );

  useEffect(() => {
    const scope = scopeRef.current;

    if (!scope) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) {
          return;
        }

        if (entry.isIntersecting) {
          hasEnteredViewportRef.current = true;
          return;
        }

        if (!hasEnteredViewportRef.current) {
          return;
        }

        cleanupRef.current?.();
        cleanupRef.current = null;
        context.revert();
        observer.disconnect();
      },
      {
        root,
        rootMargin,
        threshold,
      },
    );

    observer.observe(scope);

    return () => {
      observer.disconnect();
    };
  }, [context, root, rootMargin, threshold, thresholdKey]);

  return scopeRef;
}
