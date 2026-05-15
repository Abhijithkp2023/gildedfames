"use client";

import { useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type GsapSetup = (context: gsap.Context) => void | (() => void);

type UseGsapScopeOptions = {
  dependencies?: unknown[];
};

export function useGsapScope<TElement extends HTMLElement>(
  setup: GsapSetup,
  options: UseGsapScopeOptions = {},
): RefObject<TElement | null> {
  const { dependencies = [] } = options;
  const scopeRef = useRef<TElement>(null);

  useGSAP(
    (context) => {
      const extraCleanup = setup(context);

      ScrollTrigger.refresh();

      const scope = scopeRef.current;
      if (!scope) {
        return extraCleanup;
      }

      const resizeObserver = new ResizeObserver(() => {
        ScrollTrigger.refresh();
      });
      resizeObserver.observe(scope);

      return () => {
        resizeObserver.disconnect();
        if (typeof extraCleanup === "function") {
          extraCleanup();
        }
      };
    },
    {
      scope: scopeRef,
      dependencies,
    },
  );

  return scopeRef;
}
