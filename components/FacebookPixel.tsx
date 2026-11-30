import Script from "next/script";
import { FB_PIXEL_ID } from "@/lib/pixel";

export default function FacebookPixel() {
  return (
    <>
      <Script
        id="fb-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');

            // Default: revoke consent until granted by user
            try {
              var isGranted = document.cookie.indexOf('cookie_consent=granted') !== -1 || localStorage.getItem('cookie_consent') === 'granted';
              if (isGranted) {
                fbq('consent', 'grant');
              } else {
                fbq('consent', 'revoke');
              }
            } catch(e) {
              fbq('consent', 'revoke');
            }

            fbq('init', '${FB_PIXEL_ID}');
            fbq('track', 'PageView');

            // Automatyczne śledzenie kliknięć w linki do koszyka edu.5kamieni.pl
            document.addEventListener('click', function(e) {
              var target = e.target;
              if (!target) return;

              var link = target.closest('a');
              if (link) {
                var href = link.getAttribute('href') || '';
                var isCheckoutLink = href.indexOf('edu.5kamieni.pl') !== -1 || href.indexOf('add-to-cart') !== -1;
                var isTrackedLink = link.hasAttribute('data-track-add-to-cart') || link.getAttribute('data-fb-event') === 'AddToCart';

                if (isCheckoutLink || isTrackedLink) {
                  var isTier2 = href.indexOf('price-id=2') !== -1;
                  var val = isTier2 ? 147 : 97;
                  var name = isTier2 ? 'Nagranie warsztatu Lżej – Wariant rozszerzony' : 'Nagranie warsztatu Lżej';
                  var id = isTier2 ? '43840-2' : '43840-1';

                  // 1. Meta Pixel: AddToCart i InitiateCheckout
                  if (typeof window.fbq === 'function') {
                    window.fbq('track', 'AddToCart', {
                      content_name: name,
                      content_category: 'Warsztaty',
                      content_ids: [id],
                      content_type: 'product',
                      value: val,
                      currency: 'PLN'
                    });
                    window.fbq('track', 'InitiateCheckout', {
                      content_name: name,
                      content_category: 'Warsztaty',
                      content_ids: [id],
                      content_type: 'product',
                      value: val,
                      currency: 'PLN'
                    });
                  }

                  // 2. Google Analytics 4 / Google Ads: add_to_cart i begin_checkout
                  if (typeof window.gtag === 'function') {
                    window.gtag('event', 'add_to_cart', {
                      currency: 'PLN',
                      value: val,
                      items: [
                        {
                          item_id: id,
                          item_name: name,
                          item_category: 'Warsztaty',
                          price: val,
                          quantity: 1
                        }
                      ]
                    });
                    window.gtag('event', 'begin_checkout', {
                      currency: 'PLN',
                      value: val,
                      items: [
                        {
                          item_id: id,
                          item_name: name,
                          item_category: 'Warsztaty',
                          price: val,
                          quantity: 1
                        }
                      ]
                    });
                  }
                }
              }
            }, true);
          `,
        }}
      />
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${FB_PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}
