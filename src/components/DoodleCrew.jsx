import React, { useState, useEffect, useLayoutEffect, useRef, useMemo, useId } from 'react';
import { jsx, jsxs, Fragment } from 'react/jsx-runtime';
import './DoodleCrew.css';

const o = { jsx, jsxs, Fragment };
const c = (fn) => fn;
const st = React;
const Nd = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// Math & Utility Helpers
const il = (m) => {
  const D = Math.sin(m * 127.1 + 311.7) * 43758.5453;
  return D - Math.floor(D);
};

const hc = (m, minVal, maxVal) => Math.max(minVal, Math.min(maxVal, m));

const dh = (m, D, B) => {
  const v = [], H = [];
  let U = 0;
  const Q = (Number.isFinite(D) ? D : 0) * B;
  for (let $ = 0; $ < m.length; $++) {
    const O = Number.isFinite(m[$]) && m[$] > 0 ? m[$] : 0;
    v.push(U);
    H.push(O);
    U += O + ($ < m.length - 1 ? Q : 0);
  }
  return { x: v, w: H, width: Math.max(0, U) };
};

const hh = (seat, x, w, cap, offset, scale) => {
  const Q = x + w * (0.5 + (Number.isFinite(offset) ? offset : 0));
  return seat === 'top'
    ? { x: Q, y: -cap }
    : seat === 'behind'
      ? { x: Q, y: -cap + 30 * scale }
      : { x: Q, y: 0 };
};

const mh = (eyeX, eyeY, targetX, targetY, maxPupil, radius) => {
  const dx = targetX - eyeX;
  const dy = targetY - eyeY;
  const dist = Math.hypot(dx, dy);
  if (!Number.isFinite(dist) || dist < 1e-6 || maxPupil <= 0) return { x: 0, y: 0 };
  const S = (maxPupil * Math.min(1, dist / Math.max(1e-6, radius))) / dist;
  return { x: dx * S, y: dy * S };
};

const yh = (floater, dt, time, w, h, targetX, targetY, radius, rand) => {
  const S = hc(Number.isFinite(dt) ? dt : 0, 0, 0.05);
  const Y = 40;
  if (floater.pop > 0) {
    floater.pop -= S;
    if (floater.pop <= 0) {
      floater.pop = 0;
      floater.x = rand() * w;
      floater.y = -Y;
      floater.vx = 0;
      floater.vy = floater.fall;
    }
    return floater;
  }
  const ot = Math.sin(time * 0.7 + floater.phase) * 14;
  if (Number.isFinite(targetX) && Number.isFinite(targetY) && radius > 0) {
    const Et = floater.x - targetX;
    const Ot = floater.y - targetY;
    const St = Math.hypot(Et, Ot);
    if (St < radius && St > 0.01) {
      const Nt = (1 - St / radius) * (1 - St / radius) * 2400;
      floater.vx += (Et / St) * Nt * S;
      floater.vy += (Ot / St) * Nt * S;
      floater.vr += (Et > 0 ? 1 : -1) * Nt * 0.004 * S;
    }
  }
  const ct = Math.min(1, S * 2.4);
  floater.vx += (ot - floater.vx) * ct;
  floater.vy += (floater.fall - floater.vy) * ct;
  floater.vr += (Math.sin(floater.phase * 3) * 18 - floater.vr) * Math.min(1, S * 0.8);
  floater.x += floater.vx * S;
  floater.y += floater.vy * S;
  floater.rot = (floater.rot + floater.vr * S) % 360;
  if (floater.y > h + Y) {
    floater.y = -Y;
    floater.x = rand() * w;
  } else if (floater.y < -Y * 3) {
    floater.y = h + Y;
  }
  if (floater.x < -Y) floater.x = w + Y;
  else if (floater.x > w + Y) floater.x = -Y;
  return floater;
};

const vh = (m, D, B, v) => {
  const H = Math.max(0, Math.floor(m) || 0),
    U = Math.max(0, Math.floor(D) || 0),
    Q = Math.max(0, Math.floor(B) || 0),
    $ = Math.max(0, Math.floor(v) || 0),
    letterFn = (Kt) => 160 + Kt * 80,
    crewStart = letterFn(Math.max(0, H - 1)) + 420,
    memberFn = (Kt) => crewStart + Kt * 130,
    doodles = crewStart + Math.max(0, U - 1) * 130 * 0.5,
    ct = crewStart + 260,
    wordFn = (Kt) => ct + Kt * 45,
    Ot = wordFn(Q) + 120,
    actionFn = (Kt) => Ot + Kt * 110,
    total = Math.max(
      memberFn(Math.max(0, U - 1)) + 720,
      actionFn(Math.max(0, $ - 1)) + 600,
      letterFn(Math.max(0, H - 1)) + 560
    );
  return {
    ground: 60,
    letter: letterFn,
    crewStart,
    member: memberFn,
    doodles,
    word: wordFn,
    action: actionFn,
    total,
  };
};

const ya = {
  flame: "#ff7a1a",
  flameCore: "#ffd23f",
  gold: "#ffd23f",
  heart: "#ff5c7a",
  bread: "#f2c48d",
  leaf: "#5fb247",
  sparkle: "#5967A8",
};

