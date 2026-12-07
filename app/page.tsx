"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, Check, ChevronDown, Mail } from "lucide-react";
import { trackCheckoutClick, trackCtaClick, trackFaqOpen } from "@/lib/pixel";
import { ChatStory, HeroGuideMockup, StepArt, BonusArt, EbookToc, FirstStepPhone, ClosenessWheel, TimeBar } from "@/components/Visuals";

/* ===== Oferta =====
   PRICE to cena, ktora faktycznie obowiazuje w koszyku — musi sie zgadzac z cena
   produktu 45914 w edu.5kamieni.pl, inaczej strona obiecuje jedno, a sklep liczy drugie.
   Po premierze: PRICE = 97 i PREMIERE = false (przekreslona cena i slowo "premierowa"
   znikna wtedy wszedzie same). */
const PRICE = 67;
const PRICE_REGULAR = 97;
const PREMIERE = true;
const PREMIERE_UNTIL = "20 grudnia";
/* 20 grudnia jeszcze liczy sie do promocji, wiec granica to polnoc z 20 na 21.
   Po tej dacie trzeba recznie ustawic PREMIERE = false i PRICE = 97 — strona nie
   przestawia sie sama, bo cena w sklepie tez sie sama nie przestawi. */
const PREMIERE_END = new Date("2026-12-21T00:00:00+01:00");
const PRICE_LABEL = `${PRICE} zł`;
const PRICE_REGULAR_LABEL = `${PRICE_REGULAR} zł`;
const SAVING_LABEL = `${PRICE_REGULAR - PRICE} zł`;
const CHECKOUT_URL = "https://edu.5kamieni.pl/zamowienie/?add-to-cart=45914&price-id=1";
const PRODUCT_ID = "45914";
const PRODUCT_NAME = "24 dni do większej bliskości – przewodnik po bliskości + pakiet materiałów";

/* ===== Drobne klocki ===== */
function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-bold tracking-tight leading-tight text-[#2A3152]">
      {children}
    </h2>
  );
}

function Em({ children }: { children: React.ReactNode }) {
  return <em className="text-[#AC1644]">{children}</em>;
}

/* Wariant wymusza href, etykietę i zdarzenie analityczne naraz, więc przycisk nie
   może obiecywać czegoś innego, niż robi. Wygląd jest wspólny: wszystkie są malinowe,
   a to, czy przewijają do pakietu, czy prowadzą do koszyka, niesie sama etykieta. */
type CtaVariant = "buy" | "jump";

const CTA_LABEL: Record<CtaVariant, string> = {
  buy: "Kupuję przewodnik i bonusy",
  jump: "Zobacz pakiet",
};

const CTA_LABEL_SHORT: Record<CtaVariant, string> = {
  buy: "Kupuję",
  jump: "Zobacz pakiet",
};

function ctaHref(variant: CtaVariant) {
  return variant === "buy" ? CHECKOUT_URL : "#oferta";
}

function ctaTrack(variant: CtaVariant, where: string) {
  return variant === "buy"
    ? () => trackCheckoutClick({ name: PRODUCT_NAME, price: PRICE, id: PRODUCT_ID })
    : () => trackCtaClick(where);
}

function ctaClasses(_variant: CtaVariant) {
  // Jeden wyglad dla obu wariantow: malinowy, niezaleznie od tego, czy przycisk
  // przewija do pakietu, czy prowadzi do koszyka.
  return "cta-warm text-[#FDFCF8]";
}

function CtaButton({ variant, where, full = false, id }: { variant: CtaVariant; where: string; full?: boolean; id?: string }) {
  return (
    <a
      id={id}
      href={ctaHref(variant)}
      onClick={ctaTrack(variant, where)}
      className={`group inline-flex min-h-[44px] items-center justify-center gap-4 rounded-xl px-6 py-3 ${ctaClasses(variant)} ${full ? "w-full" : ""}`}
    >
      <span className="flex flex-col items-center leading-tight text-center">
        <span className="font-semibold text-base sm:text-lg">{CTA_LABEL[variant]}</span>
        <span className="text-xs sm:text-[13px] text-[#FDFCF8]/85">
          Cały pakiet za {PRICE_LABEL}
          {PREMIERE && (
            <>
              {" "}
              <s aria-hidden="true">{PRICE_REGULAR_LABEL}</s>
              <span className="sr-only">zamiast {PRICE_REGULAR_LABEL}</span>
            </>
          )}
        </span>
      </span>
      <ArrowRight className="ml-1 w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" />
    </a>
  );
}

function DaysLeft() {
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    const left = Math.ceil((PREMIERE_END.getTime() - Date.now()) / 86_400_000);
    if (left > 0 && left <= 7) setDays(left);
  }, []);

  if (days === null) return null;

  const text =
    days === 1
      ? "Został ostatni dzień."
      : `${days < 5 ? "Zostały" : "Zostało"} jeszcze ${days} dni.`;

  return <span className="mt-2 block font-semibold text-[#AC1644]">{text}</span>;
}

function Reassure({ center = true }: { center?: boolean }) {
  return (
    <ul className={`flex flex-wrap gap-x-4 gap-y-1 text-xs sm:text-[13px] text-[#2A3152]/85 ${center ? "justify-center" : "justify-center sm:justify-start"}`}>
      {["Płatność jednorazowa", "Dożywotni dostęp", "Materiały od razu na maila", "Zaczynacie, kiedy chcecie"].map((t) => (
        <li key={t} className="inline-flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 text-[#3E8E5A]" strokeWidth={3} />
          {t}
        </li>
      ))}
    </ul>
  );
}

function Cta({ where, center = true }: { where: string; center?: boolean }) {
  return (
    <div className={`flex flex-col gap-3 mt-10 ${center ? "items-center" : "items-center sm:items-start"}`}>
      <CtaButton variant="jump" where={where} />
      <Reassure center={center} />
    </div>
  );
}

/* Stały pasek zakupu na mobile: strona ma ~31 ekranów, więc oferta musi być pod ręką.
   Dopóki nikt nie widział karty oferty, pasek do niej prowadzi; później kupuje. */
function MobileBuyBar({ offerSeen, offerVisible }: { offerSeen: boolean; offerVisible: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Stopka sama dowiaduje się, ile miejsca zarezerwować — żadnej sztywnej wartości. */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const root = document.documentElement;
    const sync = () => root.style.setProperty("--mobile-bar-h", `${el.offsetHeight}px`);
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty("--mobile-bar-h");
    };
  }, []);

  /* Przy samej karcie oferty pasek milczy: prawdziwy przycisk jest na ekranie. */
  const show = scrolled && !offerVisible;
  const variant: CtaVariant = offerSeen ? "buy" : "jump";

  return (
    <div
      ref={ref}
      aria-hidden={!show}
      className={`md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[#2A3152]/10 bg-[#FDFCF8]/95 backdrop-blur-md px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(42,49,82,0.08)] transition-transform duration-300 ${show ? "translate-y-0" : "translate-y-full pointer-events-none"}`}
    >
      <div className="flex items-center gap-3">
        <div className="shrink-0">
          <div className="flex items-baseline gap-1.5">
            <span className={`font-heading font-extrabold text-xl leading-none ${PREMIERE ? "text-[#AC1644]" : ""}`}>{PRICE_LABEL}</span>
            {PREMIERE && (
              <>
                <s aria-hidden="true" className="font-heading text-xs font-bold text-[#2A3152]/70">{PRICE_REGULAR_LABEL}</s>
                <span className="sr-only">zamiast {PRICE_REGULAR_LABEL}</span>
              </>
            )}
          </div>
          <div className="text-[11px] leading-tight text-[#2A3152]/85">{PREMIERE ? `premiera do ${PREMIERE_UNTIL}` : "płatność jednorazowa"}</div>
        </div>
        <a
          href={ctaHref(variant)}
          onClick={ctaTrack(variant, "mobile-bar")}
          tabIndex={show ? 0 : -1}
          className={`group flex-1 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold ${ctaClasses(variant)}`}
        >
          {CTA_LABEL_SHORT[variant]}
          <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </div>
  );
}

