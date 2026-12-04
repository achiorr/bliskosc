"use client";

import React, { useState, useId } from "react";
import Image from "next/image";

/* Kolory marki */
const MALINA = "#AC1644";
const KORAL = "#F38080";
const GRANAT = "#2A3152";
const KREM = "#FDFCF8";
const SZALWIA = "#C1C793";
const TEAL = "#346070";

/* ====================================================================
   MOCKUP PAKIETU: przewodnik + 5 bonusów
   Rozmiary w cqw, żeby kompozycja skalowała się z szerokością.
   ==================================================================== */

function Badge({ n, style }: { n: number; style: React.CSSProperties }) {
  return (
    <span
      className="absolute z-30 rounded-full flex items-center justify-center font-bold shadow-md"
      style={{ width: "6.5cqw", height: "6.5cqw", fontSize: "3.4cqw", background: MALINA, color: KREM, border: `0.5cqw solid ${KREM}`, ...style }}
    >
      {n}
    </span>
  );
}

function Phone({ children, style }: { children: React.ReactNode; style: React.CSSProperties }) {
  return (
    <div
      className="absolute shadow-2xl"
      style={{ aspectRatio: "9 / 18.5", borderRadius: "4.5cqw", background: GRANAT, padding: "1.1cqw", ...style }}
    >
      <div className="relative w-full h-full overflow-hidden" style={{ borderRadius: "3.6cqw" }}>
        <div className="absolute left-1/2 -translate-x-1/2 z-10 rounded-full" style={{ top: "1.2cqw", width: "28%", height: "2.2cqw", background: GRANAT }} />
        {children}
      </div>
    </div>
  );
}

function CalendarScreen() {
  return (
    <div className="w-full h-full flex flex-col" style={{ background: KREM, padding: "5cqw 2cqw 2cqw" }}>
      <div style={{ fontSize: "2cqw", color: GRANAT, fontWeight: 700 }}>Kalendarz</div>
      <div style={{ fontSize: "1.6cqw", color: GRANAT, opacity: 0.7, marginBottom: "1.5cqw" }}>czwartek</div>
      {[
        ["8:00", "Dzień 6 · Wdzięczność", TEAL],
        ["", "Napiszcie sobie jedno zdanie o tym, co cenicie", null],
        ["20:00", "Słoik: wrzućcie karteczkę", KORAL],
      ].map(([time, text, c], i) =>
        c ? (
          <div key={i} className="flex gap-[1cqw] items-stretch" style={{ marginTop: "1.2cqw" }}>
            <span style={{ fontSize: "1.4cqw", color: GRANAT, opacity: 0.7, width: "5cqw" }}>{time}</span>
            <div className="flex-1" style={{ background: c as string, color: c === KORAL ? GRANAT : KREM, borderRadius: "1cqw", padding: "1cqw 1.2cqw", fontSize: "1.55cqw", fontWeight: 700, lineHeight: 1.25 }}>
              {text}
            </div>
          </div>
        ) : (
          <div key={i} style={{ fontSize: "1.35cqw", color: GRANAT, marginLeft: "6cqw", marginTop: "0.6cqw", lineHeight: 1.3 }}>
            {text}
          </div>
        )
      )}
      <div className="mt-auto grid grid-cols-7" style={{ gap: "0.5cqw" }}>
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className="rounded-full" style={{ aspectRatio: "1", background: [MALINA, TEAL, SZALWIA, KORAL][i % 4], opacity: i < 6 ? 1 : 0.3 }} />
        ))}
      </div>
    </div>
  );
}

function WallpaperScreen() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-center" style={{ background: `linear-gradient(160deg, ${MALINA}, #7d0f31)`, padding: "2cqw" }}>
      <div style={{ fontSize: "1.5cqw", color: KREM, opacity: 0.9, letterSpacing: "0.2em" }}>12:41</div>
      <svg viewBox="0 0 40 36" style={{ width: "9cqw", margin: "3cqw 0 1.5cqw" }} aria-hidden="true">
        <path d="M20 34 C 6 24 1 16 4 9 C 7 2 16 2 20 9 C 24 2 33 2 36 9 C 39 16 34 24 20 34 Z" fill="none" stroke={KORAL} strokeWidth="2.5" />
      </svg>
      <div className="font-heading italic" style={{ fontSize: "4.4cqw", color: KREM, fontWeight: 700 }}>Dotyk</div>
      <div style={{ fontSize: "1.3cqw", color: KREM, opacity: 0.85, marginTop: "1cqw" }}>24 dni do większej bliskości</div>
    </div>
  );
}

function Notebook({ style }: { style: React.CSSProperties }) {
  return (
    <div className="absolute shadow-xl" style={{ aspectRatio: "3 / 4", borderRadius: "1.4cqw", background: SZALWIA, ...style }}>
      <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-around" style={{ width: "3cqw", padding: "2cqw 0" }}>
        {Array.from({ length: 9 }).map((_, i) => (
          <span key={i} className="rounded-full" style={{ height: "1cqw", width: "3.4cqw", marginLeft: "-1.2cqw", background: GRANAT, opacity: 0.8 }} />
        ))}
      </div>
      <div className="absolute flex flex-col justify-end" style={{ inset: "0 0 0 4cqw", padding: "3cqw" }}>
        <div style={{ fontSize: "1.4cqw", color: GRANAT, letterSpacing: "0.15em", fontWeight: 700 }}>ZESZYT</div>
        <div className="font-heading" style={{ fontSize: "3.6cqw", color: GRANAT, fontWeight: 700, lineHeight: 1.05 }}>
          Zajrzyj do swojego <em style={{ color: MALINA }}>plecaka</em>
        </div>
        <div style={{ fontSize: "1.35cqw", color: GRANAT, marginTop: "1cqw" }}>ćwiczenia pogłębiające bliskość</div>
      </div>
    </div>
  );
}

function BingoSheet({ style }: { style: React.CSSProperties }) {
  return (
    <div className="absolute shadow-lg" style={{ aspectRatio: "1 / 1.41", background: "#fff", borderRadius: "0.8cqw", padding: "2.4cqw", ...style }}>
      <div className="font-heading text-center" style={{ fontSize: "2.4cqw", color: GRANAT, fontWeight: 700 }}>
        Bingo <em style={{ color: MALINA }}>bliskości</em>
      </div>
      <div className="grid grid-cols-4" style={{ gap: "0.7cqw", marginTop: "1.5cqw" }}>
        {Array.from({ length: 16 }).map((_, i) => (
          <span key={i} style={{ aspectRatio: "1", borderRadius: "0.6cqw", background: [MALINA, TEAL, SZALWIA, KORAL][(i + Math.floor(i / 4)) % 4], opacity: [1, 0.25, 0.25, 1, 0.25, 1, 0.25, 0.25][i % 8] }} />
        ))}
      </div>
    </div>
  );
}

export function Jar({ style, label = true }: { style?: React.CSSProperties; label?: boolean }) {
  return (
    <svg viewBox="0 0 120 150" style={style} aria-hidden="true">
      <rect x="30" y="6" width="60" height="16" rx="4" fill={TEAL} />
      <path d="M26 26 h68 c6 0 10 6 10 12 v92 c0 9-7 14-14 14 H30 c-7 0-14-5-14-14 V38 c0-6 4-12 10-12 z" fill="#EBF2F5" stroke={GRANAT} strokeWidth="2.5" />
      {[
        [34, 112, -12, KORAL],
        [58, 118, 8, SZALWIA],
        [80, 108, -6, MALINA],
        [44, 94, 14, "#fff"],
        [70, 92, -16, KORAL],
        [56, 76, 4, SZALWIA],
      ].map(([x, y, r, c], i) => (
        <rect key={i} x={x as number} y={y as number} width="20" height="13" rx="2" fill={c as string} stroke={GRANAT} strokeWidth="1" transform={`rotate(${r} ${(x as number) + 10} ${(y as number) + 6})`} />
      ))}
      {label && (
        <>
          <rect x="28" y="44" width="64" height="26" rx="4" fill={KREM} stroke={MALINA} strokeWidth="1.5" />
          <text x="60" y="55" textAnchor="middle" fontSize="7.5" fontWeight="700" fill={GRANAT} fontFamily="var(--font-montserrat)">SŁOIK</text>
          <text x="60" y="65" textAnchor="middle" fontSize="8.5" fontStyle="italic" fontWeight="700" fill={MALINA} fontFamily="var(--font-playfair)">wdzięczności</text>
        </>
      )}
    </svg>
  );
}

