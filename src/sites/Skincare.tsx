import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { ArrowLeft, Check, Droplet, Leaf, Moon, Plus, RotateCcw, Sparkles, Sun } from "lucide-react";
import { PH, PRODUCTS, inr, type Product } from "../models";
import { CountUp, Reveal, SplitWords, reducedMotion, scrollToId } from "../trinity/kit";
import { Chips, Eyebrow, Img, Shell, WishButton, cats } from "../site";
import { Stars, useCart, type Line } from "../store";

const LIST = PRODUCTS.skincare;
const by = (id: string) => LIST.find((p) => p.id === id)!;

/** 15% off everything added as part of a quiz routine. */
const discount = (lines: Line[]) => {
  const r = lines.filter((l) => l.note === "Your routine");
  if (r.length < 3) return undefined;
  return { label: "Routine bundle: 15% off", amount: r.reduce((s, l) => s + l.price * l.qty, 0) * 0.15 };
};

export default function Skincare() {
  return (
    <Shell slug="skincare" discount={discount}
      brand={<span className="font-display text-[26px] italic font-semibold tracking-tight">Glow <span className="not-italic text-accent">Botanica</span></span>}
      nav={[["Skin quiz", "quiz"], ["Shop", "shop"], ["Ingredients", "ingredients"], ["Routine", "routine"]]}
      credits={[PH.swatch, PH.drop, PH.bottles, PH.swatch2, PH.dropper, PH.tubes, PH.tube, PH.serumCream, PH.bottle, PH.pump, PH.jar, PH.oils]}>
      <Hero />
      <Quiz />
      <Shop />
      <Ingredients />
      <Routine />
      <Proof />
    </Shell>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, reducedMotion() ? 0 : -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, reducedMotion() ? 0 : -40]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, reducedMotion() ? 0 : -200]);
  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-[radial-gradient(circle,rgba(194,87,122,0.16),transparent_60%)]" aria-hidden />
      <div className="wrap relative pt-16 sm:pt-24 text-center">
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2 text-sm text-muted"><Leaf className="w-4 h-4 text-accent" /> Clean, Ayurveda-inspired, dermatologist tested</motion.span>
        <h1 className="mt-5 font-display text-[54px] sm:text-[96px] leading-[0.92] font-semibold"><SplitWords text="Skincare that listens to your skin." accentFrom={3} /></h1>
        <p className="mt-6 text-lg text-muted max-w-xl mx-auto">Answer three questions. Get a routine made for your skin type, and save 15% on it.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button onClick={() => scrollToId("quiz")} className="btn-accent h-12 px-7"><Sparkles className="w-4 h-4" /> Take the skin quiz</button>
          <button onClick={() => scrollToId("shop")} className="btn-line h-12 px-7">Shop bestsellers</button>
        </div>
      </div>
      <div className="relative h-[360px] sm:h-[520px] mt-12 max-w-5xl mx-auto">
        <motion.div style={{ y: y1 }} className="absolute left-[2%] sm:left-[6%] top-10 w-[30%] h-[80%] rounded-t-full overflow-hidden shadow-xl"><Img p={PH.swatch} w={500} eager className="w-full h-full" alt="Cream swatch" /></motion.div>
        <motion.div style={{ y: y2 }} className="absolute left-1/2 -translate-x-1/2 top-0 w-[36%] h-full rounded-t-full overflow-hidden shadow-2xl"><Img p={PH.tube} w={600} eager className="w-full h-full" alt="Sunscreen tube" /></motion.div>
        <motion.div style={{ y: y3 }} className="absolute right-[2%] sm:right-[6%] top-16 w-[30%] h-[76%] rounded-t-full overflow-hidden shadow-xl"><Img p={PH.dropper} w={500} eager className="w-full h-full" alt="Serum dropper" /></motion.div>
      </div>
    </section>
  );
}

const QS = [
  { q: "How does your skin feel by afternoon?", k: "type", a: [["Oily", "Shiny all over"], ["Dry", "Tight or flaky"], ["Combination", "Oily T-zone, dry cheeks"], ["Sensitive", "Red or itchy easily"]] },
  { q: "What would you most like to fix?", k: "concern", a: [["Dullness", "Want a glow"], ["Acne", "Breakouts and pores"], ["Dark spots", "Uneven tone"], ["Dryness", "Needs hydration"]] },
  { q: "How much time do you have?", k: "time", a: [["2 minutes", "Just the basics"], ["5 minutes", "A proper routine"], ["10 minutes", "Morning and night"]] },
] as const;