/* ===== Paleta marki: kolor pełny (solid) + jasne tło (tint) ===== */
const T = {
  malina: { solid: "#AC1644", tint: "#FCEDF1", on: "#FDFCF8" },
  teal: { solid: "#346070", tint: "#EBF2F5", on: "#FDFCF8" },
  szalwia: { solid: "#C1C793", tint: "#EEF3ED", on: "#2A3152" },
  koral: { solid: "#F38080", tint: "#FDF0EE", on: "#2A3152" },
};
type Tone = (typeof T)[keyof typeof T];
const cycle: Tone[] = [T.malina, T.teal, T.szalwia, T.koral];

function Dot({ tone }: { tone: Tone }) {
  return <span className="w-2 h-2 rounded-full shrink-0 mt-2.5" style={{ background: tone.solid }} />;
}

function Tick({ tone }: { tone: Tone }) {
  return (
    <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ background: tone.solid, color: tone.on }}>
      <Check className="w-3.5 h-3.5" />
    </span>
  );
}

/* ===== Treści ===== */
const practices = [
  { name: "Dotyk", img: "/images/praktyka-dotyk.jpg", alt: "Para przytula się w kuchni", days: "Dni 1, 5, 9, 13, 17, 21", tone: T.malina, desc: "Więcej przytulania, czułości i fizycznego kontaktu. Takiego, za którym nie musi iść żadne oczekiwanie." },
  { name: "Wdzięczność", img: "/images/praktyka-wdziecznosc.jpg", alt: "Odręcznie napisane słowo love i pióro", days: "Dni 2, 6, 10, 14, 18, 22", tone: T.teal, desc: "Dostrzeganie tego, co dobre w drugiej osobie. Zauważanie jej starań i przypominanie sobie, za co ją cenimy." },
  { name: "Obecność", img: "/images/praktyka-obecnosc.jpg", alt: "Para idzie razem jesienną ścieżką w parku", days: "Dni 3, 7, 11, 15, 19, 23", tone: T.szalwia, desc: "Chwile, w których jesteście naprawdę dla siebie. Zainteresowanie tym, co dzieje się w świecie drugiej osoby." },
  { name: "Wspólna radość", img: "/images/praktyka-radosc.jpg", alt: "Para tańczy i śmieje się w kuchni", days: "Dni 4, 8, 12, 16, 20, 24", tone: T.koral, desc: "Śmiech i robienie czegoś razem bez żadnego powodu. Nie wszystko musi być rozmową o nas." },
];

const versions = [
  { t: "Szybko", time: "kilka minut", d: "Na dni, kiedy naprawdę dużo się dzieje.", tone: T.koral },
  { t: "Na spokojnie", time: "5–15 minut", d: "Mniej, niż trwa jeden odcinek serialu.", tone: T.szalwia },
  { t: "Na więcej", time: "kiedy macie ochotę", d: "Kiedy akurat macie na siebie czas i ochotę.", tone: T.teal },
];

const more = [
  "Małych gestów, które przypominają Wam, że jesteście dla siebie ważni.",
  "Rozmów o czymś więcej niż dzieciach, zakupach i obowiązkach.",
  "Przytulania się w kuchni, w środku zwykłego dnia.",
  "Słów „widzę, ile robisz” i „cieszę się, że Cię mam”.",
  "Odkrywania w sobie nawzajem czegoś nowego, nawet po wielu latach razem.",
  "Śmiechu, wygłupów i tej lekkości, którą pamiętacie z początku związku.",
];

const inside: React.ReactNode[] = [
  <><strong>Start w 5 krokach</strong> – możecie zacząć dziś, bez czytania całości</>,
  <><strong>24 dni codziennych praktyk</strong> – 72 propozycje do wyboru</>,
  <><strong>Koło bliskości</strong> na start i po 24 dniach – żeby zobaczyć, czego potrzebujecie</>,
  <><strong>Wiedza psychologiczna</strong> o tym, co buduje bliskość, a co ją czasem utrudnia</>,
  <><strong>Sposoby na trudniejsze dni</strong> i powrót po napięciu</>,
  <><strong>Plan na dłużej</strong>, dzięki któremu wybrane praktyki zostaną z Wami</>,
  <><strong>Lista potrzeb</strong> i <strong>lista wartości</strong></>,
];

const bonuses: { t: string; s: string; d: React.ReactNode }[] = [
  { t: "Kalendarz z przypomnieniami", s: "Jedna rzecz mniej do zapamiętania.", d: <>Wybieracie dzień rozpoczęcia i godzinę przypomnienia, a wszystkie 24 praktyki pojawiają się w Waszym kalendarzu. Każdego dnia dostajecie powiadomienie wraz z trzema propozycjami aktywności. Możecie też dorzucić przypomnienie o kole bliskości – dzień przed startem i po dniu 24. Każde z Was dodaje kalendarz u siebie, więc sygnał dostajecie oboje o tej samej porze.</> },
  { t: "Cztery tapety na telefon", s: "Cztery praktyki, cztery ekrany blokady.", d: <>Dotyk, wdzięczność, obecność i wspólna radość. Małe wizualne przypomnienia o tym, czemu chcecie poświęcać więcej uwagi w swoim związku. Za każdym razem, kiedy sięgacie po telefon.</> },
  { t: "Zeszyt ćwiczeń „Zajrzyj do swojego plecaka”", s: "O tym, co nosicie ze sobą, zanim w ogóle zaczniecie rozmawiać.", d: <>Jak prosicie o bliskość? Jak przyjmujecie miłość? Co utrudnia Wam odsłanianie się przed drugą osobą? Dwanaście ćwiczeń na 31 stronach dla tych z Was, którzy chcą pójść trochę głębiej. Dostajecie dwie wersje: do wydrukowania i do wypełnienia na ekranie. Bez presji, we własnym tempie.</> },
  { t: "Pakiet do druku", s: "Bliskość bywa też zabawą.", d: <>Trzy karty bingo – bliskościowe, słów i przygód. Do tego etykiety i karteczki do słoika wdzięczności, dwa koła bliskości (na dzień 0 i po dniu 24) oraz karta „Nasz plan bliskości”. Dziesięć stron A4, które wydrukujecie w domu.</> },
  { t: "24 praktyki na kartach do druku", s: "Wisi na lodówce i nie trzeba go szukać.", d: <>Każdy dzień z trzema wersjami do wyboru, zebrany na kartach. Powieście je na lodówce albo przy lustrze i odhaczajcie to, co już za Wami. Czasem to wystarczy, żeby praktyka się wydarzyła – bez sięgania po telefon i bez otwierania przewodnika.</> },
];

