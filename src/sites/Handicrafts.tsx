import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { BadgeCheck, Check, Gift, HandHeart, MapPin, Plus, Search, Store, X } from "lucide-react";
import { PH, PRODUCTS, inr, type Photo } from "../models";
import { CountUp, Reveal, SplitWords, reducedMotion, scrollToId } from "../trinity/kit";
import { Chips, Eyebrow, Img, Shell, WishButton, cats, Voices } from "../site";
import { Stars, useCart, useStored } from "../store";

const LIST = PRODUCTS.handicrafts;
const CRAFTS: { t: string; p: Photo; n: number }[] = [
  { t: "Pottery", p: PH.wheelShelf, n: 140 },
  { t: "Brass & metal", p: PH.brassShop, n: 96 },
  { t: "Textiles", p: PH.loom, n: 210 },
  { t: "Home décor", p: PH.basket, n: 88 },
];

export default function Handicrafts() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const go = (c: string) => { setCat(c); setQ(""); scrollToId("shop"); };
  return (
    <Shell slug="handicrafts"
      brand={<span className="flex items-baseline gap-2"><span className="font-display text-[28px] font-bold tracking-tight">Kalakriti</span><span className="hidden sm:inline text-[10px] uppercase tracking-[0.3em] text-muted">Handmade in India</span></span>}
      nav={[["Crafts", "crafts"], ["Shop", "shop"], ["Artisans", "artisans"], ["Sell with us", "sell"]]}
      credits={[PH.vases, PH.wheelShelf, PH.potter, PH.bowl, PH.shaping, PH.wheel, PH.brassShop, PH.brassOrnate, PH.brassIdol, PH.brassLamps, PH.weaver, PH.loom, PH.handloom, PH.threads, PH.basket, PH.brassLot]}>
      <Hero q={q} setQ={(v) => { setQ(v); setCat("All"); }} />
      <Crafts go={go} />
      <Shop cat={cat} setCat={setCat} q={q} setQ={setQ} />
      <Artisans />
      <Voices eyebrow="Buyers say" title="You can feel the hands that made it." items={[{"text": "The Kondapalli toys came with a note from the artisan. My kids loved knowing who made them.", "name": "Kavitha S.", "role": "Gift buyer · sample review"}, {"text": "Beautiful Kalamkari, packed with so much care. Nothing broke on the way to Pune.", "name": "Nandini P.", "role": "Home decor · sample review"}, {"text": "I love that most of the price goes to the maker. Every purchase feels good.", "name": "Harish M.", "role": "Repeat customer · sample review"}]} />
      <Numbers />
      <Sell />
    </Shell>
  );
}

function Hero({ q, setQ }: { q: string; setQ: (s: string) => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rm = reducedMotion();
  const a = useTransform(scrollYProgress, [0, 1], [0, rm ? 0 : -80]);
  const b = useTransform(scrollYProgress, [0, 1], [0, rm ? 0 : 60]);
  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="wrap grid lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center pt-12 sm:pt-20 pb-20">
        <div>
          <Eyebrow>2,400 artisans · 18 states</Eyebrow>
          <h1 className="mt-5 font-display text-[52px] sm:text-[84px] leading-[0.95] font-bold"><SplitWords text="Made by hand, sold by the hands that made it." accentFrom={4} /></h1>
          <p className="mt-6 text-lg text-muted max-w-lg">Pottery, brass, handloom and more, straight from artisan families. Every rupee is shared fairly with the maker.</p>
          <form onSubmit={(e) => { e.preventDefault(); scrollToId("shop"); }} className="mt-8 flex items-center gap-2 rounded-full bg-card border border-line p-1.5 pl-5 max-w-lg shadow-lg">
            <Search className="w-5 h-5 text-muted shrink-0" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search vases, diyas, ikat…" aria-label="Search products" className="flex-1 min-w-0 bg-transparent outline-none h-11" />
            <button className="btn-accent h-11 px-5">Search</button>
          </form>
        </div>
        <div className="relative h-[440px] sm:h-[560px]">
          <motion.div style={{ y: a }} className="absolute left-0 top-0 w-[58%] h-[70%] rounded-[24px] overflow-hidden shadow-2xl"><Img p={PH.vases} w={800} eager className="w-full h-full" alt="Handmade vases" /></motion.div>
          <motion.div style={{ y: b }} className="absolute right-0 top-[18%] w-[46%] h-[52%] rounded-[24px] overflow-hidden shadow-2xl border-[6px] border-bg"><Img p={PH.brassLamps} w={600} eager className="w-full h-full" alt="Brass lamps" /></motion.div>
          <motion.div style={{ y: a }} className="absolute left-[18%] bottom-0 w-[50%] h-[34%] rounded-[24px] overflow-hidden shadow-2xl border-[6px] border-bg"><Img p={PH.handloom} w={600} eager className="w-full h-full" alt="Handloom fabric" /></motion.div>
          <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 }} className="absolute right-4 bottom-10 rounded-2xl bg-card border border-line p-3 shadow-xl flex items-center gap-2 text-sm"><BadgeCheck className="w-5 h-5 text-accent" /> GI-tagged crafts</motion.span>
        </div>
      </div>
    </section>
  );
}