const Sh = {
    yeti: {
      k: 1,
      box: { l: -72, r: 60, t: -140, b: 6 },
      seat: "front",
      eyes: [
        { x: -15, y: -86, r: 8, pupil: 3.6, max: 3.6 },
        { x: 13, y: -88, r: 8, pupil: 3.6, max: 3.6 },
      ],
      body: c(
        (m) =>
          o.jsxs(o.Fragment, {
            children: [
              o.jsx("ellipse", {
                className: "dcf-shadow",
                cx: "0",
                cy: "2",
                rx: "54",
                ry: "5",
              }),
              o.jsx("path", {
                d: "M-40 -92 C-62 -92 -70 -76 -68 -56 L-66 -30 C-64 -18 -54 -16 -44 -20 Z",
              }),
              o.jsx("path", {
                d: "M-40 -92 C-62 -92 -70 -76 -68 -56 L-66 -30 C-64 -18 -54 -16 -44 -20 Z",
                fill: m,
                stroke: "none",
              }),
              o.jsx("path", {
                className: "n",
                d: "M-67 -64 C-58 -59 -50 -59 -43 -64",
              }),
              o.jsx("path", {
                d: "M-30 -104 C-40 -112 -44 -124 -40 -138 C-32 -129 -22 -122 -13 -114 Z",
              }),
              o.jsx("path", {
                d: "M18 -114 C26 -124 36 -130 47 -133 C45 -120 41 -110 32 -101 Z",
              }),
              o.jsx("path", {
                className: "n",
                d: "M-38 -124 L-28 -119 M39 -125 L33 -116",
              }),
              o.jsx("path", {
                d: "M-44 -2 C-54 -28 -54 -66 -42 -90 C-32 -110 -14 -118 2 -118 C22 -118 40 -108 48 -88 C58 -64 58 -28 48 -2 C30 4 -26 4 -44 -2 Z",
              }),
              o.jsx("path", {
                d: "M40 -96 C54 -66 54 -30 46 -4 C40 -2 34 -1 30 0 C40 -30 42 -64 33 -101 Z",
                fill: m,
                stroke: "none",
              }),
              o.jsx("path", {
                className: "n",
                d: "M-7 -117 C-5 -126 1 -128 3 -120 C5 -127 11 -126 11 -116",
              }),
              o.jsx("path", {
                className: "n thin",
                d: "M-14 -24 l-3 4 M8 -40 l3 4 M14 -46 l3 3 M20 -30 l3 3",
              }),
              o.jsx("path", {
                className: "n",
                d: "M-48 -62 C-22 -50 10 -32 49 -26 M-50 -52 C-24 -40 8 -22 49 -16",
              }),
              o.jsx("rect", {
                x: "-12",
                y: "-46",
                width: "15",
                height: "13",
                rx: "2.5",
                transform: "rotate(26 -4.5 -39.5)",
              }),
              o.jsx("path", {
                d: "M-46 -60 C-62 -50 -63 -29 -51 -19 C-45 -15 -38 -19 -40 -28 C-43 -36 -40 -46 -36 -52",
              }),
              o.jsx("path", {
                d: "M46 -58 C61 -46 61 -26 51 -18 C45 -14 38 -18 40 -26 C43 -34 41 -44 37 -50",
              }),
              o.jsx("path", {
                d: "M-37 -2 C-41 -14 -23 -19 -16 -7 C-14 0 -26 4 -37 -2 Z",
              }),
              o.jsx("path", {
                d: "M37 -2 C41 -14 23 -19 16 -7 C14 0 26 4 37 -2 Z",
              }),
              o.jsx("path", {
                className: "n thin",
                d: "M-30 -4 l1 -4 M-24 -3 l1 -4 M30 -4 l-1 -4 M24 -3 l-1 -4",
              }),
              o.jsx("path", {
                className: "n",
                d: "M-23 -98 L-9 -96 M6 -98 L20 -100",
              }),
              o.jsx("path", {
                className: "n",
                d: "M-12 -70 C-6 -64 6 -64 12 -71",
              }),
              o.jsx("path", { d: "M3 -66.5 L5.5 -60 L8 -67.5 Z" }),
            ],
          }),
        "body",
      ),
    },
    kid: {
      k: 1.28,
      box: { l: -30, r: 30, t: -88, b: 42 },
      seat: "top",
      eyes: [
        { x: -6, y: -58, r: 0, pupil: 2.5, max: 1.8 },
        { x: 6.5, y: -58, r: 0, pupil: 2.5, max: 1.8 },
      ],
      body: c(
        (m) =>
          o.jsxs(o.Fragment, {
            children: [
              o.jsx("path", {
                d: "M-15 -6 L-3 -6 C-3 8 -5 20 -6 30 L-15 30 C-15 18 -16 6 -15 -6 Z",
              }),
              o.jsx("path", {
                d: "M3 -6 L15 -6 C17 6 19 16 22 27 L12 30 C10 18 6 6 3 -6 Z",
              }),
              o.jsx("path", {
                d: "M3 -6 L15 -6 C17 6 19 16 22 27 L12 30 C10 18 6 6 3 -6 Z",
                fill: m,
                stroke: "none",
              }),
              o.jsx("path", {
                className: "k",
                d: "M-17 30 C-20 34 -20 40 -14 41 L-2 41 C2 40 0 34 -5 30 Z",
              }),
              o.jsx("path", {
                className: "k",
                d: "M11 29 C8 34 10 40 16 40 L26 38 C29 36 27 30 22 27 Z",
              }),
              o.jsx("path", {
                d: "M-20 -4 C-22 -20 -18 -38 -10 -44 L10 -44 C18 -38 22 -20 20 -4 Z",
              }),
              o.jsx("path", {
                className: "n thick",
                d: "M-19.5 -14 L19.5 -14 M-18.5 -26 L18.5 -26 M-14 -36 L14 -36",
              }),
              o.jsx("path", {
                className: "n",
                d: "M-18 -36 C-28 -28 -30 -14 -26 -5",
              }),
              o.jsx("circle", { cx: "-26", cy: "-3", r: "4" }),
              o.jsx("path", {
                className: "n",
                d: "M18 -36 C27 -30 30 -18 28 -7",
              }),
              o.jsx("circle", { cx: "28", cy: "-4", r: "4" }),
              o.jsx("circle", { cx: "-17", cy: "-58", r: "4" }),
              o.jsx("circle", { cx: "17", cy: "-58", r: "4" }),
              o.jsx("circle", { cx: "0", cy: "-60", r: "17" }),
              o.jsx("path", {
                className: "n thin",
                d: "M-11 -52 l2 -2 M-8 -52 l2 -2 M8 -52 l2 -2 M11 -52 l2 -2",
              }),
              o.jsx("path", {
                className: "n",
                d: "M-5 -50 C-2 -47 2 -47 5 -50",
              }),
              o.jsx("path", { d: "M-15 -70 C-14 -87 14 -87 15 -70 Z" }),
              o.jsx("path", {
                d: "M-27 -68 C-16 -75 16 -75 27 -68 C18 -63 -18 -63 -27 -68 Z",
              }),
              o.jsx("path", {
                className: "n thick",
                d: "M-14.5 -74 C-6 -77 6 -77 14.5 -74",
              }),
            ],
          }),
        "body",
      ),
    },
    bird: {
      k: 1.22,
      box: { l: -34, r: 30, t: -62, b: 2 },
      seat: "top",
      eyes: [
        { x: 3, y: -30, r: 4.6, pupil: 2.3, max: 2 },
        { x: 12, y: -31, r: 4.6, pupil: 2.3, max: 2 },
      ],
      idle: "dcf-peck",
      body: c(
        (m) =>
          o.jsxs(o.Fragment, {
            children: [
              o.jsx("path", {
                className: "n",
                d: "M-5 0 L-5 -7 M-9 0 L-1 0 M5 0 L5 -7 M1 0 L9 0",
              }),
              o.jsx("path", {
                d: "M-17 -16 C-26 -18 -31 -14 -33 -9 C-26 -10 -20 -8 -15 -10 Z",
              }),
              o.jsx("path", {
                d: "M-18 -14 C-20 -30 -10 -40 2 -40 C16 -40 22 -28 20 -16 C18 -6 8 -4 0 -4 C-10 -4 -17 -8 -18 -14 Z",
              }),
              o.jsx("path", {
                d: "M-11 -25 C-3 -26 1 -18 -3 -13 C-9 -12 -15 -17 -11 -25 Z",
                fill: m,
              }),
              o.jsx("path", { className: "o", d: "M19 -30 L29 -27 L19 -23 Z" }),
              o.jsx("path", { className: "a", d: "M-3 -38 L4 -59 L12 -37 Z" }),
              o.jsx("path", {
                className: "n thin",
                d: "M-1 -44 L10 -46 M1 -51 L8 -52",
              }),
              o.jsx("circle", { cx: "4", cy: "-60", r: "2.8" }),
            ],
          }),
        "body",
      ),
    },
    cat: {
      k: 1.06,
      box: { l: -30, r: 52, t: -110, b: 4 },
      seat: "front",
      eyes: [{ x: 10, y: -76, r: 6, pupil: 2.8, max: 2.6 }],
      body: c(
        (m) =>
          o.jsxs(o.Fragment, {
            children: [
              o.jsx("ellipse", {
                className: "dcf-shadow",
                cx: "4",
                cy: "2",
                rx: "32",
                ry: "4",
              }),
              o.jsxs("g", {
                className: "dcf-tail",
                children: [
                  o.jsx("path", {
                    d: "M18 -4 C42 -4 52 -24 46 -44 C44 -51 36 -53 34 -46 C40 -30 34 -16 16 -14 Z",
                  }),
                  o.jsx("path", {
                    className: "n thin",
                    d: "M40 -16 l5 4 M45 -30 l6 1 M43 -42 l6 -3",
                  }),
                ],
              }),
              o.jsx("path", {
                d: "M-22 0 C-28 -18 -24 -42 -14 -52 L14 -52 C24 -42 28 -18 22 0 C10 3 -10 3 -22 0 Z",
              }),
              o.jsx("path", {
                d: "M14 -46 C24 -36 26 -16 22 0 C18 1 14 2 12 2 C16 -14 16 -32 10 -46 Z",
                fill: m,
                stroke: "none",
              }),
              o.jsx("path", {
                className: "n",
                d: "M-8 -30 L-9 -1 M8 -30 L9 -1",
              }),
              o.jsx("path", {
                d: "M-16 1 C-16 -5 -3 -5 -3 1 Z M3 1 C3 -5 16 -5 16 1 Z",
              }),
              o.jsx("path", {
                className: "a",
                d: "M-18 -55 C-6 -49 6 -49 18 -55 L17 -46 C6 -40 -6 -40 -17 -46 Z",
              }),
              o.jsx("path", { className: "a", d: "M9 -45 L18 -32 L6 -37 Z" }),
              o.jsx("path", { d: "M-22 -86 L-25 -107 L-7 -96 Z" }),
              o.jsx("path", { d: "M8 -96 L23 -108 L22 -86 Z" }),
              o.jsx("path", {
                className: "n thin",
                d: "M-20 -92 L-21 -101 M18 -101 L18 -92",
              }),
              o.jsx("path", {
                d: "M-26 -70 C-28 -88 -16 -98 0 -98 C16 -98 28 -88 26 -70 C24 -56 12 -50 0 -50 C-12 -50 -24 -56 -26 -70 Z",
              }),
              o.jsx("path", {
                className: "n thin",
                d: "M-4 -97 L-3 -90 M3 -97 L3 -91",
              }),
              o.jsx("path", {
                className: "n",
                d: "M-26 -80 C-14 -83 4 -87 25 -93",
              }),
              o.jsx("ellipse", {
                className: "k",
                cx: "-10",
                cy: "-76",
                rx: "7.5",
                ry: "6.5",
              }),
              o.jsx("path", {
                className: "k",
                d: "M-2.5 -68 L2.5 -68 L0 -64.5 Z",
              }),
              o.jsx("path", {
                className: "n",
                d: "M0 -64.5 C-1 -60.5 -5 -60.5 -6 -62.5 M0 -64.5 C1 -60.5 5 -60.5 6 -62.5",
              }),
              o.jsx("path", {
                className: "n thin",
                d: "M-15 -66 L-29 -68 M-15 -63 L-28 -59 M15 -66 L29 -68 M15 -63 L28 -59",
              }),
            ],
          }),
        "body",
      ),
    },
    ghost: {
      k: 1.3,
      box: { l: -26, r: 26, t: -70, b: 0 },
      seat: "behind",
      eyes: [
        { x: -8, y: -44, r: 6.5, pupil: 3.2, max: 3 },
        { x: 9, y: -44, r: 6.5, pupil: 3.2, max: 3 },
      ],
      idle: "dcf-bob",
      body: c(
        (m) =>
          o.jsxs(o.Fragment, {
            children: [
              o.jsx("path", {
                d: "M-23 -14 L-23 -40 C-23 -59 -12 -67 0 -67 C12 -67 23 -59 23 -40 L23 -14 C12 -10 -12 -10 -23 -14 Z",
              }),
              o.jsx("path", {
                d: "M13 -61 C21 -54 23 -46 23 -36 L23 -15 L15 -13 L15 -36 C15 -46 15 -54 13 -61 Z",
                fill: m,
                stroke: "none",
              }),
              o.jsx("path", {
                className: "n thin",
                d: "M-16 -56 C-12 -61 -6 -63 -2 -63",
              }),
              o.jsx("path", {
                className: "k",
                d: "M-5 -33 C-3 -27 4 -27 6 -33 Z",
              }),
              o.jsx("path", {
                className: "n thin",
                d: "M-17 -35 l3 -2 M-14 -34 l3 -2 M14 -35 l3 -2 M17 -34 l3 -2",
              }),
            ],
          }),
        "body",
      ),
      front: c(
        () =>
          o.jsxs(o.Fragment, {
            children: [
              o.jsx("path", {
                d: "M-25 -32 C-27 -38 -21 -42 -17 -38 C-15 -42 -10 -41 -10 -36 L-11 -30 C-15 -28 -22 -28 -25 -32 Z",
              }),
              o.jsx("path", {
                d: "M25 -32 C27 -38 21 -42 17 -38 C15 -42 10 -41 10 -36 L11 -30 C15 -28 22 -28 25 -32 Z",
              }),
            ],
          }),
        "front",
      ),
    },
    mushroom: {
      k: 1.12,
      box: { l: -27, r: 27, t: -56, b: 4 },
      seat: "front",
      eyes: [
        { x: -4.5, y: -16, r: 0, pupil: 1.9, max: 1.3 },
        { x: 4.5, y: -16, r: 0, pupil: 1.9, max: 1.3 },
      ],
      idle: "dcf-sway",
      body: c(
        (m) =>
          o.jsxs(o.Fragment, {
            children: [
              o.jsx("ellipse", {
                className: "dcf-shadow",
                cx: "0",
                cy: "2",
                rx: "18",
                ry: "3",
              }),
              o.jsx("path", {
                className: "n",
                d: "M-10 -15 L-17 -9 M10 -15 L17 -11",
              }),
              o.jsx("path", {
                d: "M-10 0 C-12 -10 -10 -22 -8 -28 L8 -28 C10 -22 12 -10 10 0 C4 2 -4 2 -10 0 Z",
              }),
              o.jsx("path", {
                d: "M5 -27 C9 -20 11 -10 10 0 C8 1 6 1.5 4 1.5 C6 -8 6 -18 2 -27 Z",
                fill: m,
                stroke: "none",
              }),
              o.jsx("path", {
                className: "r",
                d: "M-25 -28 C-27 -45 -12 -55 0 -55 C12 -55 27 -45 25 -28 C14 -23 -14 -23 -25 -28 Z",
              }),
              o.jsx("circle", { cx: "-12", cy: "-40", r: "4.2" }),
              o.jsx("circle", { cx: "6", cy: "-46", r: "3.4" }),
              o.jsx("circle", { cx: "15", cy: "-34", r: "3" }),
              o.jsx("circle", { cx: "-2", cy: "-33", r: "2.4" }),
              o.jsx("path", { className: "n", d: "M-2 -10 C-1 -8 1 -8 2 -10" }),
            ],
          }),
        "body",
      ),
    },
  };

