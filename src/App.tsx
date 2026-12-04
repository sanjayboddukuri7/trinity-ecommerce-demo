import { useEffect, type ComponentType } from "react";
import { MODELS, getModel } from "./models";
import { landOnModel, useRoute, useSmoothScroll } from "./trinity/kit";
import Home from "./Home";
import Coffee from "./sites/Coffee";
import Skincare from "./sites/Skincare";
import Sneakers from "./sites/Sneakers";
import Handicrafts from "./sites/Handicrafts";

const SITES: Record<string, ComponentType> = { coffee: Coffee, skincare: Skincare, sneakers: Sneakers, handicrafts: Handicrafts };

landOnModel(MODELS.map((m) => m.slug));

export default function App() {
  useSmoothScroll();
  const [slug] = useRoute();
  const m = slug ? getModel(slug) : undefined;
  useEffect(() => {
    document.title = m ? `${m.name} · E-Commerce (Prototype) by Trinity Tech` : "E-Commerce (Prototype) — online stores by Trinity Tech";
  }, [m]);
  const Site = m ? SITES[m.slug] : null;
  return Site ? <Site key={m!.slug} /> : <Home />;
}
