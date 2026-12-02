# E-Commerce (Prototype) — by Trinity Tech

Four working sample online stores, each with its own look and scroll animations, and a shared cart → checkout → order tracking flow:

| Model | Style | Try |
|---|---|---|
| `#/coffee` Kaapi Collective | Warm D2C brand | Taste finder, grind/size options, subscribe & save, pinned brew guide |
| `#/skincare` Glow Botanica | Soft beauty brand | 3-question skin quiz that builds a routine bundle, ingredient scroll story |
| `#/sneakers` STRIDE | Dark streetwear label | Shoe turns as you scroll, drop countdown, size finder, UK/US/EU sizes |
| `#/handicrafts` Kalakriti | Multi-seller marketplace | Search, shop by craft, filter by seller, stacked artisan stories, seller sign-up |

Every model ends with the other models and every other Trinity Tech prototype.
No payment is taken and nothing is sent: the cart, orders and forms are saved only in the browser. Photos from Unsplash (credited on each page).

```bash
npm install
npm run dev     # http://127.0.0.1:4500
npm run build
```

Shared files in `src/trinity/` (prototype list, smooth scroll, animations, endings) are the same in every prototype.
