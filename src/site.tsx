import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Menu, X } from "lucide-react";
import { creditUrl, MODELS, photoUrl, type Photo, type Product } from "./models";
import { PrototypeBar, PrototypeEnding, Reveal, ScrollProgress, scrollToId, useTheme } from "./trinity/kit";
import { QuoteWall } from "./trinity/deep";
import { CartButton, CartProvider, useCart, type Line } from "./store";

/* The page frame shared by the four stores. */

export function Img({ p, w = 900, className = "", alt = "", eager = false }: { p: Photo; w?: number; className?: string; alt?: string; eager?: boolean }) {
  return <img src={photoUrl(p.id, w)} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className={"object-cover " + className} />;
}

export function Shell({ slug, children, nav, brand, credits, discount }: {
  slug: string; children: ReactNode; nav: [string, string][]; brand: ReactNode; credits: Photo[];
  discount?: (lines: Line[]) => { label: string; amount: number } | undefined;
}) {
  const m = MODELS.find((x) => x.slug === slug)!;
  useTheme(m.theme);
  const i = MODELS.findIndex((x) => x.slug === slug);
  const prev = MODELS[i - 1];
  const next = MODELS[i + 1];
  const [open, setOpen] = useState(false);
  const go = (id: string) => { setOpen(false); scrollToId(id); };
  const uniq = [...new Map(credits.map((c) => [c.by, c])).values()];
  return (
    <CartProvider slug={slug} freeShip={m.freeShip} discount={discount}>
      <div className="min-h-screen bg-bg text-fg">
        <ScrollProgress />
        <PrototypeBar proto="ecommerce" modelLabel={m.kind} index={i} total={MODELS.length} prevHref={prev && `#/${prev.slug}`} nextHref={next && `#/${next.slug}`} />
        <header className="sticky top-0 z-40 border-b border-line backdrop-blur-md" style={{ background: `color-mix(in srgb, ${m.theme.bg} 86%, transparent)` }}>
          <div className="wrap h-16 flex items-center justify-between gap-4">
            <a href={`#/${slug}`} className="min-w-0">{brand}</a>
            <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
              {nav.map(([l, id]) => <button key={id} onClick={() => go(id)} className="px-3 h-9 rounded-full hover:bg-soft transition-colors">{l}</button>)}
            </nav>
            <div className="flex items-center gap-2 shrink-0">
              <WishCount />
              <CartButton />
              <button onClick={() => setOpen(!open)} className="lg:hidden w-10 h-10 rounded-full border border-line grid place-items-center" aria-label="Menu" aria-expanded={open}>{open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}</button>
            </div>
          </div>
          <AnimatePresence>
            {open && (
              <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden overflow-hidden border-t border-line">
                <div className="wrap py-3 grid grid-cols-2 gap-2">
                  {nav.map(([l, id]) => <button key={id} onClick={() => go(id)} className="h-11 rounded-xl border border-line text-sm font-medium">{l}</button>)}
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>
        <main>{children}</main>
        <div className="bg-bg border-t border-line">
          <p className="wrap py-5 text-xs text-muted">
            Sample {m.kind.toLowerCase()} store. Photos from Unsplash:{" "}
            {uniq.map((c, k) => <span key={c.by}>{k > 0 && ", "}<a href={creditUrl(c.by)} target="_blank" rel="noreferrer" className="underline underline-offset-2">@{c.by}</a></span>)}.
          </p>
        </div>
        <PrototypeEnding proto="ecommerce" current={slug} models={MODELS.map((x) => ({ slug: x.slug, name: x.name, kind: x.kind, image: photoUrl(x.hero.id, 600), color: x.color }))} />
      </div>
    </CartProvider>
  );
}

function WishCount() {
  const c = useCart();
  if (!c.wish.length) return null;
  return <span className="hidden sm:inline-flex items-center gap-1 text-sm text-muted"><Heart className="w-4 h-4 fill-accent text-accent" />{c.wish.length}</span>;
}

export function WishButton({ id, className = "" }: { id: string; className?: string }) {
  const c = useCart();
  const on = c.wish.includes(id);
  return (
    <motion.button whileTap={{ scale: 0.8 }} onClick={(e) => { e.stopPropagation(); c.toggleWish(id); }} aria-pressed={on} aria-label={on ? "Remove from wishlist" : "Add to wishlist"}
      className={"w-9 h-9 rounded-full bg-card backdrop-blur grid place-items-center shadow " + className}>
      <Heart className={"w-4 h-4 " + (on ? "fill-accent text-accent" : "")} />
    </motion.button>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">{children}</span>;
}

/** Filter chips with a sliding highlight. */
export function Chips({ items, value, onChange, id }: { items: string[]; value: string; onChange: (s: string) => void; id: string }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1" data-lenis-prevent>
      {items.map((c) => (
        <button key={c} onClick={() => onChange(c)} aria-pressed={value === c} className={"relative shrink-0 h-10 px-4 rounded-full text-sm font-semibold border transition-colors " + (value === c ? "border-transparent text-on-accent" : "border-line hover:bg-soft")}>
          {value === c && <motion.span layoutId={"chip-" + id} className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
          <span className="relative">{c}</span>
        </button>
      ))}
    </div>
  );
}

export const cats = (ps: Product[]) => ["All", ...new Set(ps.map((p) => p.cat))];

export { Reveal };

/** Client quotes: a heading plus the rotating quote wall. */
export function Voices({ eyebrow = "Kind words", title, items }: { eyebrow?: string; title: string; items: { text: string; name: string; role?: string }[] }) {
  return (
    <section className="py-24">
      <div className="wrap">
        <Reveal className="max-w-2xl mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-accent">{eyebrow}</span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold leading-tight">{title}</h2>
        </Reveal>
        <QuoteWall items={items} />
      </div>
    </section>
  );
}