function Quiz() {
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState<Record<string, string>>({});
  const c = useCart();
  const [added, setAdded] = useState(false);
  const routine = useMemo(() => {
    if (step < 3) return [];
    const cleanser = ans.type === "Oily" || ans.concern === "Acne" ? by("gel-wash") : by("milk-wash");
    const serum = ans.concern === "Acne" || ans.type === "Oily" ? by("niacinamide") : ans.concern === "Dryness" ? by("kumkumadi") : by("vit-c");
    const moist = ans.type === "Dry" || ans.type === "Sensitive" || ans.concern === "Dryness" ? by("barrier-cream") : by("gel-cream");
    const r: { p: Product; why: string }[] = [
      { p: cleanser, why: ans.type === "Oily" ? "Clears oil without stripping" : "Cleans without drying" },
      { p: serum, why: `Targets ${ans.concern?.toLowerCase()}` },
      { p: moist, why: ans.type === "Oily" ? "Light, never greasy" : "Locks moisture in" },
      { p: by("spf"), why: "Protects the results" },
    ];
    if (ans.time === "2 minutes") return [r[0], r[2], r[3]];
    return r;
  }, [step, ans]);
  const full = routine.reduce((s, r) => s + r.p.price, 0);
  const pick = (k: string, v: string) => { setAns({ ...ans, [k]: v }); setTimeout(() => setStep((s) => s + 1), 220); };
  return (
    <section id="quiz" className="py-24 scroll-mt-20">
      <div className="wrap">
        <div className="max-w-3xl mx-auto rounded-[40px] bg-card border border-line p-6 sm:p-12 shadow-[0_40px_80px_-40px_rgba(194,87,122,0.35)]">
          <div className="flex items-center justify-between">
            <Eyebrow>Skin quiz</Eyebrow>
            <div className="flex gap-1.5" aria-hidden>{[0, 1, 2].map((i) => <motion.span key={i} animate={{ width: step === i ? 28 : 8, background: step >= i ? "var(--accent)" : "var(--line)" }} className="h-2 rounded-full" />)}</div>
          </div>
          <AnimatePresence mode="wait">
            {step < 3 ? (
              <motion.div key={step} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.35 }}>
                <h2 className="mt-6 font-display text-4xl sm:text-5xl font-semibold">{QS[step].q}</h2>
                <div className="mt-8 grid sm:grid-cols-2 gap-3">
                  {QS[step].a.map(([a, d]) => (
                    <button key={a} onClick={() => pick(QS[step].k, a)} className={"text-left rounded-2xl border p-5 transition-all hover:-translate-y-0.5 " + (ans[QS[step].k] === a ? "border-accent bg-soft" : "border-line hover:border-accent")}>
                      <div className="font-semibold text-lg">{a}</div>
                      <div className="text-sm text-muted">{d}</div>
                    </button>
                  ))}
                </div>
                {step > 0 && <button onClick={() => setStep(step - 1)} className="mt-6 inline-flex items-center gap-1 text-sm text-muted hover:text-fg"><ArrowLeft className="w-4 h-4" /> Back</button>}
              </motion.div>
            ) : (
              <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h2 className="mt-6 font-display text-4xl sm:text-5xl font-semibold">Your {ans.type?.toLowerCase()} skin routine</h2>
                <p className="mt-2 text-muted">For {ans.concern?.toLowerCase()}, in about {ans.time}.</p>
                <ol className="mt-8 space-y-3">
                  {routine.map((r, i) => (
                    <motion.li key={r.p.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.1 }} className="flex items-center gap-4 rounded-2xl bg-soft p-3">
                      <span className="w-8 text-center font-display text-2xl text-accent">{i + 1}</span>
                      <Img p={r.p.photo} w={200} className="w-16 h-16 rounded-xl" />
                      <div className="flex-1 min-w-0"><div className="font-semibold">{r.p.name}</div><div className="text-sm text-muted">{r.why}</div></div>
                      <b className="hidden sm:block">{inr(r.p.price)}</b>
                    </motion.li>
                  ))}
                </ol>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div><s className="text-muted">{inr(full)}</s> <span className="font-display text-4xl font-semibold">{inr(full * 0.85)}</span> <span className="text-accent font-semibold text-sm">Save 15%</span></div>
                  <div className="flex gap-2">
                    <button onClick={() => { setStep(0); setAns({}); setAdded(false); }} className="btn-line h-12"><RotateCcw className="w-4 h-4" /> Retake</button>
                    <button disabled={added} onClick={() => { routine.forEach((r) => c.add(r.p, { note: "Your routine" })); setAdded(true); }} className="btn-accent h-12 px-6">{added ? <><Check className="w-4 h-4" /> Added</> : "Add routine to bag"}</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Shop() {
  const [cat, setCat] = useState("All");
  const c = useCart();
  const shown = LIST.filter((p) => cat === "All" || p.cat === cat);
  return (
    <section id="shop" className="py-24 scroll-mt-20">
      <div className="wrap">
        <Reveal className="text-center"><Eyebrow>Shop</Eyebrow><h2 className="mt-3 font-display text-5xl sm:text-6xl font-semibold">Loved by 2 lakh+ people</h2></Reveal>
        <div className="mt-8 flex justify-center"><Chips id="cat" items={cats(LIST)} value={cat} onChange={setCat} /></div>
        <motion.div layout className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.article layout key={p.id} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} className="group rounded-[28px] bg-card border border-line p-3">
                <div className="relative aspect-square rounded-[22px] overflow-hidden bg-soft">
                  <Img p={p.photo} w={600} className="absolute inset-0 w-full h-full group-hover:scale-110 transition-transform duration-700" alt={p.name} />
                  {p.tag && <span className="absolute top-3 left-3 rounded-full bg-card px-2.5 py-1 text-[11px] font-bold text-accent">{p.tag}</span>}
                  <WishButton id={p.id} className="absolute top-3 right-3" />
                  <button onClick={() => c.add(p)} className="absolute left-3 right-3 bottom-3 h-11 rounded-full bg-accent text-on-accent font-semibold text-sm flex items-center justify-center gap-1.5 sm:translate-y-16 sm:group-hover:translate-y-0 transition-transform duration-300"><Plus className="w-4 h-4" /> Add · {inr(p.price)}</button>
                </div>
                <div className="px-2 pt-4 pb-2">
                  <div className="font-display text-xl font-semibold leading-tight">{p.name}</div>
                  <div className="text-sm text-muted mt-1 line-clamp-2">{p.blurb}</div>
                  <div className="mt-2"><Stars r={p.rating} n={p.reviews} /></div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/** The ingredient in view lights up and the picture changes with it. */
function Ingredients() {
  const items = [
    { t: "Vitamin C", d: "Brightens dull skin and fades dark spots over 6–8 weeks.", in: "Vitamin C Glow Serum", p: PH.dropper },
    { t: "Niacinamide", d: "Controls oil, calms redness and refines pores.", in: "Niacinamide 10% Serum", p: PH.serumCream },
    { t: "Ceramides", d: "Rebuild the skin barrier so moisture stays in.", in: "Ceramide Barrier Cream", p: PH.tubes },
    { t: "Saffron (Kumkumadi)", d: "An Ayurvedic oil blend for even tone and glow.", in: "Kumkumadi Night Oil", p: PH.oils },
    { t: "Neem & Tulsi", d: "Gentle, natural antibacterials for clear skin.", in: "Neem & Tulsi Gel Cleanser", p: PH.pump },
  ];
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 50%", "end 50%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setOn(Math.min(items.length - 1, Math.max(0, Math.floor(v * items.length)))));
  return (
    <section id="ingredients" className="py-24 bg-[#3A2A2E] text-[#FBF4F1] scroll-mt-20">
      <div className="wrap">
        <Reveal><Eyebrow>Ingredients</Eyebrow><h2 className="mt-3 font-display text-5xl sm:text-6xl font-semibold">What's inside, and why</h2></Reveal>
        <div ref={ref} className="mt-12 grid lg:grid-cols-2 gap-12">
          <div className="hidden lg:block">
            <div className="sticky top-28 h-[520px] rounded-t-full overflow-hidden">
              <AnimatePresence mode="popLayout">
                <motion.div key={on} initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0">
                  <Img p={items[on].p} w={900} className="w-full h-full" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <ol className="lg:py-[14vh] space-y-4 lg:space-y-[16vh]">
            {items.map((x, i) => (
              <li key={x.t} className={"transition-opacity duration-500 " + (on === i ? "opacity-100" : "lg:opacity-30")}>
                <div className="flex items-center gap-3"><Droplet className="w-5 h-5 text-[#E59AB4]" /><span className="font-display text-4xl sm:text-5xl font-semibold">{x.t}</span></div>
                <p className="mt-2 text-lg text-[#FBF4F1]/75 max-w-md">{x.d}</p>
                <p className="mt-2 text-sm text-[#E59AB4]">Found in: {x.in}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Routine() {
  const [pm, setPm] = useState(false);
  const am = [["Cleanse", "Neem & Tulsi Gel Cleanser"], ["Treat", "Vitamin C Glow Serum"], ["Moisturise", "Water Gel Moisturiser"], ["Protect", "Invisible SPF 50"]];
  const night = [["Cleanse", "Oat Milk Cream Cleanser"], ["Treat", "Niacinamide 10% Serum"], ["Repair", "Ceramide Barrier Cream"], ["Glow", "Kumkumadi Night Oil"]];
  const list = pm ? night : am;
  return (
    <section id="routine" className="py-24 scroll-mt-20">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal><Eyebrow>How to use</Eyebrow><h2 className="mt-3 font-display text-5xl font-semibold">Your day and night routine</h2></Reveal>
          <div className="relative flex rounded-full border border-line p-1 bg-card">
            {[["Morning", Sun, false], ["Night", Moon, true]].map(([l, I, v]) => {
              const Icon = I as typeof Sun;
              return (
                <button key={l as string} onClick={() => setPm(v as boolean)} aria-pressed={pm === v} className={"relative h-10 px-5 rounded-full text-sm font-semibold flex items-center gap-2 " + (pm === v ? "text-on-accent" : "")}>
                  {pm === v && <motion.span layoutId="ampm" className="absolute inset-0 rounded-full bg-accent" />}
                  <span className="relative flex items-center gap-2"><Icon className="w-4 h-4" /> {l as string}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {list.map(([s, p], i) => (
            <motion.div key={pm + s} initial={{ opacity: 0, y: 30, rotateX: -30 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: i * 0.08 }} className="rounded-[28px] border border-line bg-card p-6" style={{ transformPerspective: 800 }}>
              <div className="font-display text-6xl text-accent/70 font-semibold">{i + 1}</div>
              <div className="mt-2 text-sm uppercase tracking-[0.2em] text-muted">{s}</div>
              <div className="mt-1 font-display text-2xl font-semibold">{p}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Proof() {
  const reviews = [
    ["Meera, 27", "The quiz put me on niacinamide and my oily T-zone finally calmed down."],
    ["Aditya, 31", "First sunscreen that doesn't leave a white cast on my skin."],
    ["Sana, 24", "Kumkumadi oil every night. My friends keep asking what changed."],
    ["Lakshmi, 38", "Barrier cream saved my skin this winter."],
  ];
  return (
    <section className="py-24 bg-soft">
      <div className="wrap">
        <div className="grid grid-cols-3 gap-4 text-center">
          {[[2, "lakh+ customers", ""], [4.8, "average rating", ""], [93, "saw a glow in 4 weeks", "%"]].map(([n, l, s]) => (
            <Reveal key={l as string}><div className="font-display text-5xl sm:text-7xl font-semibold text-accent"><CountUp to={n as number} decimals={n === 4.8 ? 1 : 0} suffix={s as string} /></div><div className="mt-1 text-sm text-muted">{l as string}</div></Reveal>
          ))}
        </div>
        <div className="mt-14 columns-1 sm:columns-2 gap-4 [column-fill:_balance]">
          {reviews.map(([n, t], i) => (
            <Reveal key={n} delay={i * 0.08} className="mb-4 break-inside-avoid">
              <figure className="rounded-[28px] bg-card border border-line p-6">
                <div className="text-amber-500">★★★★★</div>
                <blockquote className="mt-2 font-display text-2xl leading-snug">“{t}”</blockquote>
                <figcaption className="mt-3 text-sm text-muted">{n} · Verified buyer</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
