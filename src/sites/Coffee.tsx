import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Coffee as CoffeeIcon, Flame, Leaf, Plus, Repeat, Sparkles, Truck, X } from "lucide-react";
import { PH, PRODUCTS, inr, type Product } from "../models";
import { Parallax, Reveal, SplitWords, reducedMotion, scrollToId, useHorizontal } from "../trinity/kit";
import { Chips, Eyebrow, Img, Shell, WishButton, cats, Voices } from "../site";
import { Stars, useCart, type Line } from "../store";

const LIST = PRODUCTS.coffee;
const GRINDS = ["Whole beans", "Filter / South Indian", "Pour-over", "Espresso", "French press"];
const SIZES = [{ l: "250 g", x: 1 }, { l: "500 g", x: 1.9 }, { l: "1 kg", x: 3.6 }];
const roastedOn = () => { const d = new Date(); d.setDate(d.getDate() - 2); return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }); };

/** 10% off when there are 3 or more bags of coffee in the bag. */
const discount = (lines: Line[]) => {
  const bags = lines.filter((l) => !l.every && LIST.find((p) => p.id === l.id)?.roast).reduce((s, l) => s + l.qty, 0);
  if (bags < 3) return undefined;
  const sum = lines.filter((l) => !l.every && LIST.find((p) => p.id === l.id)?.roast).reduce((s, l) => s + l.price * l.qty, 0);
  return { label: "3+ bags: 10% off", amount: sum * 0.1 };
};

export default function Coffee() {
  const [sheet, setSheet] = useState<Product | null>(null);
  return (
    <Shell slug="coffee" discount={discount}
      brand={<span className="flex items-center gap-2"><span className="w-9 h-9 rounded-full bg-[#2B1A12] text-[#F3EDE4] grid place-items-center"><CoffeeIcon className="w-4 h-4" /></span><span className="font-display text-2xl">Kaapi Collective</span></span>}
      nav={[["Find your coffee", "finder"], ["Shop", "shop"], ["Subscribe", "subscribe"], ["Brew guide", "brew"]]}
      credits={[PH.sack, PH.beansBag, PH.spill, PH.bagJar, PH.bagHand, PH.latteArt, PH.latteHand, PH.barista, PH.pourOver, PH.espresso, PH.coldBrew, PH.icedLatte, PH.roasting, PH.beans]}>
      <Hero />
      <div className="border-y border-line py-4 overflow-hidden bg-[#2B1A12] text-[#F3EDE4]">
        <div className="flex w-max gap-10 marquee font-display text-2xl">
          {[0, 1].map((k) => <span key={k} className="flex gap-10">{["Jaggery", "Orange peel", "Dark cocoa", "Jasmine", "Toffee", "Berry", "Spice", "Hazelnut"].map((n) => <span key={n} className="flex items-center gap-10">{n}<span className="text-[#B4532A]">✦</span></span>)}</span>)}
        </div>
      </div>
      <Finder onPick={setSheet} />
      <Shop onPick={setSheet} />
      <Subscribe />
      <Brew />
      <Origin />
      <Voices eyebrow="Coffee people say" title="The freshest bag in my kitchen." items={[{"text": "Roasted on Monday, at my door on Wednesday. You can taste the difference.", "name": "Deepak R.", "role": "Subscriber, 8 months · sample review"}, {"text": "The finder matched me to the Chikmagalur medium roast. Now I order it every month.", "name": "Shreya K.", "role": "Pour-over fan · sample review"}, {"text": "Grind size, brew guide, tasting notes: they make good coffee easy.", "name": "Vikram J.", "role": "French press · sample review"}]} />
      <ProductSheet p={sheet} onClose={() => setSheet(null)} />
    </Shell>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rot = useTransform(scrollYProgress, [0, 1], [0, reducedMotion() ? 0 : 18]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reducedMotion() ? 1 : 0.85]);
  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="wrap grid lg:grid-cols-2 gap-10 items-center pt-12 sm:pt-16 pb-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 text-sm"><Flame className="w-4 h-4 text-accent" /> This week's roast: {roastedOn()}</span>
          <h1 className="mt-6 font-display text-[48px] sm:text-[76px] leading-[0.98]"><SplitWords text="Fresh coffee from Indian estates." accentFrom={3} /></h1>
          <p className="mt-6 text-lg text-muted max-w-lg">Specialty beans from Chikmagalur, Araku and Coorg, roasted every Monday and at your door in 3 days.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => scrollToId("finder")} className="btn-accent h-12 px-6"><Sparkles className="w-4 h-4" /> Find my coffee</button>
            <button onClick={() => scrollToId("shop")} className="btn-line h-12 px-6">Shop all</button>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-muted">
            <span className="flex items-center gap-2"><Truck className="w-4 h-4 text-accent" /> Free delivery over ₹799</span>
            <span className="flex items-center gap-2"><Leaf className="w-4 h-4 text-accent" /> Direct from 12 farms</span>
          </div>
        </div>
        <div className="relative h-[420px] sm:h-[560px]">
          <motion.div style={{ rotate: rot, scale }} className="absolute inset-0 m-auto w-[78%] h-[88%] rounded-[200px_200px_32px_32px] overflow-hidden shadow-2xl">
            <Img p={PH.beansBag} w={900} eager className="w-full h-full" alt="Roasted coffee beans in a paper bag" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }} className="absolute left-0 bottom-10 rounded-2xl bg-card border border-line p-4 shadow-xl w-52">
            <div className="text-xs text-muted">Most loved</div>
            <div className="font-display text-xl">Madras Filter Blend</div>
            <Stars r={4.9} n={1204} />
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1, rotate: reducedMotion() ? 0 : 360 }} transition={{ delay: 1, rotate: { duration: 30, repeat: Infinity, ease: "linear" } }}
            className="absolute right-2 top-4 w-28 h-28 rounded-full bg-accent text-on-accent grid place-items-center text-center text-[11px] font-bold uppercase tracking-[0.2em] p-4 leading-tight">Roasted<br />every<br />Monday</motion.div>
        </div>
      </div>
    </section>
  );
}

