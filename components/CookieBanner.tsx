"use client";

import { useState, useEffect, useCallback } from "react";
import { setCookieConsent, getCookieConsent } from "@/lib/pixel";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Sprawdzamy czy użytkownik dokonał już wyboru
    const consent = getCookieConsent();
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    setCookieConsent("granted");
    setIsVisible(false);
  };

  const handleDecline = useCallback(() => {
    setCookieConsent("denied");
    setIsVisible(false);
  }, []);

  /* Escape = odmowa. Najbezpieczniejszy domyslny wybor, jesli ktos chce to po prostu zamknac. */
  useEffect(() => {
    if (!isVisible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleDecline();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isVisible, handleDecline]);

  if (!isVisible) {
    return null;
  }

  return (
    /* Nie dialog: nie zabieramy fokusu i nie blokujemy strony. role="dialog" bez pulapki
       fokusu obiecywal modalnosc, ktorej tu nie ma — i nie chcemy jej na stronie,
       ktorej cala postawa to brak presji. Region z etykieta opisuje stan faktyczny.
       Zadokowany pasek pelnej szerokosci zamiast plywajacej karty: przy 1440x900
       karta zaslaniala przycisk w hero (y 662-880 vs przycisk 660-733). */
    <aside
      role="region"
      aria-label="Zgoda na pliki cookies"
      className="fixed bottom-0 left-0 right-0 z-[100] border-t border-[#2A3152]/15 bg-[#FDFCF8]/98 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_28px_rgba(42,49,82,0.14)] backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="font-sans text-xs sm:text-[13px] text-[#2A3152]/80 leading-relaxed">
          Używamy cookies do analizy ruchu (Google Analytics, Google Ads) i dopasowania treści marketingowych (Meta Pixel). Szczegóły w{" "}
          <a
            href="https://szczesliwi-razem.pl/polityka-prywatnosci"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#AC1644] underline font-medium hover:opacity-85 transition-opacity"
          >
            polityce prywatności
          </a>
          .
        </p>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={handleAccept}
            className="flex-1 sm:flex-none inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#AC1644] px-5 py-3 text-sm font-semibold text-[#FDFCF8] shadow-sm hover:brightness-90 active:scale-98 transition-all cursor-pointer"
          >
            Akceptuję
          </button>
          <button
            type="button"
            onClick={handleDecline}
            className="flex-1 sm:flex-none inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#2A3152]/20 bg-transparent px-5 py-3 text-sm font-semibold text-[#2A3152] hover:bg-[#2A3152]/5 active:scale-98 transition-all cursor-pointer"
          >
            Odrzucam
          </button>
        </div>
      </div>
    </aside>
  );
}
