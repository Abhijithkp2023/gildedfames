"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGsapScope } from "@/hooks";
import styles from "./HorizontalScroll.module.css";

gsap.registerPlugin(ScrollTrigger);

const images = [
  {
    alt: "Elegant wedding portrait with warm tones",
    src: "https://images.pexels.com/photos/5207262/pexels-photo-5207262.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=1200",
  },
  {
    alt: "Luxury wedding decor and celebration details",
    src: "https://images.pexels.com/photos/3371358/pexels-photo-3371358.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=1200",
  },
  {
    alt: "Romantic wedding couple celebration",
    src: "https://images.pexels.com/photos/3618545/pexels-photo-3618545.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=1200",
  },
];

export default function HorizontalScroll() {
  const sectionRef = useGsapScope<HTMLElement>((context) => {
    const select = context.selector as <T extends Element>(selector: string) => T[];
    const pinSection = select<HTMLElement>("[data-horizontal-pin]")[0];
    const pinWrap = select<HTMLElement>("[data-horizontal-track]")[0];

    if (!pinSection || !pinWrap) {
      return;
    }

    const getScrollDistance = () => Math.max(0, pinWrap.scrollWidth - window.innerWidth);

    gsap.to(pinWrap, {
      x: () => -getScrollDistance(),
      ease: "none",
      scrollTrigger: {
        trigger: pinSection,
        start: "top top",
        end: () => `+=${getScrollDistance()}`,
        pin: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });
  });

  return (
    <section ref={sectionRef} className="overflow-hidden bg-main-bg text-text" data-horizontal-root id="horizontal-story">
      <div className="grid min-h-screen place-items-center px-[10vw] py-16">
        <div className="max-w-5xl">
          <h2 className="text-[clamp(3.4rem,10vw,8rem)] font-black leading-[0.9] tracking-[-0.08em]">
            <span className="block">Horizontal</span>
            <span className="block text-accent">scroll</span>
            <span className="block">section</span>
          </h2>
          <div className="mt-8 max-w-sm text-lg leading-8 text-[color-mix(in_srgb,var(--text)_68%,transparent)]">
            A simple pinned gallery moment powered by GSAP ScrollTrigger.
          </div>
        </div>
      </div>

      <section className={styles.pinSection} data-horizontal-pin>
        <div className={styles.pinWrap} data-horizontal-track>
          <div className={`${styles.panel} ${styles.copyPanel}`}>
            <h3 className="text-[clamp(2rem,4vw,4rem)] font-semibold leading-tight tracking-tighter">
              Premium celebration frames that unfold sideways as you scroll.
            </h3>
          </div>

          {images.map((image) => (
            <div className={styles.panel} key={image.src}>
              <div
                aria-label={image.alt}
                className={styles.imageCard}
                role="img"
                style={{ backgroundImage: `url("${image.src}")` }}
              />
            </div>
          ))}
        </div>
      </section>

      <div className="grid min-h-screen place-items-center gap-10 bg-section-alternate px-[10vw] py-16 md:grid-cols-2">
        <div
          aria-label="Wedding celebration detail"
          className="h-[min(72vh,560px)] w-full max-w-md rounded-4xl border border-border bg-cover bg-center shadow-2xl shadow-(--accent)/20"
          role="img"
          style={{
            backgroundImage:
              'url("https://images.pexels.com/photos/4791474/pexels-photo-4791474.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=900")',
          }}
        />
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.28em] text-accent">Made for stories</span>
          <h3 className="mt-5 text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-none tracking-[-0.07em]">
            Scroll-led moments with a refined finish.
          </h3>
        </div>
      </div>
    </section>
  );
}
