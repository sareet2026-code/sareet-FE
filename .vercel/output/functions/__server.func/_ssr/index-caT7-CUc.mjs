import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { i as FlaskConical, X, n as Menu, l as Hexagon, c as Atom, D as Droplets, j as FlaskRound, A as ArrowRight, g as CircleCheck, e as Beaker, T as Truck, q as Settings2, b as ArrowUpRight, o as Minus, p as Plus, d as Award, h as Clock4, E as Earth, B as BadgeIndianRupee, H as Handshake, k as Headphones, Q as Quote, r as Star, C as ChevronLeft, f as ChevronRight, S as Send, m as MapPin, P as Phone, M as Mail, F as Facebook, L as Linkedin, s as Twitter, I as Instagram, a as ArrowUp } from "../_libs/lucide-react.mjs";
const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#products", label: "Products" },
  { href: "#industries", label: "Industries" },
  { href: "#why", label: "Why Choose Us" },
  { href: "#contact", label: "Contact" }
];
function Navbar() {
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [open, setOpen] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "header",
    {
      className: `fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "glass shadow-soft py-2" : "py-4"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "mx-auto flex max-w-7xl items-center justify-between px-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#home", className: "flex items-center gap-2 font-bold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-10 w-10 place-items-center rounded-xl gradient-brand text-white shadow-soft", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { size: 20 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `text-lg tracking-tight ${scrolled ? "text-ink" : "text-white"}`, children: [
              "Sareet ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "Enterprises" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "hidden items-center gap-7 lg:flex", children: links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: l.href,
              className: `text-sm font-medium transition-colors hover:text-brand-green ${scrolled ? "text-ink/80" : "text-white/90"}`,
              children: l.label
            }
          ) }, l.href)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "#contact",
              className: "hidden rounded-full gradient-brand px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow lg:inline-block",
              children: "Get Quote"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              "aria-label": "Toggle menu",
              onClick: () => setOpen((v) => !v),
              className: `grid h-10 w-10 place-items-center rounded-lg lg:hidden ${scrolled ? "bg-surface text-ink" : "bg-white/10 text-white"}`,
              children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 20 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { size: 20 })
            }
          )
        ] }),
        open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-4 mt-3 rounded-2xl glass p-4 lg:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "flex flex-col gap-1", children: [
          links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: l.href,
              onClick: () => setOpen(false),
              className: "block rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface",
              children: l.label
            }
          ) }, l.href)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "#contact",
              onClick: () => setOpen(false),
              className: "block rounded-full gradient-brand px-5 py-3 text-center text-sm font-semibold text-white",
              children: "Get Quote"
            }
          ) })
        ] }) })
      ]
    }
  );
}
const heroImg = "/assets/hero-plant-mSCf8a3W.jpg";
function Hero() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "home", className: "relative isolate min-h-screen overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: heroImg,
        alt: "Industrial chemical plant at golden hour",
        width: 1920,
        height: 1080,
        className: "absolute inset-0 -z-20 h-full w-full object-cover"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 -z-10 bg-[oklch(0.16_0.05_247)/0.78]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 -z-10 bg-gradient-to-r from-[oklch(0.14_0.05_247)/0.92] via-[oklch(0.18_0.06_247)/0.7] to-transparent" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 -z-10 bg-gradient-to-t from-[oklch(0.14_0.05_247)/0.9] via-transparent to-[oklch(0.14_0.05_247)/0.5]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Hexagon, { className: "pointer-events-none absolute left-[4%] top-[18%] -z-10 hidden size-20 text-white/8 animate-float lg:block", strokeWidth: 1 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Atom, { className: "pointer-events-none absolute right-[6%] top-[14%] -z-10 hidden size-24 text-brand-green/25 animate-float-slow lg:block", strokeWidth: 1 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { className: "pointer-events-none absolute left-[6%] bottom-[14%] -z-10 hidden size-16 text-brand-orange/25 animate-float lg:block", strokeWidth: 1 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskRound, { className: "pointer-events-none absolute right-[6%] bottom-[18%] -z-10 hidden size-20 text-white/10 animate-float-slow lg:block", strokeWidth: 1 }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex min-h-screen max-w-7xl flex-col items-start justify-center px-5 pb-20 pt-28 sm:px-6 md:pt-32", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mb-5 inline-flex items-center gap-2 rounded-full glass-dark px-4 py-1.5 text-[11px] font-medium tracking-wide text-white animate-fade-in sm:text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-2 rounded-full bg-brand-green animate-pulse" }),
        "Trusted Pan-India Chemical Supplier"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "h1",
        {
          className: "max-w-4xl text-balance text-4xl font-bold leading-[1.08] text-white animate-fade-up sm:text-5xl md:text-6xl lg:text-7xl",
          style: { textShadow: "0 2px 24px rgba(0,0,0,0.55)" },
          children: [
            "Trusted Industrial",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-gradient-to-r from-brand-green via-white to-brand-orange bg-clip-text text-transparent", children: "Chemical Solutions" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "mt-5 max-w-2xl text-base leading-relaxed text-white/90 animate-fade-up sm:mt-6 sm:text-lg md:text-xl",
          style: { animationDelay: "120ms", textShadow: "0 1px 12px rgba(0,0,0,0.5)" },
          children: "Delivering high-quality industrial chemicals and bulk solutions across multiple industries with reliability, precision, and excellence."
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "mt-8 flex flex-wrap items-center gap-3 animate-fade-up sm:gap-4 md:mt-10",
          style: { animationDelay: "220ms" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "#products",
                className: "group inline-flex items-center gap-2 rounded-full gradient-brand px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 sm:px-7 sm:py-3.5",
                children: [
                  "Explore Products",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18, className: "transition group-hover:translate-x-1" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "#contact",
                className: "inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20 sm:px-7 sm:py-3.5",
                children: "Contact Us"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 md:mt-16", children: [
        ["20+", "Years"],
        ["500+", "Clients"],
        ["100+", "Products"],
        ["Pan India", "Supply"]
      ].map(([n, l]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-2xl border border-white/15 bg-[oklch(0.18_0.06_247)/0.55] p-4 text-white backdrop-blur-md animate-fade-up",
          style: { animationDelay: "320ms" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xl font-bold sm:text-2xl", children: n }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-wider text-white/80 sm:text-xs", children: l })
          ]
        },
        l
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" })
  ] });
}
const aboutImg = "/assets/about-facility-M3GMs2rr.jpg";
const stats = [
  { n: "20+", l: "Years Experience" },
  { n: "500+", l: "Clients Served" },
  { n: "100+", l: "Products" },
  { n: "Pan India", l: "Distribution" }
];
function About() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "about", className: "relative gradient-soft py-24 md:py-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", "data-reveal": true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -inset-4 -z-10 rounded-[2rem] gradient-brand opacity-20 blur-2xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: aboutImg,
          alt: "Modern chemical manufacturing facility",
          width: 1280,
          height: 960,
          loading: "lazy",
          className: "rounded-3xl object-cover shadow-soft"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -bottom-8 -right-4 hidden w-56 rounded-2xl card-elevated p-5 md:block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl font-bold gradient-text", children: "ISO" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-sm text-muted-foreground", children: "Certified quality & safety standards" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-bold uppercase tracking-[0.2em] text-brand-green md:text-3xl", children: "Who We Are" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-3 text-3xl font-bold leading-tight md:text-4xl", children: [
        "A reliable partner for",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "industrial chemistry" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-5 text-base leading-relaxed text-muted-foreground md:text-lg", children: [
        "Sareet Enterprises is a growing and customer-focused company dedicated to providing quality products and professional services to clients across various sectors. Since our establishment, we have consistently worked towards maintaining high standards of quality, trust, and efficiency.",
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        "Our company believes in creating long-term business relationships through transparency, commitment, and reliable support. With a team of experienced professionals, we ensure every project and service is handled with complete dedication and attention to detail."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-6 grid gap-3 sm:grid-cols-2", children: [
        "Strict quality assurance",
        "Pan-India logistics",
        "Bulk & custom orders",
        "Dedicated client support"
      ].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2 text-sm text-ink/80", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-5 text-brand-green" }),
        t
      ] }, t)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4", children: stats.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "card-elevated p-4 text-center hover:[&]:card-elevated-hover",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold gradient-text", children: s.n }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-muted-foreground", children: s.l })
          ]
        },
        s.l
      )) })
    ] })
  ] }) });
}
const services = [
  { icon: Beaker, title: "Industrial Chemicals", desc: "Broad portfolio of high-purity industrial-grade chemicals." },
  { icon: Droplets, title: "Water Treatment Chemicals", desc: "ETP, STP and cooling tower treatment solutions." },
  { icon: FlaskConical, title: "Solvents & Acids", desc: "Reliable supply of solvents, mineral and organic acids." },
  { icon: Truck, title: "Bulk Chemical Supply", desc: "Bulk packaging, drums, IBCs and tanker dispatches." },
  { icon: Atom, title: "Specialty Chemicals", desc: "Custom and specialty grades for niche applications." },
  { icon: Settings2, title: "Industrial Solutions", desc: "Tailored sourcing and supply-chain support." }
];
function Services() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 md:py-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl text-center", "data-reveal": true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange", children: "What We Do" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-3 text-4xl font-bold md:text-5xl", children: [
        "Solutions ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "engineered for industry" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-muted-foreground", children: "From single-drum orders to nationwide bulk supply, we serve every scale." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3", children: services.map(({ icon: Icon, title, desc }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-reveal": true,
        className: "group relative overflow-hidden card-elevated p-7 hover:[&]:card-elevated-hover",
        style: { transitionDelay: `${i * 40}ms` },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-10 -top-10 size-40 rounded-full gradient-brand opacity-0 blur-2xl transition group-hover:opacity-20" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-grid size-12 place-items-center rounded-xl gradient-brand text-white shadow-soft transition group-hover:scale-110", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 22 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 text-xl font-semibold", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-relaxed text-muted-foreground", children: desc }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "#contact",
              className: "mt-4 inline-block text-sm font-semibold text-brand-green transition group-hover:text-brand-blue",
              children: "Enquire now →"
            }
          )
        ]
      },
      title
    )) })
  ] }) });
}
const features = [
  { icon: Award, title: "Premium Quality Products", desc: "Tested batches, verified sources, consistent grades." },
  { icon: Clock4, title: "Timely Delivery", desc: "Reliable dispatch and tracked logistics." },
  { icon: Earth, title: "Wide Distribution Network", desc: "Pan-India reach with strategic warehouses." },
  { icon: BadgeIndianRupee, title: "Competitive Pricing", desc: "Direct sourcing means better economics." },
  { icon: Handshake, title: "Trusted Partnerships", desc: "Long-term client relationships at the core." },
  { icon: Headphones, title: "Customer Support", desc: "Responsive technical and order support." }
];
function WhyUs() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "why", className: "relative overflow-hidden py-24 md:py-32", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 -z-10 gradient-soft" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-start justify-between gap-6 md:flex-row md:items-end", "data-reveal": true, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue", children: "Why Choose Us" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-3 max-w-2xl text-4xl font-bold md:text-5xl", children: [
            "Built on ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "trust, quality & scale" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-md text-muted-foreground", children: "Six pillars that make Sareet Enterprises the preferred chemical partner across multiple industries." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3", children: features.map(({ icon: Icon, title, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-reveal": true,
          className: "group flex items-start gap-5 card-elevated p-6 hover:[&]:card-elevated-hover",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-green/15 via-brand-blue/10 to-brand-orange/15 text-brand-blue transition group-hover:from-brand-green group-hover:via-brand-blue group-hover:to-brand-orange group-hover:text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 24 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold", children: title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: desc })
            ] })
          ]
        },
        title
      )) })
    ] })
  ] });
}
const acetic = "/assets/product-acetic-C36LSRU0.jpg";
const caustic = "/assets/causticsodafalkes-BhH2BgBr.jpeg";
const caustic2 = "/assets/product-caustic-BOcaKC8K.jpg";
const hydrolicacid = "/assets/hydrochloric%20acid-iDEh-rkk.jpeg";
const hydrogenparaoxide = "/assets/hydrogen%20peroxide-D9iCKzHC.jpeg";
const sodiumsulphate = "/assets/sodium%20sulphate-DgpkM4zC.jpeg";
const stablebleachpowder = "/assets/stable%20bleaching%20powder-JtwSBl-K.jpeg";
const phosphoricacid = "/assets/phosphoric%20acid-CWhSY_zW.jpeg";
const liquidchloride = "/assets/liquid%20chlorine-CuAJJQKJ.jpeg";
const sulphuric = "/assets/product-sulphuric-C_aA9xZk.jpg";
const hypo = "/assets/product-hypo-BUK5W6Dq.jpg";
const solvents = "/assets/product-solvents-4vcqIZ2H.jpg";
const water$1 = "/assets/product-water-pXu6IT5v.jpg";
const specialty = "/assets/product-specialty-BApZ1wwY.jpg";
const polyaluminium = "/assets/ployAluminiumChloridePowder-BXso4J9X.jpeg";
const products = [
  { img: caustic, title: "Caustic Soda Flakes", desc: "High-purity NaOH flakes for industrial processing." },
  { img: caustic2, title: "Caustic Soda Liquid", desc: "Liquid lye solution in multiple concentrations." },
  { img: specialty, title: "Allum (Ferric / Non-Ferric)", desc: "Coagulant for water and effluent treatment." },
  { img: acetic, title: "Acetic Acid", desc: "Glacial acetic acid, technical & food grade." },
  { img: liquidchloride, title: "Liquid Chlorine", desc: "Industrial-grade liquid chlorine in cylinders & tonners." },
  { img: acetic, title: "Formic Acid", desc: "85% formic acid for leather, rubber and textiles." },
  { img: hydrogenparaoxide, title: "Hydrogen Peroxide", desc: "50% strength, food and technical grade." },
  { img: solvents, title: "MDC (Methylene Dichloride)", desc: "High-purity solvent for pharma and paints." },
  { img: polyaluminium, title: "PAC (Poly Aluminium Chloride)", desc: "Powder & liquid coagulant for water treatment." },
  { img: water$1, title: "Poly Electrolytes", desc: "Anionic, cationic & non-ionic flocculants." },
  { img: phosphoricacid, title: "Phosphoric Acid", desc: "Food, technical & fertilizer grade phosphoric acid." },
  { img: stablebleachpowder, title: "SBP (Stable Bleaching Powder)", desc: "Calcium hypochlorite for disinfection & bleaching." },
  { img: caustic, title: "Soda Ash", desc: "Dense & light grade sodium carbonate." },
  { img: sodiumsulphate, title: "Sodium Sulphate", desc: "Anhydrous Glauber salt for detergents & textiles." },
  { img: hypo, title: "Sodium Hypochlorite", desc: "Industrial bleaching and disinfection chemical." },
  { img: sulphuric, title: "Sulphamic Acid", desc: "Descaling and cleaning agent, high purity." },
  { img: water$1, title: "TSP (Trisodium Phosphate)", desc: "Cleaning, degreasing & water softening agent." },
  { img: hydrolicacid, title: "HCL (Hydrochloric Acid)", desc: "Commercial-grade HCl in multiple concentrations." },
  { img: sulphuric, title: "Sulphuric Acid", desc: "98% concentrated, technical & battery grade." },
  { img: solvents, title: "Industrial Solvents", desc: "Aromatic, aliphatic & oxygenated solvents." },
  { img: specialty, title: "Specialty Chemicals", desc: "Custom formulations for niche industries." }
];
function Products() {
  const [showAll, setShowAll] = reactExports.useState(false);
  const INITIAL = 6;
  const visible = showAll ? products : products.slice(0, INITIAL);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "products", className: "py-24 md:py-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl text-center", "data-reveal": true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-brand-green", children: "Our Products" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-3 text-4xl font-bold md:text-5xl", children: [
        "A curated ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "chemical portfolio" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-muted-foreground", children: "Industrial-grade chemicals supplied with verified COAs and reliable logistics." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3", children: visible.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "article",
      {
        "data-reveal": true,
        style: { animationDelay: `${i % INITIAL * 100}ms` },
        className: "group relative overflow-hidden rounded-2xl border border-border/60 bg-card shadow-soft transition-all duration-500 ease-out animate-fade-up md:animate-tilt hover:-translate-y-2 hover:border-brand-green/40 hover:shadow-glow active:scale-[0.98]",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/3] overflow-hidden bg-surface rounded-t-2xl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: p.img,
                alt: p.title,
                width: 800,
                height: 600,
                loading: "lazy",
                className: "h-full w-full object-cover transition duration-[900ms] ease-out group-hover:scale-110 group-hover:rotate-1"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shine",
                style: { animationDelay: `${i * 400}ms` }
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-blue shadow-soft animate-fade-in", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-1.5 rounded-full bg-brand-green animate-pulse" }),
              "In Stock"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-brand-blue/85 via-brand-blue/10 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "#contact",
                className: "absolute bottom-4 right-4 inline-flex translate-y-3 items-center gap-1 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-brand-blue opacity-0 shadow-soft transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100",
                children: [
                  "Read More ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { size: 14, className: "transition group-hover:rotate-45" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold transition-colors duration-300 group-hover:text-brand-green", children: p.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: p.desc }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "#contact",
                className: "story-link mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-green transition-colors hover:text-brand-blue",
                children: [
                  "Read More",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ArrowRight,
                    {
                      size: 14,
                      className: "transition-transform duration-300 group-hover:translate-x-1",
                      style: { animation: "float 2.4s ease-in-out infinite" }
                    }
                  )
                ]
              }
            )
          ] })
        ]
      },
      p.title
    )) }),
    products.length > INITIAL && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 flex justify-center", "data-reveal": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: () => setShowAll((v) => !v),
        className: "group inline-flex items-center gap-2 rounded-full gradient-brand px-8 py-3.5 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl",
        children: showAll ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          "Show Less",
          /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 16, className: "transition-transform duration-300 group-hover:rotate-180" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          "View All Products",
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16, className: "transition-transform duration-300 group-hover:rotate-90" })
        ] })
      }
    ) })
  ] }) });
}
const pharma = "/assets/industry-pharma-Bq6dZ1mH.jpg";
const water = "/assets/industry-water-J2EzhwcT.jpg";
const textile = "/assets/industry-textile-8WfKmk-G.jpg";
const food = "/assets/industry-food-Bxu5_w-K.jpg";
const petro = "/assets/industry-petro-Btcc8TM_.jpg";
const mfg = "/assets/industry-mfg-DVivR6MZ.jpg";
const industries = [
  { img: pharma, title: "Pharmaceuticals" },
  { img: water, title: "Water Treatment" },
  { img: textile, title: "Textile" },
  { img: food, title: "Food Processing" },
  { img: petro, title: "Petrochemical" },
  { img: mfg, title: "Manufacturing" }
];
function Industries() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "industries", className: "relative py-24 md:py-32", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 -z-10 gradient-soft" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl text-center", "data-reveal": true, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange", children: "Industries We Serve" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-3 text-4xl font-bold md:text-5xl", children: [
          "Powering ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "essential industries" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3", children: industries.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-reveal": true,
          className: "group relative overflow-hidden rounded-3xl shadow-soft",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: it.img,
                alt: it.title,
                width: 1024,
                height: 768,
                loading: "lazy",
                className: "aspect-[4/3] h-full w-full object-cover transition duration-700 group-hover:scale-110"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-brand-blue/90 via-brand-blue/30 to-transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 bottom-0 p-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-semibold text-white", children: it.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 h-1 w-10 rounded-full gradient-brand transition-all duration-500 group-hover:w-20" })
            ] })
          ]
        },
        it.title
      )) })
    ] })
  ] });
}
const reviews = [
  {
    name: "Rakesh Mehta",
    role: "Procurement Head, PharmaCorp",
    text: "Sareet Enterprises has been our go-to supplier for solvents and acids. Their consistency in quality and timely deliveries are unmatched.",
    rating: 5
  },
  {
    name: "Anita Sharma",
    role: "Plant Manager, AquaPure",
    text: "Their water treatment chemicals significantly improved our ETP performance. Very responsive and knowledgeable team.",
    rating: 5
  },
  {
    name: "Vikram Singh",
    role: "Director, TextileWorks",
    text: "Reliable bulk supply at competitive prices. Sareet has become an extension of our procurement team.",
    rating: 5
  }
];
function Testimonials() {
  const [i, setI] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % reviews.length), 6e3);
    return () => clearInterval(id);
  }, []);
  const r = reviews[i];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 md:py-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-5xl px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-reveal": true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue", children: "Testimonials" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-3 text-4xl font-bold md:text-5xl", children: [
        "Trusted by ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "industry leaders" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-14", "data-reveal": true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated relative overflow-hidden p-10 md:p-14", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Quote, { className: "absolute -right-4 -top-4 size-32 text-brand-green/10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: Array.from({ length: r.rating }).map((_, k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "size-5 fill-brand-orange text-brand-orange" }, k)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-6 text-xl leading-relaxed text-ink md:text-2xl", children: [
          '"',
          r.text,
          '"'
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-12 place-items-center rounded-full gradient-brand text-lg font-bold text-white", children: r.name.charAt(0) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: r.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: r.role })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-center justify-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            "aria-label": "Previous",
            onClick: () => setI((v) => (v - 1 + reviews.length) % reviews.length),
            className: "grid size-10 place-items-center rounded-full border border-border bg-white text-ink transition hover:gradient-brand hover:text-white",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 18 })
          }
        ),
        reviews.map((_, k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            "aria-label": `Slide ${k + 1}`,
            onClick: () => setI(k),
            className: `h-2 rounded-full transition-all ${k === i ? "w-8 gradient-brand" : "w-2 bg-border"}`
          },
          k
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            "aria-label": "Next",
            onClick: () => setI((v) => (v + 1) % reviews.length),
            className: "grid size-10 place-items-center rounded-full border border-border bg-white text-ink transition hover:gradient-brand hover:text-white",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 18 })
          }
        )
      ] })
    ] })
  ] }) });
}
function Contact() {
  const [sent, setSent] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "contact", className: "relative overflow-hidden py-24 md:py-32", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 -z-10 gradient-soft" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl text-center", "data-reveal": true, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-brand-green", children: "Get In Touch" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-3 text-4xl font-bold md:text-5xl", children: [
          "Let's discuss your",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "requirement" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-muted-foreground", children: "Send us your specifications and we'll get back with a competitive quote." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-14 grid gap-8 lg:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "form",
          {
            "data-reveal": true,
            onSubmit: (e) => {
              e.preventDefault();
              const form = e.target;
              const name = form.elements.namedItem("name").value;
              const email = form.elements.namedItem("email").value;
              const phone = form.elements.namedItem("phone").value;
              const message = form.elements.namedItem("message").value;
              const whatsappMessage = `Hello Sareet Enterprises,%0A%0AName: ${name}%0AEmail: ${email}%0APhone: ${phone}%0A%0AMessage:%0A${message}`;
              window.open(
                `https://wa.me/918796460810?text=${whatsappMessage}`,
                "_blank"
              );
              setSent(true);
              setTimeout(() => setSent(false), 4e3);
              form.reset();
            },
            className: "card-elevated p-8 md:p-10",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Field,
                {
                  label: "Name",
                  name: "name",
                  type: "text",
                  placeholder: "Your full name"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Field,
                {
                  label: "Email",
                  name: "email",
                  type: "email",
                  placeholder: "you@company.com"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Field,
                {
                  label: "Phone",
                  name: "phone",
                  type: "tel",
                  placeholder: "+91 00000 00000"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-medium text-ink", children: "Message" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    required: true,
                    name: "message",
                    rows: 5,
                    placeholder: "Tell us about the chemicals you need, quantities, and grades…",
                    className: "mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-green focus:shadow-soft"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "submit",
                  className: "inline-flex items-center justify-center gap-2 rounded-full gradient-brand px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow",
                  children: sent ? "Message Sent ✓" : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    "Send Message ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 16 })
                  ] })
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-reveal": true, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-elevated overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "iframe",
            {
              title: "Map",
              src: "https://www.google.com/maps?q=28.513639,77.410139&z=17&output=embed",
              width: "100%",
              height: "260",
              loading: "lazy",
              className: "block border-0",
              referrerPolicy: "no-referrer-when-downgrade"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { icon: MapPin, title: "Address", children: "Bhutani Alphathum Tower - A 1072 Noida Sector 90 (201305)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { icon: Phone, title: "Phone", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "tel:+918796460810",
              className: "hover:text-brand-green",
              children: "+91 8796460810"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { icon: Mail, title: "Email", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "mailto:info@sareetenterprises.com",
              className: "hover:text-brand-green",
              children: "info@sareetenterprises.com"
            }
          ) })
        ] })
      ] })
    ] })
  ] });
}
function Field({
  label,
  name,
  type,
  placeholder
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-medium text-ink", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        required: true,
        name,
        type,
        placeholder,
        className: "mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-green focus:shadow-soft"
      }
    )
  ] });
}
function InfoRow({
  icon: Icon,
  title,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 card-elevated p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-11 shrink-0 place-items-center rounded-xl gradient-brand text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18 }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-sm text-ink", children })
    ] })
  ] });
}
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "relative overflow-hidden bg-[oklch(0.18_0.06_247)] text-white/80", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-green to-transparent" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-white", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-10 place-items-center rounded-xl gradient-brand", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { size: 20 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg font-bold", children: "Sareet Enterprises" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm leading-relaxed", children: "A trusted supplier of industrial chemicals, solvents, acids and specialty products across India." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 flex gap-3", children: [Facebook, Linkedin, Twitter, Instagram].map((Icon, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: "#",
            "aria-label": "social",
            className: "grid size-9 place-items-center rounded-full bg-white/5 transition hover:gradient-brand hover:text-white",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16 })
          },
          i
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FooterCol, { title: "Quick Links", links: [
        ["Home", "#home"],
        ["About Us", "#about"],
        ["Products", "#products"],
        ["Industries", "#industries"],
        ["Contact", "#contact"]
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FooterCol, { title: "Services", links: [
        ["Industrial Chemicals", "#"],
        ["Water Treatment", "#"],
        ["Solvents & Acids", "#"],
        ["Bulk Supply", "#"],
        ["Specialty Chemicals", "#"]
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-white", children: "Contact" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-5 space-y-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 16, className: "mt-1 text-brand-green" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Bhutani Alphathum Tower - A 1072 Noida Sector 90 (201305)" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 16, className: "mt-1 text-brand-green" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "+91  8796460810" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 16, className: "mt-1 text-brand-green" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "info@sareetenterprises.com" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-white/60 md:flex-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " Sareet Enterprises. All rights reserved."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Crafted with precision for industrial excellence." })
    ] }) })
  ] });
}
function FooterCol({ title, links: links2 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-white", children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-5 space-y-3 text-sm", children: links2.map(([label, href]) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href, className: "transition hover:text-brand-green", children: label }) }, label)) })
  ] });
}
function BackToTop() {
  const [show, setShow] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const f = () => setShow(window.scrollY > 600);
    f();
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      "aria-label": "Back to top",
      onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
      className: `fixed bottom-6 right-6 z-40 grid size-12 place-items-center rounded-full gradient-brand text-white shadow-glow transition-all duration-300 ${show ? "opacity-100 translate-y-0" : "pointer-events-none translate-y-4 opacity-0"}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUp, { size: 20 })
    }
  );
}
function Loader() {
  const [gone, setGone] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const t = setTimeout(() => setGone(true), 700);
    return () => clearTimeout(t);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "aria-hidden": true,
      className: `fixed inset-0 z-[100] grid place-items-center bg-background transition-opacity duration-500 ${gone ? "pointer-events-none opacity-0" : "opacity-100"}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-16 place-items-center rounded-2xl gradient-brand text-white shadow-glow animate-float", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { size: 28 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold tracking-widest text-muted-foreground", children: "SAREET ENTERPRISES" })
      ] })
    }
  );
}
function useReveal() {
  reactExports.useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    els.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("reveal-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
function Index() {
  useReveal();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Loader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(About, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Services, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Products, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Industries, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(WhyUs, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Testimonials, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Contact, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BackToTop, {})
  ] });
}
export {
  Index as component
};
