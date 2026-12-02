import { createContext, useContext, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, CreditCard, Gift, Minus, Package, Plus, ShoppingBag, Smartphone, Truck, Wallet, X } from "lucide-react";
import { inr, photoUrl, type Product } from "./models";

/* Cart, checkout and order tracking shared by the four stores. Saved only in this browser. */

const KEY = "trinity-ecommerce-demo:";
export function useStored<T>(key: string, initial: T) {
  const [v, setV] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(KEY + key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  const set = (n: T | ((p: T) => T)) => {
    setV((p) => {
      const val = typeof n === "function" ? (n as (p: T) => T)(p) : n;
      try { localStorage.setItem(KEY + key, JSON.stringify(val)); } catch { /* blocked */ }
      return val;
    });
  };
  return [v, set] as const;
}

export type Line = { key: string; id: string; name: string; price: number; qty: number; photo: string; note?: string; every?: string };
export type Order = { code: string; at: number; total: number; lines: Line[]; name: string; city: string; pay: string; gift?: string };

type Ctx = {
  lines: Line[]; count: number; subtotal: number;
  add: (p: Product, opts?: { qty?: number; note?: string; price?: number; every?: string }) => void;
  setQty: (key: string, q: number) => void;
  open: boolean; setOpen: (b: boolean) => void;
  checkout: boolean; setCheckout: (b: boolean) => void;
  orders: Order[]; placeOrder: (o: Omit<Order, "code" | "at">) => Order; clear: () => void;
  wish: string[]; toggleWish: (id: string) => void;
  freeShip: number; extraDiscount?: { label: string; amount: number };
};
const CartCtx = createContext<Ctx | null>(null);
export const useCart = () => useContext(CartCtx)!;

export function CartProvider({ slug, freeShip, children, discount }: { slug: string; freeShip: number; children: ReactNode; discount?: (lines: Line[]) => { label: string; amount: number } | undefined }) {
  const [lines, setLines] = useStored<Line[]>(slug + ":cart", []);
  const [orders, setOrders] = useStored<Order[]>(slug + ":orders", []);
  const [wish, setWish] = useStored<string[]>(slug + ":wish", []);
  const [open, setOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [toast, setToast] = useState("");
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);
  const value = useMemo<Ctx>(() => {
    const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
    return {
      lines, subtotal, count: lines.reduce((s, l) => s + l.qty, 0), open, setOpen, checkout, setCheckout, orders, wish, freeShip,
      extraDiscount: discount?.(lines),
      add: (p, o = {}) => {
        const key = p.id + (o.note ? ":" + o.note : "") + (o.every ? ":sub" : "");
        setLines((ls) => {
          const ex = ls.find((l) => l.key === key);
          if (ex) return ls.map((l) => (l.key === key ? { ...l, qty: l.qty + (o.qty || 1) } : l));
          return [...ls, { key, id: p.id, name: p.name, price: o.price ?? p.price, qty: o.qty || 1, photo: photoUrl(p.photo.id, 200), note: o.note, every: o.every }];
        });
        setToast(`${p.name} added to bag`);
      },
      setQty: (key, q) => setLines((ls) => (q <= 0 ? ls.filter((l) => l.key !== key) : ls.map((l) => (l.key === key ? { ...l, qty: q } : l)))),
      placeOrder: (o) => {
        const order: Order = { ...o, code: "ORD-" + Math.random().toString(36).slice(2, 7).toUpperCase(), at: Date.now() };
        setOrders((os) => [order, ...os].slice(0, 5));
        return order;
      },
      clear: () => setLines([]),
      toggleWish: (id) => setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])),
    };
  }, [lines, open, checkout, orders, wish, freeShip, discount, setLines, setOrders, setWish]);
  return (
    <CartCtx.Provider value={value}>
      {children}
      <CartDrawer />
      <Checkout />
      <AnimatePresence>
        {toast && (
          <motion.div role="status" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[80] rounded-full bg-fg text-bg px-5 py-3 text-sm font-semibold shadow-xl flex items-center gap-2">
            <Check className="w-4 h-4" /> {toast}
            <button onClick={() => { setToast(""); setOpen(true); }} className="underline underline-offset-2 ml-1">View bag</button>
          </motion.div>
        )}
      </AnimatePresence>
    </CartCtx.Provider>
  );
}

