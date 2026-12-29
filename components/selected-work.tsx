"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CountUp } from "@/components/count-up";

export type SelectedProject = {
  title: string;
  summary: string;
  href: string;
  image: string;
  metric: {
    value: number;
    decimals?: number;
    prefix?: string;
    suffix?: string;
    label: string;
  };
};

// On a mouse, a screenshot follows the pointer while a row is hovered.
// On touch, with reduced motion, or with the keyboard, rows work as plain links.
export function SelectedWork({ items }: { items: SelectedProject[] }) {
  const [active, setActive] = useState<number | null>(null);
  const [enabled, setEnabled] = useState(false);
  const preview = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !calm.matches);
    update();
    fine.addEventListener("change", update);
    calm.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      calm.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const loop = () => {
      const c = current.current;
      const t = target.current;
      c.x += (t.x - c.x) * 0.16;
      c.y += (t.y - c.y) * 0.16;
      if (preview.current) {
        preview.current.style.transform = `translate3d(${c.x}px, ${c.y}px, 0)`;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [enabled]);

  const move = (e: React.MouseEvent) => {
    // Offset so the image sits to the right of and below the cursor.
    const x = Math.min(e.clientX + 28, window.innerWidth - 340);
    const y = Math.min(e.clientY + 20, window.innerHeight - 250);
    if (active === null) current.current = { x, y };
    target.current = { x, y };
  };

  return (
    <>
      <ul onMouseLeave={() => setActive(null)}>
        {items.map((p, i) => (
          <li key={p.title} className="border-b border-border">
            <Link
              href={p.href}
              onMouseEnter={() => enabled && setActive(i)}
              onMouseMove={enabled ? move : undefined}
              className="group grid sm:grid-cols-[1fr_auto] gap-x-10 gap-y-3 py-8 hover:bg-secondary/60 -mx-3 px-3"
            >
              <div>
                <h3 className="text-3xl font-semibold tracking-tight group-hover:text-primary">
                  {p.title}
                </h3>
                <p className="mt-2 font-serif text-lg leading-[1.6] text-muted-foreground max-w-[40rem]">
                  {p.summary}
                </p>
              </div>
              <div className="sm:text-right sm:self-center">
                <div className="text-3xl font-semibold">
                  <CountUp
                    value={p.metric.value}
                    decimals={p.metric.decimals}
                    prefix={p.metric.prefix}
                    suffix={p.metric.suffix}
                  />
                </div>
                <div className="text-sm text-muted-foreground">
                  {p.metric.label}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {enabled && (
        <div
          ref={preview}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-40 w-[20rem]"
          style={{ transform: "translate3d(-999px,-999px,0)" }}
        >
          <div
            className="border border-border bg-card shadow-sm transition-opacity duration-150"
            style={{ opacity: active === null ? 0 : 1 }}
          >
            {items.map((p, i) => (
              <img
                key={p.image}
                src={p.image}
                alt=""
                className="aspect-[4/3] w-full object-cover object-top"
                style={{ display: i === active ? "block" : "none" }}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