const Rd = c(({ kind: m }) => {
    switch (m) {
      case "flame":
        return o.jsxs(o.Fragment, {
          children: [
            o.jsx("path", {
              fill: ya.flame,
              d: "M0 14 C-9 14 -12 6 -10 0 C-8 -5 -4 -6 -4 -12 C1 -9 3 -5 2 -1 C4 -3 5 -6 5 -8 C10 -3 11 4 8 9 C6 12 3 14 0 14 Z",
            }),
            o.jsx("path", {
              fill: ya.flameCore,
              d: "M0 11.5 C-4 11.5 -6 8 -5 5 C-4 2 -1 1 -1 -3 C2 -1 4 3 3 6 C4 5 5 4 5 3 C7 6 5 11.5 0 11.5 Z",
            }),
          ],
        });
      case "sandwich":
        return o.jsxs(o.Fragment, {
          children: [
            o.jsx("path", {
              fill: ya.bread,
              d: "M-13 5 L13 5 L12.5 9.5 C4 11 -4 11 -12.5 9.5 Z",
            }),
            o.jsx("path", {
              fill: ya.gold,
              d: "M-12 2 L12 2 L11 5 L5 5 L3 9 L1 5 L-12 5 Z",
            }),
            o.jsx("path", {
              fill: "none",
              stroke: ya.leaf,
              strokeWidth: "2.6",
              d: "M-13 1 q2.2 2.4 4.4 0 q2.2 2.4 4.4 0 q2.2 2.4 4.4 0 q2.2 2.4 4.4 0 q2.2 2.4 4.4 0 q2.2 2.4 4.4 0",
            }),
            o.jsx("path", {
              fill: ya.bread,
              d: "M-13 -1 C-14 -8 -10 -11 -6 -10 C-3 -13.5 3 -13.5 6 -10 C10 -11 14 -8 13 -1 Z",
            }),
            o.jsx("path", {
              fill: "none",
              strokeWidth: "1.2",
              d: "M-6 -6 l1.5 -1 M0 -8 l1.5 -1 M6 -6 l1.5 -1",
            }),
          ],
        });
      case "star":
        return o.jsx("path", {
          fill: ya.gold,
          d: "M0 -13 L3.6 -4.4 L13 -4 L5.8 2.2 L8.2 12 L0 6.6 L-8.2 12 L-5.8 2.2 L-13 -4 L-3.6 -4.4 Z",
        });
      case "heart":
        return o.jsx("path", {
          fill: ya.heart,
          d: "M0 11 C-6 6 -13 1 -13 -5 C-13 -10 -8 -13 -4 -11 C-2 -10 -1 -8 0 -6 C1 -8 2 -10 4 -11 C8 -13 13 -10 13 -5 C13 1 6 6 0 11 Z",
        });
      case "bolt":
        return o.jsx("path", {
          fill: ya.gold,
          d: "M3 -14 L-8 2 L-1 2 L-4 14 L8 -3 L1 -3 Z",
        });
      case "sparkle":
        return o.jsx("path", {
          fill: "#8fdcff",
          d: "M0 -13 C1 -4 4 -1 13 0 C4 1 1 4 0 13 C-1 4 -4 1 -13 0 C-4 -1 -1 -4 0 -13 Z",
        });
      case "spiral":
        return o.jsx("path", {
          fill: "none",
          d: "M0 0 C2 -2 4 0 3 3 C1 6 -4 5 -5 1 C-6 -4 -1 -8 4 -7 C9 -5 10 2 7 6",
        });
      case "plane":
        return o.jsxs(o.Fragment, {
          children: [
            o.jsx("path", {
              className: "dcf-paperfill",
              d: "M-13 -1 L13 -10 L4 12 L0 3 Z",
            }),
            o.jsx("path", { fill: "none", d: "M0 3 L13 -10 M0 3 L-2 9 L2 5" }),
          ],
        });
    }
    return null;
  }, "Doodle");

