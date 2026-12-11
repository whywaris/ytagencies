"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useState } from "react";

import { CONSENT_KEY, shouldLoadGa } from "@/lib/track";

// Google Analytics 4 with Consent Mode v2, for public pages only (mounted in the (marketing)
// layout, and only when lib/analytics.ts gaId() allows it). Everything starts denied; analytics
// storage is granted only after "Accept", and ad storage never is (ads get consent through Google's own message: lib/ads.ts).
// Never for signed-in visitors or on private routes (lib/track.ts shouldLoadGa): the check runs in
// the browser after load, so pages stay static. If it stops holding later in the tab (signing in,
// or moving into a private area), GA is switched off (ga-disable-<id>) and track() sends nothing.

/** The footer's "Cookie settings" link opens the banner with this event. */
export const COOKIE_SETTINGS_EVENT = "yta:cookie-settings";

type W = Window & { gtag?: (...args: unknown[]) => void } & Record<string, unknown>;

export function Analytics({ id }: { id: string }) {
  const pathname = usePathname();
  /** GA may run here, for this visitor (re-checked on every page). */
  const [allowed, setAllowed] = useState(false);
  /** Scripts injected; once they are, they stay (switched off with ga-disable when not allowed). */
  const [loaded, setLoaded] = useState(false);
  const [banner, setBanner] = useState(false);
  const [consentGranted, setConsentGranted] = useState(false);
  const [tagReady, setTagReady] = useState(false);

  useEffect(() => {
    const ok = shouldLoadGa({ pathname, cookie: document.cookie });
    (window as unknown as W)[`ga-disable-${id}`] = !ok;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- cookies are only readable after mount
    setAllowed(ok);
    if (ok) setLoaded(true);
  }, [id, pathname]);
  // Leaving the public layout (e.g. into the dashboard): stop sending.
  useEffect(
    () => () => {
      (window as unknown as W)[`ga-disable-${id}`] = true;
    },
    [id],
  );

  useEffect(() => {
    let choice: string | null = null;
    try {
      choice = localStorage.getItem(CONSENT_KEY);
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
    if (choice === "granted") setConsentGranted(true);
    if (!choice) setBanner(true);
    const open = () => setBanner(true);
    window.addEventListener(COOKIE_SETTINGS_EVENT, open);
    return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, open);
  }, []);

  const choose = (granted: boolean) => {
    try {
      localStorage.setItem(CONSENT_KEY, granted ? "granted" : "denied");
    } catch {}
    (window as unknown as W).gtag?.("consent", "update", {
      analytics_storage: granted ? "granted" : "denied",
    });
    setConsentGranted(granted);
    setBanner(false);
  };

  // GA4 config deliberately disables automatic page_view: SPA navigation is tracked
  // exactly once per pathname change after the user grants analytics consent.
  // No query strings, search terms or personal content are sent.
  useEffect(() => {
    if (!tagReady || !loaded || !allowed || !consentGranted) return;
    (window as unknown as W).gtag?.("event", "page_view", {
      page_path: pathname,
      page_location: `${window.location.origin}${pathname}`,
    });
  }, [tagReady, loaded, allowed, consentGranted, pathname]);

  return (
    <>
      {loaded && (
        <>
          {/* Consent defaults go first, then the stored choice, then config. */}
          <Script id="ga-consent" strategy="afterInteractive" onReady={() => setTagReady(true)}>
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
try{if(localStorage.getItem('${CONSENT_KEY}')==='granted')gtag('consent','update',{analytics_storage:'granted'})}catch(e){}
gtag('js',new Date());gtag('config','${id}',{send_page_view:false});`}
          </Script>
          <Script
            id="ga"
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
          />
        </>
      )}
      {banner && allowed && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-[640px] flex-col gap-3 rounded-2xl border border-line bg-raised p-4 text-[14.5px] shadow-[0_1px_2px_rgba(20,25,40,.06),0_12px_32px_-12px_rgba(20,25,40,.2)] motion-safe:animate-[rise-sm_.4s_ease-out] sm:flex-row sm:items-center sm:gap-4 print:hidden"
        >
          <p className="flex-1">
            We use analytics cookies to understand how the site is used.{" "}
            <Link href="/cookies" className="font-medium text-accent hover:underline">
              Cookie policy
            </Link>
          </p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => choose(false)}
              className="inline-flex h-10 items-center rounded-full border border-line bg-raised px-4 font-semibold hover:border-text-2"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => choose(true)}
              className="inline-flex h-10 items-center rounded-full bg-accent px-4 font-semibold text-on-accent"
            >
              Accept
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/** Footer link that reopens the consent banner. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))}
    >
      Cookie settings
    </button>
  );
}
