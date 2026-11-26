"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number };
type Branch = { start: Point; fork: Point; end: Point; tier: number; tip: boolean };
const origin = { x: 350, y: 320 };

function polar(angle: number, radius: number): Point {
  return {
    x: origin.x + 1.12 * radius * Math.sin(angle),
    y: origin.y - radius * Math.cos(angle),
  };
}

// Allocate each clade its own sector so sister lineages stay together.
function makeTree() {
  const branches: Branch[] = [];
  let seed = 71;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  function grow(start: Point, parentAngle: number, radius: number, low: number, high: number, leaves: number) {
    const angle = low + (high - low) * (0.4 + 0.2 * random());
    const crown = 247 + 13 * Math.cos(4 * angle) + 9 * Math.sin(7 * angle);
    const tip = leaves === 1;
    const length = tip ? crown + 17 * random() : radius + (crown - radius) * (0.23 + 0.22 * random());
    const end = polar(angle, length);
    const fork = polar(parentAngle + (angle - parentAngle) * 0.23, radius + (length - radius) * 0.58);
    const tier = leaves > 28 ? 0 : leaves > 8 ? 1 : leaves > 2 ? 2 : 3;
    branches.push({ start, fork, end, tier, tip });
    if (tip) return;

    const left = Math.max(1, Math.min(leaves - 1, Math.round(leaves * (0.31 + 0.38 * random()))));
    const split = low + (high - low) * left / leaves;
    grow(end, angle, length, low, split, left);
    grow(end, angle, length, split, high, leaves - left);
  }

  const stem = polar(-0.08, 39);
  branches.push({ start: origin, fork: polar(0.03, 21), end: stem, tier: 0, tip: false });
  grow(stem, -0.08, 39, -1.44, -0.11, 55);
  grow(stem, -0.08, 39, -0.11, 1.36, 64);
  return branches;
}

const branches = makeTree();
const weights = [2.4, 1.7, 1.2, 0.95];
const inks = ["#29473d", "#365748", "#476a55", "#648069"];
const neutral = { x: 350, y: 150 };

function geometry(time: number, lens: Point, strength: number) {
  function position(point: Point) {
    const height = (origin.y - point.y) / 280;
    const dx = point.x - lens.x;
    const dy = point.y - lens.y;
    const pressure = strength * Math.exp(-(dx * dx + dy * dy) / 6700) * Math.min(1, height * 3);
    const x = point.x + height * (5 * Math.sin(time + point.y / 110) + 2 * Math.sin(time * 0.6 + point.x / 75)) + dx * pressure;
    const y = point.y + height * 2.2 * Math.sin(time * 0.7 + point.x / 90) + dy * pressure;
    return x.toFixed(2) + " " + y.toFixed(2);
  }

  const paths = ["", "", "", ""];
  let seeds = "";
  for (const branch of branches) {
    const end = position(branch.end);
    paths[branch.tier] += 'M' + position(branch.start) + 'Q' + position(branch.fork) + ' ' + end;
    if (branch.tip) seeds += 'M' + end + 'm-1.65 0a1.65 1.65 0 1 0 3.3 0a1.65 1.65 0 1 0 -3.3 0';
  }
  return [...paths, seeds];
}

const still = geometry(0, neutral, 0);

export default function LineageTree() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const paths = svg.querySelectorAll("path");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let target = neutral;
    let lens = neutral;
    let strength = 0;
    let active = false;
    let visible = false;
    let frame = 0;
    let previous = 0;
    let time = 0;

    function draw(now: number) {
      frame = 0;
      const dt = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      if (!motion.matches) time += dt * 0.48;
      const blend = motion.matches ? 1 : 1 - Math.exp(-dt * 12);
      lens = { x: lens.x + (target.x - lens.x) * blend, y: lens.y + (target.y - lens.y) * blend };
      strength += ((active ? 1.18 : 0) - strength) * blend;
      geometry(time, lens, strength).forEach((d, i) => paths[i].setAttribute("d", d));
      if (!motion.matches) schedule();
    }
    function schedule() {
      if (visible && !document.hidden && !frame) frame = requestAnimationFrame(draw);
    }
    function move(event: PointerEvent) {
      const matrix = svg?.getScreenCTM();
      if (!matrix) return;
      target = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
      if (!active) lens = target;
      active = true;
      schedule();
    }
    function release() {
      active = false;
      schedule();
    }
    function endTouch(event: PointerEvent) {
      if (event.pointerType !== "mouse") release();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(svg);
    svg.addEventListener("pointermove", move);
    svg.addEventListener("pointerdown", move);
    svg.addEventListener("pointerleave", release);
    svg.addEventListener("pointercancel", release);
    svg.addEventListener("pointerup", endTouch);
    document.addEventListener("visibilitychange", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      svg.removeEventListener("pointermove", move);
      svg.removeEventListener("pointerdown", move);
      svg.removeEventListener("pointerleave", release);
      svg.removeEventListener("pointercancel", release);
      svg.removeEventListener("pointerup", endTouch);
      document.removeEventListener("visibilitychange", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <figure className="lineage-figure">
      <svg ref={svgRef} viewBox="0 0 700 345" role="img" aria-label="An illustrated evolutionary tree. Its branches spread around your pointer.">
        {weights.map((width, i) => (
          <path key={width} d={still[i]} fill="none" stroke={inks[i]} strokeWidth={width} strokeLinecap="round" />
        ))}
        <path d={still[4]} fill="#b47943" />
        <circle cx={origin.x} cy={origin.y} r="3.5" fill="#29473d" />
      </svg>
    </figure>
  );
}