const Mh = c(
    ({ kind: m, size: D = 18 }) =>
      o.jsx("svg", {
        className: "dcf-icon",
        viewBox: "-16 -16 32 32",
        width: D,
        height: D,
        "aria-hidden": "true",
        children: o.jsx(Rd, { kind: m }),
      }),
    "DoodleIcon",
  );


const Ke = 200;
const Th = '"JetBrains Mono", "Inter", "Arial Black", sans-serif';
const Eh = 'Newsreader, Georgia, serif';

const Ah = (m) => ({
  advances: Array.from(m).map(
    (D) =>
      (D === " "
        ? 0.3
        : /[IJ1]/.test(D)
          ? 0.42
          : /[MW]/.test(D)
            ? 0.98
            : 0.76) * Ke
  ),
  cap: 0.73 * Ke,
});

const zh = (m, D) => {
  if (typeof document === 'undefined') return null;
  const B = document.createElement("canvas").getContext("2d");
  if (!B) return null;
  B.font = "900 " + Ke + "px " + D;
  const v = Array.from(m), H = [];
  let U = 0;
  for (let O = 0; O < v.length; O++) {
    const S = B.measureText(v.slice(0, O + 1).join("")).width;
    H.push(S - U);
    U = S;
  }
  const Q = B.measureText(m.replace(/\s/g, "") || "H");
  const $ = Q.actualBoundingBoxAscent > 0 ? Q.actualBoundingBoxAscent : 0.73 * Ke;
  return { advances: H, cap: $ };
};

