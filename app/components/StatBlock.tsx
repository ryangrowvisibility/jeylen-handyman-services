"use client";

import { useEffect, useRef, useState } from "react";

interface Stat {
  value: string;
  label: string;
  prefix?: string;
  suffix?: string;
}

function AnimatedStat({ stat, inView }: { stat: Stat; inView: boolean }) {
  const [display, setDisplay] = useState("0");
  const numericValue = parseFloat(stat.value.replace(/[^0-9.]/g, ""));

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    const frame = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * numericValue;
      setDisplay(
        stat.value.includes(".")
          ? current.toFixed(1)
          : Math.floor(current).toString()
      );
      if (progress < 1) requestAnimationFrame(frame);
      else setDisplay(stat.value.replace(/[^0-9.]/g, ""));
    };
    requestAnimationFrame(frame);
  }, [inView, numericValue, stat.value]);

  return (
    <div className="text-center px-8 py-6">
      <div className="text-4xl md:text-5xl font-bold leading-none mb-2" style={{ fontFamily: "var(--font-zilla)", color: "var(--accent)" }}>
        {stat.prefix}{display}{stat.suffix}
      </div>
      <div className="text-sm uppercase tracking-widest" style={{ color: "var(--text-muted)", fontFamily: "var(--font-dmsans)" }}>
        {stat.label}
      </div>
    </div>
  );
}

export default function StatBlock() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const stats: Stat[] = [
    { value: "4.9", label: "Google Rating", suffix: "★" },
    { value: "33", label: "Verified Reviews" },
    { value: "7", label: "Days a Week Available" },
  ];

  return (
    <div ref={ref} className="flex flex-wrap justify-center divide-x" style={{ borderColor: "var(--border)" }}>
      {stats.map((stat, i) => (
        <div key={i} style={i > 0 ? { borderLeft: `1px solid var(--border)` } : {}}>
          <AnimatedStat stat={stat} inView={inView} />
        </div>
      ))}
    </div>
  );
}