export function CartButton({ className = "" }: { className?: string }) {
  const c = useCart();
  return (
    <button onClick={() => c.setOpen(true)} aria-label={`Bag, ${c.count} items`} className={"relative w-10 h-10 rounded-full border border-line grid place-items-center hover:bg-soft " + className}>
      <ShoppingBag className="w-4 h-4" />
      <AnimatePresence>
        {c.count > 0 && (
          <motion.span key={c.count} initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-accent text-on-accent text-[11px] font-bold grid place-items-center">{c.count}</motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

function totals(c: Ctx) {
  const disc = c.extraDiscount?.amount || 0;
  const ship = c.subtotal - disc >= c.freeShip || c.subtotal === 0 ? 0 : 79;
  return { disc, ship, total: c.subtotal - disc + ship };
}

function Panel({ open, onClose, children, label }: { open: boolean; onClose: () => void; children: ReactNode; label: string }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = prev; };
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label={label} data-lenis-prevent>
          <motion.div className="absolute inset-0 bg-black/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div className="absolute right-0 top-0 bottom-0 w-full sm:w-[440px] bg-bg text-fg shadow-2xl flex flex-col"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }}>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function CartDrawer() {
  const c = useCart();
  const t = totals(c);
  const left = Math.max(0, c.freeShip - (c.subtotal - t.disc));
  return (
    <Panel open={c.open} onClose={() => c.setOpen(false)} label="Your bag">
      <div className="flex items-center justify-between px-6 h-16 border-b border-line">
        <div className="font-display text-2xl">Your bag <span className="text-muted text-base">({c.count})</span></div>
        <button onClick={() => c.setOpen(false)} aria-label="Close" className="w-10 h-10 rounded-full hover:bg-soft grid place-items-center"><X className="w-5 h-5" /></button>
      </div>
      {c.lines.length > 0 && (
        <div className="px-6 py-3 border-b border-line text-sm">
          {left > 0 ? <>Add <b>{inr(left)}</b> more for free delivery</> : <span className="text-accent font-semibold inline-flex items-center gap-1.5"><Truck className="w-4 h-4" /> You get free delivery</span>}
          <div className="mt-2 h-1.5 rounded-full bg-soft overflow-hidden"><motion.div className="h-full bg-accent" animate={{ width: `${Math.min(100, ((c.subtotal - t.disc) / c.freeShip) * 100)}%` }} /></div>
        </div>
      )}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {c.lines.length === 0 && (
          <div className="text-center py-16 text-muted">
            <ShoppingBag className="w-10 h-10 mx-auto opacity-40" />
            <p className="mt-3">Your bag is empty.</p>
            <button onClick={() => c.setOpen(false)} className="btn-line mt-4">Keep shopping</button>
          </div>
        )}
        <AnimatePresence initial={false}>
          {c.lines.map((l) => (
            <motion.div key={l.key} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30, height: 0 }} className="flex gap-3">
              <img src={l.photo} alt="" className="w-20 h-20 rounded-xl object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="font-semibold leading-tight">{l.name}</div>
                {l.note && <div className="text-xs text-muted mt-0.5">{l.note}</div>}
                {l.every && <div className="text-xs text-accent font-semibold mt-0.5">Subscription · {l.every}</div>}
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center rounded-full border border-line">
                    <button onClick={() => c.setQty(l.key, l.qty - 1)} aria-label="One less" className="w-8 h-8 grid place-items-center"><Minus className="w-3.5 h-3.5" /></button>
                    <span className="w-6 text-center text-sm font-semibold">{l.qty}</span>
                    <button onClick={() => c.setQty(l.key, l.qty + 1)} aria-label="One more" className="w-8 h-8 grid place-items-center"><Plus className="w-3.5 h-3.5" /></button>
                  </div>
                  <b>{inr(l.price * l.qty)}</b>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {c.lines.length > 0 && (
        <div className="border-t border-line px-6 py-5 space-y-2 text-sm">
          <Row k="Subtotal" v={inr(c.subtotal)} />
          {t.disc > 0 && <Row k={c.extraDiscount!.label} v={"− " + inr(t.disc)} accent />}
          <Row k="Delivery" v={t.ship ? inr(t.ship) : "Free"} />
          <div className="flex justify-between text-lg font-bold pt-2"><span>Total</span><span>{inr(t.total)}</span></div>
          <button onClick={() => { c.setOpen(false); c.setCheckout(true); }} className="btn-accent w-full h-12 mt-2">Checkout</button>
        </div>
      )}
    </Panel>
  );
}

function Row({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return <div className={"flex justify-between " + (accent ? "text-accent font-semibold" : "")}><span className={accent ? "" : "text-muted"}>{k}</span><span>{v}</span></div>;
}

const PAY = [
  { id: "UPI", icon: Smartphone, d: "GPay, PhonePe, Paytm" },
  { id: "Card", icon: CreditCard, d: "Credit or debit card" },
  { id: "Cash on delivery", icon: Wallet, d: "Pay when it arrives" },
];

function Checkout() {
  const c = useCart();
  const t = totals(c);
  const [step, setStep] = useState(0);
  const [f, setF] = useState({ name: "", phone: "", pin: "", city: "", address: "" });
  const [pay, setPay] = useState(PAY[0].id);
  const [gift, setGift] = useState("");
  const [giftOn, setGiftOn] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState<Order | null>(null);
  const close = () => { c.setCheckout(false); setTimeout(() => { setStep(0); setDone(null); setErr(""); }, 300); };
  const next = (e: FormEvent) => {
    e.preventDefault();
    if (step === 0) {
      if (f.name.trim().length < 2) return setErr("Please enter your name.");
      if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, "").slice(-10))) return setErr("Please enter a 10-digit mobile number.");
      if (!/^\d{6}$/.test(f.pin)) return setErr("Please enter a 6-digit PIN code.");
      if (f.address.trim().length < 8) return setErr("Please enter your full address.");
      setErr("");
      return setStep(1);
    }
    const o = c.placeOrder({ total: t.total + (giftOn ? 49 : 0), lines: c.lines, name: f.name.trim(), city: f.city.trim() || "your city", pay, gift: giftOn ? gift.trim() || "Gift wrapped" : undefined });
    c.clear();
    setDone(o);
    setStep(2);
  };
  const lookupPin = (pin: string) => {
    const map: Record<string, string> = { "50": "Hyderabad", "52": "Vijayawada", "53": "Visakhapatnam", "56": "Bengaluru", "60": "Chennai", "40": "Mumbai", "11": "New Delhi", "41": "Pune" };
    return map[pin.slice(0, 2)] || "";
  };
  return (
    <Panel open={c.checkout} onClose={close} label="Checkout">
      <div className="flex items-center justify-between px-6 h-16 border-b border-line">
        <div className="font-display text-2xl">{step === 2 ? "Order placed" : "Checkout"}</div>
        <button onClick={close} aria-label="Close" className="w-10 h-10 rounded-full hover:bg-soft grid place-items-center"><X className="w-5 h-5" /></button>
      </div>
      <div className="px-6 pt-4 flex gap-2" aria-hidden>
        {["Address", "Payment", "Done"].map((s, i) => (
          <div key={s} className="flex-1">
            <div className="h-1 rounded-full bg-soft overflow-hidden"><motion.div className="h-full bg-accent" animate={{ width: step >= i ? "100%" : "0%" }} /></div>
            <div className={"mt-1.5 text-xs " + (step >= i ? "font-semibold" : "text-muted")}>{s}</div>
          </div>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto px-6 py-5">
        <AnimatePresence mode="wait">
          {step < 2 ? (
            <motion.form key={step} id="co-form" onSubmit={next} noValidate initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-3">
              {step === 0 ? (
                <>
                  <input className="field" placeholder="Full name" aria-label="Full name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
                  <input className="field" placeholder="Mobile number" aria-label="Mobile number" inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
                  <div className="grid grid-cols-2 gap-3">
                    <input className="field" placeholder="PIN code" aria-label="PIN code" inputMode="numeric" maxLength={6} value={f.pin} onChange={(e) => { const pin = e.target.value.replace(/\D/g, ""); setF({ ...f, pin, city: pin.length === 6 ? lookupPin(pin) || f.city : f.city }); }} />
                    <input className="field" placeholder="City" aria-label="City" value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} />
                  </div>
                  <textarea className="field h-24 py-3" placeholder="House, street, area" aria-label="Address" value={f.address} onChange={(e) => setF({ ...f, address: e.target.value })} />
                  <p className="text-xs text-muted">Try a PIN like 500032: the city fills in by itself.</p>
                </>
              ) : (
                <>
                  <div className="font-semibold">How would you like to pay?</div>
                  {PAY.map((p) => (
                    <button type="button" key={p.id} onClick={() => setPay(p.id)} aria-pressed={pay === p.id} className={"w-full flex items-center gap-3 rounded-2xl border p-4 text-left transition-colors " + (pay === p.id ? "border-accent bg-soft" : "border-line")}>
                      <p.icon className="w-5 h-5 text-accent" />
                      <span className="flex-1"><b className="block">{p.id}</b><span className="text-xs text-muted">{p.d}</span></span>
                      <span className={"w-5 h-5 rounded-full border-2 grid place-items-center " + (pay === p.id ? "border-accent" : "border-line")}>{pay === p.id && <span className="w-2.5 h-2.5 rounded-full bg-accent" />}</span>
                    </button>
                  ))}
                  <label className="flex items-center gap-3 rounded-2xl border border-line p-4 cursor-pointer">
                    <input type="checkbox" checked={giftOn} onChange={(e) => setGiftOn(e.target.checked)} className="w-5 h-5 accent-[var(--accent)]" />
                    <Gift className="w-5 h-5 text-accent" /><span className="flex-1"><b>Gift wrap it</b> <span className="text-muted text-sm">+ ₹49</span></span>
                  </label>
                  {giftOn && <input className="field" placeholder="Message on the card (optional)" aria-label="Gift message" value={gift} onChange={(e) => setGift(e.target.value)} maxLength={80} />}
                  <div className="rounded-2xl bg-soft p-4 text-sm space-y-1.5 mt-2">
                    <Row k="Delivering to" v={`${f.name}, ${f.city || f.pin}`} />
                    <Row k="Items" v={String(c.count)} />
                    {t.disc > 0 && <Row k={c.extraDiscount!.label} v={"− " + inr(t.disc)} accent />}
                    <Row k="Delivery" v={t.ship ? inr(t.ship) : "Free"} />
                    <div className="flex justify-between font-bold text-base pt-1"><span>Total</span><span>{inr(t.total + (giftOn ? 49 : 0))}</span></div>
                  </div>
                </>
              )}
              {err && <p className="text-sm text-red-600" role="alert">{err}</p>}
            </motion.form>
          ) : (
            done && <Placed key="done" order={done} />
          )}
        </AnimatePresence>
      </div>
      <div className="border-t border-line px-6 py-4 flex gap-3">
        {step === 1 && <button onClick={() => setStep(0)} className="btn-line h-12">Back</button>}
        {step < 2 ? (
          <button form="co-form" className="btn-accent h-12 flex-1">{step === 0 ? "Continue to payment" : `Place order · ${inr(t.total + (giftOn ? 49 : 0))}`}</button>
        ) : (
          <button onClick={close} className="btn-accent h-12 flex-1">Continue shopping</button>
        )}
      </div>
    </Panel>
  );
}

function Placed({ order }: { order: Order }) {
  const steps = [
    { t: "Order confirmed", d: "Just now", icon: Check },
    { t: "Packed", d: "Today", icon: Package },
    { t: "Shipped", d: "Tomorrow", icon: Truck },
    { t: "Delivered", d: new Date(order.at + 3 * 864e5).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }), icon: ShoppingBag },
  ];
  return (
    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} role="status">
      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 }} className="w-16 h-16 rounded-full bg-accent text-on-accent grid place-items-center"><Check className="w-8 h-8" /></motion.span>
      <div className="mt-4 font-display text-3xl">Thank you, {order.name.split(" ")[0]}!</div>
      <p className="mt-1 text-muted">Order <b className="text-fg">{order.code}</b> · {inr(order.total)} · {order.pay}</p>
      {order.gift && <p className="mt-1 text-sm text-muted">Gift wrapped: “{order.gift}”</p>}
      <ol className="mt-6 relative pl-8 space-y-5">
        <span className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-line" aria-hidden />
        <motion.span className="absolute left-[11px] top-2 w-0.5 bg-accent origin-top" initial={{ height: 0 }} animate={{ height: "18%" }} transition={{ delay: 0.4, duration: 0.8 }} aria-hidden />
        {steps.map((s, i) => (
          <motion.li key={s.t} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.12 }} className="relative">
            <span className={"absolute -left-8 w-6 h-6 rounded-full grid place-items-center " + (i === 0 ? "bg-accent text-on-accent" : "bg-soft text-muted")}><s.icon className="w-3.5 h-3.5" /></span>
            <div className={"font-semibold " + (i === 0 ? "" : "text-muted")}>{s.t}</div>
            <div className="text-xs text-muted">{s.d}</div>
          </motion.li>
        ))}
      </ol>
      <p className="mt-6 text-xs text-muted">Prototype: no payment is taken and nothing is sent. The order is saved only in this browser.</p>
    </motion.div>
  );
}

export function Stars({ r, n }: { r: number; n?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs text-muted">
      <span className="text-amber-500">{"★".repeat(Math.round(r))}<span className="opacity-30">{"★".repeat(5 - Math.round(r))}</span></span>
      {r.toFixed(1)}{n !== undefined && ` (${n.toLocaleString("en-IN")})`}
    </span>
  );
}
