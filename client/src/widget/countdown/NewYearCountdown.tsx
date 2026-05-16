"use client";

import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Major_Mono_Display } from "next/font/google";
import styles from "./NewYearCountdown.module.css";

gsap.registerPlugin(useGSAP);

const majorMono = Major_Mono_Display({
  subsets: ["latin"],
  weight: "400",
});

export type NewYearCountdownProps = {
  targetDate: Date | string;
  className?: string;
};

type Period = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function formatTargetDate(date: Date): string {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = String(date.getFullYear());
  return `${dd} ${mm} ${yyyy}`;
}

/** hh mm AM/PM — matches spaced dd mm yyyy layout */
function formatTargetTime(date: Date): string {
  const hours24 = date.getHours();
  const hours12 = hours24 % 12 || 12;
  const hh = String(hours12).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  const period = hours24 >= 12 ? "PM" : "AM";
  return `${hh} ${mm} ${period}`;
}

function parseTargetDate(target: Date | string): Date {
  const date = target instanceof Date ? target : new Date(target);
  if (Number.isNaN(date.getTime())) {
    throw new Error("Invalid targetDate");
  }
  return date;
}

function getPeriod(target: Date): Period {
  const dateNow = new Date();
  let totalSeconds = Math.floor((target.getTime() - dateNow.getTime()) / 1000);
  if (totalSeconds < 0) {
    totalSeconds = 0;
  }

  const minutes = Math.floor(totalSeconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  return {
    days,
    hours: hours - days * 24,
    minutes: minutes - days * 24 * 60 - (hours - days * 24) * 60,
    seconds:
      totalSeconds -
      days * 24 * 60 * 60 -
      (hours - days * 24) * 60 * 60 -
      (minutes - days * 24 * 60 - (hours - days * 24) * 60) * 60,
  };
}

function range(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function plural(value: number, property: string) {
  const padded = String(value).length <= 1 ? `0${value}` : String(value);
  return Number(value) > 1
    ? `${padded} ${property}`
    : `${padded} ${property.slice(0, property.length - 1)}`;
}

function animateDateDigits(dateEl: HTMLElement) {
  const timeline = gsap.timeline();
  const digits = dateEl.querySelectorAll<HTMLElement>(`.${styles.digit}`);

  digits.forEach((digit) => {
    gsap.set(digit, {
      top: -(digit.clientHeight * 2),
      opacity: 0,
    });
    timeline.to(digit, {
      top: 0,
      opacity: 1,
      duration: 0.5,
      ease: "bounce.out",
    });
  });

  return timeline;
}

export default function NewYearCountdown({
  targetDate,
  className,
}: NewYearCountdownProps) {
  const target = useMemo(() => parseTargetDate(targetDate), [targetDate]);
  const dateChars = useMemo(
    () => formatTargetDate(target).split(""),
    [target],
  );
  const timeChars = useMemo(
    () => formatTargetTime(target).split(""),
    [target],
  );

  const holderRef = useRef<HTMLDivElement>(null);
  const date1Ref = useRef<HTMLDivElement>(null);
  const date2Ref = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLDivElement>(null);
  const trianglesRef = useRef<HTMLDivElement>(null);
  const daysRef = useRef<HTMLDivElement>(null);
  const hoursRef = useRef<HTMLDivElement>(null);
  const minutesRef = useRef<HTMLDivElement>(null);
  const secondsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frameId = 0;

    const render = () => {
      const period = getPeriod(target);

      if (daysRef.current) {
        daysRef.current.textContent = plural(period.days, "days");
      }
      if (hoursRef.current) {
        hoursRef.current.textContent = plural(period.hours, "hours");
      }
      if (minutesRef.current) {
        minutesRef.current.textContent = plural(period.minutes, "minutes");
      }
      if (secondsRef.current) {
        secondsRef.current.textContent = plural(period.seconds, "seconds");
      }

      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [target]);

  useGSAP(
    () => {
      const date1 = date1Ref.current;
      const date2 = date2Ref.current;
      const timeEl = timeRef.current;
      const triangles = trianglesRef.current;
      const days = daysRef.current;
      const hours = hoursRef.current;
      const minutes = minutesRef.current;
      const seconds = secondsRef.current;

      if (
        !date1 ||
        !date2 ||
        !timeEl ||
        !triangles ||
        !days ||
        !hours ||
        !minutes ||
        !seconds
      ) {
        return;
      }

      animateDateDigits(date1);
      animateDateDigits(date2);
      animateDateDigits(timeEl);

      const fullTimeline = gsap.timeline();
      const triangleStorage: HTMLDivElement[] = [];

      for (let i = 0; i < 50; i += 1) {
        const timeline = gsap.timeline({ repeat: -1 });
        const triangle = document.createElement("div");
        triangle.className = styles.triangle;
        triangle.style.top = "-50px";
        triangles.appendChild(triangle);

        const time = range(0, 100) / 100;
        const duration = 1;
        const direction = range(1, 2) === 1 ? -1 : 1;

        timeline
          .set(triangle, { scale: range(10, 20) / 10 }, time)
          .to(triangle, { opacity: 1, duration: duration * 0.5 }, time)
          .to(
            triangle,
            {
              top: "200%",
              rotationZ: range(180, 360) * direction,
              rotationX: range(180, 360) * direction,
              duration,
            },
            time,
          )
          .to(
            triangle,
            { opacity: 0, duration: duration * 0.5 },
            time + duration * 0.5,
          );

        fullTimeline.add(timeline, 0);
        triangleStorage.push(triangle);
      }

      let previousWidth = 0;
      let resizeTimeout: ReturnType<typeof setTimeout> | undefined;

      const checkWidth = () => {
        if (Math.abs(previousWidth - date1.clientWidth) > 1) {
          for (let i = 0; i < triangleStorage.length; i += 1) {
            triangleStorage[i].style.left = `${-5 + range(0, date1.clientWidth)}px`;
          }
          previousWidth = date1.clientWidth;
        }
        resizeTimeout = setTimeout(checkWidth, 100);
      };

      checkWidth();

      const master = gsap
        .timeline()
        .to(timeEl, { top: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, 1.25)
        .to(days, { top: 0, opacity: 1, duration: 0.5 }, 1.75)
        .to(hours, { top: 0, opacity: 1, duration: 0.5 }, 2)
        .to(minutes, { top: 0, opacity: 1, duration: 0.5 }, 2.25)
        .to(seconds, { top: 0, opacity: 1, duration: 0.5 }, 2.5)
        .set(triangles, { opacity: 1 }, 3.5)
        .add(fullTimeline, 3.5);

      return () => {
        if (resizeTimeout) {
          clearTimeout(resizeTimeout);
        }
        master.kill();
        fullTimeline.kill();
        triangles.replaceChildren();
      };
    },
    {
      scope: holderRef,
      dependencies: [target],
    },
  );

  return (
    <div
      ref={holderRef}
      className={[styles.holder, className].filter(Boolean).join(" ")}
    >
      <div
        className={`${styles.newYear} ${majorMono.className}`}
        aria-label={`Wedding on ${formatTargetDate(target)} at ${formatTargetTime(target)}`}
      >
        <div ref={date1Ref} className={`${styles.targetDate} ${styles.targetDate1}`}>
          {dateChars.map((char, index) => (
            <div key={`d1-${index}`} className={styles.digit}>
              {char === " " ? "\u00a0" : char}
            </div>
          ))}
          <div ref={trianglesRef} className={styles.triangles} aria-hidden />
        </div>

        <div ref={date2Ref} className={`${styles.targetDate} ${styles.targetDate2}`}>
          {dateChars.map((char, index) => (
            <div key={`d2-${index}`} className={styles.digit}>
              {char === " " ? "\u00a0" : char}
            </div>
          ))}
        </div>

        <div ref={timeRef} className={styles.targetTime}>
          {timeChars.map((char, index) => (
            <div key={`t-${index}`} className={styles.digit}>
              {char === " " ? " " : char}
            </div>
          ))}
        </div>

        <div className={styles.controls}>
          <div ref={daysRef} className={styles.control} />
          <div ref={hoursRef} className={styles.control} />
          <div ref={minutesRef} className={styles.control} />
          <div ref={secondsRef} className={styles.control} />
        </div>
      </div>
    </div>
  );
}
