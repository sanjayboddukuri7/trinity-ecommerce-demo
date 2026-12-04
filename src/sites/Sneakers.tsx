import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Bell, Check, Footprints, Ruler, X, Zap } from "lucide-react";
import { PH, PRODUCTS, inr, type Product } from "../models";
import { Reveal, reducedMotion, scrollToId, useHorizontal } from "../trinity/kit";
import { Chips, Eyebrow, Img, Shell, WishButton, cats, Voices } from "../site";
import { Stars, useCart, useStored } from "../store";

const LIST = PRODUCTS.sneakers;
const UK = [6, 7, 8, 9, 10, 11];
const toSys = (uk: number, sys: string) => (sys === "UK" ? uk : sys === "US" ? uk + 1 : Math.round(uk + 33));
/** Size sold out for a product (fixed, so it looks the same every visit). */
const soldOut = (id: string, uk: number) => (id.length * 7 + uk * 3) % 5 === 0;

export default function Sneakers() {
  const [sheet, setSheet] = useState<Product | null>(null);
  const [mySize, setMySize] = useStored<number | null>("sneakers:size", null);
  return (
    <Shell slug="sneakers"
      brand={<span className="font-display text-2xl font-bold tracking-[-0.04em] italic">STRIDE<span className="text-accent">/</span></span>}
      nav={[["Drop 04", "drop"], ["Shop", "shop"], ["Size finder", "size"], ["Lookbook", "look"]]}
      credits={[PH.red, PH.lime, PH.runner, PH.pastel, PH.maroon, PH.whiteLow, PH.whiteRed, PH.feet, PH.whitePair, PH.whiteSolo, PH.monochrome]}>
      <Hero />
      <Drop onPick={() => setSheet(LIST[0])} />
      <Turn />
      <Shop onPick={setSheet} />
      <SizeFinder mySize={mySize} setMySize={setMySize} />
      <Look />
      <Voices eyebrow="Sneakerheads say" title="Fits right, ships fast, every drop." items={[{"text": "The size finder got it right on the first try. No returns, no stress.", "name": "Aditya V.", "role": "Drop buyer · sample review"}, {"text": "Got the limited drop before it sold out. Checkout took under a minute.", "name": "Zoya K.", "role": "Collector · sample review"}, {"text": "Authentic, boxed perfectly, and in Hyderabad in two days.", "name": "Rajesh T.", "role": "First order · sample review"}]} />
      <ProductSheet p={sheet} onClose={() => setSheet(null)} mySize={mySize} />
    </Shell>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rm = reducedMotion();
  const rot = useTransform(scrollYProgress, [0, 1], [rm ? 0 : -14, rm ? 0 : 10]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, rm ? 1 : 1.25]);
  const tx = useTransform(scrollYProgress, [0, 1], ["0%", rm ? "0%" : "-30%"]);
  return (
    <section ref={ref} className="relative overflow-hidden min-h-[88vh] flex items-center">
      <motion.div style={{ x: tx }} className="absolute top-1/2 -translate-y-1/2 left-0 whitespace-nowrap font-display font-bold text-[28vw] leading-none text-transparent [-webkit-text-stroke:1px_#26262B] select-none" aria-hidden>STRIDE STRIDE</motion.div>
      <div className="wrap relative grid lg:grid-cols-[1fr_1.1fr] gap-8 items-center py-16 w-full">
        <div>
          <motion.span initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="inline-flex items-center gap-2 rounded-full bg-accent text-on-accent px-3 py-1 text-xs font-bold uppercase tracking-[0.2em]"><Zap className="w-3.5 h-3.5" /> Drop 04 is live</motion.span>
          <h1 className="mt-6 font-display font-bold uppercase text-[56px] sm:text-[104px] leading-[0.86] tracking-[-0.04em]">
            {["Made", "to", "move."].map((w, i) => (
              <motion.span key={w} className={"block " + (i === 2 ? "text-accent italic" : "")} initial={{ opacity: 0, y: 60, skewY: 6 }} animate={{ opacity: 1, y: 0, skewY: 0 }} transition={{ delay: 0.1 + i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
            ))}
          </h1>
          <p className="mt-6 text-lg text-muted max-w-md">Sneakers designed in Bengaluru, built for Indian streets and summers. Free returns for 30 days.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => scrollToId("shop")} className="btn-accent h-12 px-7 uppercase tracking-wide">Shop now</button>
            <button onClick={() => scrollToId("size")} className="btn-line h-12 px-7"><Ruler className="w-4 h-4" /> Find my size</button>
          </div>
        </div>
        <motion.div style={{ rotate: rot, scale }} initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} className="relative">
          <div className="absolute inset-[12%] rounded-full bg-accent/30 blur-3xl" aria-hidden />
          <Img p={PH.pastel} w={1100} eager className="relative w-full aspect-[4/3] rounded-[36px]" alt="Pastel sneakers" />
          <motion.span initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9 }} className="absolute -bottom-4 left-6 rounded-2xl bg-card border border-line px-4 py-3 text-sm shadow-xl"><b className="block">Court Pastel</b><span className="text-accent font-bold">{inr(6999)}</span></motion.span>
        </motion.div>
      </div>
    </section>
  );
}

