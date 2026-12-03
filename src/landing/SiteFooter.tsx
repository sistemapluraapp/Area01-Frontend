import type { SiteSettings } from "@/landing/shared/types";
import { BrandIcon } from "@/landing/shared/render/BrandIcon";
import { FramedImage } from "@/landing/shared/render/FramedImage";
import { LINKS_LEGAIS, abrirPreferenciasCookies } from "@/lib/cookies";

const SOCIAL: [keyof SiteSettings["social"], string][] = [
  ["instagram", "Instagram"],
  ["facebook", "Facebook"],
  ["youtube", "YouTube"],
  ["tiktok", "TikTok"],
  ["whatsapp", "WhatsApp"],
];

export function SiteFooter({ s }: { s: SiteSettings }) {
  const social = SOCIAL.filter(([k]) => s.social[k]);
  return (
    <footer className="bg-[var(--fp-primary)] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-4 md:px-8">
        <div className="flex flex-col gap-3">
          {s.brand.logo_light_url || s.brand.logo_url ? (
            <span className="inline-flex h-12 self-start overflow-hidden">
              <FramedImage url={s.brand.logo_light_url || s.brand.logo_url} alt={s.festival_name} className="h-full w-auto max-w-none object-contain" />
            </span>
          ) : (
            <span className="fp-heading flex items-center gap-2 text-2xl">
              <BrandIcon url={s.brand.icon_url} className="h-10" /> {s.festival_name}
            </span>
          )}
          {s.footer.text && <p className="opacity-85">{s.footer.text}</p>}
        </div>
        <nav aria-label="Institucional" className="flex flex-col gap-1">
          <span className="fp-label !text-white/70">Institucional</span>
          <a href="/" className="hover:underline">Início</a>
          <a href="/buscar" className="hover:underline">Buscar lugares</a>
          <a href="/eventos" className="hover:underline">Eventos</a>
          {LINKS_LEGAIS.map((l) => (
            <a key={l.href} href={l.href} className="hover:underline">{l.rotulo}</a>
          ))}
          <button type="button" onClick={abrirPreferenciasCookies} className="self-start text-left hover:underline">
            Gerenciar cookies
          </button>
        </nav>
        <div className="flex flex-col gap-1 opacity-90">
          <span className="fp-label !text-white/70">Contato</span>
          {s.footer.email && <a href={`mailto:${s.footer.email}`}>{s.footer.email}</a>}
          {s.footer.phone && <span>{s.footer.phone}</span>}
          {s.footer.address && <span>{s.footer.address}</span>}
          {!s.footer.email && !s.footer.phone && !s.footer.address && <span>Em breve</span>}
        </div>
        <div className="flex flex-col gap-1">
          <span className="fp-label !text-white/70">Redes</span>
          {social.length ? (
            social.map(([k, label]) => (
              <a key={k} href={s.social[k]} target="_blank" rel="noopener noreferrer" data-track={`social:${k}`} className="hover:underline">
                {label}
              </a>
            ))
          ) : (
            <span className="opacity-90">Em breve</span>
          )}
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-5 text-sm opacity-80 md:px-8">
          <span>© {new Date().getFullYear()} {s.festival_name}</span>
        </div>
      </div>
    </footer>
  );
}