/* Realistyczny telefon (iPhone-podobny) */
function RealPhone({ children, style }: { children: React.ReactNode; style: React.CSSProperties }) {
  return (
    <div className="absolute" style={{ aspectRatio: "9 / 19.3", ...style }}>
      {/* przyciski boczne */}
      <span className="absolute rounded-l" style={{ left: "-1.2%", top: "18%", width: "1.6%", height: "7%", background: "#1c2137" }} />
      <span className="absolute rounded-l" style={{ left: "-1.2%", top: "28%", width: "1.6%", height: "11%", background: "#1c2137" }} />
      <span className="absolute rounded-r" style={{ right: "-1.2%", top: "25%", width: "1.6%", height: "14%", background: "#1c2137" }} />
      <div
        className="relative w-full h-full"
        style={{
          borderRadius: "15% / 7%",
          background: "linear-gradient(145deg,#4a5170,#1c2137 40%,#2a3152)",
          padding: "3.2%",
          boxShadow: "0 2.5cqw 5cqw -1cqw rgba(42,49,82,.45), 0 0.6cqw 1.2cqw rgba(42,49,82,.25), inset 0 0 0 0.25cqw rgba(255,255,255,.12)",
        }}
      >
        <div className="relative w-full h-full overflow-hidden bg-black" style={{ borderRadius: "12.5% / 5.8%" }}>
          <span className="absolute left-1/2 -translate-x-1/2 z-20 rounded-full bg-black" style={{ top: "2.2%", width: "32%", height: "3.6%" }} />
          {children}
          <span className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(115deg, rgba(255,255,255,.18) 0%, rgba(255,255,255,0) 35%)" }} />
        </div>
      </div>
    </div>
  );
}

