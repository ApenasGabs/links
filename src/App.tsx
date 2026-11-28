import { useState, type ReactElement } from "react";
import { Globe, MoreVertical, Rocket, Share, Sparkles } from "lucide-react";
import { DecorativeBackdrop } from "./components/DecorativeBackdrop";
import { LinkThumbnail } from "./components/LinkThumbnail";
import { ShareModal } from "./components/ShareModal";
import {
  OFFICIAL_LINKS,
  PROFILE_DATA,
  type ProfileLinkItem,
} from "./data/links";

interface ActiveShareTarget {
  title: string;
  url: string;
}

export const App = (): ReactElement => {
  const [shareTarget, setShareTarget] = useState<ActiveShareTarget | null>(
    null
  );
  const [avatarError, setAvatarError] = useState(false);

  const featuredLinks = OFFICIAL_LINKS.filter(
    (item) => item.section === "featured"
  );
  const networkLinks = OFFICIAL_LINKS.filter(
    (item) => item.section === "network"
  );

  const renderCard = (link: ProfileLinkItem): ReactElement => (
    <div
      key={link.id}
      className="group relative flex items-center w-full rounded-[20px] bg-white p-2.5 sm:p-3 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200"
    >
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center flex-1 min-w-0 pr-9 focus:outline-none"
        aria-label={link.title}
      >
        <LinkThumbnail id={link.id} />
        <div className="flex-1 px-3 text-center">
          <span className="block text-[16px] sm:text-[17px] font-semibold leading-snug text-brand group-hover:text-brand-hover transition-colors">
            {link.title}
          </span>
        </div>
      </a>

      <button
        type="button"
        onClick={() =>
          setShareTarget({
            title: link.title,
            url: link.url,
          })
        }
        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-brand transition-colors cursor-pointer"
        aria-label={`Opções para ${link.title}`}
        title="Compartilhar ou copiar link"
      >
        <MoreVertical className="w-5 h-5" />
      </button>
    </div>
  );

  return (
    <div className="relative min-h-screen w-full bg-canvas text-brand flex flex-col items-center justify-between px-4 py-5 sm:py-7">
      <DecorativeBackdrop />

      {/* Main Centered Container (Linktree Mobile-First Width) */}
      <main className="relative z-10 w-full max-w-[520px] flex flex-col items-center">
        {/* Top Action Bar */}
        <header className="w-full flex items-center justify-between mb-1">
          <a
            href="https://apenasgabs.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-pill/95 shadow-sm flex items-center justify-center text-ink hover:scale-105 transition-transform"
            aria-label="Ir para o Portfólio apenasgabs.dev"
            title="apenasgabs.dev"
          >
            <Sparkles className="w-5 h-5" />
          </a>

          <button
            type="button"
            onClick={() =>
              setShareTarget({
                title: `${PROFILE_DATA.handle} — Links Oficiais`,
                url: PROFILE_DATA.canonicalUrl,
              })
            }
            className="w-10 h-10 rounded-full bg-pill/95 shadow-sm flex items-center justify-center text-ink hover:scale-105 transition-transform cursor-pointer"
            aria-label="Compartilhar página de links"
            title="Compartilhar links.apenasgabs.dev"
          >
            <Share className="w-5 h-5" />
          </button>
        </header>

        {/* Profile Avatar with GDG-Style Rainbow Tech Ring */}
        <div className="relative mb-3">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-avatar-outer p-1.5 shadow-lg flex items-center justify-center">
            <div
              className="w-full h-full rounded-full p-[3.5px]"
              style={{
                background:
                  "conic-gradient(from 180deg, rgb(239, 68, 68), rgb(245, 158, 11), rgb(34, 197, 94), rgb(6, 182, 212), rgb(59, 130, 246), rgb(168, 85, 247), rgb(239, 68, 68))",
              }}
            >
              <div className="w-full h-full rounded-full bg-avatar-inner overflow-hidden flex items-center justify-center">
                {!avatarError ? (
                  <img
                    src={PROFILE_DATA.avatarUrl}
                    alt={`${PROFILE_DATA.fullName} (${PROFILE_DATA.handle})`}
                    className="w-full h-full object-cover"
                    onError={() => setAvatarError(true)}
                  />
                ) : (
                  <span className="text-2xl font-extrabold text-white tracking-tight">
                    AG
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Profile Title & Bio */}
        <h1 className="text-[26px] sm:text-[30px] font-extrabold tracking-tight text-brand text-center leading-tight">
          {PROFILE_DATA.handle}
        </h1>

        <p className="mt-1.5 max-w-[400px] text-center text-[14.5px] sm:text-[16px] font-medium text-brand/90 leading-snug px-2">
          {PROFILE_DATA.bio}
        </p>

        {/* Horizontal Social Icons Bar (Exclusively Portfolio, GitHub, LinkedIn) */}
        <nav
          aria-label="Atalhos rápidos"
          className="mt-4 mb-5 flex items-center justify-center gap-6"
        >
          <a
            href="https://apenasgabs.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand hover:text-brand-hover hover:scale-110 transition-transform p-1"
            aria-label="Portfólio Oficial (apenasgabs.dev)"
            title="Portfólio Oficial — apenasgabs.dev"
          >
            <Globe className="w-7 h-7 stroke-[2.2]" />
          </a>

          <a
            href="https://github.com/ApenasGabs"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand hover:text-brand-hover hover:scale-110 transition-transform p-1"
            aria-label="GitHub (@ApenasGabs)"
            title="GitHub — @ApenasGabs"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-7 h-7 fill-current"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>

          <a
            href="https://linkedin.com/in/apenasgabs"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand hover:text-brand-hover hover:scale-110 transition-transform p-1"
            aria-label="LinkedIn (Gabriel Rodrigues)"
            title="LinkedIn — Gabriel Rodrigues"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-7 h-7 fill-current"
              aria-hidden="true"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </a>
        </nav>

        {/* Section 1: Portfólio Oficial */}
        <section className="w-full mb-5" aria-labelledby="section-portfolio">
          <h2
            id="section-portfolio"
            className="flex items-center justify-center gap-2 text-center text-[16px] sm:text-[17px] font-bold text-brand mb-2.5"
          >
            <Rocket className="w-4 h-4 text-rose-500 shrink-0" aria-hidden="true" />
            <span>Portfólio Oficial</span>
            <Rocket className="w-4 h-4 text-rose-500 shrink-0" aria-hidden="true" />
          </h2>
          <div className="flex flex-col gap-3">
            {featuredLinks.map(renderCard)}
          </div>
        </section>

        {/* Section 2: Redes & Código */}
        <section className="w-full mb-4" aria-labelledby="section-networks">
          <h2
            id="section-networks"
            className="flex items-center justify-center gap-2 text-center text-[16px] sm:text-[17px] font-bold text-brand mb-2.5"
          >
            <Rocket className="w-4 h-4 text-rose-500 shrink-0" aria-hidden="true" />
            <span>Redes &amp; Código</span>
            <Rocket className="w-4 h-4 text-rose-500 shrink-0" aria-hidden="true" />
          </h2>
          <div className="flex flex-col gap-3">
            {networkLinks.map(renderCard)}
          </div>
        </section>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="relative z-10 mt-6 pb-2 text-center text-xs font-semibold text-brand/75">
        <a
          href="https://apenasgabs.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-brand transition-colors"
        >
          links.apenasgabs.dev
        </a>
      </footer>

      {shareTarget && (
        <ShareModal
          title={shareTarget.title}
          url={shareTarget.url}
          onClose={() => setShareTarget(null)}
        />
      )}
    </div>
  );
};

export default App;
