/**
 * NIE JEST uzywane na stronie. To zrodlo eksportu okladki:
 * renderuje grafike, z ktorej powstalo /public/images/okladka-przewodnik.jpg.
 * Zmieniasz okladke -> zmien tu, wyeksportuj ponownie i podmien plik .jpg.
 */
/* eslint-disable @next/next/no-img-element */
import React from "react";

/*
  Okładka przewodnika „24 dni do większej bliskości”.
  Skaluje się z szerokością kontenera (jednostki cqw), proporcje 2:3.
  Źródło dla public/images/okladka-przewodnik.png (eksport przez zrzut ekranu).
*/

const MALINA = "#AC1644";
const KORAL = "#F38080";
const GRANAT = "#2A3152";
const KREM = "#FDFCF8";
const SZALWIA = "#C1C793";
const TEAL = "#346070";

const PRACTICES = [
  ["Dotyk", MALINA],
  ["Wdzięczność", TEAL],
  ["Obecność", SZALWIA],
  ["Wspólna radość", KORAL],
] as const;

export function GuideCover({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-full overflow-hidden ${className}`} style={{ containerType: "inline-size", aspectRatio: "2 / 3", background: KREM, color: GRANAT }}>
      {/* cienki malinowy pasek u góry */}
      <div className="absolute left-0 right-0 top-0" style={{ height: "1.4cqw", background: MALINA }} />

      {/* miękkie koło w tle, ciepło marki */}
      <div
        className="absolute rounded-full"
        aria-hidden="true"
        style={{ width: "95cqw", height: "95cqw", right: "-38cqw", top: "52cqw", background: "radial-gradient(circle at 40% 40%, #FCEDF1 0%, #FDF0EE 55%, rgba(253,240,238,0) 72%)" }}
      />

      <div className="absolute flex flex-col" style={{ inset: "11cqw 12cqw 10cqw 12cqw" }}>
        <img src="/images/logo-sr.png" alt="Szczęśliwi Razem" style={{ width: "34cqw" }} />

        <div style={{ marginTop: "20cqw" }}>
          <div className="flex items-center" style={{ gap: "1.8cqw", fontFamily: "var(--font-montserrat)", fontSize: "2.4cqw", fontWeight: 700, letterSpacing: "0.32em", textTransform: "uppercase", color: MALINA }}>
            <span className="rounded-full" style={{ width: "1.6cqw", height: "1.6cqw", background: MALINA }} />
            Wiedza + 24 dni praktyki
          </div>
          <h1 style={{ fontFamily: "var(--font-playfair)", fontWeight: 700, fontSize: "11.2cqw", lineHeight: 1.04, letterSpacing: "-0.01em", marginTop: "4cqw" }}>
            24 dni do
            <br />
            większej
            <br />
            <em style={{ color: MALINA }}>bliskości</em>
          </h1>
          <p style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontSize: "4.6cqw", lineHeight: 1.35, marginTop: "5cqw", maxWidth: "62cqw" }}>
            Praktyczny przewodnik po bliskości dla par
          </p>
        </div>

        <div className="grid grid-cols-2" style={{ gap: "2.4cqw 4cqw", marginTop: "8cqw", maxWidth: "56cqw", fontFamily: "var(--font-montserrat)", fontSize: "2.5cqw", fontWeight: 600 }}>
          {PRACTICES.map(([n, c]) => (
            <span key={n} className="inline-flex items-center" style={{ gap: "1.4cqw" }}>
              <span className="rounded-full" style={{ width: "2cqw", height: "2cqw", background: c }} />
              {n}
            </span>
          ))}
        </div>

        <div className="mt-auto" style={{ paddingTop: "6cqw" }}>
          <div style={{ width: "11cqw", height: "0.7cqw", background: MALINA, marginBottom: "4cqw" }} />
          <div className="flex items-baseline justify-between" style={{ gap: "3cqw" }}>
            <span style={{ fontFamily: "var(--font-playfair)", fontWeight: 700, fontSize: "3.6cqw" }}>Urszula i Krzysztof Głowaccy</span>
            <span style={{ fontFamily: "var(--font-montserrat)", fontSize: "2.2cqw", fontWeight: 500, color: `${GRANAT}B3` }}>szczesliwi-razem.pl</span>
          </div>
        </div>
      </div>
    </div>
  );
}