const faqs = [
  { q: "Ile czasu dziennie potrzebujemy?", a: "Na wiele praktyk wystarczy kilka minut. Jeśli macie więcej czasu, wybierzcie dłuższą wersję. Najlepsza jest ta, którą naprawdę zrobicie :-)" },
  { q: "Czy musimy robić zadania przez 24 dni z rzędu?", a: "Nie. Możecie zamieniać dni, robić przerwy i wracać do wybranych praktyk. Opuszczony dzień to nie porażka – po prostu wracacie następnego dnia. 24 dni mogą spokojnie trwać miesiąc." },
  { q: "Czy mój partner musi się zgodzić na całe 24 dni?", a: "Nie. Wiele praktyk możesz zacząć sam lub sama, zapraszając drugą osobę do kontaktu bez naciskania. W przewodniku podpowiadamy, jak to zaproponować, np. „Znalazłam coś, co chciałabym z Tobą sprawdzić. To kilka minut dziennie. Spróbujesz ze mną?”." },
  { q: "Czy to dla nas, jeśli mamy dobry związek?", a: "Jak najbardziej. Bliskość warto pielęgnować także wtedy, kiedy jest Wam ze sobą dobrze. Przewodnik pomoże wprowadzić do codzienności więcej czułości, lekkości i przyjemności." },
  { q: "Czy możemy korzystać z przewodnika, jeśli często się kłócimy?", a: "Jeśli czujecie się ze sobą bezpiecznie, praktyki mogą wspierać kontakt także w trudniejszym okresie. I jednocześnie przewodnik nie zastępuje terapii par. Jeśli w relacji jest przemoc albo lęk przed drugą osobą, najważniejsze jest bezpieczeństwo i odpowiednie wsparcie – na końcu przewodnika piszemy, gdzie go szukać." },
  { q: "Czy musimy coś dokupić?", a: "Nie. Większość praktyk nie wymaga przygotowań. Przyda się słoik albo pudełko, karteczki i długopis. Drukarka nie jest konieczna – koło bliskości i plan możecie wypełnić na ekranie albo przerysować na kartkę, a zeszyt ćwiczeń ma osobną wersję do wypełniania na komputerze." },
  { q: "W jakiej formie dostajemy materiały?", a: "Wszystko w PDF-ach, poza kalendarzem i tapetami. Sam przewodnik przychodzi w trzech wersjach: na ekran, do druku i na telefon – ta ostatnia ma wąskie strony i większą czcionkę, więc czyta się ją bez powiększania. Kalendarz przypomnień dodajecie do telefonu jednym plikiem, a tapety to cztery zwykłe obrazki." },
  { q: "Kiedy możemy zacząć?", a: "Kiedy chcecie. Materiały dostajecie mailem zaraz po zakupie i zaczynacie w wybranym przez siebie momencie." },
  { q: "Do kiedy obowiązuje cena premierowa?", a: `Do ${PREMIERE_UNTIL} włącznie. Potem przewodnik wraca do ceny ${PRICE_REGULAR_LABEL}. Nie zachęcamy Was jednak do zakupu tylko dlatego, że teraz jest taniej – w końcu to nie masło :-) Jeśli czytacie tę stronę i myślicie „to jest o nas”, to po prostu dobry moment.` },
];