/** Two sliders and a brew method pick the closest coffee. */
function Finder({ onPick }: { onPick: (p: Product) => void }) {
  const [body, setBody] = useState(3);
  const [fruit, setFruit] = useState(3);
  const [method, setMethod] = useState("Filter");
  const scored = useMemo(() => LIST.filter((p) => p.roast && (p.id !== "cold-brew-pack" || method === "Cold brew")).map((p) => {
    const pf = p.notes?.some((n) => /berry|orange|jasmine|honey/i.test(n)) ? 5 : 1;
    let d = Math.abs((p.roast || 3) - body) + Math.abs(pf - fruit) * 0.5;
    if (method === "Filter" && p.id === "filter-blend") d -= 1.2;
    if (method === "Espresso" && p.id === "espresso-roast") d -= 1.5;
    if (method === "Cold brew" && p.id === "cold-brew-pack") d -= 3;
    if ((method === "Pour-over" || method === "French press") && p.cat === "Single origin") d -= 0.8;
    return { p, match: Math.max(62, Math.min(98, Math.round(100 - d * 8))) };
  }).sort((a, b) => b.match - a.match), [body, fruit, method]);
  const best = scored[0];
  return (
    <section id="finder" className="py-24 scroll-mt-20">
      <div className="wrap grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <Reveal><Eyebrow>Taste finder</Eyebrow><h2 className="mt-3 font-display text-5xl sm:text-6xl leading-none">Not sure what to pick?</h2><p className="mt-4 text-muted">Move the sliders. We match your taste to our coffees.</p></Reveal>
          <div className="mt-10 space-y-8">
            <Slider label="Body" left="Light & bright" right="Strong & bold" v={body} set={setBody} />
            <Slider label="Flavour" left="Chocolatey" right="Fruity" v={fruit} set={setFruit} />
            <div>
              <div className="font-semibold mb-3">How do you brew?</div>
              <Chips id="method" items={["Filter", "Pour-over", "Espresso", "French press", "Cold brew"]} value={method} onChange={setMethod} />
            </div>
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={best.p.id} initial={{ opacity: 0, y: 30, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: -30, rotate: 2 }} transition={{ duration: 0.45 }}
            className="rounded-[32px] bg-[#2B1A12] text-[#F3EDE4] overflow-hidden">
            <div className="relative h-64"><Img p={best.p.photo} w={900} className="w-full h-full" /><span className="absolute top-4 left-4 rounded-full bg-[#B4532A] text-white px-3 py-1 text-sm font-bold">{best.match}% match</span></div>
            <div className="p-7">
              <div className="font-display text-3xl">{best.p.name}</div>
              <p className="mt-1 text-[#F3EDE4]/70">{best.p.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-2">{best.p.notes?.map((n) => <span key={n} className="rounded-full border border-white/20 px-3 py-1 text-sm">{n}</span>)}</div>
              <div className="mt-6 flex items-center justify-between gap-3">
                <span className="text-2xl font-bold">{inr(best.p.price)}</span>
                <button onClick={() => onPick(best.p)} className="btn h-12 px-6 bg-[#F3EDE4] text-[#2B1A12]">Choose grind & add</button>
              </div>
              <div className="mt-5 text-xs text-[#F3EDE4]/60">Also good: {scored.slice(1, 3).map((s) => s.p.name).join(", ")}</div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function Slider({ label, left, right, v, set }: { label: string; left: string; right: string; v: number; set: (n: number) => void }) {
  return (
    <label className="block">
      <span className="font-semibold">{label}</span>
      <input type="range" min={1} max={5} step={1} value={v} onChange={(e) => set(+e.target.value)} className="mt-3 w-full accent-[var(--accent)] h-2" />
      <span className="mt-1 flex justify-between text-xs text-muted"><span>{left}</span><span>{right}</span></span>
    </label>
  );
}

function RoastMeter({ n }: { n: number }) {
  return (
    <span className="flex items-center gap-1" aria-label={`Roast ${n} of 5`}>
      {[1, 2, 3, 4, 5].map((i) => <span key={i} className="w-2.5 h-2.5 rounded-full" style={{ background: i <= n ? `hsl(20 ${40 + i * 6}% ${62 - i * 9}%)` : "var(--line)" }} />)}
      <span className="ml-1 text-xs text-muted">{["", "Light", "Light-medium", "Medium", "Medium-dark", "Dark"][n]}</span>
    </span>
  );
}

function Shop({ onPick }: { onPick: (p: Product) => void }) {
  const [cat, setCat] = useState("All");
  const shown = LIST.filter((p) => cat === "All" || p.cat === cat);
  const c = useCart();
  return (
    <section id="shop" className="py-24 bg-card border-y border-line scroll-mt-20">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal><Eyebrow>Shop</Eyebrow><h2 className="mt-3 font-display text-5xl">Roasted this week</h2><p className="mt-2 text-muted">Buy 3 bags, get 10% off.</p></Reveal>
          <Chips id="cat" items={cats(LIST)} value={cat} onChange={setCat} />
        </div>
        <motion.div layout className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.article layout key={p.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ delay: (i % 4) * 0.05 }} className="group">
                <button onClick={() => onPick(p)} className="relative block w-full aspect-[4/5] rounded-[24px] overflow-hidden bg-soft text-left">
                  <Img p={p.photo} w={600} className="absolute inset-0 w-full h-full transition-opacity duration-500 group-hover:opacity-0" alt={p.name} />
                  {p.alt && <Img p={p.alt} w={600} className="absolute inset-0 w-full h-full opacity-0 scale-105 transition-all duration-700 group-hover:opacity-100 group-hover:scale-100" />}
                  {p.tag && <span className="absolute top-3 left-3 rounded-full bg-[#2B1A12] text-[#F3EDE4] px-2.5 py-1 text-[11px] font-bold">{p.tag}</span>}
                </button>
                <WishButton id={p.id} className="relative -mt-12 ml-auto mr-3" />
                <div className="mt-4">
                  <div className="font-display text-xl leading-tight">{p.name}</div>
                  <div className="text-sm text-muted mt-0.5 line-clamp-1">{p.blurb}</div>
                  {p.roast && <div className="mt-2"><RoastMeter n={p.roast} /></div>}
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span><b>{inr(p.price)}</b>{p.mrp && <s className="ml-2 text-sm text-muted">{inr(p.mrp)}</s>}</span>
                    <button onClick={() => (p.roast ? onPick(p) : c.add(p))} aria-label={`Add ${p.name}`} className="w-10 h-10 rounded-full bg-accent text-on-accent grid place-items-center hover:scale-110 transition-transform"><Plus className="w-5 h-5" /></button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function ProductSheet({ p, onClose }: { p: Product | null; onClose: () => void }) {
  const c = useCart();
  const [grind, setGrind] = useState(GRINDS[1]);
  const [size, setSize] = useState(0);
  const [sub, setSub] = useState(false);
  const [every, setEvery] = useState("Every 2 weeks");
  useEffect(() => { setSize(0); setSub(false); }, [p]);
  useEffect(() => {
    if (!p) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [p, onClose]);
  const price = p ? Math.round(p.price * SIZES[size].x * (sub ? 0.85 : 1)) : 0;
  return (
    <AnimatePresence>
      {p && (
        <div className="fixed inset-0 z-[65] flex items-end sm:items-center justify-center" role="dialog" aria-modal="true" aria-label={p.name} data-lenis-prevent>
          <motion.div className="absolute inset-0 bg-black/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="relative w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto bg-bg rounded-t-[28px] sm:rounded-[28px] grid sm:grid-cols-2">
            <button onClick={onClose} aria-label="Close" className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-card grid place-items-center shadow"><X className="w-5 h-5" /></button>
            <Img p={p.photo} w={800} className="w-full h-56 sm:h-full" alt={p.name} />
            <div className="p-6 sm:p-8">
              <div className="text-sm text-muted">{p.cat}</div>
              <div className="font-display text-3xl">{p.name}</div>
              <Stars r={p.rating} n={p.reviews} />
              <p className="mt-3 text-muted">{p.blurb}</p>
              {p.roast && <div className="mt-3"><RoastMeter n={p.roast} /></div>}
              {p.roast && (
                <>
                  <label className="block mt-5 text-sm font-semibold">Grind
                    <select value={grind} onChange={(e) => setGrind(e.target.value)} className="field mt-1.5">{GRINDS.map((g) => <option key={g}>{g}</option>)}</select>
                  </label>
                  <div className="mt-4 text-sm font-semibold">Size</div>
                  <div className="mt-1.5 grid grid-cols-3 gap-2">{SIZES.map((s, i) => <button key={s.l} onClick={() => setSize(i)} aria-pressed={size === i} className={"h-11 rounded-xl border text-sm font-semibold " + (size === i ? "border-accent bg-soft" : "border-line")}>{s.l}</button>)}</div>
                  <button onClick={() => setSub(!sub)} aria-pressed={sub} className={"mt-4 w-full flex items-center gap-3 rounded-2xl border p-3 text-left " + (sub ? "border-accent bg-soft" : "border-line")}>
                    <Repeat className="w-5 h-5 text-accent" /><span className="flex-1 text-sm"><b>Subscribe & save 15%</b><br /><span className="text-muted">Skip or cancel any time</span></span>
                    <span className={"w-10 h-6 rounded-full p-0.5 transition-colors " + (sub ? "bg-accent" : "bg-line")}><motion.span layout className={"block w-5 h-5 rounded-full bg-white " + (sub ? "ml-auto" : "")} /></span>
                  </button>
                  {sub && <select value={every} onChange={(e) => setEvery(e.target.value)} className="field mt-2" aria-label="How often">{["Every week", "Every 2 weeks", "Every month"].map((x) => <option key={x}>{x}</option>)}</select>}
                </>
              )}
              <button onClick={() => { c.add(p, { price, note: p.roast ? `${SIZES[size].l} · ${grind}` : undefined, every: sub ? every : undefined }); onClose(); }} className="btn-accent w-full h-12 mt-6">Add to bag · {inr(price)}</button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Subscribe() {
  const [bags, setBags] = useState(2);
  const [freq, setFreq] = useState(2);
  const c = useCart();
  const perMonth = Math.round((bags * 549 * 0.85 * 4) / freq);
  const saved = Math.round((bags * 549 * 0.15 * 4) / freq);
  return (
    <section id="subscribe" className="py-24 scroll-mt-20">
      <div className="wrap grid lg:grid-cols-[1fr_1fr] gap-12 items-center">
        <Parallax speed={0.12} className="h-[420px] sm:h-[560px] rounded-[32px]"><Img p={PH.latteArt} w={1000} className="w-full h-full" alt="Latte art" /></Parallax>
        <div>
          <Reveal><Eyebrow>Subscription</Eyebrow><h2 className="mt-3 font-display text-5xl sm:text-6xl leading-none">Never run out of coffee</h2><p className="mt-4 text-muted">Fresh bags on your schedule. 15% off every order. Pause, skip or cancel in one tap.</p></Reveal>
          <div className="mt-8 rounded-[28px] bg-card border border-line p-6 sm:p-8 space-y-6">
            <div>
              <div className="flex justify-between font-semibold"><span>Bags each delivery</span><span>{bags} × 250 g</span></div>
              <input type="range" min={1} max={6} value={bags} onChange={(e) => setBags(+e.target.value)} className="mt-3 w-full accent-[var(--accent)]" aria-label="Bags each delivery" />
            </div>
            <div>
              <div className="font-semibold mb-2">Delivered</div>
              <div className="grid grid-cols-3 gap-2">{[[1, "Weekly"], [2, "Every 2 weeks"], [4, "Monthly"]].map(([n, l]) => <button key={l} onClick={() => setFreq(n as number)} aria-pressed={freq === n} className={"h-11 rounded-xl border text-sm font-semibold " + (freq === n ? "bg-accent text-on-accent border-transparent" : "border-line")}>{l}</button>)}</div>
            </div>
            <div className="flex items-end justify-between border-t border-line pt-5">
              <div><div className="text-sm text-muted">About</div><motion.div key={perMonth} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-5xl">{inr(perMonth)}<span className="text-lg text-muted">/month</span></motion.div></div>
              <div className="text-right text-sm"><span className="text-accent font-semibold">You save {inr(saved)}</span><br /><span className="text-muted">every month</span></div>
            </div>
            <button onClick={() => c.add(LIST[0], { qty: bags, price: Math.round(549 * 0.85), note: "250 g · Filter / South Indian", every: ["", "Every week", "Every 2 weeks", "", "Every month"][freq] })} className="btn-accent w-full h-12">Start my subscription</button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Brew methods slide sideways while the section is pinned (desktop). */
function Brew() {
  const [ref, x] = useHorizontal();
  const steps = [
    { t: "South Indian filter", r: "3 tbsp · 150 ml", time: "15 min drip", p: PH.latteHand, d: "Pack the top chamber, pour hot water, let it drip. Mix the decoction with hot frothy milk and sugar." },
    { t: "Pour-over", r: "15 g · 250 ml", time: "3 min", p: PH.pourOver, d: "Bloom with a little water for 30 seconds, then pour slowly in circles." },
    { t: "Espresso", r: "18 g · 36 g out", time: "28 sec", p: PH.espresso, d: "Fine grind, tamp evenly. Aim for a honey-like pour." },
    { t: "French press", r: "30 g · 500 ml", time: "4 min", p: PH.barista, d: "Coarse grind. Stir, wait four minutes, press gently." },
    { t: "Cold brew", r: "1 bag · 500 ml", time: "12 hrs", p: PH.coldBrew, d: "Drop a bag into cold water. Fridge overnight. Pour over ice." },
  ];
  return (
    <section id="brew" className="scroll-mt-20 bg-[#2B1A12] text-[#F3EDE4]">
      <div ref={ref} className="lg:h-[260vh] relative">
        <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center overflow-hidden py-20 lg:py-0">
          <div className="wrap"><Eyebrow>Brew guide</Eyebrow><h2 className="mt-3 font-display text-5xl sm:text-6xl">Five ways to a great cup</h2></div>
          <motion.div style={{ x: reducedMotion() ? 0 : x }} className="hidden lg:flex gap-6 mt-10 pl-[max(2rem,calc((100vw-72rem)/2+2rem))]">
            {steps.map((s, i) => <BrewCard key={s.t} s={s} i={i} />)}
          </motion.div>
          <div className="lg:hidden flex gap-4 mt-8 overflow-x-auto snap-x snap-mandatory px-5 pb-2" data-lenis-prevent>
            {steps.map((s, i) => <BrewCard key={s.t} s={s} i={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function BrewCard({ s, i }: { s: { t: string; r: string; time: string; p: typeof PH.espresso; d: string }; i: number }) {
  return (
    <article className="snap-start shrink-0 w-[80vw] sm:w-[420px] rounded-[28px] overflow-hidden bg-white/[0.06] border border-white/10">
      <div className="relative h-56"><Img p={s.p} w={700} className="w-full h-full" /><span className="absolute bottom-3 left-4 font-display text-6xl text-white/90">0{i + 1}</span></div>
      <div className="p-6">
        <div className="font-display text-2xl">{s.t}</div>
        <div className="mt-2 flex gap-2 text-sm"><span className="rounded-full bg-[#B4532A] px-3 py-1">{s.r}</span><span className="rounded-full border border-white/20 px-3 py-1">{s.time}</span></div>
        <p className="mt-3 text-[#F3EDE4]/70">{s.d}</p>
      </div>
    </article>
  );
}

/** Farm to cup: a line draws itself as you scroll. */
function Origin() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const steps = [
    { t: "Picked by hand", d: "Only ripe red cherries, picked by farmers we know by name.", p: PH.sack },
    { t: "Sun-dried & sorted", d: "Dried on raised beds, sorted by hand for defects.", p: PH.beans },
    { t: "Roasted on Monday", d: "Small batches on our roaster in Hyderabad.", p: PH.roasting },
    { t: "At your door in 3 days", d: "Packed in valve bags that keep it fresh for weeks.", p: PH.bagHand },
  ];
  return (
    <section className="py-24">
      <div className="wrap">
        <Reveal className="text-center"><Eyebrow>Farm to cup</Eyebrow><h2 className="mt-3 font-display text-5xl sm:text-6xl">Where your coffee comes from</h2></Reveal>
        <div ref={ref} className="relative mt-16">
          <div className="absolute left-5 sm:left-1/2 top-0 bottom-0 w-0.5 bg-line -translate-x-1/2" aria-hidden />
          <motion.div style={{ height: h }} className="absolute left-5 sm:left-1/2 top-0 w-0.5 bg-accent -translate-x-1/2" aria-hidden />
          <div className="space-y-16">
            {steps.map((s, i) => (
              <div key={s.t} className={"relative grid sm:grid-cols-2 gap-6 sm:gap-16 items-center pl-14 sm:pl-0 " + (i % 2 ? "" : "")}>
                <span className="absolute left-5 sm:left-1/2 top-6 sm:top-1/2 -translate-x-1/2 sm:-translate-y-1/2 w-4 h-4 rounded-full bg-accent ring-8 ring-bg" aria-hidden />
                <Reveal kind={i % 2 ? "right" : "left"} className={i % 2 ? "sm:order-2" : "sm:text-right"}>
                  <div className="text-accent font-semibold">Step {i + 1}</div>
                  <div className="font-display text-3xl">{s.t}</div>
                  <p className="mt-2 text-muted">{s.d}</p>
                </Reveal>
                <Reveal kind="scale" className={i % 2 ? "sm:order-1" : ""}><Img p={s.p} w={700} className="w-full h-56 rounded-[24px]" /></Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
