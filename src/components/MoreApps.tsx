import React from "react";

const playLink = (pkg: string) =>
  `https://play.google.com/store/apps/details?id=${pkg}&referrer=${encodeURIComponent(
    "utm_source=reelmatch.app&utm_medium=crosspromo&utm_campaign=more-apps",
  )}`;

const MORE_APPS = [
  { name: "Art Frame TV", url: "https://getframetv.com/", pkg: "team.dsa.artframetv",
    en: "art and photo screensaver for Google TV and Android TV",
    es: "salvapantallas de arte y fotos para Google TV y Android TV" },
  { name: "Hushlevel", url: "https://hushlevel.com/", pkg: "team.dsa.hushlevel",
    en: "auto volume leveler for quieter ads and clearer speech on Google TV",
    es: "nivelador de volumen para anuncios más suaves y voces más claras en Google TV" },
  { name: "Screenslate", url: "https://screenslate-app.web.app/", pkg: "team.dsa.screenslate",
    en: "screen translator for Android that works on your phone",
    es: "traductor de pantalla para Android que funciona en tu teléfono" },
  { name: "Hushdo", url: "https://hushdo.com/", pkg: "team.dsa.hushdo",
    en: "voice to tasks: say it messy, get a clear to-do list",
    es: "de voz a tareas: dilo como te salga y recibe una lista clara" },
];

const MoreApps: React.FC<{ spanish?: boolean }> = ({ spanish }) => (
  <aside aria-labelledby="more-dsa" className="mt-12 pt-8 border-t border-gray-800">
    <h2 id="more-dsa" className="text-lg font-semibold mb-4">
      {spanish ? "Más de Digital Space Agency" : "More from Digital Space Agency"}
    </h2>
    <ul className="space-y-2 text-gray-400">
      {MORE_APPS.map((app) => (
        <li key={app.pkg}>
          <a href={app.url} className="text-white hover:underline">{app.name}</a>
          : {spanish ? app.es : app.en}.{" "}
          <a href={playLink(app.pkg)} aria-label={`${app.name} on Google Play`} className="underline hover:text-white">
            Google Play
          </a>
        </li>
      ))}
    </ul>
  </aside>
);

export default MoreApps;