function nextDrop() {
  const d = new Date();
  d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7));
  d.setHours(10, 0, 0, 0);
  return d.getTime();
}

function Drop({ onPick }: { onPick: () => void }) {
  const [now, setNow] = useState(Date.now());
  const [notified, setNotified] = useStored("sneakers:notify", false);
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const left = Math.max(0, nextDrop() - now);
  const parts = [[Math.floor(left / 864e5), "Days"], [Math.floor(left / 36e5) % 24, "Hrs"], [Math.floor(left / 6e4) % 60, "Min"], [Math.floor(left / 1e3) % 60, "Sec"]] as const;
  return (
    <section id="drop" className="py-20 scroll-mt-20 border-y border-line">
      <div className="wrap grid lg:grid-cols-2 gap-10 items-center">
        <Reveal kind="left">
          <Eyebrow>Next drop · Saturday 10 am</Eyebrow>
          <h2 className="mt-3 font-display text-5xl sm:text-6xl font-bold uppercase tracking-tight">Volt Runner<br /><span className="text-accent">only 400 pairs</span></h2>
          <div className="mt-8 flex gap-3">
            {parts.map(([n, l]) => (
              <div key={l} className="w-20 sm:w-24 rounded-2xl bg-card border border-line py-4 text-center">
                <AnimatePresence mode="popLayout"><motion.div key={n} initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} className="font-display text-4xl font-bold tabular-nums">{String(n).padStart(2, "0")}</motion.div></AnimatePresence>
                <div className="text-[11px] uppercase tracking-[0.2em] text-muted">{l}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => setNotified(true)} disabled={notified} className="btn-accent h-12 px-6">{notified ? <><Check className="w-4 h-4" /> We'll remind you</> : <><Bell className="w-4 h-4" /> Notify me</>}</button>
            <button onClick={onPick} className="btn-line h-12 px-6">See the shoe</button>
          </div>
        </Reveal>
        <Reveal kind="scale" className="relative">
          <Img p={PH.lime} w={1000} className="w-full aspect-[4/3] rounded-[32px]" alt="Volt Runner" />
          <span className="absolute top-4 right-4 rounded-full bg-black/70 backdrop-blur px-3 py-1 text-xs font-bold text-accent">9 left from last drop</span>
        </Reveal>
      </div>
    </section>
  );
}

/** Pinned: the shoe turns and zooms while the features appear one by one. */
function Turn() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const rm = reducedMotion();
  const rot = useTransform(scrollYProgress, [0, 1], [rm ? 0 : -25, rm ? 0 : 20]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.1, 0.95]);
  const feats = [
    ["CloudFoam sole", "40% lighter than rubber, springs back every step."],
    ["Breathable knit", "Air moves through the upper, made for 38°C days."],
    ["Grip that lasts", "Tested on wet tiles, gravel and 1,000 km of roads."],
    ["30-day returns", "Wear them outside. Don't love them? Free pickup."],
  ];
  return (
    <section ref={ref} className="relative lg:h-[300vh] bg-card">
      <div className="lg:sticky lg:top-0 lg:h-screen overflow-hidden flex items-center py-20 lg:py-0">
        <div className="wrap grid lg:grid-cols-2 gap-10 items-center w-full">
          <motion.div style={{ rotate: rot, scale }} className="relative">
            <div className="absolute inset-[15%] rounded-full bg-accent/20 blur-3xl" aria-hidden />
            <Img p={PH.whiteLow} w={1000} className="relative w-full aspect-square rounded-full" alt="White sneaker close up" />
          </motion.div>
          <div className="space-y-4">
            {feats.map(([t, d], i) => <Feature key={t} t={t} d={d} i={i} p={scrollYProgress} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Feature({ t, d, i, p }: { t: string; d: string; i: number; p: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const start = 0.1 + i * 0.18;
  const o = useTransform(p, [start, start + 0.12], [0.15, 1]);
  const x = useTransform(p, [start, start + 0.12], [40, 0]);
  const isDesktop = typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches;
  return (
    <motion.div style={isDesktop && !reducedMotion() ? { opacity: o, x } : undefined} className="rounded-3xl border border-line bg-bg p-6">
      <div className="flex items-center gap-3"><span className="font-display text-accent text-xl font-bold">0{i + 1}</span><span className="font-display text-2xl font-bold uppercase">{t}</span></div>
      <p className="mt-2 text-muted">{d}</p>
    </motion.div>
  );
}

function Shop({ onPick }: { onPick: (p: Product) => void }) {
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("Featured");
  let shown = LIST.filter((p) => cat === "All" || p.cat === cat);
  if (sort === "Price: low to high") shown = [...shown].sort((a, b) => a.price - b.price);
  if (sort === "Price: high to low") shown = [...shown].sort((a, b) => b.price - a.price);
  return (
    <section id="shop" className="py-24 scroll-mt-20">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal><Eyebrow>Shop</Eyebrow><h2 className="mt-3 font-display text-5xl sm:text-7xl font-bold uppercase tracking-tight">All pairs</h2></Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <Chips id="cat" items={cats(LIST)} value={cat} onChange={setCat} />
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort" className="h-10 rounded-full border border-line bg-card px-4 text-sm">{["Featured", "Price: low to high", "Price: high to low"].map((s) => <option key={s}>{s}</option>)}</select>
          </div>
        </div>
        <motion.div layout className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.article layout key={p.id} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} whileHover={{ y: -8 }}
                className="group relative rounded-[28px] bg-card border border-line overflow-hidden hover:border-accent transition-colors">
                <button onClick={() => onPick(p)} className="block w-full text-left">
                <div className="relative aspect-square overflow-hidden">
                  <Img p={p.photo} w={600} className="w-full h-full group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-700" alt={p.name} />
                  {p.tag && <span className="absolute top-3 left-3 rounded-full bg-accent text-on-accent px-2.5 py-1 text-[11px] font-bold uppercase">{p.tag}</span>}
                  {(p.stock || 99) < 10 && <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-accent">Only {p.stock} left</span>}
                </div>
                <div className="p-4">
                  <div className="text-xs uppercase tracking-[0.18em] text-muted">{p.cat}</div>
                  <div className="font-display text-xl font-bold uppercase leading-tight">{p.name}</div>
                  <div className="mt-2 flex items-center justify-between">
                    <b>{inr(p.price)}</b>
                    <span className="flex gap-1">{p.colors?.map((c) => <span key={c.name} title={c.name} className="w-3.5 h-3.5 rounded-full border border-white/30" style={{ background: c.hex }} />)}</span>
                  </div>
                </div>
                </button>
                <WishButton id={p.id} className="absolute top-3 right-3" />
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function ProductSheet({ p, onClose, mySize }: { p: Product | null; onClose: () => void; mySize: number | null }) {
  const c = useCart();
  const [size, setSize] = useState<number | null>(null);
  const [sys, setSys] = useState("UK");
  const [color, setColor] = useState(0);
  const [err, setErr] = useState("");
  useEffect(() => { setSize(mySize && p && !soldOut(p.id, mySize) ? mySize : null); setColor(0); setErr(""); }, [p, mySize]);
  useEffect(() => {
    if (!p) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [p, onClose]);
  return (
    <AnimatePresence>
      {p && (
        <div className="fixed inset-0 z-[65] flex items-end sm:items-center justify-center" role="dialog" aria-modal="true" aria-label={p.name} data-lenis-prevent>
          <motion.div className="absolute inset-0 bg-black/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="relative w-full sm:max-w-4xl max-h-[92vh] overflow-y-auto bg-bg border border-line rounded-t-[28px] sm:rounded-[28px] grid sm:grid-cols-2">
            <button onClick={onClose} aria-label="Close" className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-card grid place-items-center"><X className="w-5 h-5" /></button>
            <div className="grid grid-rows-[1fr_auto]">
              <Img p={p.photo} w={900} className="w-full h-60 sm:h-full" alt={p.name} />
              {p.alt && <Img p={p.alt} w={500} className="w-full h-28 hidden sm:block" />}
            </div>
            <div className="p-6 sm:p-8">
              <div className="text-xs uppercase tracking-[0.2em] text-muted">{p.cat}</div>
              <div className="font-display text-4xl font-bold uppercase">{p.name}</div>
              <Stars r={p.rating} n={p.reviews} />
              <p className="mt-3 text-muted">{p.blurb}</p>
              <div className="mt-4 text-3xl font-bold">{inr(p.price)}</div>
              {p.colors && p.colors.length > 1 && (
                <div className="mt-5"><div className="text-sm font-semibold">Colour: {p.colors[color].name}</div>
                  <div className="mt-2 flex gap-2">{p.colors.map((cl, i) => <button key={cl.name} onClick={() => setColor(i)} aria-label={cl.name} aria-pressed={color === i} className={"w-9 h-9 rounded-full border-2 " + (color === i ? "border-accent" : "border-line")} style={{ background: cl.hex }} />)}</div>
                </div>
              )}
              <div className="mt-5 flex items-center justify-between">
                <span className="text-sm font-semibold">Size</span>
                <div className="flex rounded-full border border-line p-0.5 text-xs">{["UK", "US", "EU"].map((s) => <button key={s} onClick={() => setSys(s)} aria-pressed={sys === s} className={"px-3 h-7 rounded-full font-semibold " + (sys === s ? "bg-accent text-on-accent" : "")}>{s}</button>)}</div>
              </div>
              <div className="mt-2 grid grid-cols-6 gap-1.5">
                {UK.map((uk) => {
                  const out = soldOut(p.id, uk);
                  return <button key={uk} disabled={out} onClick={() => { setSize(uk); setErr(""); }} aria-pressed={size === uk} className={"h-11 rounded-xl border text-sm font-bold " + (size === uk ? "bg-accent text-on-accent border-transparent" : out ? "border-line opacity-30 line-through" : "border-line hover:border-accent")}>{toSys(uk, sys)}</button>;
                })}
              </div>
              {mySize && <p className="mt-2 text-xs text-accent">Your saved size: UK {mySize}</p>}
              {err && <p className="mt-2 text-sm text-red-400" role="alert">{err}</p>}
              <button onClick={() => { if (!size) return setErr("Please pick a size."); c.add(p, { note: `UK ${size}${p.colors ? " · " + p.colors[color].name : ""}` }); onClose(); }} className="btn-accent w-full h-12 mt-6 uppercase tracking-wide">Add to bag</button>
              <p className="mt-3 text-xs text-muted flex items-center gap-1.5"><Footprints className="w-4 h-4" /> Free returns within 30 days</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function SizeFinder({ mySize, setMySize }: { mySize: number | null; setMySize: (n: number | null) => void }) {
  const [cm, setCm] = useState(26);
  const uk = Math.min(11, Math.max(6, Math.round((cm - 24.4) / 0.85 + 6)));
  return (
    <section id="size" className="py-24 bg-accent text-on-accent scroll-mt-20">
      <div className="wrap grid lg:grid-cols-2 gap-10 items-center">
        <Reveal>
          <span className="text-xs font-bold uppercase tracking-[0.22em]">Size finder</span>
          <h2 className="mt-3 font-display text-5xl sm:text-7xl font-bold uppercase tracking-tight leading-[0.9]">Measure once. Fit forever.</h2>
          <p className="mt-4 text-lg opacity-80">Stand on paper, mark your heel and longest toe, and measure the gap.</p>
        </Reveal>
        <div className="rounded-[32px] bg-bg text-fg p-6 sm:p-8">
          <div className="flex justify-between font-semibold"><span>Foot length</span><span className="tabular-nums">{cm.toFixed(1)} cm</span></div>
          <input type="range" min={24} max={29} step={0.1} value={cm} onChange={(e) => setCm(+e.target.value)} className="mt-4 w-full accent-[var(--accent)]" aria-label="Foot length in centimetres" />
          <div className="mt-6 relative h-24 rounded-2xl bg-card border border-line overflow-hidden">
            <motion.div className="absolute left-4 top-1/2 -translate-y-1/2 h-10 rounded-full bg-accent/80" animate={{ width: `${((cm - 23) / 7) * 85}%` }} />
            <Footprints className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 text-muted" />
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            {["UK", "US", "EU"].map((s) => <div key={s} className="rounded-2xl bg-card border border-line py-4"><div className="text-xs text-muted">{s}</div><motion.div key={uk + s} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="font-display text-4xl font-bold">{toSys(uk, s)}</motion.div></div>)}
          </div>
          <button onClick={() => setMySize(uk)} className="btn-accent w-full h-12 mt-6">{mySize === uk ? <><Check className="w-4 h-4" /> Saved: UK {uk}</> : `Use UK ${uk} when I shop`}</button>
        </div>
      </div>
    </section>
  );
}

function Look() {
  const [ref, x] = useHorizontal();
  const shots = [PH.feet, PH.red, PH.whitePair, PH.maroon, PH.runner, PH.whiteRed, PH.monochrome];
  return (
    <section id="look" className="scroll-mt-20">
      <div ref={ref} className="lg:h-[240vh] relative">
        <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center overflow-hidden py-20 lg:py-0">
          <div className="wrap flex items-end justify-between"><h2 className="font-display text-5xl sm:text-8xl font-bold uppercase tracking-tight">Lookbook</h2><span className="hidden sm:flex items-center gap-1 text-muted">Scroll <ArrowUpRight className="w-4 h-4 rotate-45" /></span></div>
          <motion.div style={{ x: reducedMotion() ? 0 : x }} className="hidden lg:flex gap-5 mt-10 pl-[max(2rem,calc((100vw-72rem)/2+2rem))]">
            {shots.map((s, i) => <Img key={i} p={s} w={700} className={"shrink-0 rounded-[28px] " + (i % 2 ? "w-[360px] h-[480px] mt-16" : "w-[440px] h-[420px]")} />)}
          </motion.div>
          <div className="lg:hidden flex gap-4 mt-8 overflow-x-auto snap-x px-5" data-lenis-prevent>
            {shots.map((s, i) => <Img key={i} p={s} w={600} className="snap-start shrink-0 w-[75vw] h-[380px] rounded-[24px]" />)}
          </div>
        </div>
      </div>
    </section>
  );
}
