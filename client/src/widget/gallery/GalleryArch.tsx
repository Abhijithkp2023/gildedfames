"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGsapViewportCleanup } from "@/hooks";
import styles from "./GalleryArch.module.css";

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  {
    image:
      "https://ik.imagekit.io/kg2nszxjp/GSAP%20pinned%20image%20mask%20reveal%20on%20scroll/cu8978xjlsjjpjk52ta0.webp",
    alt: "Green architecture with vertical gardens",
  },
  {
    image:
      "https://ik.imagekit.io/kg2nszxjp/GSAP%20pinned%20image%20mask%20reveal%20on%20scroll/trh7c8ufv1dqfrofdytd.webp",
    alt: "Blue futuristic urban architecture",
  },
  {
    image:
      "https://ik.imagekit.io/kg2nszxjp/GSAP%20pinned%20image%20mask%20reveal%20on%20scroll/aw6qwur0pggp5r03whjq.webp",
    alt: "Pink fluid desert architecture",
  },
  {
    image:
      "https://ik.imagekit.io/kg2nszxjp/GSAP%20pinned%20image%20mask%20reveal%20on%20scroll/sqwn8u84zd1besgl0zpd.webp",
    alt: "Orange Martian arch structures",
  },
];

const backgroundColors = ["#f9ffe7", "#edf9ff", "#ffecf2", "#ffe8db"];

export default function GalleryArch() {
  const sectionRef = useGsapViewportCleanup<HTMLElement>(
    () => {
      const images = gsap.utils.toArray<HTMLElement>("[data-gallery-image]");

      if (!images.length) {
        return;
      }

      gsap.set(images, {
        backgroundPosition: "50% 0%",
        clipPath: "inset(0% 0% 0% 0%)",
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: "[data-gallery-images]",
          start: "center center",
          end: () => `+=${window.innerHeight * (images.length - 1)}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      images.forEach((image, index) => {
        const nextImage = images[index + 1];

        if (!nextImage) {
          return;
        }

        timeline
          .to(
            "[data-gallery-bg]",
            {
              backgroundColor: backgroundColors[index + 1],
              duration: 1.4,
              ease: "power2.inOut",
            },
            index,
          )
          .to(
            image,
            {
              backgroundPosition: "50% 60%",
              clipPath: "inset(0% 0% 100% 0%)",
              duration: 1.4,
              ease: "none",
            },
            index,
          )
          .to(
            nextImage,
            {
              backgroundPosition: "50% 40%",
              duration: 1.4,
              ease: "none",
            },
            index,
          );
      });

      return () => {
        ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.trigger?.closest("[data-gallery-track]")) {
            trigger.kill();
          }
        });
      };
    },
    { rootMargin: "180px 0px 180px 0px" },
  );

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-20" id="work">
      <div className="absolute inset-0 bg-[#f9ffe7]" data-gallery-bg />

      <div className="wrap relative z-10" data-gallery-track>
        <div className={styles.imageColumn} data-gallery-images>
          {galleryItems.map((item, index) => (
            <div
              className={`${styles.imageCard} shadow-2xl shadow-neutral-950/25`}
              data-gallery-card
              key={item.image}
              style={{ zIndex: galleryItems.length - index }}
            >
              <div
                aria-label={item.alt}
                className={styles.image}
                data-gallery-image
                role="img"
                style={{ backgroundImage: `url("${item.image}")` }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