const DEFAULT_CREW = [
  { kind: "yeti", letter: 0, seat: "front", offset: -0.28, name: "Bruno", says: "Hungry. Got snacks?" },
  { kind: "bird", letter: 1, seat: "top", offset: 0.04, name: "Pip", says: "Tweet us! Seriously." },
  { kind: "mushroom", letter: 2, seat: "front", offset: 0.12, scale: 0.95, name: "Morel", says: "I'm a fun guy." },
  { kind: "kid", letter: 3, seat: "top", offset: -0.05, name: "Juno", says: "Up here! Best seat in the house." },
  { kind: "ghost", letter: 4, seat: "behind", offset: 0.0, name: "Boo", says: "Boo! …sorry. Hi." },
  { kind: "cat", letter: 6, seat: "front", offset: 0.38, flip: true, name: "Patch", says: "Arr. Nice cursor." },
];

const DEFAULT_DOODLES = [
  "sparkle",
  "sandwich",
  "star",
  "flame",
  "heart",
  "sandwich",
  "bolt",
  "sparkle",
];

export default function DoodleCrew({
  wordmark = "SENGHAP",
  crew = DEFAULT_CREW,
  doodles = DEFAULT_DOODLES,
  doodleCount = 12,
  interactive = true,
  className = "",
}) {
  const I = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const Zt = wordmark.toUpperCase();
  const Gt = useMemo(() => Array.from(Zt), [Zt]);
  
  const gl = useRef(null);
  const Fl = useRef(null);
  const bl = useRef(null);
  const Ht = useRef([]);
  const pl = useRef([]);
  const Xl = useRef([]);
  
  const [Yt, M] = useState(() => Ah(Zt));
  const [N, w] = useState(!1);
  const [it, r] = useState(!1);
  const [z, C] = useState(-1);
  const [j, X] = useState(-1);
  const nt = useRef(0);

  Nd(() => {
    const run = () => {
      const R = zh(Zt, Th);
      if (R) M(R);
    };
    run();
    if (typeof document === 'undefined' || !document.fonts) return;
    let alive = true;
    document.fonts.ready.then(() => alive && run());
    document.fonts.addEventListener?.("loadingdone", run);
    return () => {
      alive = false;
      document.fonts.removeEventListener?.("loadingdone", run);
    };
  }, [Zt]);

  const Z = useMemo(() => dh(Yt.advances, -0.02, Ke), [Yt]);
  const Xt = Yt.cap;

  const P = useMemo(
    () =>
      crew.map((h, _) => {
        const L = Sh[h.kind];
        if (!L || !Gt.length) return null;
        const k = hc(Math.floor(h.letter) || 0, 0, Gt.length - 1);
        const R = (Xt / 144) * L.k * (h.scale ?? 1);
        const W = h.seat || L.seat;
        const ht = hh(W, Z.x[k], Z.w[k], Xt, h.offset ?? 0, R);
        return {
          i: _,
          m: h,
          art: L,
          seat: W,
          scale: R,
          ...ht,
          flip: h.flip ? -1 : 1,
        };
      }).filter(Boolean),
    [crew, Gt.length, Z, Xt]
  );

  const zt = useMemo(() => {
    let minX = 0,
      maxX = Z.width,
      minY = -Xt,
      maxY = 30;
    for (const W of P) {
      const ht =
        W.flip > 0
          ? [W.art.box.l, W.art.box.r]
          : [-W.art.box.r, -W.art.box.l];
      minX = Math.min(minX, W.x + ht[0] * W.scale);
      maxX = Math.max(maxX, W.x + ht[1] * W.scale);
      minY = Math.min(minY, W.y + W.art.box.t * W.scale);
      maxY = Math.max(maxY, W.y + W.art.box.b * W.scale);
    }
    const R = 24;
    return { x: minX - R, y: minY - R, w: maxX - minX + R * 2, h: maxY - minY + R * 2 };
  }, [Z, P, Xt]);

  const fl = vh(Gt.length, P.length, 0, 0);

  const Za = useMemo(() => {
    const h = zt.x + 6,
      _ = zt.x + zt.w - 6;
    let L = "M" + h.toFixed(1) + " 6";
    const k = 14;
    for (let ht = 1; ht <= k; ht++) {
      const vt = h + ((_ - h) * ht) / k;
      L +=
        " Q" +
        (vt - (_ - h) / k / 2).toFixed(1) +
        " " +
        (6 + (il(ht * 3.1) - 0.5) * 5).toFixed(1) +
        " " +
        vt.toFixed(1) +
        " " +
        (6 + (il(ht * 7.7) - 0.5) * 2).toFixed(1);
    }
    let R = "";
    for (let ht = 0; ht < 22; ht++) {
      const vt = h + 20 + il(ht * 11.3) * (_ - h - 40),
        at = 0.7 + il(ht * 5.9) * 0.6;
      R +=
        "M" +
        vt.toFixed(1) +
        " 6 l" +
        (2 * at).toFixed(1) +
        " " +
        (-9 * at).toFixed(1) +
        " M" +
        (vt + 3 * at).toFixed(1) +
        " 6 l" +
        (1 * at).toFixed(1) +
        " " +
        (-12 * at).toFixed(1) +
        " M" +
        (vt + 6 * at).toFixed(1) +
        " 6 l" +
        (-1 * at).toFixed(1) +
        " " +
        (-7 * at).toFixed(1) +
        " ";
    }
    const W = Array.from({ length: 9 }, (ht, vt) => ({
      x: h + 40 + il(vt * 17.1) * (_ - h - 80),
      y: 14 + il(vt * 2.3) * 8,
      r: 2 + il(vt * 9.4) * 2.6,
    }));
    return { d: L, tufts: R, pebbles: W };
  }, [zt]);

  const Ql = useMemo(() => {
    const h = doodles.length ? doodles : [];
    const _ = h.length ? hc(Math.floor(doodleCount) || 0, 0, 40) : 0;
    return Array.from({ length: _ }, (L, k) => ({
      kind: h[k % h.length],
      size: 22 + il(k * 4.7) * 14,
      seed: k,
    }));
  }, [doodles, doodleCount]);

  const xl = useRef({
    floaters: [],
    w: 0,
    h: 0,
    px: NaN,
    py: NaN,
    inside: false,
    visible: false,
    gaze: [],
    seed: 1,
    start: 0,
  });

  const paintDoodles = () => {
    const h = xl.current;
    const _ = hc(h.w / 1100, 0.5, 1);
    for (let L = 0; L < h.floaters.length; L++) {
      const k = Xl.current[L];
      const R = h.floaters[L];
      if (!k || !R) continue;
      let W = _, ht = 1;
      if (R.pop > 0) {
        const vt = 1.4 - R.pop;
        W = _ * (1 + Math.min(1, vt / 0.3) * 0.7);
        ht = Math.max(0, 1 - vt / 0.3);
      }
      k.style.transform =
        "translate3d(" +
        R.x.toFixed(1) +
        "px," +
        R.y.toFixed(1) +
        "px,0) rotate(" +
        R.rot.toFixed(1) +
        "deg) scale(" +
        W.toFixed(3) +
        ")";
      k.style.opacity = String(ht);
    }
  };

  Nd(() => {
    const h = bl.current;
    if (!h) return;
    const _ = xl.current;
    const size = () => {
      const R = h.getBoundingClientRect();
      const W = _.w;
      const ht = _.h;
      if (_.floaters.length !== Ql.length || !W) {
        _.floaters = Ql.map((vt, at) => ({
          x: (0.04 + 0.92 * ((at + il(at * 9.1) * 0.8) / Math.max(1, Ql.length))) * R.width,
          y: (0.02 + il(at * 3.3) * 0.56) * R.height,
          vx: 0,
          vy: 0,
          rot: (il(at * 1.7) - 0.5) * 50,
          vr: (il(at * 6.1) - 0.5) * 30,
          fall: 9 + il(at * 2.9) * 16,
          phase: il(at * 8.3) * Math.PI * 2,
          pop: 0,
        }));
      } else if (W && ht) {
        for (const vt of _.floaters) {
          vt.x *= R.width / W;
          vt.y *= R.height / ht;
        }
      }
      _.w = R.width;
      _.h = R.height;
      paintDoodles();
    };
    size();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(size);
    observer.observe(h);
    return () => observer.disconnect();
  }, [Ql]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const h = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => r(h.matches);
    onMotionChange();
    h.addEventListener?.("change", onMotionChange);
    return () => h.removeEventListener?.("change", onMotionChange);
  }, []);

  useEffect(() => {
    const h = gl.current;
    if (!h) return;
    const _ = xl.current;
    if (typeof IntersectionObserver === 'undefined') {
      _.visible = true;
      w(true);
      return;
    }
    const observer = new IntersectionObserver(
      (k) => {
        for (const R of k) {
          _.visible = R.isIntersecting;
          if (R.isIntersecting && R.intersectionRatio > 0.12) w(true);
        }
      },
      { threshold: [0, 0.12, 0.3] }
    );
    observer.observe(h);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (N && !xl.current.start) {
      xl.current.start = performance.now();
    }
  }, [N]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const h = xl.current;
    let animId = 0;
    let lastTime = performance.now();
    let boilTimer = 0;
    let boilFrame = 0;
    const rand = () => {
      h.seed = (h.seed * 16807) % 2147483647;
      return h.seed / 2147483647;
    };
    const svgPoint = (svgEl, px, py) => {
      const ctm = svgEl.getScreenCTM();
      if (!ctm) return null;
      const inv = ctm.inverse();
      return {
        x: inv.a * px + inv.c * py + inv.e,
        y: inv.b * px + inv.d * py + inv.f,
      };
    };
    const frame = (at) => {
      animId = requestAnimationFrame(frame);
      if (!h.visible || document.hidden) {
        lastTime = at;
        return;
      }
      const dt = Math.min(0.05, (at - lastTime) / 1000);
      lastTime = at;
      const timeSec = at / 1000;
      const svgEl = Fl.current;
      const worldEl = bl.current;
      let targetPt = null;
      if (svgEl && h.inside && interactive) {
        targetPt = svgPoint(svgEl, h.px, h.py);
      }
      for (let ol = 0; ol < P.length; ol++) {
        const Rt = P[ol];
        const gaze = h.gaze[ol] || (h.gaze[ol] = {
          x: 0,
          y: 0,
          tx: 0,
          ty: 0,
          next: 0,
          blinkAt: timeSec + 1 + il(ol * 3.7) * 3,
          blink: 0,
        });
        if (!targetPt && timeSec > gaze.next) {
          const Sl = P[(ol + 1 + Math.floor(rand() * Math.max(1, P.length - 1))) % P.length];
          if (Sl && rand() < 0.45) {
            gaze.tx = Sl.x;
            gaze.ty = Sl.y - 60 * Sl.scale;
          } else {
            gaze.tx = Rt.x + (rand() - 0.5) * 900;
            gaze.ty = Rt.y - 80 * Rt.scale + (rand() - 0.5) * 500;
          }
          gaze.next = timeSec + 1.4 + rand() * 2.6;
        }
        if (timeSec > gaze.blinkAt) {
          gaze.blink = 0.16;
          gaze.blinkAt = timeSec + 2.2 + rand() * 4;
        }
        gaze.blink = Math.max(0, gaze.blink - dt);
        const blinkScale = gaze.blink > 0 ? 0.12 + (Math.abs(gaze.blink - 0.08) / 0.08) * 0.88 : 1;
        const eyeRefs = pl.current[ol] || [];
        for (let Sl = 0; Sl < Rt.art.eyes.length; Sl++) {
          const eyeData = Rt.art.eyes[Sl];
          const eyeGlobalX = Rt.x + eyeData.x * Rt.scale * Rt.flip;
          const eyeGlobalY = Rt.y + eyeData.y * Rt.scale;
          const lookX = targetPt ? targetPt.x : gaze.tx;
          const lookY = targetPt ? targetPt.y : gaze.ty;
          const offset = mh(eyeGlobalX, eyeGlobalY, lookX, lookY, eyeData.max, 220);
          const eyeRef = eyeRefs[Sl];
          if (!eyeRef) continue;
          const key = "_o" + Sl;
          const cur = gaze[key] || { x: 0, y: 0 };
          const lerpFactor = Math.min(1, dt * (targetPt ? 14 : 6));
          const nx = cur.x + (offset.x * Rt.flip - cur.x) * lerpFactor;
          const ny = cur.y + (offset.y - cur.y) * lerpFactor;
          gaze[key] = { x: nx, y: ny };
          eyeRef.pupil?.setAttribute("transform", "translate(" + nx.toFixed(2) + " " + ny.toFixed(2) + ")");
          eyeRef.blink?.setAttribute(
            "transform",
            "translate(0 " + (eyeData.y * (1 - blinkScale)).toFixed(2) + ") scale(1 " + blinkScale.toFixed(3) + ")"
          );
        }
      }
      if (worldEl && h.floaters.length && (N && h.start ? at - h.start > fl.doodles || it : false)) {
        const rect = worldEl.getBoundingClientRect();
        const mouseX = h.inside && interactive ? h.px - rect.left : NaN;
        const mouseY = h.inside && interactive ? h.py - rect.top : NaN;
        if (!it) {
          for (const floater of h.floaters) {
            yh(floater, dt, timeSec, h.w, h.h, mouseX, mouseY, 110, rand);
          }
        }
        paintDoodles();
      }
      if (!it && at - boilTimer > 125) {
        boilTimer = at;
        boilFrame = (boilFrame + 1) % 3;
        const boilFilter = "url(#" + I + "-boil" + boilFrame + ")";
        for (const grp of Ht.current) {
          if (grp) grp.setAttribute("filter", boilFilter);
        }
      }
    };
    animId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(animId);
  }, [P, N, it, interactive, I, fl.doodles]);

  useEffect(() => () => window.clearTimeout(nt.current), []);

  const onPointerMove = (e) => {
    const _ = xl.current;
    _.px = e.clientX;
    _.py = e.clientY;
    _.inside = true;
  };

  const onPointerLeave = () => {
    xl.current.inside = false;
  };

  const poke = (charIndex) => {
    if (!interactive) return;
    C(charIndex);
    X(-1);
    requestAnimationFrame(() => X(charIndex));
    window.clearTimeout(nt.current);
    nt.current = window.setTimeout(() => {
      C(-1);
      X(-1);
    }, 2600);
  };

  const popDoodle = (idx) => {
    if (!interactive) return;
    const f = xl.current.floaters[idx];
    if (f && f.pop <= 0) {
      f.pop = 1.4;
      paintDoodles();
    }
  };

  const hatchPattern = "url(#" + I + "-hatch)";
  const customStyles = {
    "--dcf-bg": "transparent",
    "--dcf-ink": "#20201F",
    "--dcf-accent": "#5967A8",
    "--dcf-display": Th,
  };

  const pct = (val, min, span) => (((val - min) / span) * 100).toFixed(3) + "%";

  const renderCrewMember = (member, layer) => {
    return (
      <g
        key={member.i + layer}
        transform={
          "translate(" +
          member.x.toFixed(2) +
          " " +
          member.y.toFixed(2) +
          ") scale(" +
          (member.scale * member.flip).toFixed(4) +
          " " +
          member.scale.toFixed(4) +
          ")"
        }
      >
        <g
          className={"dcf-arrive dcf-arrive-" + member.seat}
          style={{ "--d": fl.member(member.i) + "ms" }}
        >
          <g className={"dcf-hopper" + (j === member.i ? " is-hop" : "")}>
            <g
              className={"dcf-art" + (member.art.idle ? " " + member.art.idle : "")}
              style={{ "--i": member.i }}
            >
              {layer === "body" ? (
                <Fragment>
                  {member.art.body(hatchPattern)}
                  {member.art.eyes.map((eye, eyeIdx) => (
                    <g
                      key={eyeIdx}
                      ref={(el) => {
                        const arr = pl.current[member.i] || (pl.current[member.i] = []);
                        arr[eyeIdx] = { ...(arr[eyeIdx] || { pupil: null }), blink: el };
                      }}
                    >
                      {eye.r > 0 && <circle cx={eye.x} cy={eye.y} r={eye.r} />}
                      <g
                        ref={(el) => {
                          const arr = pl.current[member.i] || (pl.current[member.i] = []);
                          arr[eyeIdx] = { ...(arr[eyeIdx] || { blink: null }), pupil: el };
                        }}
                      >
                        <circle className="k" cx={eye.x} cy={eye.y} r={eye.pupil} />
                        <circle
                          className="dcf-glint"
                          cx={eye.x + eye.pupil * 0.35}
                          cy={eye.y - eye.pupil * 0.4}
                          r={eye.pupil * 0.32}
                        />
                      </g>
                    </g>
                  ))}
                </Fragment>
              ) : (
                member.art.front?.()
              )}
            </g>
          </g>
        </g>
      </g>
    );
  };

  return (
    <div
      ref={gl}
      className={"dcf w-full " + className}
      data-play={N || it ? "1" : "0"}
      data-interactive={interactive ? "1" : "0"}
      style={customStyles}
      onPointerMove={onPointerMove}
      onPointerDown={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="dcf-world" ref={bl}>
        <div className="dcf-stage">
          <h2 className="dcf-sr">{wordmark}</h2>
          <svg
            ref={Fl}
            className="dcf-svg"
            viewBox={
              zt.x.toFixed(1) +
              " " +
              zt.y.toFixed(1) +
              " " +
              zt.w.toFixed(1) +
              " " +
              zt.h.toFixed(1)
            }
            aria-hidden="false"
            role="group"
            aria-label={wordmark + " — meet the crew"}
          >
            <defs>
              <pattern
                id={I + "-hatch"}
                width="4.6"
                height="4.6"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(38)"
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="4.6"
                  style={{ stroke: "var(--dcf-ink)" }}
                  strokeWidth="1.25"
                />
              </pattern>
              {[0, 1, 2].map((boilIdx) => (
                <filter
                  key={boilIdx}
                  id={I + "-boil" + boilIdx}
                  x="-10%"
                  y="-10%"
                  width="120%"
                  height="120%"
                >
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.035"
                    numOctaves="2"
                    seed={boilIdx * 7 + 3}
                    result="n"
                  />
                  <feDisplacementMap
                    in="SourceGraphic"
                    in2="n"
                    scale="2.6"
                    xChannelSelector="R"
                    yChannelSelector="G"
                  />
                </filter>
              ))}
              <filter
                id={I + "-ink"}
                x="-4%"
                y="-6%"
                width="108%"
                height="112%"
              >
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.045"
                  numOctaves="3"
                  seed="11"
                  result="edge"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="edge"
                  scale="5"
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result="rough"
                />
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.018 0.32"
                  numOctaves="2"
                  seed="4"
                  result="streak"
                />
                <feColorMatrix
                  in="streak"
                  type="matrix"
                  values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -16 5.6"
                  result="streakA"
                />
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.7"
                  numOctaves="1"
                  seed="9"
                  result="speck"
                />
                <feColorMatrix
                  in="speck"
                  type="matrix"
                  values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -24 7.0"
                  result="speckA"
                />
                <feComposite
                  in="streakA"
                  in2="speckA"
                  operator="arithmetic"
                  k1="0"
                  k2="1"
                  k3="1"
                  k4="0"
                  result="holes"
                />
                <feComposite in="rough" in2="holes" operator="out" />
              </filter>
            </defs>

            {/* Ground Line & Behind Crew */}
            <g ref={(el) => void (Ht.current[0] = el)}>
              <g className="dcf-ground">
                <path
                  className="dcf-draw"
                  pathLength={1}
                  d={Za.d}
                  style={{ "--d": fl.ground + "ms" }}
                />
                <path
                  className="dcf-tufts dcf-fade"
                  d={Za.tufts}
                  style={{ "--d": fl.ground + 500 + "ms" }}
                />
                {Za.pebbles.map((peb, pIdx) => (
                  <ellipse
                    key={pIdx}
                    className="dcf-pebble dcf-fade"
                    cx={peb.x}
                    cy={peb.y}
                    rx={peb.r * 1.5}
                    ry={peb.r}
                    style={{ "--d": fl.ground + 600 + "ms" }}
                  />
                ))}
              </g>
              {P.filter((m) => m.seat === "behind").map((m) =>
                renderCrewMember(m, "body")
              )}
            </g>

            {/* Letter Wordmark Stamped with Dry-Brush Ink */}
            {Gt.map((char, charIdx) =>
              char === " " ? null : (
                <g
                  key={charIdx}
                  className="dcf-letter"
                  style={{
                    "--d": fl.letter(charIdx) + "ms",
                    "--r": ((il(charIdx * 2.3) - 0.5) * 9).toFixed(2) + "deg",
                  }}
                >
                  <g className="dcf-glyph">
                    <text
                      x={Z.x[charIdx]}
                      y={0}
                      fontSize={Ke}
                      fontWeight={900}
                      style={{ fontFamily: Th }}
                      filter={"url(#" + I + "-ink)"}
                    >
                      {char}
                    </text>
                  </g>
                  <path
                    className="dcf-dust"
                    d={
                      "M" +
                      (Z.x[charIdx] - 6) +
                      " -6 l-16 -6 M" +
                      (Z.x[charIdx] - 4) +
                      " -16 l-12 -12 M" +
                      (Z.x[charIdx] + Z.w[charIdx] + 6) +
                      " -6 l16 -6 M" +
                      (Z.x[charIdx] + Z.w[charIdx] + 4) +
                      " -16 l12 -12"
                    }
                  />
                </g>
              )
            )}

            {/* Front & Top Crew Members */}
            <g ref={(el) => void (Ht.current[1] = el)}>
              {P.filter((m) => m.seat === "behind").map((m) =>
                renderCrewMember(m, "front")
              )}
              {P.filter((m) => m.seat !== "behind").map((m) =>
                renderCrewMember(m, "body")
              )}
            </g>

            {/* Click Hit-Boxes for Interaction */}
            {interactive &&
              P.map((m) => {
                const boxX =
                  m.flip > 0
                    ? [m.art.box.l, m.art.box.r]
                    : [-m.art.box.r, -m.art.box.l];
                const boxT = m.art.box.t;
                const boxB = m.seat === "behind" ? -30 : m.art.box.b;
                return (
                  <rect
                    key={"hit" + m.i}
                    className="dcf-hit"
                    x={m.x + boxX[0] * m.scale}
                    y={m.y + boxT * m.scale}
                    width={(boxX[1] - boxX[0]) * m.scale}
                    height={(boxB - boxT) * m.scale}
                    rx={12}
                    role="button"
                    tabIndex={0}
                    aria-label={(m.m.name || m.m.kind) + (m.m.says ? ": " + m.m.says : "")}
                    onClick={() => poke(m.i)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        poke(m.i);
                      }
                    }}
                  />
                );
              })}
          </svg>

          {/* Interactive Speech Bubbles */}
          <div className="dcf-bubbles" aria-live="polite">
            {P.map((m) =>
              z === m.i && m.m.says ? (
                <div
                  key={m.i}
                  className={"dcf-bubble" + (m.x > zt.x + zt.w * 0.72 ? " is-left" : "")}
                  style={{
                    left: pct(m.x, zt.x, zt.w),
                    top: pct(m.y + m.art.box.t * m.scale - 6, zt.y, zt.h),
                  }}
                >
                  {m.m.says}
                </div>
              ) : null
            )}
          </div>
        </div>

        {/* Floating Doodles */}
        {Ql.length > 0 && (
          <div className="dcf-doodles" aria-hidden="true">
            {Ql.map((doodle, dIdx) => (
              <div
                key={dIdx}
                className="dcf-doodle"
                ref={(el) => void (Xl.current[dIdx] = el)}
                style={{
                  width: doodle.size,
                  height: doodle.size,
                  marginLeft: -doodle.size / 2,
                  marginTop: -doodle.size / 2,
                }}
                onPointerDown={() => popDoodle(dIdx)}
              >
                <span
                  className="dcf-doodle-in"
                  style={{ "--d": fl.doodles + dIdx * 70 + "ms" }}
                >
                  <svg
                    viewBox="-16 -16 32 32"
                    width={doodle.size}
                    height={doodle.size}
                  >
                    <Rd kind={doodle.kind} />
                  </svg>
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