function RealCalendar() {
  const ev = [
    ["Dzień 1 · Dotyk", "Przytulcie się rano, zanim sięgniecie po telefon", MALINA],
    ["Dzień 2 · Wdzięczność", "Postawcie słoik i wrzućcie pierwszą karteczkę", TEAL],
    ["Dzień 3 · Obecność", "Pierwsze 3 minuty po powrocie bez logistyki", "#8E9460"],
  ];
  return (
    <div className="w-full h-full bg-white flex flex-col" style={{ padding: "18% 6% 6%", fontFamily: "-apple-system, system-ui, sans-serif" }}>
      <div className="flex justify-between" style={{ fontSize: "1.25cqw", color: "#111", fontWeight: 600, marginTop: "-12%", marginBottom: "10%" }}>
        <span>7:30</span>
        <span>●●● ▮</span>
      </div>
      <div style={{ fontSize: "1.3cqw", color: "#e0245e", fontWeight: 600 }}>‹ Grudzień</div>
      <div style={{ fontSize: "2.6cqw", color: "#111", fontWeight: 800, margin: "2% 0 6%" }}>Poniedziałek</div>
      <div className="grid grid-cols-7 text-center" style={{ fontSize: "1.05cqw", color: "#777", gap: "1%" }}>
        {["P", "W", "Ś", "C", "P", "S", "N"].map((d, i) => (
          <span key={i}>{d}</span>
        ))}
        {[1, 2, 3, 4, 5, 6, 7].map((d) => (
          <span key={d} className="mx-auto flex items-center justify-center rounded-full" style={{ width: "2.2cqw", height: "2.2cqw", fontSize: "1.2cqw", color: d === 1 ? "#fff" : "#111", background: d === 1 ? "#e0245e" : "transparent", fontWeight: 600 }}>
            {d}
          </span>
        ))}
      </div>
      <div style={{ borderTop: "1px solid #eee", marginTop: "6%", paddingTop: "4%" }}>
        {ev.map(([t, d, c], i) => (
          <div key={t} className="flex" style={{ gap: "4%", marginTop: i ? "5%" : 0 }}>
            <span style={{ fontSize: "1cqw", color: "#888", width: "16%", paddingTop: "1%" }}>{["7:30", "jutro", "śr"][i]}</span>
            <div className="flex-1" style={{ background: `${c}1f`, borderLeft: `0.45cqw solid ${c}`, borderRadius: "0.6cqw", padding: "3% 5%" }}>
              <div style={{ fontSize: "1.15cqw", fontWeight: 700, color: c }}>{t}</div>
              <div style={{ fontSize: "1cqw", color: "#333", lineHeight: 1.25, marginTop: "2%" }}>{d}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RealLockScreen() {
  return (
    <div className="w-full h-full relative" style={{ background: `radial-gradient(120% 80% at 30% 20%, #c9325f 0%, ${MALINA} 45%, #6e0d2c 100%)`, fontFamily: "-apple-system, system-ui, sans-serif" }}>
      <div className="absolute inset-x-0 text-center" style={{ top: "13%", color: KREM }}>
        <div style={{ fontSize: "1.3cqw", fontWeight: 600, opacity: 0.9 }}>poniedziałek, 1 grudnia</div>
        <div style={{ fontSize: "7cqw", fontWeight: 700, lineHeight: 1, letterSpacing: "-0.03em" }}>7:30</div>
      </div>
      <div className="absolute inset-x-0 text-center" style={{ top: "47%", color: KREM }}>
        <svg viewBox="0 0 40 36" style={{ width: "5cqw", margin: "0 auto 4%" }} aria-hidden="true">
          <path d="M20 34 C 6 24 1 16 4 9 C 7 2 16 2 20 9 C 24 2 33 2 36 9 C 39 16 34 24 20 34 Z" fill="none" stroke={KORAL} strokeWidth="2.6" />
        </svg>
        <div className="font-heading italic" style={{ fontSize: "3.4cqw", fontWeight: 700 }}>Dotyk</div>
        <div style={{ fontSize: "1cqw", opacity: 0.85, marginTop: "2%" }}>24 dni do większej bliskości</div>
      </div>
      <div className="absolute flex justify-between" style={{ left: "10%", right: "10%", bottom: "5%" }}>
        {[0, 1].map((k) => (
          <span key={k} className="rounded-full" style={{ width: "3.4cqw", height: "3.4cqw", background: "rgba(0,0,0,.25)" }} />
        ))}
      </div>
      <span className="absolute left-1/2 -translate-x-1/2 rounded-full bg-white/80" style={{ bottom: "1.6%", width: "35%", height: "0.5%" }} />
    </div>
  );
}

function Paper({ src, alt, style, z = 1 }: { src: string; alt: string; style: React.CSSProperties; z?: number }) {
  return (
    <div className="absolute bg-white" style={{ aspectRatio: "690 / 1039", padding: "0.4cqw", boxShadow: "0 1.6cqw 3cqw -1cqw rgba(42,49,82,.35), 0 0.2cqw 0.5cqw rgba(42,49,82,.15)", zIndex: z, ...style }}>
      <Image src={src} alt={alt} width={690} height={1039} className="w-full h-full object-cover" />
    </div>
  );
}

function Label({ n, text, style }: { n: number; text: string; style: React.CSSProperties }) {
  return (
    <span className="absolute z-40 flex items-center rounded-full bg-white shadow-lg whitespace-nowrap" style={{ gap: "0.8cqw", padding: "0.5cqw 1.4cqw 0.5cqw 0.5cqw", fontSize: "1.9cqw", fontWeight: 700, color: GRANAT, ...style }}>
      {n > 0 ? (
        <span className="rounded-full flex items-center justify-center" style={{ width: "3.6cqw", height: "3.6cqw", background: MALINA, color: KREM, fontSize: "1.9cqw" }}>{n}</span>
      ) : (
        <span style={{ width: "0.8cqw" }} />
      )}
      {text}
    </span>
  );
}

const SILHOUETTE_MASK = "linear-gradient(to bottom, #000 78%, transparent 100%), linear-gradient(to right, transparent 0%, #000 7%)";

/* ====================================================================
   PIERWSZY EKRAN: Ula i Krzysiek + okładka przewodnika
   ==================================================================== */
export function HeroGuideMockup() {
  return (
    <div className="w-full max-w-[600px] mx-auto">
      <div className="relative w-full" style={{ containerType: "inline-size", aspectRatio: "1 / 1.02" }}>
        <div className="absolute inset-[6%] rounded-full bg-[#FCEDF1] blur-3xl" aria-hidden="true" />

        {/* Ula i Krzysiek */}
        <div className="absolute" style={{ width: "64%", right: "0%", top: "0%", zIndex: 2 }}>
          <div className="absolute rounded-full" aria-hidden="true" style={{ left: "6%", right: "6%", top: "4%", aspectRatio: "1", background: "radial-gradient(circle at 50% 45%, #F7D3DE 0%, #FCEDF1 60%, rgba(252,237,241,0) 72%)" }} />
          <Image
            src="/images/ula-i-krzysiek-sylwetki.png"
            alt="Ula i Krzysiek Głowaccy, autorzy przewodnika"
            width={900}
            height={1200}
            priority
            className="relative w-full h-auto"
            style={{ filter: "drop-shadow(0 1.2cqw 2cqw rgba(42,49,82,.18))", WebkitMaskImage: SILHOUETTE_MASK, maskImage: SILHOUETTE_MASK, WebkitMaskComposite: "source-in", maskComposite: "intersect" }}
          />
        </div>

        {/* Okładka przewodnika jako książka */}
        <div
          className="absolute"
          style={{ width: "46%", left: "4%", top: "24%", zIndex: 5, transform: "rotate(-4deg)", borderRadius: "0.6cqw 1.4cqw 1.4cqw 0.6cqw", overflow: "hidden", boxShadow: "0 3.5cqw 6cqw -1.5cqw rgba(42,49,82,.45), 0 0.4cqw 1cqw rgba(42,49,82,.18)" }}
        >
          <Image src="/images/okladka-przewodnik.jpg" alt="Okładka: 24 dni do większej bliskości. Praktyczny przewodnik po bliskości dla par" width={1726} height={2590} priority className="block w-full h-auto" />
          <span className="absolute inset-y-0 left-0 pointer-events-none" style={{ width: "5%", background: "linear-gradient(to right, rgba(42,49,82,.22), rgba(42,49,82,0))" }} aria-hidden="true" />
          <span className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(120deg, rgba(255,255,255,.25) 0%, rgba(255,255,255,0) 35%)" }} aria-hidden="true" />
        </div>

        <span className="absolute rounded-full bg-white shadow-md whitespace-nowrap" style={{ right: "6%", bottom: "10%", zIndex: 6, fontSize: "3cqw", fontWeight: 700, color: GRANAT, padding: "1.2cqw 3cqw" }}>
          Przewodnik <span style={{ color: MALINA }}>+ 5 bonusów</span>
        </span>
      </div>
    </div>
  );
}

export function BundleMockup() {
  return (
    <div className="w-full max-w-[640px] mx-auto">
      <div className="relative w-full" style={{ containerType: "inline-size", aspectRatio: "1 / 1.08" }}>
        <div className="absolute inset-[4%] rounded-full bg-[#FCEDF1] blur-3xl" aria-hidden="true" />

        {/* 4. Pakiet do druku: wydrukowane kartki */}
        <Paper src="/images/po-24.jpg" alt="Wydruk: plan po 24 dniach" style={{ width: "25%", left: "0%", top: "13%", transform: "rotate(-11deg)" }} />
        <Paper src="/images/kolo.jpg" alt="Wydruk: koło bliskości" style={{ width: "25%", left: "5%", top: "9%", transform: "rotate(-4deg)" }} z={2} />

        {/* 3. Zajrzyj do swojego plecaka */}
        <Paper src="/images/dla-chetnych.jpg" alt="Zeszyt ćwiczeń „Zajrzyj do swojego plecaka”: ćwiczenia do autorefleksji" style={{ width: "26%", right: "1%", top: "10%", transform: "rotate(6deg)" }} />

        {/* Ula i Krzysiek za tabletem */}
        <div className="absolute" style={{ width: "50%", left: "25%", top: "3%", zIndex: 3 }}>
          <div className="absolute rounded-full" aria-hidden="true" style={{ left: "6%", right: "6%", top: "4%", aspectRatio: "1", background: "radial-gradient(circle at 50% 45%, #F7D3DE 0%, #FCEDF1 60%, rgba(252,237,241,0) 72%)" }} />
          <Image
            src="/images/ula-i-krzysiek-sylwetki.png"
            alt="Ula i Krzysiek Głowaccy, autorzy przewodnika"
            width={900}
            height={1200}
            priority
            className="relative w-full h-auto"
            style={{ filter: "drop-shadow(0 1.2cqw 2cqw rgba(42,49,82,.18))", WebkitMaskImage: SILHOUETTE_MASK, maskImage: SILHOUETTE_MASK, WebkitMaskComposite: "source-in", maskComposite: "intersect" }}
          />
        </div>

        {/* Przewodnik na tablecie */}
        <div
          className="absolute"
          style={{ width: "62%", left: "19%", top: "44%", zIndex: 5, aspectRatio: "4 / 3", borderRadius: "3.2cqw", background: "linear-gradient(145deg,#4a5170,#1c2137 45%,#2a3152)", padding: "2.2cqw", boxShadow: "0 3cqw 6cqw -1.5cqw rgba(42,49,82,.5), inset 0 0 0 0.25cqw rgba(255,255,255,.12)" }}
        >
          <div className="relative w-full h-full overflow-hidden flex bg-[#FDFCF8]" style={{ borderRadius: "1.2cqw" }}>
            <Image src="/images/dzien-1.jpg" alt="Przewodnik: Dzień 1, praktyka Dotyk" width={690} height={1039} className="h-full w-1/2 object-cover object-top" />
            <span className="w-px bg-[#2A3152]/15" />
            <Image src="/images/dzien-2.jpg" alt="Przewodnik: Dzień 2, praktyka Wdzięczność" width={690} height={1039} className="h-full w-1/2 object-cover object-top" />
            <span className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(115deg, rgba(255,255,255,.22) 0%, rgba(255,255,255,0) 30%)" }} />
          </div>
        </div>

        {/* 1. Kalendarz */}
        <RealPhone style={{ width: "21%", left: "5%", top: "56%", transform: "rotate(-5deg)", zIndex: 10 }}>
          <RealCalendar />
        </RealPhone>

        {/* 2. Tapeta */}
        <RealPhone style={{ width: "20%", right: "5%", top: "57%", transform: "rotate(5deg)", zIndex: 10 }}>
          <RealLockScreen />
        </RealPhone>

        <Label n={0} text="Przewodnik" style={{ left: "36%", top: "41%" }} />
        <Label n={1} text="Codzienne przypomnienia" style={{ left: "0%", top: "51%" }} />
        <Label n={2} text="Tapety wspierające bliskość" style={{ right: "2%", top: "52%" }} />
        <Label n={3} text="Poznaj lepiej siebie" style={{ right: "0%", top: "5%" }} />
        <Label n={4} text="Pakiet do druku" style={{ left: "0%", top: "5%" }} />
      </div>
    </div>
  );
}

export function WallScreen({ word, bg, fg }: { word: string; bg: string; fg: string }) {
  return (
    <div className="w-full h-full relative" style={{ background: bg, fontFamily: "-apple-system, system-ui, sans-serif" }}>
      <div className="absolute inset-x-0 text-center" style={{ top: "13%", color: fg }}>
        <div style={{ fontSize: "1.25cqw", fontWeight: 600, opacity: 0.9 }}>poniedziałek, 1 grudnia</div>
        <div style={{ fontSize: "5.4cqw", fontWeight: 700, lineHeight: 1, letterSpacing: "-0.03em" }}>7:30</div>
      </div>
      <div className="absolute inset-x-0 text-center" style={{ top: "50%", color: fg }}>
        <svg viewBox="0 0 40 36" style={{ width: "3.6cqw", margin: "0 auto 4%" }} aria-hidden="true">
          <path d="M20 34 C 6 24 1 16 4 9 C 7 2 16 2 20 9 C 24 2 33 2 36 9 C 39 16 34 24 20 34 Z" fill="none" stroke={fg} strokeOpacity=".8" strokeWidth="2.6" />
        </svg>
        <div className="font-heading italic" style={{ fontSize: "2.5cqw", fontWeight: 700, lineHeight: 1.1, padding: "0 6%" }}>{word}</div>
      </div>
      <span className="absolute left-1/2 -translate-x-1/2 rounded-full" style={{ bottom: "1.6%", width: "35%", height: "0.6%", background: fg, opacity: 0.7 }} />
    </div>
  );
}

const WALLS = [
  { word: "Dotyk", bg: `radial-gradient(120% 80% at 30% 20%, #c9325f, ${MALINA} 50%, #6e0d2c)`, fg: KREM },
  { word: "Wdzięczność", bg: `radial-gradient(120% 80% at 30% 20%, #4f8496, ${TEAL} 55%, #1f3d48)`, fg: KREM },
  { word: "Obecność", bg: `radial-gradient(120% 80% at 30% 20%, #e3e6c6, ${SZALWIA} 60%, #9aa067)`, fg: GRANAT },
  { word: "Wspólna radość", bg: `radial-gradient(120% 80% at 30% 20%, #ffc0bb, ${KORAL} 60%, #d85f62)`, fg: GRANAT },
];

/* Ilustracje bonusów – w tym samym stylu co mockup w hero */
export function BonusArt({ i }: { i: number }) {
  const bg = ["#EBF2F5", "#FCEDF1", "#EEF3ED", "#FDF0EE", "#F5F1E7"][i];
  return (
    <div className="relative w-full overflow-hidden rounded-2xl" style={{ containerType: "inline-size", aspectRatio: "4 / 3", background: `radial-gradient(90% 90% at 50% 40%, #ffffff 0%, ${bg} 70%)` }}>
      {i === 0 && (
        <>
          <RealPhone style={{ width: "30%", left: "35%", top: "7%", transform: "rotate(-3deg)" }}>
            <RealCalendar />
          </RealPhone>
          <div className="absolute bg-white rounded-xl shadow-lg" style={{ left: "6%", top: "30%", width: "32%", padding: "2.2cqw", fontSize: "2.3cqw", color: GRANAT, transform: "rotate(-4deg)" }}>
            <div style={{ fontWeight: 700, color: TEAL }}>Przypomnienie · 7:30</div>
            <div style={{ marginTop: "1cqw", lineHeight: 1.3 }}>Dzień 1 · Dotyk: przytulcie się, zanim sięgniecie po telefon</div>
          </div>
          <div className="absolute rounded-xl shadow-lg" style={{ right: "5%", top: "58%", width: "28%", padding: "2cqw", fontSize: "2.2cqw", background: TEAL, color: KREM, transform: "rotate(4deg)", fontWeight: 600, lineHeight: 1.3 }}>
            24 wydarzenia, jedno na każdy dzień
          </div>
        </>
      )}
      {i === 1 &&
        WALLS.map((w, k) => (
          <RealPhone key={w.word} style={{ width: "21%", left: `${4 + k * 23.5}%`, top: k % 2 ? "12%" : "6%", transform: `rotate(${[-5, -1.5, 1.5, 5][k]}deg)` }}>
            <WallScreen {...w} />
          </RealPhone>
        ))}
      {i === 2 && (
        <>
          <Paper src="/images/dla-chetnych.jpg" alt="Zeszyt ćwiczeń „Zajrzyj do swojego plecaka”: ćwiczenia do autorefleksji" style={{ width: "36%", left: "12%", top: "8%", transform: "rotate(-6deg)" }} />
          <div className="absolute" style={{ width: "36%", left: "46%", top: "10%", aspectRatio: "690 / 1039", transform: "rotate(5deg)", background: "#fff", boxShadow: "0 1.6cqw 3cqw -1cqw rgba(42,49,82,.35)", padding: "4cqw 3.5cqw", zIndex: 2 }}>
            <div className="font-heading" style={{ fontSize: "3.2cqw", fontWeight: 700, color: GRANAT, lineHeight: 1.15 }}>4. Jak proszę o bliskość</div>
            {Array.from({ length: 11 }).map((_, k) => (
              <div key={k} style={{ borderBottom: "1px solid #d9dbe3", height: "4.2cqw" }} />
            ))}
            <svg viewBox="0 0 100 20" style={{ position: "absolute", left: "12%", top: "30%", width: "70%" }} aria-hidden="true">
              <path d="M2 12 C 10 4, 16 16, 24 9 S 38 4, 44 11 S 58 14, 64 8 S 78 6, 86 10" fill="none" stroke={MALINA} strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </div>
        </>
      )}
      {i === 3 && (
        <>
          <Paper src="/images/po-24.jpg" alt="Wydruk: plan po 24 dniach" style={{ width: "30%", left: "5%", top: "10%", transform: "rotate(-8deg)" }} />
          <Paper src="/images/kolo.jpg" alt="Wydruk: koło bliskości" style={{ width: "30%", left: "28%", top: "5%", transform: "rotate(2deg)" }} z={2} />
          <Jar style={{ position: "absolute", width: "24%", right: "8%", top: "26%", zIndex: 3 }} />
          <div className="absolute bg-[#FFF7D6] shadow-md" style={{ width: "15%", aspectRatio: "1", right: "28%", top: "62%", transform: "rotate(-8deg)", padding: "1.4cqw", zIndex: 4, fontSize: "2cqw", color: GRANAT, fontWeight: 600, lineHeight: 1.2 }}>
            Dziękuję Ci za…
          </div>
        </>
      )}
      {i === 4 && (
        <>
          {/* Arkusz w tle: sugeruje, ze kart jest wiecej niz jedna strona */}
          <div
            className="absolute bg-white"
            style={{
              width: "40%", left: "36%", top: "14%", aspectRatio: "690 / 976",
              boxShadow: "0 1.2cqw 2.4cqw -1cqw rgba(42,49,82,.3)",
              transform: "rotate(6deg)", zIndex: 1,
            }}
            aria-hidden="true"
          />
          {/* Arkusz na wierzchu: 24 dni jako karty do odhaczania */}
          <div
            className="absolute bg-white"
            style={{
              width: "48%", left: "7%", top: "5%", aspectRatio: "690 / 976",
              boxShadow: "0 1.6cqw 3cqw -1cqw rgba(42,49,82,.35), 0 0.2cqw 0.5cqw rgba(42,49,82,.15)",
              transform: "rotate(-3deg)", zIndex: 2, padding: "3cqw 2.6cqw",
            }}
          >
            <div style={{ fontSize: "1.6cqw", fontWeight: 700, letterSpacing: ".12em", color: MALINA }}>
              24 PRAKTYKI · DO DRUKU
            </div>
            <div style={{ display: "grid", gap: "1.1cqw", marginTop: "2cqw" }}>
              {([
                ["1", "Dotyk", MALINA, true],
                ["2", "Wdzięczność", TEAL, true],
                ["3", "Obecność", SZALWIA, true],
                ["4", "Wspólna radość", KORAL, false],
                ["5", "Dotyk", MALINA, false],
                ["6", "Wdzięczność", TEAL, false],
              ] as [string, string, string, boolean][]).map(([n, name, col, done]) => (
                <div
                  key={n}
                  className="flex items-center"
                  style={{ gap: "1.4cqw", borderLeft: `0.7cqw solid ${col}`, paddingLeft: "1.4cqw", height: "4.6cqw" }}
                >
                  <span className="font-heading" style={{ fontSize: "2.6cqw", fontWeight: 700, color: GRANAT, minWidth: "3cqw" }}>
                    {n}
                  </span>
                  <span style={{ fontSize: "2cqw", fontWeight: 600, color: GRANAT, flex: 1 }}>{name}</span>
                  <span
                    className="flex items-center justify-center"
                    style={{
                      width: "3cqw", height: "3cqw", borderRadius: "0.6cqw",
                      border: `0.25cqw solid ${done ? MALINA : "#C9CCD8"}`,
                      background: done ? MALINA : "transparent",
                      color: KREM, fontSize: "2cqw", fontWeight: 700, lineHeight: 1,
                    }}
                  >
                    {done ? "✓" : ""}
                  </span>
                </div>
              ))}
            </div>
          </div>
          {/* Magnes: arkusz wisi na lodowce */}
          <div
            className="absolute rounded-full"
            style={{
              width: "5.4%", aspectRatio: "1", left: "28%", top: "2%", zIndex: 3,
              background: `radial-gradient(70% 70% at 35% 30%, #ffffff 0%, ${KORAL} 65%)`,
              boxShadow: "0 0.6cqw 1.2cqw -0.3cqw rgba(42,49,82,.45)",
            }}
            aria-hidden="true"
          />
          <div
            className="absolute rounded-xl shadow-lg"
            style={{
              right: "4%", top: "72%", width: "32%", padding: "2cqw",
              background: GRANAT, color: KREM, transform: "rotate(4deg)", zIndex: 4,
              fontSize: "2.2cqw", fontWeight: 600, lineHeight: 1.3,
            }}
          >
            Wszystkie 24 dni na lodówce
          </div>
        </>
      )}
    </div>
  );
}

/* Ilustracje do „Jak to działa w 3 krokach” */
export function StepArt({ i }: { i: number }) {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl" style={{ containerType: "inline-size", aspectRatio: "4 / 3", background: ["#FCEDF1", "#EEF3ED", "#EBF2F5"][i] }}>
      {i === 0 && (
        <div className="absolute bg-white rounded-xl shadow-xl" style={{ left: "8%", right: "8%", top: "12%", padding: "4cqw", fontFamily: "-apple-system, system-ui, sans-serif" }}>
          <div className="flex items-center" style={{ gap: "2.5cqw" }}>
            <span className="rounded-full flex items-center justify-center" style={{ width: "8cqw", height: "8cqw", background: MALINA, color: KREM, fontSize: "3.4cqw", fontWeight: 700 }}>SR</span>
            <div>
              <div style={{ fontSize: "3.4cqw", fontWeight: 700, color: GRANAT }}>Szczęśliwi Razem</div>
              <div style={{ fontSize: "3cqw", color: GRANAT }}>Wasz pakiet materiałów „24 dni do większej bliskości”</div>
            </div>
          </div>
          <div className="flex flex-wrap" style={{ gap: "1.6cqw", marginTop: "4cqw" }}>
            {["Przewodnik.pdf", "Przewodnik na telefon.pdf", "Kalendarz.ics", "Tapety.zip", "Zajrzyj do swojego plecaka.pdf", "Pakiet do druku.pdf", "24 praktyki.pdf"].map((f, k) => (
              <span key={f} className="rounded-md" style={{ fontSize: "2.6cqw", padding: "1cqw 1.8cqw", background: [MALINA, TEAL, SZALWIA, KORAL, GRANAT][k % 5] + "22", color: GRANAT, fontWeight: 600 }}>
                {f}
              </span>
            ))}
          </div>
        </div>
      )}
      {i === 1 && (
        <>
          <Paper src="/images/kolo.jpg" alt="Koło bliskości z przewodnika" style={{ width: "40%", left: "10%", top: "8%", transform: "rotate(-5deg)" }} />
          <RealPhone style={{ width: "26%", right: "14%", top: "10%", transform: "rotate(5deg)" }}>
            <RealCalendar />
          </RealPhone>
        </>
      )}
      {i === 2 && (
        <>
          <Paper src="/images/dzien-1.jpg" alt="Przewodnik: Dzień 1" style={{ width: "40%", left: "8%", top: "8%", transform: "rotate(-4deg)" }} />
          <div className="absolute flex flex-col" style={{ right: "6%", top: "18%", width: "42%", gap: "2.4cqw" }}>
            {[
              ["Szybko", "kilka minut", KORAL, GRANAT],
              ["Na spokojnie", "5–15 min", SZALWIA, GRANAT],
              ["Na więcej", "kiedy macie ochotę", TEAL, KREM],
            ].map(([t, d, c, f]) => (
              <div key={t} className="rounded-xl shadow-md" style={{ background: c, color: f, padding: "2.2cqw 3cqw" }}>
                <div style={{ fontSize: "3.6cqw", fontWeight: 700 }}>{t}</div>
                <div style={{ fontSize: "2.8cqw", fontWeight: 500 }}>{d}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ====================================================================
   ŚCIEŻKA PRZEZ ŁĄKĘ
   ==================================================================== */
export function MeadowPath() {
  return (
    <svg viewBox="0 0 800 220" className="w-full h-auto" role="img" aria-label="Ilustracja: ścieżka przez łąkę, wydeptana krok po kroku">
      <path d="M0 150 C 150 110 260 140 400 120 C 560 98 650 130 800 110 V220 H0 Z" fill={SZALWIA} opacity="0.55" />
      <path d="M0 175 C 180 150 330 185 470 165 C 610 146 700 170 800 160 V220 H0 Z" fill={SZALWIA} opacity="0.85" />
      {/* ścieżka */}
      <path d="M60 210 C 200 190 220 150 360 150 C 500 150 520 118 640 112 C 700 109 740 104 780 100" fill="none" stroke={KREM} strokeWidth="18" strokeLinecap="round" />
      <path d="M60 210 C 200 190 220 150 360 150 C 500 150 520 118 640 112 C 700 109 740 104 780 100" fill="none" stroke={MALINA} strokeWidth="3" strokeDasharray="2 14" strokeLinecap="round" />
      {/* trawy i kwiaty */}
      {[
        [90, 160], [150, 150], [260, 170], [300, 135], [430, 180], [470, 130], [560, 160], [600, 100], [700, 150], [740, 128],
      ].map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x} ${y} q -4 -16 -10 -22 M${x} ${y} q 1 -18 2 -26 M${x} ${y} q 6 -14 12 -20`} stroke={TEAL} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />
          {i % 2 === 0 && <circle cx={x + 2} cy={y - 28} r="5" fill={i % 4 === 0 ? KORAL : MALINA} />}
        </g>
      ))}
      {/* dwie osoby na końcu ścieżki */}
      <g transform="translate(700 48)">
        <circle cx="0" cy="0" r="9" fill={GRANAT} />
        <path d="M-10 46 v-22 a10 10 0 0 1 20 0 v22" fill={GRANAT} />
        <circle cx="26" cy="4" r="8.5" fill={MALINA} />
        <path d="M16 50 v-20 a10 10 0 0 1 20 0 v20" fill={MALINA} />
        <path d="M10 30 q 4 4 8 0" stroke={KREM} strokeWidth="2.5" fill="none" />
      </g>
    </svg>
  );
}

/* ====================================================================
   KALENDARZ 24 DNI W KOLORACH PRAKTYK
   ==================================================================== */
const PRACTICE = [
  { n: "Dotyk", c: MALINA, on: KREM },
  { n: "Wdzięczność", c: TEAL, on: KREM },
  { n: "Obecność", c: SZALWIA, on: GRANAT },
  { n: "Wspólna radość", c: KORAL, on: GRANAT },
];

export function DayGrid() {
  return (
    <div className="rounded-3xl bg-white border border-[#2A3152]/10 p-5 sm:p-8 shadow-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
        <h3 className="font-heading font-bold text-2xl">Wasze 24 dni w jednym spojrzeniu</h3>
        <div className="flex flex-wrap gap-3 text-sm">
          {PRACTICE.map((p) => (
            <span key={p.n} className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full" style={{ background: p.c }} />
              {p.n}
            </span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-12 gap-2">
        <div className="col-span-2 sm:col-span-2 rounded-xl border-2 border-dashed border-[#2A3152]/30 flex flex-col items-center justify-center py-2 text-center">
          <span className="text-[10px] font-bold uppercase tracking-wider">Dzień 0</span>
          <span className="text-xs">koło bliskości</span>
        </div>
        {Array.from({ length: 24 }).map((_, i) => {
          const p = PRACTICE[i % 4];
          return (
            <div key={i} className="rounded-xl aspect-square flex flex-col items-center justify-center" style={{ background: p.c, color: p.on }}>
              <span className="font-heading font-bold text-lg sm:text-xl leading-none">{i + 1}</span>
            </div>
          );
        })}
        <div className="col-span-2 sm:col-span-2 rounded-xl border-2 border-dashed border-[#AC1644]/50 flex flex-col items-center justify-center py-2 text-center">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#AC1644]">Po 24 dniach</span>
          <span className="text-xs">plan na dłużej</span>
        </div>
      </div>
      <p className="mt-4 text-sm text-[#2A3152]/85">Każda praktyka wraca sześć razy, za każdym razem z innym zadaniem. Dni możecie zamieniać i przesuwać.</p>
    </div>
  );
}

/* ====================================================================
   KOŁO BLISKOŚCI (5 warstw)
   ==================================================================== */
export function ClosenessWheel() {
  const axes = ["Emocjonalna", "Intelektualna", "Fizyczna", "Codzienna", "Zespołowa"];
  const cx = 160, cy = 150, R = 100;
  const pt = (i: number, r: number) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  const poly = (vals: number[]) => vals.map((v, i) => pt(i, (R * v) / 10).join(",")).join(" ");
  return (
    <svg viewBox="0 0 320 300" className="w-full h-auto max-w-[340px]" role="img" aria-label="Koło bliskości: pięć warstw bliskości oceniane w skali 1–10">
      {[2, 4, 6, 8, 10].map((l) => (
        <polygon key={l} points={poly([l, l, l, l, l])} fill="none" stroke={GRANAT} strokeOpacity="0.15" />
      ))}
      {axes.map((_, i) => {
        const [x, y] = pt(i, R);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={GRANAT} strokeOpacity="0.15" />;
      })}
      <polygon points={poly([6, 5, 4, 3, 7])} fill={KORAL} fillOpacity="0.35" stroke={MALINA} strokeWidth="2.5" strokeLinejoin="round" />
      {[6, 5, 4, 3, 7].map((v, i) => {
        const [x, y] = pt(i, (R * v) / 10);
        return <circle key={i} cx={x} cy={y} r="4" fill={MALINA} />;
      })}
      {axes.map((a, i) => {
        const [x, y] = pt(i, R + 24);
        return (
          <text key={a} x={x} y={y + 4} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={GRANAT} fontFamily="var(--font-montserrat)">
            {a}
          </text>
        );
      })}
    </svg>
  );
}

/* ====================================================================
   SCHEMAT: jak mały gest buduje bliskość
   ==================================================================== */
export function GestureFlow() {
  const steps = [
    ["Mały gest", MALINA, KREM],
    ["Czuję, że mnie zauważasz", KORAL, GRANAT],
    ["Więcej bezpieczeństwa i zaufania", SZALWIA, GRANAT],
    ["Łatwiej mi się odsłonić", TEAL, KREM],
    ["Więcej troski i kontaktu", GRANAT, KREM],
  ];
  return (
    <div className="flex flex-col md:flex-row items-stretch md:items-center justify-center gap-2">
      {steps.map(([t, bg, fg], i) => (
        <React.Fragment key={t}>
          <div className="rounded-2xl px-4 py-3 text-center text-sm font-semibold md:flex-1 shadow-sm" style={{ background: bg, color: fg }}>
            {t}
          </div>
          {i < steps.length - 1 && (
            <span className="text-[#AC1644] text-xl font-bold self-center rotate-90 md:rotate-0" aria-hidden="true">
              →
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

/* ====================================================================
   Paski czasu dla trzech wersji dnia
   ==================================================================== */
export function TimeBar({ pct, color }: { pct: number; color: string }) {
  return (
    <div className="h-2.5 w-full rounded-full bg-white/80 overflow-hidden mt-4" aria-hidden="true">
      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

/* ====================================================================
   CZAT PARY: dzień logistyki + jedna wiadomość z dnia 6
   ==================================================================== */
export function ChatStory() {
  const msgs: [string, "a" | "b", string][] = [
    ["7:42", "a", "Kupisz chleb?"],
    ["7:43", "b", "Ok"],
    ["11:15", "a", "Kto dziś odbiera dzieci?"],
    ["11:20", "b", "Ja. Ale będę później"],
    ["15:02", "a", "Zapłaciłeś za prąd?"],
    ["18:30", "b", "Stoję w korku"],
  ];
  return (
    <div className="relative mx-auto w-full max-w-[330px]">
      {/* boczne przyciski */}
      <span className="absolute -left-[3px] top-[110px] w-[4px] h-[34px] rounded-l bg-[#1c2137]" />
      <span className="absolute -left-[3px] top-[160px] w-[4px] h-[56px] rounded-l bg-[#1c2137]" />
      <span className="absolute -right-[3px] top-[140px] w-[4px] h-[74px] rounded-r bg-[#1c2137]" />
      <div
        className="relative rounded-[3rem] p-[11px]"
        style={{
          background: "linear-gradient(145deg,#4a5170,#1c2137 40%,#2a3152)",
          boxShadow: "0 40px 70px -25px rgba(42,49,82,.55), 0 10px 20px rgba(42,49,82,.2), inset 0 0 0 1.5px rgba(255,255,255,.14)",
        }}
      >
      <div className="relative rounded-[2.4rem] bg-[#FDFCF8] overflow-hidden" style={{ fontFamily: "-apple-system, system-ui, sans-serif" }}>
        <span className="absolute left-1/2 -translate-x-1/2 top-[10px] z-20 w-[96px] h-[28px] rounded-full bg-black" />
        <span className="absolute inset-0 z-10 pointer-events-none" style={{ background: "linear-gradient(115deg, rgba(255,255,255,.35) 0%, rgba(255,255,255,0) 32%)" }} />
        <div className="flex justify-between px-7 pt-[14px] text-[13px] font-semibold text-[#111]">
          <span>20:14</span>
          <span className="flex items-center gap-1">
            <span className="inline-flex items-end gap-[2px] h-[10px]">{[4, 6, 8, 10].map((h) => <span key={h} className="w-[3px] rounded-sm bg-[#111]" style={{ height: h }} />)}</span>
            <span className="ml-1 inline-block w-[22px] h-[11px] rounded-[3px] border border-[#111] p-[1px]"><span className="block h-full w-[70%] rounded-[1px] bg-[#111]" /></span>
          </span>
        </div>
        <div className="flex flex-col items-center pt-4 pb-3 border-b border-[#2A3152]/10 bg-[#F6F4ED]/70 backdrop-blur">
          <span className="absolute left-4 top-[58px] text-[#0a7aff] text-2xl leading-none">‹</span>
          <span className="w-11 h-11 rounded-full flex items-center justify-center text-[#FDFCF8] text-lg font-semibold" style={{ background: "linear-gradient(160deg,#F38080,#AC1644)" }}>♥</span>
          <div className="text-[12px] font-semibold text-[#111] mt-1">Kochanie ›</div>
        </div>
        <div className="px-4 py-4 space-y-2 text-[13px]">
          {msgs.map(([t, who, text]) => (
            <div key={t} className={`flex ${who === "b" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[75%] rounded-2xl px-3 py-1.5 ${who === "b" ? "bg-[#EBF2F5] rounded-br-md" : "bg-[#F6F4ED] rounded-bl-md"}`}>
                <span className="text-[#2A3152]">{text}</span>
                <span className="ml-2 text-[10px] text-[#2A3152]/60">{t}</span>
              </div>
            </div>
          ))}
          <div className="flex justify-center py-2">
            <span className="rounded-full bg-[#346070] text-[#FDFCF8] text-[11px] font-bold uppercase tracking-wider px-3 py-1">Dzień 6 · Wdzięczność</span>
          </div>
          <div className="flex justify-end">
            <div className="max-w-[85%] rounded-2xl rounded-br-md px-3.5 py-2.5 bg-[#AC1644] text-[#FDFCF8] shadow-md">
              Cenię to, jak cierpliwie rozmawiałeś dziś z moją mamą. Dziękuję.
              <span className="ml-2 text-[10px] text-[#FDFCF8]/80">20:14</span>
            </div>
          </div>
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-md px-3 py-1.5 bg-[#FCEDF1] text-[#2A3152]">
              Nie spodziewałem się. Miło ♥<span className="ml-2 text-[10px] text-[#2A3152]/60">20:16</span>
            </div>
          </div>
        </div>
        <div className="flex justify-center pb-2 pt-1"><span className="w-[120px] h-[5px] rounded-full bg-[#111]" /></div>
      </div>
      </div>
    </div>
  );
}


/* ====================================================================
   PREZENTY: pudełko do rozpakowania
   ==================================================================== */
export const GIFT_COLORS = [
  { box: TEAL, ribbon: KORAL },
  { box: SZALWIA, ribbon: MALINA },
  { box: KORAL, ribbon: TEAL },
  { box: MALINA, ribbon: SZALWIA },
];

/* rozjaśnij / przyciemnij kolor HEX */
function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(amt >= 0 ? c + (255 - c) * amt : c * (1 + amt))));
  const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}
type P = [number, number];
const lerp = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const pts = (...p: P[]) => p.map((q) => q.join(",")).join(" ");
/* pas wstążki na czworokącie a-b (górna krawędź) / d-c (dolna) */
const band = (a: P, b: P, c: P, d: P, t0 = 0.43, t1 = 0.57) => pts(lerp(a, b, t0), lerp(a, b, t1), lerp(d, c, t1), lerp(d, c, t0));

export function GiftBox({ box, ribbon, open = false, style, className }: { box: string; ribbon: string; open?: boolean; style?: React.CSSProperties; className?: string }) {
  const id = useId().replace(/:/g, "");
  // pudełko (rzut 3/4)
  const bA: P = [20, 80], bB: P = [86, 92], bC: P = [122, 79], bBb: P = [86, 142], bAb: P = [20, 130], bCb: P = [122, 128];
  // wieczko
  const lA: P = [13, 66], lB: P = [88, 79], lC: P = [128, 65], lD: P = [53, 53];
  const lAb: P = [13, 81], lBb: P = [88, 95], lCb: P = [128, 80];
  const center = lerp(lerp(lA, lC, 0.5), lerp(lB, lD, 0.5), 0.5);
  return (
    <svg viewBox="0 0 140 152" style={style} className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`f${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={shade(box, 0.12)} />
          <stop offset="1" stopColor={shade(box, -0.12)} />
        </linearGradient>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={shade(box, -0.22)} />
          <stop offset="1" stopColor={shade(box, -0.4)} />
        </linearGradient>
        <linearGradient id={`t${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={shade(box, 0.35)} />
          <stop offset="1" stopColor={shade(box, 0.1)} />
        </linearGradient>
        <linearGradient id={`r${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={shade(ribbon, -0.15)} />
          <stop offset=".45" stopColor={shade(ribbon, 0.35)} />
          <stop offset="1" stopColor={shade(ribbon, -0.1)} />
        </linearGradient>
        <radialGradient id={`k${id}`} cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor={shade(ribbon, 0.45)} />
          <stop offset=".6" stopColor={ribbon} />
          <stop offset="1" stopColor={shade(ribbon, -0.3)} />
        </radialGradient>
      </defs>
      <ellipse cx="72" cy="143" rx="58" ry="6" fill={GRANAT} opacity=".16" />
      {/* korpus */}
      <polygon points={pts(bA, bB, bBb, bAb)} fill={`url(#f${id})`} />
      <polygon points={pts(bB, bC, bCb, bBb)} fill={`url(#s${id})`} />
      <polygon points={band(bA, bB, bBb, bAb)} fill={`url(#r${id})`} />
      <polygon points={band(bB, bC, bCb, bBb)} fill={shade(ribbon, -0.28)} />
      {/* cień pod wieczkiem */}
      <polygon points={pts(bA, bB, bC, [122, 86], [86, 99], [20, 87])} fill="#000" opacity=".14" />
      {/* wieczko */}
      <g style={{ transformOrigin: "70px 70px", transformBox: "view-box", transition: "transform .7s cubic-bezier(.2,.9,.3,1.25)", transform: open ? "translate(-4px,-34px) rotate(-14deg)" : "none" }}>
        <polygon points={pts(lA, lB, lBb, lAb)} fill={shade(box, 0.05)} />
        <polygon points={pts(lB, lC, lCb, lBb)} fill={shade(box, -0.3)} />
        <polygon points={pts(lA, lB, lC, lD)} fill={`url(#t${id})`} />
        <polygon points={band(lA, lB, lBb, lAb)} fill={`url(#r${id})`} />
        <polygon points={band(lB, lC, lCb, lBb)} fill={shade(ribbon, -0.28)} />
        <polygon points={band(lA, lB, lC, lD)} fill={shade(ribbon, 0.15)} />
        <polygon points={band(lB, lC, lD, lA)} fill={shade(ribbon, 0.05)} />
        {/* kokarda */}
        <g transform={`translate(${center[0]} ${center[1]})`}>
          <path d="M0 0 C -6 10, -12 18, -20 24 L -14 25 L -11 31 C -6 22, -2 12, 0 0 Z" fill={shade(ribbon, -0.15)} />
          <path d="M0 0 C 6 10, 14 16, 22 21 L 16 23 L 15 29 C 8 20, 3 11, 0 0 Z" fill={shade(ribbon, -0.25)} />
          <path d="M0 0 C -10 -18, -34 -22, -34 -8 C -34 2, -16 4, 0 0 Z" fill={`url(#k${id})`} />
          <path d="M0 0 C 10 -18, 34 -22, 34 -8 C 34 2, 16 4, 0 0 Z" fill={`url(#k${id})`} />
          <path d="M-4 -2 C -12 -10, -24 -12, -27 -7" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M4 -2 C 12 -10, 24 -12, 27 -7" fill="none" stroke="#000" strokeOpacity=".15" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx="0" cy="-1" rx="6.5" ry="5.5" fill={`url(#k${id})`} stroke={shade(ribbon, -0.35)} strokeWidth=".8" />
        </g>
      </g>
    </svg>
  );
}

/* Mockup: przewodnik na tablecie + 4 prezenty dookoła */
export function EbookGiftsMockup({ gifts = true }: { gifts?: boolean }) {
  const names = ["Codzienne przypomnienia", "Tapety wspierające bliskość", "Poznaj lepiej siebie", "Karty do wspólnej pracy"];
  const pos: React.CSSProperties[] = [
    { left: "0%", top: "56%" },
    { left: "20%", top: "70%" },
    { right: "20%", top: "70%" },
    { right: "0%", top: "56%" },
  ];
  return (
    <div className="relative w-full" style={{ containerType: "inline-size", aspectRatio: gifts ? "1 / 0.82" : "1 / 0.6" }}>
      <div className="absolute inset-[6%] rounded-full bg-[#FCEDF1] blur-3xl" aria-hidden="true" />
      <Paper src="/images/okladka.jpg" alt="Okładka przewodnika" style={{ width: "28%", left: "4%", top: "2%", transform: "rotate(-8deg)" }} />
      <div
        className="absolute"
        style={{ width: "66%", left: "22%", top: "4%", zIndex: 5, aspectRatio: "4 / 3", borderRadius: "3.4cqw", background: "linear-gradient(145deg,#4a5170,#1c2137 45%,#2a3152)", padding: "2.3cqw", boxShadow: "0 3cqw 6cqw -1.5cqw rgba(42,49,82,.5), inset 0 0 0 0.25cqw rgba(255,255,255,.12)" }}
      >
        <div className="relative w-full h-full overflow-hidden flex bg-[#FDFCF8]" style={{ borderRadius: "1.3cqw" }}>
          <Image src="/images/dzien-1.jpg" alt="Przewodnik: Dzień 1" width={690} height={1039} className="h-full w-1/2 object-cover object-top" />
          <span className="w-px bg-[#2A3152]/15" />
          <Image src="/images/dzien-2.jpg" alt="Przewodnik: Dzień 2" width={690} height={1039} className="h-full w-1/2 object-cover object-top" />
          <span className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(115deg, rgba(255,255,255,.22) 0%, rgba(255,255,255,0) 30%)" }} />
        </div>
      </div>
      {gifts && GIFT_COLORS.map((g, i) => (
        <div key={i} className="absolute flex flex-col items-center" style={{ width: "22%", zIndex: 10, ...pos[i] }}>
          <GiftBox box={g.box} ribbon={g.ribbon} style={{ width: "100%", filter: "drop-shadow(0 1.2cqw 1.2cqw rgba(42,49,82,.25))", transform: `rotate(${[-6, 3, -3, 6][i]}deg)` }} />
          <span className="rounded-full bg-white shadow-md whitespace-nowrap" style={{ fontSize: "2cqw", fontWeight: 700, color: GRANAT, padding: "0.5cqw 1.6cqw", marginTop: "-1cqw" }}>
            <span style={{ color: MALINA }}>{i + 1}.</span> {names[i]}
          </span>
        </div>
      ))}
    </div>
  );
}

/* Karta bonusu: prezent do rozpakowania */
export function GiftCard({ i, title, desc }: { i: number; title: string; desc: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const g = GIFT_COLORS[i];
  return (
    <div className="relative rounded-3xl bg-white p-4 sm:p-5 pt-6" style={{ boxShadow: `0 0 0 2px ${g.box}, 0 18px 40px -20px rgba(42,49,82,.35)` }}>
      <span className="absolute -top-4 left-6 z-10 rounded-full px-4 py-1.5 text-sm font-bold shadow-md" style={{ background: g.box, color: g.box === SZALWIA || g.box === KORAL ? GRANAT : KREM }}>
        Prezent {i + 1}
      </span>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? `Zamknij prezent: ${title}` : `Rozpakuj prezent: ${title}`}
        className="relative block w-full rounded-2xl overflow-hidden cursor-pointer group focus:outline-none focus-visible:ring-4 focus-visible:ring-[#AC1644]/30"
      >
        <div className="transition-all duration-500" style={{ opacity: open ? 1 : 0, transform: open ? "scale(1)" : "scale(.92)" }}>
          <BonusArt i={i} />
        </div>
        <div
          className="absolute inset-0 flex flex-col items-center justify-center transition-all duration-500"
          style={{ background: `radial-gradient(80% 80% at 50% 45%, #ffffff, ${["#EBF2F5", "#EEF3ED", "#FDF0EE", "#FCEDF1"][i]})`, opacity: open ? 0 : 1, pointerEvents: "none" }}
        >
          <GiftBox box={g.box} ribbon={g.ribbon} open={open} className="w-[42%] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-2deg]" />
          <span className="mt-3 rounded-full bg-white shadow px-4 py-1.5 text-sm font-bold text-[#2A3152]">Kliknij i rozpakuj</span>
        </div>
      </button>
      <div className="mt-5 px-1">
        <h4 className="font-heading font-bold text-2xl mb-2">{title}</h4>
        <p className="text-[#2A3152] leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

/* ====================================================================
   TELEFON Z POWIADOMIENIEM: pierwszy krok (dzień 1)
   ==================================================================== */
export function FirstStepPhone() {
  return (
    <div className="relative mx-auto w-full max-w-[300px]">
      <span className="absolute -left-[3px] top-[110px] w-[4px] h-[34px] rounded-l bg-[#1c2137]" />
      <span className="absolute -left-[3px] top-[160px] w-[4px] h-[56px] rounded-l bg-[#1c2137]" />
      <span className="absolute -right-[3px] top-[140px] w-[4px] h-[74px] rounded-r bg-[#1c2137]" />
      <div
        className="relative rounded-[3rem] p-[11px]"
        style={{
          background: "linear-gradient(145deg,#4a5170,#1c2137 40%,#2a3152)",
          boxShadow: "0 40px 70px -25px rgba(42,49,82,.55), 0 10px 20px rgba(42,49,82,.2), inset 0 0 0 1.5px rgba(255,255,255,.14)",
        }}
      >
        <div
          className="relative rounded-[2.4rem] overflow-hidden aspect-[9/19]"
          style={{ background: `radial-gradient(120% 80% at 30% 15%, #c9325f 0%, ${MALINA} 45%, #6e0d2c 100%)`, fontFamily: "-apple-system, system-ui, sans-serif" }}
        >
          <span className="absolute left-1/2 -translate-x-1/2 top-[10px] z-20 w-[90px] h-[26px] rounded-full bg-black" />
          <span className="absolute inset-0 z-10 pointer-events-none" style={{ background: "linear-gradient(115deg, rgba(255,255,255,.25) 0%, rgba(255,255,255,0) 32%)" }} />
          <div className="absolute inset-x-0 top-[13%] text-center text-[#FDFCF8]">
            <div className="text-[13px] font-semibold opacity-90">poniedziałek, 1 grudnia</div>
            <div className="text-[64px] font-bold leading-none tracking-tight">7:30</div>
          </div>
          {/* powiadomienie */}
          <div className="absolute left-3 right-3 top-[42%] rounded-[20px] bg-white/85 backdrop-blur-md p-3 shadow-lg text-[#111]">
            <div className="flex items-center gap-2 text-[11px] text-[#555]">
              <span className="w-5 h-5 rounded-[6px] bg-white border border-black/10 flex flex-col items-center justify-center leading-none">
                <span className="text-[5px] font-bold text-[#e0245e]">PON</span>
                <span className="text-[9px] font-semibold text-[#111]">1</span>
              </span>
              <span className="font-semibold uppercase tracking-wide">Kalendarz</span>
              <span className="ml-auto">teraz</span>
            </div>
            <div className="mt-1.5 text-[14px] font-semibold">Dzień 1 · Dotyk</div>
            <div className="text-[13px] leading-snug">Przytulcie się rano, zanim któreś z Was sięgnie po telefon.</div>
          </div>
          <div className="absolute left-3 right-3 top-[63%] rounded-[20px] bg-white/55 backdrop-blur-md p-3 shadow text-[#111] scale-[.96] opacity-90">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#555]">Kalendarz · jutro</div>
            <div className="mt-1 text-[13px] font-semibold">Dzień 2 · Wdzięczność</div>
          </div>
          <div className="absolute bottom-[6%] left-[12%] right-[12%] flex justify-between">
            {[0, 1].map((k) => (
              <span key={k} className="w-11 h-11 rounded-full bg-black/25 backdrop-blur" />
            ))}
          </div>
          <span className="absolute left-1/2 -translate-x-1/2 bottom-[1.5%] w-[36%] h-[5px] rounded-full bg-white/80" />
        </div>
      </div>
    </div>
  );
}

/* ====================================================================
   SPIS TREŚCI EBOOKA (numery stron z PDF)
   ==================================================================== */
const TOC: { part: string; sub: string; color: string; on: string; items: [string, number | string, string?][] }[] = [
  {
    part: "Część 1",
    sub: "Zanim zaczniecie",
    color: TEAL,
    on: KREM,
    items: [
      ["Zanim zaczniecie", 3],
      ["Zacznijcie tutaj", 6, "start w 5 krokach"],
      ["Jak korzystać z tego ebooka", 7],
      ["Czym jest bliskość", 11, "pięć warstw bliskości"],
      ["Nasze podejście do bliskości", 15, "7 myśli z pracy z parami"],
      ["Co przeszkadza być blisko", 20, "4 „kamienie w plecaku”"],
    ],
  },
  {
    part: "Część 2",
    sub: "Praktyka",
    color: MALINA,
    on: KREM,
    items: [
      ["Dzień 0. Koło bliskości", 35],
      ["Cztery praktyki. Czemu to działa?", 37, "z badaniami"],
      ["24 dni", 42, "72 propozycje"],
      ["Po 24 dniach", 69, "plan na dłużej"],
    ],
  },
  {
    part: "Część 3",
    sub: "Głębiej i na dłużej",
    color: SZALWIA,
    on: GRANAT,
    items: [
      ["Co jeszcze możecie zrobić, by być bliżej?", 72, "kiedy warto poszukać wsparcia"],
      ["Aneks. Lista potrzeb i lista wartości", 74],
      ["O nas i bibliografia", 76],
    ],
  },
];

export function EbookToc() {
  return (
    <div className="relative rounded-3xl bg-[#FDFCF8] p-6 sm:p-10 shadow-[0_30px_60px_-30px_rgba(42,49,82,.35)] border border-[#2A3152]/10">
      <div className="absolute left-0 top-8 bottom-8 w-1.5 rounded-r bg-[#AC1644]" aria-hidden="true" />
      <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
        <div>
          <div className="text-sm font-bold uppercase tracking-[0.2em] text-[#AC1644]">Spis treści</div>
          <h3 className="font-heading font-bold text-3xl sm:text-4xl mt-1">Jak zbudowany jest przewodnik</h3>
        </div>
        <span className="rounded-full bg-[#2A3152] text-[#FDFCF8] px-4 py-1.5 text-sm font-bold">78 stron · PDF</span>
      </div>
      <div className="grid md:grid-cols-3 gap-6 md:gap-8">
        {TOC.map((p) => (
          <div key={p.part}>
            <div className="flex items-center gap-3 mb-4">
              <span className="rounded-xl px-3 py-1.5 text-xs font-bold uppercase tracking-wider" style={{ background: p.color, color: p.on }}>
                {p.part}
              </span>
              <span className="font-heading font-bold text-xl">{p.sub}</span>
            </div>
            <ol className="space-y-3">
              {p.items.map(([t, n, note]) => (
                <li key={t}>
                  <div className="flex items-baseline gap-2">
                    <span className="font-semibold">{t}</span>
                    <span className="flex-1 border-b-2 border-dotted border-[#2A3152]/25 translate-y-[-4px]" aria-hidden="true" />
                    <span className="font-heading font-bold text-[#AC1644] tabular-nums">{n}</span>
                  </div>
                  {note && <div className="text-sm text-[#2A3152]/80 -mt-0.5">{note}</div>}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