export default function Home() {
  const [open, setOpen] = useState<number | null>(null);
  const [tocOpen, setTocOpen] = useState(false);
  const [offerSeen, setOfferSeen] = useState(false);
  const [offerVisible, setOfferVisible] = useState(false);

  /* Obserwujemy sam przycisk zakupu, nie całą sekcję: sekcja jest wyższa niż okno,
     więc próg ułamkowy nigdy nie trafia tam, gdzie trzeba. Przycisk na ekranie =
     stały pasek milczy; przycisk już widziany = pasek prowadzi prosto do kasy. */
  useEffect(() => {
    const el = document.getElementById("kup-teraz");
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setOfferVisible(entry.isIntersecting);
        if (entry.isIntersecting) setOfferSeen(true);
      },
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a
        href="#tresc"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-xl focus:bg-[#2A3152] focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#FDFCF8]"
      >
        Przejdź do treści
      </a>
      <div className="h-1 bg-[#AC1644]" />

      {/* Nawigacja */}
      <header className="sticky top-0 z-50 bg-[#FDFCF8]/95 backdrop-blur-md border-b border-[#2A3152]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 min-h-16 py-2 flex items-center justify-between gap-3 sm:gap-4">
          <a href="#" aria-label="24 dni do większej bliskości — początek strony" className="flex min-w-0 flex-col">
            <span className="font-heading font-bold text-sm sm:text-xl leading-tight">
              24 dni do większej <Em>bliskości</Em>
            </span>
            <span className="hidden sm:block text-[11px] text-[#2A3152]/85 tracking-wide">Szczęśliwi Razem</span>
          </a>
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#2A3152]">
            <a href="#w-srodku" className="hover:text-[#AC1644]">Co zawiera</a>
            <a href="#jak-to-dziala" className="hover:text-[#AC1644]">Jak to działa</a>
            <a href="#przyklad" className="hover:text-[#AC1644]">Przykładowy dzień</a>
            <a href="#dla-kogo" className="hover:text-[#AC1644]">Dla kogo</a>
            <a href="#o-nas" className="hover:text-[#AC1644]">O nas</a>
            <a href="#faq" className="hover:text-[#AC1644]">Pytania</a>
          </nav>
          {/* Ukryty na mobile: tam rolę stałego CTA pełni MobileBuyBar, żeby nie było dwóch naraz. */}
          <a
            href={ctaHref(offerSeen ? "buy" : "jump")}
            onClick={ctaTrack(offerSeen ? "buy" : "jump", "navbar")}
            className={`group hidden md:inline-flex shrink-0 min-h-[44px] items-center gap-2 rounded-lg px-4 sm:px-5 py-2.5 text-sm font-semibold ${ctaClasses(offerSeen ? "buy" : "jump")}`}
          >
            {CTA_LABEL_SHORT[offerSeen ? "buy" : "jump"]} · {PRICE_LABEL}
            {PREMIERE && (
              <>
                <s aria-hidden="true" className="text-xs font-semibold text-[#FDFCF8]/85">{PRICE_REGULAR_LABEL}</s>
                <span className="sr-only">zamiast {PRICE_REGULAR_LABEL}</span>
              </>
            )}
          </a>
        </div>
      </header>

      <main id="tresc" tabIndex={-1} className="min-h-screen flex flex-col bg-[#FDFCF8] text-[#2A3152] scroll-mt-20 focus:outline-none">

      {/* 1. Obietnica + wizualizacja produktu (hero) */}
      <section className="relative overflow-hidden py-14 sm:py-20 bg-gradient-to-b from-[#FDFCF8] via-[#FAF8F1] to-[#EEF3ED]/50 border-b border-[#2A3152]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-12 items-center">
          <div className="text-center lg:text-left">
            {/* Bez plakietki nad naglowkiem: powtarzala nazwe produktu, ktora stoi wiersz nizej. */}
            <h1 className="animate-hero-heading font-heading font-bold text-4xl sm:text-6xl leading-[1.1] tracking-tight mb-4">
              Nie musicie mieć więcej czasu, żeby być <Em>bliżej</Em>.
            </h1>
            <p className="animate-hero-intro font-heading italic text-xl sm:text-2xl text-[#2A3152] mb-6">24 dni do większej bliskości — praktyczny przewodnik dla par</p>
            <div className="animate-hero-details space-y-3 text-base sm:text-lg leading-relaxed text-[#2A3152] max-w-xl mx-auto lg:mx-0">
              <p>Proste, codzienne praktyki, które pomogą Wam częściej doświadczać czułości, zainteresowania i radości z bycia razem. Czasem wystarczą dwie minuty.</p>
              <p className="font-semibold text-[#2A3152]">Bez planowania. Bez szukania pomysłów. W Waszym tempie.</p>
            </div>
            <div className="animate-hero-details">
              <Cta where="hero" center={false} />
            </div>
            <div className="animate-hero-details flex flex-wrap justify-center lg:justify-start gap-2 mt-6 text-sm font-semibold">
              {[
                ["1 praktyka dziennie", T.teal],
                ["3 wersje do wyboru", T.szalwia],
                ["5 bonusów", T.koral],
              ].map(([t, tone]) => (
                <span key={t as string} className="rounded-full px-3.5 py-1.5" style={{ background: (tone as Tone).tint, color: "#2A3152", boxShadow: `inset 0 0 0 1px ${(tone as Tone).solid}` }}>
                  {t as string}
                </span>
              ))}
            </div>
          </div>
          <div className="animate-hero-details">
            <HeroGuideMockup />
          </div>
        </div>
      </section>

      {/* 2. Uświadomienie potrzeby: czat pary */}
      <section className="py-16 sm:py-24 border-b border-[#2A3152]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid md:grid-cols-[1.1fr_1fr] gap-12 items-center">
          <div>
            <H2>
              Kochacie się. Tylko ostatnio więcej w Was logistyki niż <Em>bliskości</Em>?
            </H2>
            <p className="mt-6 text-lg leading-relaxed">
              Zajrzyjcie do swojego czatu z ostatniego tygodnia. Chleb, dzieci, rachunki, korek. U nas bywa tak samo, a w gabinecie słyszymy to od wielu par.
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              To nie znaczy, że coś jest z Wami nie tak. Kiedy na głowie jest tyle spraw, dwoje ludzi łatwo zamienia się w ekipę od ogarniania.
            </p>
            <p className="mt-4 text-lg leading-relaxed font-bold">
              Ten przewodnik dodaje do Waszego dnia jedną małą rzecz. Na przykład taką wiadomość wieczorem.
            </p>
          </div>
          <ChatStory />
        </div>
      </section>

      {/* 3. Uświadomienie potrzeby: czego może być więcej */}
      <section className="py-16 sm:py-24 bg-[#FAF8F1] border-b border-[#2A3152]/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <H2>
              Czego może być więcej w Waszym <Em>związku</Em>?
            </H2>
          </div>
          <ul className="grid sm:grid-cols-2 gap-3">
            {more.map((t, i) => (
              <li key={t} className="flex gap-3 items-start rounded-2xl px-4 py-3" style={{ background: cycle[i % 4].tint }}>
                <Tick tone={cycle[i % 4]} />
                <span className="text-[#2A3152]">{t}</span>
              </li>
            ))}
          </ul>
          <Image
            src="/images/para-razem-kanapa.jpg"
            alt="Ula i Krzysiek uśmiechnięci na kanapie, Ula trzyma kubek, Krzysiek obejmuje ją ramieniem"
            width={2000}
            height={1500}
            sizes="(min-width: 768px) 720px, 100vw"
            className="mt-10 w-full aspect-[3/2] object-cover object-[50%_30%] rounded-3xl shadow-lg shadow-[#2A3152]/10"
          />
          <p className="mt-10 text-center text-base sm:text-lg leading-relaxed text-[#2A3152]">
            Żadna z tych rzeczy nie wymaga wolnego wieczoru. Po 24 dniach część z nich może już nie potrzebować przypomnienia.
          </p>
        </div>
      </section>

      {/* 2b. Przejście: zrobiliśmy to za Was */}
      <section className="py-16 sm:py-24 bg-[#2A3152] text-[#FDFCF8]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-bold tracking-tight leading-tight">
              Nie trzeba się przeprowadzać, żeby w domu było <em className="text-[#F38080]">świeże powietrze</em>
            </h2>
            {/* Jedna metafora na cala strone, prowadzona przez ten akapit i domknieta
               w ostatniej sekcji ("piec minut otwartego okna"). Tu jest miejsce na
               Wasza prawdziwa scene, gdybyscie chcieli ja dolozyc:
               [TU WASZA HISTORIA: moment, w ktorym piec minut naprawde wystarczylo] */}
            <div className="mt-6 space-y-4 text-lg sm:text-xl leading-relaxed text-[#FDFCF8]">
              <p>Wystarczy otworzyć okno na pięć minut. Nawet w styczniu, nawet jeśli zaraz trzeba je będzie zamknąć.</p>
              <p>Z bliskością jest podobnie. Żeby było bliżej, nie musi się najpierw zrobić spokojniej — ani w pracy, ani w domu, ani z dziećmi, które wreszcie same chodzą spać. Potrzebujecie jednego momentu w ciągu dnia, w którym coś się otwiera.</p>
              <p>Tego jednego momentu nie zrobimy za Was. Wszystko inne — tak.</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-5 mt-12">
            <div className="rounded-3xl bg-[#FDFCF8]/[0.06] border border-[#FDFCF8]/15 p-6 sm:p-8">
              <div className="font-heading font-bold text-2xl mb-4">Co zrobiliśmy <span className="text-[#C1C793] italic">my</span></div>
              <ul className="space-y-3">
                {["wybraliśmy cztery praktyki, które mają znaczenie dla bliskości", "przełożyliśmy badania nad relacjami na zwykły dzień", "przygotowaliśmy 72 konkretne propozycje", "ułożyliśmy je w kolejności na 24 dni"].map((t) => (
                  <li key={t} className="flex gap-3"><span className="w-5 h-5 rounded-full bg-[#C1C793] text-[#2A3152] flex items-center justify-center shrink-0 mt-0.5"><Check className="w-3.5 h-3.5" /></span>{t}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-[#AC1644] p-6 sm:p-8 shadow-xl shadow-black/20">
              <div className="font-heading font-bold text-2xl mb-4">Co zostaje <span className="text-[#FCEDF1] italic">dla Was</span></div>
              <ul className="space-y-3">
                {["otwieracie dzisiejszy dzień", "wybieracie wersję na miarę swoich możliwości: kilka minut, kwadrans albo więcej", "robicie jedną małą rzecz razem", "i zostaje Wam chwila, której nikt nie planował"].map((t) => (
                  <li key={t} className="flex gap-3"><span className="w-5 h-5 rounded-full bg-[#FDFCF8] text-[#AC1644] flex items-center justify-center shrink-0 mt-0.5"><Check className="w-3.5 h-3.5" /></span>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Co zawiera przewodnik: 1) przewodnik + spis treści, 2) pięć bonusów */}
      <section id="w-srodku" className="py-16 sm:py-24 bg-[#FAF8F1] border-b border-[#2A3152]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <H2>
              Co zawiera <Em>przewodnik</Em>?
            </H2>
            <p className="mt-4 text-base sm:text-lg text-[#2A3152]">
              Dostajecie pakiet materiałów: przewodnik po bliskości i pięć bonusów, które pomagają z niego korzystać na co dzień.
            </p>
          </div>

          {/* 1. Przewodnik */}
          <div className="rounded-3xl bg-white border border-[#2A3152]/10 p-6 sm:p-10 shadow-sm">
            <div className="grid md:grid-cols-[0.75fr_1.25fr] gap-8 md:gap-10 items-start">
              <div className="max-w-[260px] mx-auto md:mx-0 w-full">
                <div className="relative rounded-md overflow-hidden shadow-xl shadow-[#2A3152]/20 -rotate-[2deg]">
                  <Image src="/images/okladka-przewodnik.jpg" alt="Okładka: 24 dni do większej bliskości. Praktyczny przewodnik po bliskości dla par" width={1726} height={2590} className="w-full h-auto" />
                  <span className="absolute inset-y-0 left-0 w-[5%] bg-gradient-to-r from-[#2A3152]/20 to-transparent" aria-hidden="true" />
                </div>
                <p className="mt-4 text-center text-sm font-semibold text-[#2A3152]/85">Ebook PDF · 78 stron</p>
              </div>
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#AC1644] mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#AC1644]" />
                  Część 1
                </div>
                <h3 className="font-heading font-bold text-2xl sm:text-3xl mb-3">Przewodnik po bliskości <span className="text-[#2A3152]/60 font-semibold">(ebook)</span></h3>
                <p className="text-[#2A3152] leading-relaxed mb-6">
                  To serce pakietu. Prowadzi Was przez 24 dni krok po kroku: najpierw krótko wyjaśnia, co buduje bliskość, a co ją utrudnia, a potem każdego dnia podsuwa jedną praktykę w trzech wersjach. Dzięki temu wiecie, co zrobić, nawet w najbardziej zabiegany dzień.
                </p>

                {/* Trzy wersje pliku: ta sama treść, trzy sposoby czytania. */}
                <div className="mb-6 rounded-2xl bg-[#FAF8F1] border border-[#2A3152]/10 p-4 sm:p-5">
                  <p className="text-sm font-semibold text-[#2A3152] mb-3">
                    Ten sam przewodnik w <Em>trzech wersjach</Em> – czytacie tak, jak Wam wygodnie:
                  </p>
                  <ul className="grid sm:grid-cols-3 gap-3">
                    {[
                      { t: "Na ekran", d: "Do czytania na laptopie i tablecie.", tone: T.teal },
                      { t: "Do druku", d: "Jeśli wolicie papier i notatki na marginesie.", tone: T.szalwia },
                      { t: "Na telefon", d: "Wąskie strony, duża czcionka. Bez powiększania.", tone: T.koral },
                    ].map((v) => (
                      <li key={v.t} className="rounded-xl bg-white p-3 border border-[#2A3152]/10">
                        <span
                          className="inline-block rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wider mb-1.5"
                          style={{ background: v.tone.tint, color: "#2A3152", boxShadow: `inset 0 0 0 1px ${v.tone.solid}` }}
                        >
                          {v.t}
                        </span>
                        <p className="text-sm text-[#2A3152]/85 leading-snug">{v.d}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-sm font-semibold text-[#2A3152]/85 mb-3">W środku znajdziecie:</p>
                <ul className="grid gap-3">
                  {inside.map((t, i) => (
                    <li key={i} className="flex gap-3 items-start text-[#2A3152]">
                      <Tick tone={cycle[i % 4]} />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setTocOpen((o) => !o)}
                  aria-expanded={tocOpen}
                  aria-controls="spis-tresci"
                  className="mt-7 inline-flex items-center gap-2 rounded-xl border-2 border-[#2A3152] px-5 py-2.5 text-sm font-semibold text-[#2A3152] hover:bg-[#2A3152] hover:text-[#FDFCF8] transition-colors cursor-pointer"
                >
                  {tocOpen ? "Zwiń spis treści" : "Zajrzyj do spisu treści"}
                  <ChevronDown className={`w-4 h-4 transition-transform ${tocOpen ? "rotate-180" : ""}`} />
                </button>
              </div>
            </div>
            {tocOpen && (
              <div id="spis-tresci" className="mt-8">
                <EbookToc />
              </div>
            )}
          </div>

          {/* 2. Pięć bonusów */}
          <div className="mt-16 sm:mt-20">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#AC1644] mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#AC1644]" />
                Część 2
              </div>
              <h3 className="font-heading font-bold text-2xl sm:text-4xl">Dobre chęci znikają <Em>pierwsze</Em></h3>
              <p className="mt-3 text-[#2A3152]">Znikają nie dlatego, że są słabe, ale dlatego, że nikt ich nie wpisuje do kalendarza. Te pięć dodatków robi to za Was: jedne przypominają, inne pomagają zajrzeć głębiej, jeszcze inne po prostu leżą na lodówce.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {bonuses.map((b, i) => (
                <div key={b.t} className="rounded-3xl bg-white p-4 sm:p-5 shadow-sm border border-[#2A3152]/10">
                  <BonusArt i={i} />
                  <div className="mt-5 px-1">
                    <span className="inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider mb-2" style={{ background: cycle[i % 4].tint, color: cycle[i % 4].solid === "#C1C793" || cycle[i % 4].solid === "#F38080" ? "#2A3152" : cycle[i % 4].solid }}>
                      Bonus {i + 1}
                    </span>
                    <h4 className="font-heading font-bold text-2xl mb-2">{b.t}</h4>
                    <p className="font-semibold text-[#2A3152] mb-2">{b.s}</p>
                    <p className="text-[#2A3152] leading-relaxed">{b.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Cta where="bonusy" />
        </div>
      </section>

      {/* 2a. Jak działa przewodnik: Dzień 0 → 24 dni z czterema praktykami → plan na dłużej */}
      <section id="jak-to-dziala" className="py-16 sm:py-24 bg-white border-b border-[#2A3152]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <H2>
              Jak to działa w <Em>praktyce</Em>?
            </H2>
            <p className="mt-4 text-base sm:text-lg text-[#2A3152]">
              Najpierw krótko: co właściwie buduje bliskość, a co ją rozjeżdża. Potem 24 dni na sprawdzenie tego u siebie.
            </p>
          </div>
          <div className="max-w-3xl mx-auto mb-12 grid grid-cols-[1fr_auto_1fr] items-stretch gap-3 sm:gap-5">
            {[
              ["Wiedza", "Czym jest bliskość, co ją wspiera, a co utrudnia. Prostym językiem, na podstawie badań nad relacjami.", T.teal],
              ["Praktyka", "24 dni małych, konkretnych działań, dzięki którym ta wiedza zamienia się w Wasze wspólne chwile.", T.malina],
            ].map(([t, d, tone], i) => (
              <React.Fragment key={t as string}>
                {i === 1 && (
                  <span className="self-center font-heading font-bold text-3xl sm:text-4xl text-[#AC1644]" aria-hidden="true">+</span>
                )}
                <div className="rounded-2xl p-4 sm:p-6 text-center" style={{ background: (tone as Tone).tint, boxShadow: `inset 0 3px 0 ${(tone as Tone).solid}` }}>
                  <div className="font-heading font-bold text-xl sm:text-2xl mb-1.5" style={{ color: (tone as Tone).solid }}>{t as string}</div>
                  <p className="text-sm sm:text-base leading-relaxed text-[#2A3152]">{d as string}</p>
                </div>
              </React.Fragment>
            ))}
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              ["Na początek: sprawdzacie, czego potrzebujecie", "Zapoznajecie się z treścią przewodnika i wypełniacie koło bliskości, żeby zobaczyć, gdzie jesteście. Na koniec dodajecie 24 dni do kalendarza w telefonie.", T.szalwia],
              ["Dni 1–24: jedna praktyka dziennie", "Każdego dnia otwieracie jedną stronę i wybieracie jedną z trzech wersji: szybko, na spokojnie albo na więcej.", T.teal],
              ["Po 24 dniach: plan na dłużej", "Wypełniacie koło jeszcze raz, porównujecie i wybieracie praktyki, które chcecie zatrzymać w swojej codzienności.", T.malina],
            ].map(([t, d, tone], i) => (
              <div key={t as string} className="rounded-3xl p-4 sm:p-5" style={{ background: (tone as Tone).tint }}>
                {i < 2 ? (
                  <StepArt i={i + 1} />
                ) : (
                  <div className="relative w-full rounded-2xl bg-[#FCEDF1] overflow-hidden" style={{ aspectRatio: "4 / 3" }}>
                    <div className="absolute inset-3 flex items-center justify-center [&>svg]:h-full [&>svg]:w-auto [&>svg]:max-w-full">
                      <ClosenessWheel />
                    </div>
                  </div>
                )}
                <div className="flex gap-4 mt-5 px-1">
                  <span className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 font-heading font-bold text-xl" style={{ background: (tone as Tone).solid, color: (tone as Tone).on }}>
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-xl mb-1.5">{t as string}</h3>
                    <p className="leading-relaxed">{d as string}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center max-w-2xl mx-auto mb-10">
            <h3 className="font-heading font-bold text-2xl sm:text-3xl">
              Cztery praktyki, które wracają <Em>po kolei</Em>
            </h3>
            <p className="mt-3 text-base sm:text-lg text-[#2A3152]">
              Wybraliśmy cztery obszary, które giną pierwsze, kiedy dzień jest za krótki. Każdy wraca sześć razy, za każdym razem w trochę inny sposób.
            </p>
            <p className="mt-4 font-heading italic text-xl sm:text-2xl text-[#AC1644]">Nie chodzi o to, żeby zrobić coś raz. Chodzi o to, żeby wróciło.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {practices.map((p) => (
              <div key={p.name} className="rounded-3xl overflow-hidden" style={{ background: p.tone.tint }}>
                <Image
                  src={p.img}
                  alt={p.alt}
                  width={1400}
                  height={933}
                  sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
                  className="w-full aspect-[16/10] object-cover"
                  style={{ borderBottom: `4px solid ${p.tone.solid}` }}
                />
                <div className="p-5">
                  <h4 className="font-heading font-bold text-xl mb-2">{p.name}</h4>
                  <p className="text-sm text-[#2A3152] leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="max-w-2xl mx-auto text-center text-sm sm:text-base text-[#2A3152]/85 leading-relaxed">
            Przekazujemy Wam tu to, co latami sprawdzaliśmy w pracy z parami i we własnym małżeństwie. Całość opieramy na badaniach nad relacjami (m.in. Gottman, Reis i Shaver, Algoe, Aron). Pełna bibliografia jest w środku.
          </p>
          <Cta where="jak-dziala" />
        </div>
      </section>

      {/* 9. Co w środku: trzy wersje dnia + przykładowy dzień */}
      <section id="przyklad" className="py-16 sm:py-24 bg-[#FAF8F1] border-b border-[#2A3152]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <H2>
              Nawet w dni, w które na nic nie macie <Em>czasu</Em>
            </H2>
            <p className="mt-4 text-base sm:text-lg text-[#2A3152]">
              Dlatego każdy dzień ma trzy wersje. Wybieracie tę, która pasuje do tego konkretnego wtorku — nie do wtorku, jaki chcielibyście mieć.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 mb-16">
            {versions.map((v) => (
              <div key={v.t} className="rounded-2xl p-6 text-center" style={{ background: v.tone.tint, boxShadow: `inset 0 0 0 1.5px ${v.tone.solid}` }}>
                <div className="font-heading font-bold text-xl mb-2">{v.t}</div>
                <div className="inline-block text-xs font-bold uppercase tracking-wider rounded-full px-3 py-1 mb-3" style={{ background: v.tone.solid, color: v.tone.on }}>{v.time}</div>
                <p className="text-sm text-[#2A3152]">{v.d}</p>
                <TimeBar pct={v.t === "Szybko" ? 12 : v.t === "Na spokojnie" ? 50 : 95} color={v.tone.solid} />
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-[1fr_1.1fr] gap-10 items-center">
            <div className="flex justify-center order-2 md:order-1">
              <Image
                src="/images/dzien-6.jpg"
                alt="Strona przewodnika: Dzień 6, praktyka Wdzięczność, trzy propozycje do wyboru"
                width={863}
                height={1298}
                className="w-72 sm:w-80 rounded-lg shadow-xl shadow-[#2A3152]/15 border border-[#2A3152]/10 -rotate-[1.5deg]"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#AC1644] mb-2">Przykładowy dzień z przewodnika</div>
              <h3 className="font-heading font-bold text-3xl mb-4">Dzień 6 · Wdzięczność</h3>
              <p className="mb-5 text-[#2A3152] leading-relaxed rounded-2xl bg-[#EBF2F5] px-4 py-3" style={{ boxShadow: "inset 0 3px 0 #346070" }}>
                Wdzięczność to dostrzeganie tego, co dobre w drugiej osobie: jej starań, drobnych gestów i tego, za co ją cenicie. Łatwo przestać mówić o tym na głos. Dziś dajecie sobie nawzajem znać, że to widzicie.
              </p>
              <div className="space-y-3 text-[#2A3152] leading-relaxed">
                <p><strong>Szybko:</strong> wyślijcie sobie w ciągu dnia SMS-a z jednym zdaniem o tym, co cenicie w drugiej osobie.</p>
                <p><strong>Na spokojnie:</strong> zamiast SMS-a nagrajcie notatkę głosową albo napiszcie dłuższą wiadomość.</p>
                <p><strong>Na więcej:</strong> napiszcie odręczny liścik i schowajcie go w torbie albo w kieszeni kurtki drugiej osoby.</p>
                <p className="pt-2"><strong>Czemu to działa:</strong> większość naszych wiadomości w ciągu dnia brzmi jak „Kupisz chleb?”. Jedna wiadomość bez logistyki przypomina, że jesteście dla siebie kimś więcej niż działem zaopatrzenia.</p>
                <p className="text-sm text-[#2A3152]/85">Tak wygląda każdy dzień: konkretna propozycja w trzech wersjach, krótkie wyjaśnienie, czemu to działa, i wskazówka, na co zwrócić uwagę.</p>
              </div>
              <Cta where="przyklad" center={false} />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dla kogo jest, a dla kogo nie */}
      <section id="dla-kogo" className="py-16 sm:py-24 border-b border-[#2A3152]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <H2>
              Czy to dla <Em>Was</Em>?
            </H2>
            <p className="mt-4 text-base sm:text-lg text-[#2A3152]">
              Nie każdej parze to pomoże. Wolimy napisać o tym teraz niż po Waszym zakupie.
            </p>
          </div>
          <div className="grid md:grid-cols-[1.15fr_1fr] gap-5">
            <div className="rounded-3xl bg-[#EEF3ED] p-6 sm:p-8" style={{ boxShadow: "inset 0 4px 0 #C1C793" }}>
              <h3 className="font-heading font-bold text-2xl mb-5">
                To jest dla Was, <em className="text-[#346070]">jeśli</em>
              </h3>
              <ul className="space-y-3.5">
                {[
                  "kochacie się, ale codzienność – dzieci, praca, zmęczenie – zabiera Wam chwile tylko dla siebie",
                  "chcecie więcej czułości i rozmowy, a nie macie czasu na wielkie romantyczne gesty",
                  "jest Wam ze sobą dobrze i chcecie o to zadbać, zanim zrobi się trudniej",
                  "jedno z Was chce zacząć, a drugie jeszcze nie jest pewne",
                  "wolicie małe kroki niż rewolucję",
                ].map((t) => (
                  <li key={t} className="flex gap-3 leading-relaxed">
                    <span className="w-6 h-6 rounded-full bg-[#346070] text-[#FDFCF8] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-[#FDFCF8] border border-[#2A3152]/10 p-6 sm:p-8">
              <h3 className="font-heading font-bold text-2xl mb-5">
                Lepsze będzie inne wsparcie, <em className="text-[#AC1644]">jeśli</em>
              </h3>
              <ul className="space-y-3.5">
                {[
                  "szukacie szybkiego sposobu, żeby zmienić partnera",
                  "jesteście w głębokim kryzysie albo myślicie o rozstaniu – wtedy więcej da Wam terapia par niż przewodnik",
                  "w relacji jest przemoc albo lęk przed drugą osobą – wtedy najważniejsze jest bezpieczeństwo i pomoc specjalisty",
                ].map((t) => (
                  <li key={t} className="flex gap-3 leading-relaxed text-[#2A3152]">
                    <span aria-hidden="true" className="w-6 h-6 rounded-full bg-[#FDF0EE] text-[#AC1644] flex items-center justify-center shrink-0 mt-0.5">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-10 max-w-2xl mx-auto text-center font-heading italic text-xl sm:text-2xl text-[#2A3152]">
            Nie musicie mieć idealnego związku, żeby zacząć. Wystarczy, że chcecie być trochę bliżej.
          </p>
        </div>
      </section>

      {/* 5. Dla kogo: jeśli tylko jedno z Was chce zacząć */}
      <section className="py-16 sm:py-24 bg-[#FAF8F1] border-b border-[#2A3152]/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-[#346070] p-6 sm:p-10 text-[#FDFCF8] shadow-xl shadow-[#346070]/20">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              A jeśli tylko jedno z Was chce <em className="text-[#FBB9B9]">zacząć</em>?
            </h2>
            <div className="mt-6 space-y-4 text-base sm:text-[17px] leading-relaxed text-[#FDFCF8]">
              <p>To częstsze, niż myślisz. Nie zawsze oboje mamy taką samą ochotę na pracę nad związkiem.</p>
              <p>Możesz zacząć od siebie. Od okazania wdzięczności, większej uważności, zaproszenia na wspólny spacer czy zainteresowania tym, co dzieje się w świecie drugiej osoby. Wiele praktyk z tego przewodnika zainicjujesz samodzielnie.</p>
              <p>I jednocześnie: to nie znaczy, że cała odpowiedzialność za Waszą bliskość spoczywa na Tobie.</p>
              <p className="font-semibold text-[#EEF3ED]">Masz jednak wpływ na to, co sam lub sama wnosisz do relacji. I od tego możesz zacząć.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Kto za tym stoi */}
      <section id="o-nas" className="py-16 sm:py-24 border-b border-[#2A3152]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <H2>
              Znamy to również z własnego <Em>domu</Em>
            </H2>
          </div>
          <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-8 md:gap-12 items-start">
          <div className="md:sticky md:top-24">
            <Image
              src="/images/ula-i-krzysiek.jpg"
              alt="Ula i Krzysiek Głowaccy, uśmiechnięci, stoją przytuleni"
              width={1500}
              height={2000}
              sizes="(min-width: 768px) 380px, 100vw"
              className="w-full max-w-sm mx-auto aspect-[4/5] object-cover object-top rounded-3xl shadow-xl shadow-[#2A3152]/15 rotate-[1deg]"
            />
          </div>
          <div className="space-y-5 text-base sm:text-[17px] leading-relaxed text-[#2A3152]">
            <p className="font-heading italic text-xl text-[#2A3152]">Hej, tu Ula i Krzysiek!</p>
            <p>Jesteśmy parą psychologów i psychoterapeutów, małżeństwem i rodzicami trójki dzieci.</p>
            <p>Dobrze pamiętamy czas, kiedy nasze dzieci były małe. Praca, zmęczenie, choroby jedna po drugiej. Nie mieliśmy wtedy ani czasu, ani siły na wielkie romantyczne gesty.</p>
            <p>I właśnie wtedy zauważyliśmy coś, co bardzo nas zaskoczyło. Zmianę robiły małe rzeczy. Przytulenie w biegu. Chwila rozmowy. Pytanie, jak się ma druga osoba. Wspólny śmiech, nawet kiedy wokół było sporo chaosu.</p>
            <p>Dziś pracujemy z parami w gabinecie, prowadzimy warsztaty i tworzymy Szczęśliwych Razem. W tym przewodniku zebraliśmy to, co z tego wszystkiego zostaje najtrwalsze: trochę wiedzy i dużo małych rzeczy, które mieszczą się w zwykłym dniu.</p>
            <p className="font-medium text-[#2A3152]">Nie piszemy jako ludzie, którzy „już umieją”. Piszemy jako para, która sama wciąż uczy się być blisko.</p>
          </div>
          </div>
          <div className="max-w-3xl mx-auto grid grid-cols-3 gap-3 sm:gap-4 mt-10 text-center">
            {[
              ["14 lat", "razem w małżeństwie"],
              ["3 dzieci", "i codzienne testowanie tego, czego uczymy"],
              ["14 000+", "osób czyta nasz newsletter"],
            ].map(([n, d], i) => (
              <div key={n} className="rounded-2xl p-4" style={{ background: [T.malina, T.teal, T.szalwia][i].tint, boxShadow: `inset 0 3px 0 ${[T.malina, T.teal, T.szalwia][i].solid}` }}>
                <div className="font-heading font-bold text-xl sm:text-2xl" style={{ color: i === 2 ? "#2A3152" : [T.malina, T.teal][i].solid }}>{n}</div>
                <div className="text-xs sm:text-sm text-[#2A3152]/85 mt-1">{d}</div>
              </div>
            ))}
          </div>
          <Cta where="autorzy" />
        </div>
      </section>

      {/* 12. Cennik z CTA */}
      <section id="oferta" className="py-16 sm:py-24 bg-gradient-to-b from-[#FCEDF1] via-[#FDF0EE] to-[#FDFCF8] border-b border-[#2A3152]/10">
        <div className="max-w-xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <H2>
              Zróbcie w codzienności trochę więcej miejsca dla <Em>Was</Em>
            </H2>
          </div>
          <div className="rounded-3xl border-2 border-[#AC1644]/35 bg-white p-6 sm:p-10 shadow-xl shadow-[#AC1644]/10">
            <div className="flex items-center gap-5 mb-6">
              <Image src="/images/okladka-przewodnik.jpg" alt="" width={1726} height={2590} className="w-16 rounded shadow-md border border-[#2A3152]/10" />
              <h3 className="font-heading font-bold text-2xl leading-tight">24 dni do większej bliskości</h3>
            </div>
            <p className="text-sm font-semibold text-[#2A3152]/85 mb-3">W pakiecie materiałów dostajecie:</p>
            {/* Pakiet to jeden przewodnik i piec bonusow. Plaska lista siedmiu haczykow
               gubila te strukture: kolo bliskosci i plan sa w srodku przewodnika, nie obok
               niego, a plakietka w hero obiecuje piec bonusow, nie siedem pozycji. */}
            <div className="mb-8 space-y-5">
              {[
                {
                  group: "Przewodnik po bliskości",
                  items: [
                    "78 stron w trzech wersjach: na ekran, do druku i na telefon",
                    "24 dni praktyk i 72 propozycje aktywności, koło bliskości i plan na dłużej",
                  ],
                },
                {
                  group: "Pięć bonusów",
                  items: [
                    "Kalendarz z 24 przypomnieniami w telefonie",
                    "Cztery tapety na telefon",
                    "Zeszyt ćwiczeń „Zajrzyj do swojego plecaka” – 12 ćwiczeń, do druku i na ekran",
                    "Pakiet do druku: trzy karty bingo, słoik wdzięczności, dwa koła bliskości i plan",
                    "Wszystkie 24 praktyki na kartach do druku – na lodówkę albo przy lustrze",
                  ],
                },
              ].map((g) => (
                <div key={g.group}>
                  <p className="font-heading font-bold text-base text-[#2A3152] mb-2">{g.group}</p>
                  <ul className="space-y-3 text-sm sm:text-base">
                    {g.items.map((t) => (
                      <li key={t} className="flex gap-3">
                        <Check className="w-5 h-5 shrink-0 mt-0.5 text-[#3E8E5A]" strokeWidth={3} aria-hidden="true" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="text-center mb-6 pt-6 border-t border-[#2A3152]/10">
              {/* Powod nizszej ceny stoi nad cena, zeby liczba nie wisiala bez wyjasnienia. */}
              {PREMIERE && (
                <p className="mx-auto mb-5 max-w-md rounded-2xl bg-[#FCEDF1] px-4 py-3 text-sm leading-relaxed text-[#2A3152]">
                  <strong className="font-semibold">Przewodnik dopiero wyszedł.</strong> Do {PREMIERE_UNTIL} pierwsze
                  pary dostają go w cenie premierowej — liczymy na to, że napiszą nam potem, jak im poszło.
                  Po tej dacie wraca do ceny {PRICE_REGULAR_LABEL}.
                  <DaysLeft />
                </p>
              )}
              <div className="flex items-end justify-center gap-3">
                <span className={`font-heading text-5xl sm:text-6xl font-extrabold leading-none ${PREMIERE ? "text-[#AC1644]" : ""}`}>{PRICE_LABEL}</span>
                {PREMIERE && (
                  <span className="pb-1 text-left">
                    <s aria-hidden="true" className="block font-heading text-xl font-bold leading-none text-[#2A3152]/70">{PRICE_REGULAR_LABEL}</s>
                    <span className="sr-only">zamiast {PRICE_REGULAR_LABEL}</span>
                    <span className="mt-1 block text-[13px] font-semibold text-[#AC1644]">taniej o {SAVING_LABEL}</span>
                  </span>
                )}
              </div>
              <div className="mt-2 text-sm text-[#2A3152]/85">
                {PREMIERE ? `cena premierowa do ${PREMIERE_UNTIL} · płatność jednorazowa` : "płatność jednorazowa"}
              </div>
            </div>
            <CtaButton variant="buy" where="oferta" full id="kup-teraz" />
            <div className="mt-4">
              <Reassure />
            </div>
            <div className="mt-8 pt-6 border-t border-[#2A3152]/10">
              <p className="text-sm font-semibold text-[#2A3152]/85 mb-3">Co dzieje się po zakupie?</p>
              <ol className="space-y-2.5 text-sm">
                {[
                  "Od razu dostajecie maila z przewodnikiem i wszystkimi pięcioma bonusami.",
                  "Na start zapoznajecie się z treścią przewodnika, wypełniacie koło bliskości i dodajecie 24 dni do kalendarza.",
                  "Zaczynacie, kiedy chcecie: jutro, w weekend albo od przyszłego tygodnia.",
                ].map((t, i) => (
                  <li key={t} className="flex gap-3 items-start">
                    <span className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold" style={{ background: cycle[i].solid, color: cycle[i].on }}>
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{t}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 13. FAQ */}
      <section id="faq" className="py-16 sm:py-24 bg-[#FAF8F1] border-b border-[#2A3152]/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <H2>
              Masz <Em>pytania</Em>?
            </H2>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={f.q} className="rounded-2xl border border-[#2A3152]/10 bg-white">
                <button
                  type="button"
                  id={`faq-pytanie-${i}`}
                  aria-expanded={open === i}
                  aria-controls={`faq-odpowiedz-${i}`}
                  onClick={() => {
                    if (open !== i) trackFaqOpen(f.q);
                    setOpen(open === i ? null : i);
                  }}
                  className="w-full p-5 text-left flex justify-between items-center gap-4 cursor-pointer"
                >
                  <span className="font-heading font-bold text-lg">{f.q}</span>
                  <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${open === i ? "rotate-180 text-[#AC1644]" : ""}`} />
                </button>
                {open === i && (
                  <p
                    id={`faq-odpowiedz-${i}`}
                    role="region"
                    aria-labelledby={`faq-pytanie-${i}`}
                    className="px-5 pb-5 text-[#2A3152] leading-relaxed"
                  >
                    {f.a}
                  </p>
                )}
              </div>
            ))}
          </div>
          <p className="text-center mt-8 text-sm text-[#2A3152]">
            <Mail className="inline w-4 h-4 mr-1" /> Inne pytanie? Napisz do nas:{" "}
            <a href="mailto:jestesmy@szczesliwi-razem.pl" className="text-[#AC1644] font-semibold">
              jestesmy@szczesliwi-razem.pl
            </a>
          </p>

          {/* Obiekcje rozbrojone — oferta znowu w zasięgu, bez przewijania w górę. */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-[#AC1644]/25 bg-white p-5 sm:p-6">
            <div className="text-center sm:text-left">
              <div className="font-heading font-bold text-lg leading-tight">To wszystko, co wiemy. Decyzja jest Wasza.</div>
              <div className="mt-1 text-sm text-[#2A3152]/85">
                Cały pakiet za {PRICE_LABEL}
                {PREMIERE && <> zamiast {PRICE_REGULAR_LABEL}, do {PREMIERE_UNTIL}</>} · płatność jednorazowa
              </div>
            </div>
            <a
              href={ctaHref("jump")}
              onClick={ctaTrack("jump", "faq")}
              className={`group w-full sm:w-auto shrink-0 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold ${ctaClasses("jump")}`}
            >
              {CTA_LABEL.jump}
              <ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* 14. Ostatnie zaproszenie */}
      <section className="relative overflow-hidden py-16 sm:py-24 bg-gradient-to-b from-[#FDFCF8] via-[#FAF8F1] to-[#FCEDF1]">
        <div className="absolute -right-24 top-10 w-96 h-96 rounded-full bg-[#F38080]/20 blur-3xl" aria-hidden="true" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 grid md:grid-cols-[1.15fr_1fr] gap-12 items-center">
          <div className="text-center md:text-left">
            <H2>
              Za 24 dni możecie mieć za sobą 24 małe kroki w swoją <Em>stronę</Em>
            </H2>
            <p className="mt-5 text-lg leading-relaxed">
              Pierwszy możecie zrobić <strong>już jutro rano</strong>. Jedno przytulenie, zanim któreś z Was sięgnie po telefon. Pięć minut otwartego okna.
            </p>
            <div className="flex justify-center md:justify-start">
              <Cta center={false} where="final" />
            </div>
            <div className="mt-10 flex items-center justify-center md:justify-start gap-4">
              <Image
            src="/images/ula-i-krzysiek-portret.jpg"
            alt="Ula i Krzysiek"
            width={1500}
            height={2000}
            sizes="112px"
            className="w-16 h-16 shrink-0 rounded-full object-cover object-[50%_25%] border-4 border-[#FDFCF8] shadow-md"
          />
              <p className="font-heading italic text-lg text-left">
                Ciepło Was pozdrawiamy,
                <br />
                Ula i Krzysiek
              </p>
            </div>
          </div>
          <FirstStepPhone />
        </div>
      </section>

      </main>

      <MobileBuyBar offerSeen={offerSeen} offerVisible={offerVisible} />

      <footer className="bg-[#2A3152] text-[#FDFCF8]/80 py-10 pb-[calc(var(--mobile-bar-h,0px)+2rem)] md:pb-10 text-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-5">
          <nav aria-label="Informacje prawne" className="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-2 font-semibold">
            <a href="https://edu.5kamieni.pl/regulamin" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#F38080]">
              Regulamin
            </a>
            <a href="https://szczesliwi-razem.pl/polityka-prywatnosci" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#F38080]">
              Polityka prywatności
            </a>
            <a href="mailto:jestesmy@szczesliwi-razem.pl" className="underline underline-offset-2 hover:text-[#F38080]">
              Kontakt
            </a>
          </nav>
          <p className="text-center sm:text-left leading-relaxed text-[#FDFCF8]/75">
            Sprzedawca: 5 Kamieni – Pracownia Rozwoju, ul. Czesława Miłosza 33, 60-461 Poznań · NIP 5862091581 · REGON 302699727
          </p>
          <div className="flex flex-col sm:flex-row justify-between gap-3 border-t border-[#FDFCF8]/15 pt-5 text-center sm:text-left">
            <span suppressHydrationWarning>© {new Date().getFullYear()} Szczęśliwi Razem — Urszula i Krzysztof Głowaccy</span>
            <a href="https://szczesliwi-razem.pl" className="hover:text-[#F38080]">
              szczesliwi-razem.pl
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
