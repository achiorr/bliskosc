export const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID || "932014270181668";
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || "G-2WRR61JWYS";
export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "";

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
    _fbq?: any;
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}

export const trackPageView = () => {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", "PageView");
  }
};

export interface CheckoutParams {
  name: string;
  price: number;
  id: string;
  currency?: string;
}

export const trackCheckoutClick = (params: CheckoutParams) => {
  const currency = params.currency || "PLN";

  // 1. Meta Pixel (AddToCart & InitiateCheckout)
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", "AddToCart", {
      content_name: params.name,
      content_category: "Warsztaty",
      content_ids: [params.id],
      content_type: "product",
      value: params.price,
      currency: currency,
    });

    window.fbq("track", "InitiateCheckout", {
      content_name: params.name,
      content_category: "Warsztaty",
      content_ids: [params.id],
      content_type: "product",
      value: params.price,
      currency: currency,
    });
  }

  // 2. Google Analytics 4 / Google Ads (add_to_cart & begin_checkout)
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "add_to_cart", {
      currency: currency,
      value: params.price,
      items: [
        {
          item_id: params.id,
          item_name: params.name,
          item_category: "Warsztaty",
          price: params.price,
          quantity: 1,
        },
      ],
    });

    window.gtag("event", "begin_checkout", {
      currency: currency,
      value: params.price,
      items: [
        {
          item_id: params.id,
          item_name: params.name,
          item_category: "Warsztaty",
          price: params.price,
          quantity: 1,
        },
      ],
    });

    // Dodatkowy event cta_click dla spójności
    window.gtag("event", "cta_click", {
      item_name: params.name,
      value: params.price,
    });
  }
};

export const trackAddToCart = trackCheckoutClick;

export const trackCtaClick = (location: string) => {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "cta_click", {
      location: location,
    });
  }
};

export const trackFaqOpen = (question: string) => {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "faq_open", {
      question: question,
    });
  }
};

export const setCookieConsent = (consent: "granted" | "denied") => {
  if (typeof window === "undefined") return;

  const maxAge = 365 * 24 * 60 * 60; // 12 miesięcy
  document.cookie = `cookie_consent=${consent}; max-age=${maxAge}; path=/; SameSite=Lax`;
  try {
    localStorage.setItem("cookie_consent", consent);
  } catch {}

  // Google Consent Mode v2 update (Google Analytics & Google Ads)
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: consent,
      ad_storage: consent,
      ad_user_data: consent,
      ad_personalization: consent,
    });
  }

  // Meta Pixel consent update
  if (typeof window.fbq === "function") {
    if (consent === "granted") {
      window.fbq("consent", "grant");
      window.fbq("track", "PageView");
    } else {
      window.fbq("consent", "revoke");
    }
  }
};

export const getCookieConsent = (): "granted" | "denied" | null => {
  if (typeof window === "undefined") return null;
  const match = document.cookie.match(/cookie_consent=(granted|denied)/);
  if (match) return match[1] as "granted" | "denied";
  try {
    const stored = localStorage.getItem("cookie_consent");
    if (stored === "granted" || stored === "denied") return stored as "granted" | "denied";
  } catch {}
  return null;
};