function Crafts({ go }: { go: (c: string) => void }) {
  return (
    <section id="crafts" className="py-20 scroll-mt-20">
      <div className="wrap">
        <Reveal><Eyebrow>Shop by craft</Eyebrow><h2 className="mt-3 font-display text-5xl font-bold">Centuries-old crafts, made today</h2></Reveal>
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CRAFTS.map((c, i) => (
            <Reveal key={c.t} delay={i * 0.08} kind="clip">
              <button onClick={() => go(c.t)} className="group relative block w-full aspect-[3/4] rounded-[24px] overflow-hidden text-left">
                <Img p={c.p} w={600} className="absolute inset-0 w-full h-full group-hover:scale-110 transition-transform duration-[1.2s]" alt="" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <span className="absolute left-5 bottom-5 text-white">
                  <span className="block font-display text-3xl font-bold">{c.t}</span>
                  <span className="text-sm text-white/75">{c.n} makers</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Shop({ cat, setCat, q, setQ }: { cat: string; setCat: (s: string) => void; q: string; setQ: (s: string) => void }) {
  const c = useCart();
  const [seller, setSeller] = useState<string | null>(null);
  const shown = LIST.filter((p) => (cat === "All" || p.cat === cat) && (!seller || p.seller === seller) && (!q || (p.name + p.blurb + p.cat + p.seller).toLowerCase().includes(q.toLowerCase())));
  return (
    <section id="shop" className="py-20 bg-card border-y border-line scroll-mt-20">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal><Eyebrow>Marketplace</Eyebrow><h2 className="mt-3 font-display text-5xl font-bold">Fresh from the workshop</h2></Reveal>
          <Chips id="craft" items={cats(LIST)} value={cat} onChange={(v) => { setCat(v); setSeller(null); }} />
        </div>
        {(q || seller) && (
          <div className="mt-6 flex flex-wrap gap-2 text-sm">
            {q && <button onClick={() => setQ("")} className="chip gap-1">Search: “{q}” <X className="w-3.5 h-3.5" /></button>}
            {seller && <button onClick={() => setSeller(null)} className="chip gap-1">Sold by {seller.split(",")[0]} <X className="w-3.5 h-3.5" /></button>}
          </div>
        )}
        <motion.div layout className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.article layout key={p.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94 }} className="group rounded-[24px] bg-bg border border-line overflow-hidden flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Img p={p.photo} w={700} className="absolute inset-0 w-full h-full transition-opacity duration-500 group-hover:opacity-0" alt={p.name} />
                  {p.alt && <Img p={p.alt} w={700} className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />}
                  {p.tag && <span className="absolute top-3 left-3 rounded-full bg-accent text-on-accent px-2.5 py-1 text-[11px] font-bold">{p.tag}</span>}
                  <WishButton id={p.id} className="absolute top-3 right-3" />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="font-display text-2xl font-bold leading-tight">{p.name}</div>
                  <p className="text-sm text-muted mt-1">{p.blurb}</p>
                  <button onClick={() => setSeller(p.seller!)} className="mt-3 self-start inline-flex items-center gap-1.5 text-sm hover:text-accent"><Store className="w-4 h-4 text-accent" /> <span className="underline underline-offset-2 decoration-line">{p.seller}</span></button>
                  <div className="mt-2"><Stars r={p.rating} n={p.reviews} /></div>
                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <b className="text-lg">{inr(p.price)}</b>
                    <button onClick={() => c.add(p)} className="btn-accent h-10 px-4"><Plus className="w-4 h-4" /> Add</button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        {shown.length === 0 && <p className="mt-10 text-center text-muted">Nothing matches. Try another word or craft.</p>}
        <p className="mt-10 text-sm text-muted flex items-center gap-2"><Gift className="w-4 h-4 text-accent" /> Gift wrap with a handwritten note is available at checkout.</p>
      </div>
    </section>
  );
}

/** Artisan stories stack on top of each other as you scroll. */
function Artisans() {
  const people = [
    { n: "Ramesh Prajapati", w: "Potter · Khurja, Uttar Pradesh", y: "4th generation", q: "My grandfather taught me to centre clay before I could read. Now my vases go to homes in 40 cities.", p: PH.potter, bg: "#F2EADB" },
    { n: "Sridevi & family", w: "Ikat weavers · Pochampally, Telangana", y: "Since 1986", q: "One saree takes us nine days on the loom. Selling online means we set our own price.", p: PH.weaver, bg: "#E6EAF5" },
    { n: "Moradabad Metal Guild", w: "Brass casters · Moradabad, Uttar Pradesh", y: "32 craftsmen", q: "Every diya is cast, filed and polished by hand. No two are exactly alike.", p: PH.brassOrnate, bg: "#F5E7D3" },
  ];
  return (
    <section id="artisans" className="py-24 scroll-mt-20">
      <div className="wrap">
        <Reveal><Eyebrow>Meet the makers</Eyebrow><h2 className="mt-3 font-display text-5xl sm:text-6xl font-bold">The people behind every piece</h2></Reveal>
        <div className="mt-12">
          {people.map((a, i) => (
            <div key={a.n} className="sticky" style={{ top: `${96 + i * 24}px` }}>
              <motion.article initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }}
                className="mb-10 grid md:grid-cols-[0.9fr_1.1fr] rounded-[32px] overflow-hidden border border-line shadow-[0_-20px_40px_-30px_rgba(0,0,0,0.3)]" style={{ background: a.bg }}>
                <Img p={a.p} w={900} className="w-full h-64 md:h-[420px]" alt={a.n} />
                <div className="p-7 sm:p-12 flex flex-col justify-center text-[#2A1F14]">
                  <div className="text-sm uppercase tracking-[0.2em] text-[#9A3412] font-semibold">{a.y}</div>
                  <blockquote className="mt-3 font-display text-3xl sm:text-4xl leading-tight">“{a.q}”</blockquote>
                  <div className="mt-6 font-semibold text-lg">{a.n}</div>
                  <div className="text-sm text-[#6F6152] flex items-center gap-1"><MapPin className="w-4 h-4" /> {a.w}</div>
                </div>
              </motion.article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Numbers() {
  return (
    <section className="py-20 bg-[#2A1F14] text-[#FAF6EE]">
      <div className="wrap grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        {[[2400, "artisans", "+"], [18, "states", ""], [82, "of each sale goes to the maker", "%"], [1.2, "lakh orders delivered", "L"]].map(([n, l, s]) => (
          <Reveal key={l as string}><div className="font-display text-5xl sm:text-6xl font-bold text-[#F59E0B]"><CountUp to={n as number} decimals={n === 1.2 ? 1 : 0} suffix={s as string} /></div><div className="mt-1 text-sm text-[#FAF6EE]/70">{l as string}</div></Reveal>
        ))}
      </div>
    </section>
  );
}

function Sell() {
  const [f, setF] = useState({ name: "", craft: "Pottery", state: "", phone: "" });
  const [err, setErr] = useState("");
  const [done, setDone] = useStored<string | null>("handicrafts:seller", null);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (f.name.trim().length < 2) return setErr("Please enter your name or workshop name.");
    if (f.state.trim().length < 2) return setErr("Please enter your state.");
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, "").slice(-10))) return setErr("Please enter a 10-digit mobile number.");
    setErr("");
    setDone("SEL-" + Math.random().toString(36).slice(2, 6).toUpperCase());
  };
  return (
    <section id="sell" className="py-24 scroll-mt-20">
      <div className="wrap grid lg:grid-cols-2 gap-12 items-center">
        <Reveal kind="left">
          <Eyebrow>For artisans</Eyebrow>
          <h2 className="mt-3 font-display text-5xl sm:text-6xl font-bold">Sell your craft across India</h2>
          <ul className="mt-6 space-y-3 text-lg">
            {["Free to join, no listing fee", "We photograph your products", "Pickup from your workshop", "Paid to your bank every week"].map((t) => <li key={t} className="flex items-center gap-3"><span className="w-7 h-7 rounded-full bg-accent text-on-accent grid place-items-center"><Check className="w-4 h-4" /></span>{t}</li>)}
          </ul>
        </Reveal>
        <Reveal kind="right">
          {done ? (
            <div className="rounded-[28px] bg-card border border-line p-8" role="status">
              <HandHeart className="w-12 h-12 text-accent" />
              <div className="mt-4 font-display text-3xl font-bold">Welcome aboard!</div>
              <p className="mt-2 text-muted">Application <b className="text-fg">{done}</b>. Our seller team will call you within 2 days.</p>
              <p className="mt-3 text-xs text-muted">Prototype: saved only in this browser, nothing is sent.</p>
              <button onClick={() => setDone(null)} className="btn-line mt-5">Start again</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="rounded-[28px] bg-card border border-line p-6 sm:p-8 space-y-3">
              <div className="font-display text-2xl font-bold">Apply as a seller</div>
              <input className="field" placeholder="Your name or workshop" aria-label="Your name or workshop" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
              <div className="grid sm:grid-cols-2 gap-3">
                <select className="field" aria-label="Your craft" value={f.craft} onChange={(e) => setF({ ...f, craft: e.target.value })}>{["Pottery", "Brass & metal", "Textiles", "Home décor", "Jewellery", "Paintings", "Other"].map((x) => <option key={x}>{x}</option>)}</select>
                <input className="field" placeholder="State" aria-label="State" value={f.state} onChange={(e) => setF({ ...f, state: e.target.value })} />
              </div>
              <input className="field" placeholder="Mobile number" aria-label="Mobile number" inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
              {err && <p className="text-sm text-red-600" role="alert">{err}</p>}
              <button className="btn-accent w-full h-12">Send application</button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
