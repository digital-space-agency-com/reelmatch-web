import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import { isCrawler, trackStoreClick, withStoreAttribution } from "@/lib/download";
import { PLAY_STORE_URL } from "@/seo/site";

const DISMISSED_KEY = "androidBarDismissed";
const CONTENT_PATHS = /^\/(guides|movies|es\/guias|es\/peliculas|random-[a-z-]*generator)(\/|$)/;

const copy = {
  en: { text: "Pick together with ReelMatch, free on Android", cta: "Install", close: "Dismiss" },
  es: { text: "Elijan juntos con ReelMatch, gratis en Android", cta: "Instalar", close: "Cerrar" },
};

/**
 * A slim install prompt for Android visitors on content pages. iPhone visitors
 * already get Safari's Smart App Banner (see index.html). Rendered only after
 * mount, so it is never in the prerendered HTML.
 */
const AndroidInstallBar: React.FC<{ path: string; lang: "en" | "es" }> = ({ path, lang }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent;
    setVisible(
      CONTENT_PATHS.test(path) &&
        /android/i.test(ua) &&
        !isCrawler(ua) &&
        !sessionStorage.getItem(DISMISSED_KEY),
    );
  }, [path]);

  if (!visible) return null;
  const t = copy[lang];

  return (
    // Sits above the fixed cookie settings button, and under the consent dialog.
    <div className="fixed inset-x-3 bottom-16 z-40 flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 shadow-lg">
      <p className="flex-1 text-sm font-medium text-reelmatch-dark">{t.text}</p>
      <a
        href={withStoreAttribution(PLAY_STORE_URL, path)}
        onClick={() => trackStoreClick("google", path)}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-lg bg-reelmatch-primary px-4 py-2 text-sm font-semibold text-white"
      >
        {t.cta}
      </a>
      <button
        onClick={() => {
          sessionStorage.setItem(DISMISSED_KEY, "1");
          setVisible(false);
        }}
        aria-label={t.close}
        className="text-gray-500"
      >
        <X size={18} />
      </button>
    </div>
  );
};

export default AndroidInstallBar;
