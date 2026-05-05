import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════
// PRODUCTOS TERSUAVE REALES
// ═══════════════════════════════════════════
const PRODUCTS = [
  {
    id: 1, name: "Látex Lavable Interior", line: "LAVABLE",
    cat: "latex", price: 24900, oldPrice: 32000,
    rating: 4.9, reviews: 312, sold: 1840, stock: 20,
    tag: "Más vendido",
    desc: "Látex premium para interiores. Alta lavabilidad, antihongos, bajo salpicado. Rendimiento: 12-16 m²/L.",
    sizes: ["1L", "4L", "10L", "20L"],
    img: "https://tersuave.com.ar/wp-content/uploads/2021/01/lavable-interior-1.png",
    fallbackImg: "🪣",
    color: "#1a3a6e",
  },
  {
    id: 2, name: "Látex Lavable Exterior", line: "LAVABLE",
    cat: "latex", price: 28500, oldPrice: null,
    rating: 4.8, reviews: 245, sold: 1230, stock: 15,
    tag: "Nuevo",
    desc: "Látex acrílico exterior con protección UV y resistencia a la humedad. Ideal para frentes y muros.",
    sizes: ["4L", "10L", "20L"],
    img: "https://tersuave.com.ar/wp-content/uploads/2021/01/lavable-exterior-1.png",
    fallbackImg: "🏠",
    color: "#1a3a6e",
  },
  {
    id: 3, name: "Esmalte Tersilux Brillante", line: "TERSILUX",
    cat: "esmalte", price: 18900, oldPrice: 22000,
    rating: 4.7, reviews: 189, sold: 876, stock: 12,
    tag: "Oferta",
    desc: "Esmalte sintético de alta performance, acabado brillante. Para maderas, metales y superficies duras.",
    sizes: ["¼L", "1L", "4L"],
    img: "https://tersuave.com.ar/wp-content/uploads/2021/01/tersilux-brillante-1.png",
    fallbackImg: "✨",
    color: "#c8102e",
  },
  {
    id: 4, name: "Esmalte Tersilux Satinado", line: "TERSILUX",
    cat: "esmalte", price: 18900, oldPrice: null,
    rating: 4.6, reviews: 134, sold: 654, stock: 10,
    tag: "",
    desc: "Esmalte sintético acabado satinado. Excelente adherencia y resistencia a la abrasión.",
    sizes: ["¼L", "1L", "4L"],
    img: "https://tersuave.com.ar/wp-content/uploads/2021/01/tersilux-satinado-1.png",
    fallbackImg: "🎨",
    color: "#c8102e",
  },
  {
    id: 5, name: "Impermeabilizante Tersitech", line: "TERSITECH",
    cat: "impermeabilizante", price: 42000, oldPrice: 55000,
    rating: 4.9, reviews: 421, sold: 2100, stock: 8,
    tag: "Top rated",
    desc: "Impermeabilizante con poliuretano de máxima resistencia. Para techos, terrazas y muros exteriores.",
    sizes: ["4L", "10L", "20L"],
    img: "https://tersuave.com.ar/wp-content/uploads/2021/01/tersitech-1.png",
    fallbackImg: "🛡️",
    color: "#1a3a6e",
  },
  {
    id: 6, name: "Revoque Texturado Terplast", line: "TERPLAST",
    cat: "revoque", price: 35000, oldPrice: 40000,
    rating: 4.5, reviews: 98, sold: 445, stock: 6,
    tag: "Oferta",
    desc: "Revoque texturado acrílico para interiores y exteriores. Disimula imperfecciones. Variedad de texturas.",
    sizes: ["4L", "20L", "25kg"],
    img: "https://tersuave.com.ar/wp-content/uploads/2021/01/terplast-1.png",
    fallbackImg: "🏗️",
    color: "#555",
  },
  {
    id: 7, name: "Barniz Troya para Madera", line: "TROYA",
    cat: "barniz", price: 15800, oldPrice: null,
    rating: 4.7, reviews: 167, sold: 723, stock: 18,
    tag: "",
    desc: "Barniz impregnante para maderas exteriores e interiores. Protege del sol, lluvia y hongos.",
    sizes: ["¼L", "1L", "4L"],
    img: "https://tersuave.com.ar/wp-content/uploads/2021/01/troya-barniz-1.png",
    fallbackImg: "🪵",
    color: "#8B4513",
  },
  {
    id: 8, name: "Fijador Sellador Concentrado", line: "FONDOS",
    cat: "fondo", price: 9800, oldPrice: 12000,
    rating: 4.8, reviews: 278, sold: 1456, stock: 25,
    tag: "Más vendido",
    desc: "Fijador sellador concentrado al agua. Prepara la superficie para una mejor adherencia de la pintura.",
    sizes: ["1L", "4L", "10L"],
    img: "https://tersuave.com.ar/wp-content/uploads/2021/01/fijador-1.png",
    fallbackImg: "🔒",
    color: "#888",
  },
  {
    id: 9, name: "Enduído Interior Tersuave", line: "FONDOS",
    cat: "fondo", price: 8500, oldPrice: null,
    rating: 4.6, reviews: 195, sold: 934, stock: 20,
    tag: "",
    desc: "Enduído plastico interior para nivelar y alisar superficies antes de pintar. Fácil aplicación.",
    sizes: ["1kg", "4kg", "10kg", "20kg"],
    img: "https://tersuave.com.ar/wp-content/uploads/2021/01/enduido-1.png",
    fallbackImg: "🪨",
    color: "#bbb",
  },
  {
    id: 10, name: "Látex Tersen Colores", line: "TERSEN",
    cat: "latex", price: 31000, oldPrice: 38000,
    rating: 4.8, reviews: 356, sold: 1678, stock: 14,
    tag: "Tendencia",
    desc: "Látex interior en colores preparados. Más de 30 tonos de moda listos para usar. Acabado mate.",
    sizes: ["1L", "4L"],
    img: "https://tersuave.com.ar/wp-content/uploads/2021/01/tersen-colores-1.png",
    fallbackImg: "🌈",
    color: "#e87722",
  },
  {
    id: 11, name: "Pintura para Piletas", line: "PILETAS",
    cat: "especial", price: 22000, oldPrice: 27000,
    rating: 4.7, reviews: 142, sold: 567, stock: 7,
    tag: "Oferta",
    desc: "Pintura especial para piletas base acuosa. Resistente al cloro y agentes químicos del agua.",
    sizes: ["4L", "10L"],
    img: "https://tersuave.com.ar/wp-content/uploads/2021/01/piletas-1.png",
    fallbackImg: "🏊",
    color: "#00b4d8",
  },
  {
    id: 12, name: "Aerosol Tersuave Colores", line: "AEROSOLES",
    cat: "especial", price: 4200, oldPrice: null,
    rating: 4.5, reviews: 489, sold: 2340, stock: 35,
    tag: "",
    desc: "Aerosol de secado rápido para retoques y trabajos pequeños. Amplia gama de colores disponibles.",
    sizes: ["Standard 440cc"],
    img: "https://tersuave.com.ar/wp-content/uploads/2021/01/aerosol-1.png",
    fallbackImg: "💨",
    color: "#c8102e",
  },
];

const CATS = [
  { id: "todos", label: "Todos", icon: "🏪" },
  { id: "latex", label: "Látex", icon: "🪣" },
  { id: "esmalte", label: "Esmaltes", icon: "✨" },
  { id: "impermeabilizante", label: "Impermeab.", icon: "🛡️" },
  { id: "barniz", label: "Barnices", icon: "🪵" },
  { id: "fondo", label: "Fondos", icon: "🔒" },
  { id: "revoque", label: "Revoques", icon: "🏗️" },
  { id: "especial", label: "Especiales", icon: "⭐" },
];

const COUPONS = {
  "TERSI10": { type: "pct", value: 10, label: "10% OFF" },
  "PINTURA20": { type: "pct", value: 20, label: "20% OFF" },
  "ENVIOGRATIS": { type: "ship", label: "Envío gratis" },
};

const PROVINCES = ["CABA","Buenos Aires","Córdoba","Santa Fe","Mendoza","Tucumán","Jujuy","Salta","Entre Ríos","Corrientes","Misiones","Chaco","Neuquén","Río Negro","San Juan","San Luis","La Pampa","La Rioja","Catamarca","Santiago del Estero","Formosa","Chubut","Santa Cruz","Tierra del Fuego"];
const SHIP = { "CABA": 0, "Buenos Aires": 4500, "Córdoba": 6500, "Santa Fe": 6500, default: 9500 };

const fp = n => "$" + Number(n).toLocaleString("es-AR");
const genId = () => "TS-" + Date.now().toString(36).toUpperCase();
const save = (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };

const CHAT_SYS = `Sos el asistente de TersiStore, distribuidora oficial de pinturas Tersuave en Argentina.
Productos: ${PRODUCTS.map(p=>`${p.name} (${p.line}) $${p.price}`).join(", ")}.
Envío gratis en CABA. Pagamos con Mercado Pago. Cupones: TERSI10 (10% off), PINTURA20 (20% off).
Respondé en español rioplatense, máximo 2-3 oraciones, sin markdown.`;

// ─── Imagen con fallback emoji ────────────────────────────
function ProdImg({ p, size = 80 }) {
  const [err, setErr] = useState(false);
  if (err || !p.img) return <div style={{ fontSize: size * 0.6, textAlign: "center", lineHeight: 1 }}>{p.fallbackImg}</div>;
  return (
    <img
      src={p.img} alt={p.name}
      onError={() => setErr(true)}
      style={{ width: size, height: size, objectFit: "contain" }}
    />
  );
}

export default function TersiStore() {
  const [view, setView] = useState("shop");
  const [cat, setCat] = useState("todos");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState(() => load("ts_cart", []));
  const [wishlist, setWishlist] = useState(() => load("ts_wish", []));
  const [orders, setOrders] = useState(() => load("ts_orders", []));
  const [cartOpen, setCartOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ r: "ai", t: "¡Hola! 👋 Soy tu asistente de TersiStore. ¿En qué te puedo ayudar con pinturas Tersuave?" }]);
  const [chatIn, setChatIn] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [selProd, setSelProd] = useState(null);
  const [notif, setNotif] = useState(null);
  const [addedAnim, setAddedAnim] = useState(null);
  const [wishAnim, setWishAnim] = useState(null);
  const [showOffer, setShowOffer] = useState(false);
  const [selectedSize, setSelectedSize] = useState({});
  // Checkout
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ nombre: "", email: "", tel: "", calle: "", numero: "", piso: "", ciudad: "", provincia: "Buenos Aires", cp: "", notas: "" });
  const [errs, setErrs] = useState({});
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(null);
  const [paying, setPaying] = useState(false);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [emailLookup, setEmailLookup] = useState("");
  const msgEnd = useRef(null);

  useEffect(() => { save("ts_cart", cart); }, [cart]);
  useEffect(() => { save("ts_wish", wishlist); }, [wishlist]);
  useEffect(() => { save("ts_orders", orders); }, [orders]);
  useEffect(() => { msgEnd.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);
  useEffect(() => { const t = setTimeout(() => setShowOffer(true), 3500); return () => clearTimeout(t); }, []);

  const notify = (msg, type = "ok") => { setNotif({ msg, type }); setTimeout(() => setNotif(null), 3000); };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipCost = (SHIP[form.provincia] ?? SHIP.default);
  const shipFinal = applied?.type === "ship" ? 0 : shipCost;
  const discount = applied?.type === "pct" ? subtotal * applied.value / 100 : 0;
  const total = subtotal + shipFinal - discount;

  const addCart = (p, size) => {
    const sz = size || selectedSize[p.id] || p.sizes[0];
    setCart(prev => {
      const ex = prev.find(i => i.id === p.id && i.size === sz);
      if (ex) return prev.map(i => i.id === p.id && i.size === sz ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...p, qty: 1, size: sz }];
    });
    setAddedAnim(p.id); setTimeout(() => setAddedAnim(null), 1000);
    notify(`${p.fallbackImg} ${p.name} (${sz}) agregado`);
  };

  const removeCart = id => setCart(p => p.filter(i => i.id !== id));
  const updQty = (id, d) => setCart(p => p.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + d) } : i));

  const toggleWish = (p) => {
    setWishlist(prev => {
      const has = prev.some(i => i.id === p.id);
      if (has) { notify("Eliminado de favoritos", "info"); return prev.filter(i => i.id !== p.id); }
      notify(`${p.fallbackImg} Agregado a favoritos ❤️`); return [...prev, p];
    });
    setWishAnim(p.id); setTimeout(() => setWishAnim(null), 500);
  };

  const applyCoupon = () => {
    const c = COUPONS[coupon.toUpperCase()];
    if (!c) return notify("Cupón inválido", "err");
    setApplied({ ...c, code: coupon.toUpperCase() });
    notify(`✅ Cupón ${c.label} aplicado!`);
  };

  const handlePay = async () => {
    setPaying(true);
    await new Promise(r => setTimeout(r, 2000));
    const order = { id: genId(), date: new Date().toLocaleString("es-AR"), customer: form.nombre, email: form.email, tel: form.tel, address: `${form.calle} ${form.numero}${form.piso ? ` P.${form.piso}` : ""}, ${form.ciudad}, ${form.provincia} (${form.cp})`, items: cart, subtotal, shipFinal, discount, coupon: applied?.code || null, total, status: "Pago recibido 💳", tracking: "" };
    setOrders(prev => [order, ...prev]);
    setCurrentOrder(order);
    setCart([]); setApplied(null); setCoupon("");
    setForm({ nombre: "", email: "", tel: "", calle: "", numero: "", piso: "", ciudad: "", provincia: "Buenos Aires", cp: "", notas: "" });
    setPaying(false); setView("success");
  };

  const sendChat = async () => {
    if (!chatIn.trim() || chatLoading) return;
    const m = chatIn.trim(); setChatIn(""); setChatLoading(true);
    setMsgs(p => [...p, { r: "user", t: m }]);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 500, system: CHAT_SYS, messages: [...msgs.slice(1).map(x => ({ role: x.r === "ai" ? "assistant" : "user", content: x.t })), { role: "user", content: m }] }) });
      const d = await res.json();
      setMsgs(p => [...p, { r: "ai", t: d.content?.[0]?.text || "No pude responder." }]);
    } catch { setMsgs(p => [...p, { r: "ai", t: "Error de conexión." }]); }
    setChatLoading(false);
  };

  const filtered = PRODUCTS
    .filter(p => (cat === "todos" || p.cat === cat) && p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sort === "price_asc" ? a.price - b.price : sort === "price_desc" ? b.price - a.price : sort === "rating" ? b.rating - a.rating : sort === "sold" ? b.sold - a.sold : 0);

  // ════════════════════════════════════════
  // ESTILOS
  // ════════════════════════════════════════
  const CSS = `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&family=Open+Sans:wght@300;400;600&display=swap');
    *{box-sizing:border-box;margin:0;padding:0}
    :root{
      --blue:#1a3a6e;--blue2:#0f2550;--red:#c8102e;--red2:#a00d25;
      --white:#ffffff;--off:#f4f6fa;--card:#ffffff;--border:#e0e6f0;
      --text:#1a1a2e;--muted:#6b7a99;--shadow:0 4px 24px rgba(26,58,110,.10);
    }
    body{font-family:'Open Sans',sans-serif;background:var(--off);color:var(--text)}
    h1,h2,h3,.display{font-family:'Montserrat',sans-serif}
    ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:#1a3a6e44;border-radius:2px}
    .card{background:var(--card);border:1px solid var(--border);border-radius:14px;transition:all .2s;box-shadow:var(--shadow)}
    .card:hover{border-color:#1a3a6e44;transform:translateY(-3px);box-shadow:0 10px 36px rgba(26,58,110,.15)}
    .btn{font-family:'Montserrat',sans-serif;font-weight:700;border:none;cursor:pointer;transition:all .18s;letter-spacing:.3px}
    .btn-blue{background:var(--blue);color:#fff;border-radius:10px;padding:10px 22px;font-size:13px}
    .btn-blue:hover{background:var(--blue2);transform:scale(1.03);box-shadow:0 4px 16px rgba(26,58,110,.3)}
    .btn-red{background:var(--red);color:#fff;border-radius:10px;padding:10px 22px;font-size:13px}
    .btn-red:hover{background:var(--red2);transform:scale(1.03);box-shadow:0 4px 16px rgba(200,16,46,.3)}
    .btn-out{background:transparent;border:2px solid var(--blue);color:var(--blue);border-radius:10px;padding:9px 20px;font-size:13px}
    .btn-out:hover{background:var(--blue);color:#fff}
    .chip{font-family:'Montserrat',sans-serif;font-weight:600;background:#fff;border:1.5px solid var(--border);border-radius:20px;padding:7px 16px;font-size:12px;cursor:pointer;transition:all .18s;color:var(--muted)}
    .chip.on{background:var(--blue);border-color:var(--blue);color:#fff}
    .chip:hover:not(.on){border-color:var(--blue);color:var(--blue)}
    .inp{background:#fff;border:1.5px solid var(--border);border-radius:10px;padding:10px 14px;color:var(--text);font-family:'Open Sans',sans-serif;font-size:14px;outline:none;transition:border .2s;width:100%}
    .inp:focus{border-color:var(--blue)}
    .inp.err{border-color:var(--red)}
    .badge{background:var(--red);color:#fff;border-radius:999px;padding:1px 8px;font-size:11px;font-weight:800;font-family:'Montserrat',sans-serif}
    .tag{border-radius:6px;padding:2px 9px;font-size:10px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;font-family:'Montserrat',sans-serif}
    .tag-r{background:#c8102e18;color:var(--red)}
    .tag-b{background:#1a3a6e18;color:var(--blue)}
    .tag-g{background:#0a7a3918;color:#0a7a39}
    .tag-o{background:#e8772218;color:#e87722}
    .side{position:fixed;top:0;right:0;width:390px;height:100vh;background:#fff;border-left:1px solid var(--border);z-index:200;transform:translateX(100%);transition:transform .3s cubic-bezier(.4,0,.2,1);display:flex;flex-direction:column;box-shadow:-4px 0 32px rgba(26,58,110,.12)}
    .side.open{transform:translateX(0)}
    .ovl{position:fixed;inset:0;background:#00000055;z-index:199;opacity:0;pointer-events:none;transition:opacity .3s}
    .ovl.show{opacity:1;pointer-events:all}
    .chat-w{position:fixed;bottom:24px;right:24px;z-index:300}
    .chat-p{position:absolute;bottom:72px;right:0;width:330px;background:#fff;border:1px solid var(--border);border-radius:20px;overflow:hidden;box-shadow:0 20px 60px rgba(26,58,110,.18);display:flex;flex-direction:column;height:420px}
    .bu{background:var(--blue);color:#fff;border-radius:14px 14px 2px 14px;padding:10px 14px;max-width:84%;font-size:13.5px;line-height:1.45}
    .bai{background:var(--off);color:var(--text);border-radius:14px 14px 14px 2px;padding:10px 14px;max-width:84%;font-size:13.5px;line-height:1.45}
    .notif{position:fixed;top:76px;right:24px;z-index:400;background:#fff;border:1.5px solid var(--border);border-radius:12px;padding:12px 18px;font-size:14px;font-weight:600;box-shadow:0 8px 32px rgba(26,58,110,.15);display:flex;align-items:center;gap:8px;font-family:'Montserrat',sans-serif}
    .star{color:#f5a623;font-size:13px}
    .modal-bg{position:fixed;inset:0;background:#00000077;z-index:500;display:flex;align-items:center;justify-content:center;padding:16px}
    .step-d{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Montserrat',sans-serif;font-weight:800;font-size:12px}
    .s-act{background:var(--blue);color:#fff}
    .s-done{background:#0a7a39;color:#fff}
    .s-pen{background:#e0e6f0;color:#aaa}
    @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
    @keyframes pop{0%,100%{transform:scale(1)}50%{transform:scale(1.15)}}
    @keyframes heartPop{0%{transform:scale(1)}40%{transform:scale(1.4)}100%{transform:scale(1)}}
    @keyframes spin{to{transform:rotate(360deg)}}
    @keyframes slideIn{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}}
    .fu{animation:fadeUp .4s ease forwards}
    .si{animation:slideIn .3s ease forwards}
    .hpop{animation:heartPop .4s ease}
    .popanim{animation:pop .3s ease}
    select.inp option{background:#fff}
  `;

  // ════════════════════════════════════════
  // SUCCESS VIEW
  // ════════════════════════════════════════
  if (view === "success" && currentOrder) return (
    <div style={{ fontFamily: "'Open Sans',sans-serif", background: "var(--off)", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <style>{CSS}</style>
      <div className="card fu" style={{ maxWidth: 520, width: "100%", padding: 40, textAlign: "center" }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#0a7a3918", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, margin: "0 auto 16px" }}>✅</div>
        <h2 style={{ fontSize: 24, marginBottom: 8, fontFamily: "'Montserrat',sans-serif" }}>¡Pedido confirmado!</h2>
        <p style={{ color: "var(--muted)", marginBottom: 24 }}>Orden: <span style={{ color: "var(--blue)", fontWeight: 800 }}>{currentOrder.id}</span></p>
        <div style={{ background: "var(--off)", borderRadius: 12, padding: 20, marginBottom: 20, textAlign: "left" }}>
          {currentOrder.items.map(i => (
            <div key={i.id + i.size} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid var(--border)", fontSize: 14 }}>
              <span>{i.fallbackImg} {i.name} {i.size} ×{i.qty}</span>
              <span style={{ color: "var(--blue)", fontWeight: 700 }}>{fp(i.price * i.qty)}</span>
            </div>
          ))}
          {discount > 0 && <div style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", fontSize: 13, color: "#0a7a39" }}><span>🎟️ Cupón {currentOrder.coupon}</span><span>-{fp(discount)}</span></div>}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", fontSize: 13, color: "var(--muted)" }}><span>Envío</span><span style={{ color: currentOrder.shipFinal === 0 ? "#0a7a39" : "inherit" }}>{currentOrder.shipFinal === 0 ? "Gratis 🎁" : fp(currentOrder.shipFinal)}</span></div>
          <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 10, fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: 20 }}>
            <span>Total</span><span style={{ color: "var(--blue)" }}>{fp(currentOrder.total)}</span>
          </div>
        </div>
        <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 6 }}>📦 {currentOrder.address}</p>
        <p style={{ fontSize: 13, color: "#aaa", marginBottom: 28 }}>📧 Confirmación enviada a {currentOrder.email}</p>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-out" style={{ flex: 1, padding: 12 }} onClick={() => setView("orders")}>Ver pedidos</button>
          <button className="btn btn-blue" style={{ flex: 2, padding: 12 }} onClick={() => { setView("shop"); setStep(1); }}>Seguir comprando →</button>
        </div>
      </div>
    </div>
  );

  // ════════════════════════════════════════
  // ORDERS VIEW
  // ════════════════════════════════════════
  if (view === "orders") {
    const myOrders = emailLookup ? orders.filter(o => o.email.toLowerCase() === emailLookup.toLowerCase()) : [];
    return (
      <div style={{ fontFamily: "'Open Sans',sans-serif", background: "var(--off)", minHeight: "100vh", padding: 24 }}>
        <style>{CSS}</style>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
            <button className="btn btn-out" style={{ padding: "8px 14px", fontSize: 13 }} onClick={() => setView("shop")}>← Volver</button>
            <h2 style={{ fontSize: 22 }}>Mis pedidos</h2>
          </div>
          <div className="card" style={{ padding: 24, marginBottom: 20 }}>
            <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 12 }}>Ingresá tu email para ver tus pedidos:</p>
            <div style={{ display: "flex", gap: 10 }}>
              <input className="inp" placeholder="tu@email.com" value={emailLookup} onChange={e => setEmailLookup(e.target.value)} style={{ flex: 1 }} />
              <button className="btn btn-blue" style={{ padding: "10px 20px" }} onClick={() => {}}>Buscar</button>
            </div>
          </div>
          {emailLookup && myOrders.length === 0 ? (
            <div className="card" style={{ padding: 40, textAlign: "center", color: "var(--muted)" }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>📭</div>
              <p>No encontramos pedidos para ese email.</p>
            </div>
          ) : myOrders.map(o => (
            <div key={o.id} className="card" style={{ padding: 22, marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <div>
                  <span style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: 15 }}>{o.id}</span>
                  <span className={`tag ${o.status.includes("Pago") ? "tag-g" : o.status.includes("camino") ? "tag-b" : "tag-r"}`} style={{ marginLeft: 10 }}>{o.status}</span>
                  <div style={{ fontSize: 12, color: "#aaa", marginTop: 4 }}>{o.date}</div>
                </div>
                <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: 18, color: "var(--blue)" }}>{fp(o.total)}</div>
              </div>
              <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: o.tracking ? 6 : 0 }}>📍 {o.address}</div>
              {o.tracking && <div style={{ fontSize: 13, color: "#0a7a39" }}>🚚 Tracking: {o.tracking}</div>}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ════════════════════════════════════════
  // PRODUCT DETAIL VIEW
  // ════════════════════════════════════════
  if (view === "product" && selProd) {
    const p = selProd;
    const inW = wishlist.some(i => i.id === p.id);
    const sz = selectedSize[p.id] || p.sizes[0];
    return (
      <div style={{ fontFamily: "'Open Sans',sans-serif", background: "var(--off)", minHeight: "100vh", padding: 24 }}>
        <style>{CSS}</style>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <button className="btn btn-out" style={{ padding: "8px 14px", fontSize: 13, marginBottom: 20 }} onClick={() => setView("shop")}>← Volver</button>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, marginBottom: 32 }}>
            <div className="card" style={{ padding: 40, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 280, gap: 12 }}>
              <ProdImg p={p} size={140} />
              {p.tag && <div className={`tag ${p.tag === "Oferta" ? "tag-r" : p.tag === "Nuevo" ? "tag-b" : "tag-g"}`}>{p.tag}</div>}
            </div>
            <div style={{ padding: "4px 0" }}>
              <div className="tag tag-b" style={{ display: "inline-block", marginBottom: 10 }}>Línea {p.line}</div>
              <h1 style={{ fontSize: 26, marginBottom: 8 }}>{p.name}</h1>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <div style={{ display: "flex", gap: 2 }}>{[1,2,3,4,5].map(s => <span key={s} className="star" style={{ color: p.rating >= s ? "#f5a623" : "#ddd" }}>★</span>)}</div>
                <span style={{ fontWeight: 700, fontSize: 14 }}>{p.rating}</span>
                <span style={{ color: "var(--muted)", fontSize: 13 }}>({p.reviews} reseñas)</span>
                <span style={{ color: "#0a7a39", fontSize: 13 }}>· {p.sold} vendidos</span>
              </div>
              <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.7, marginBottom: 18 }}>{p.desc}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <span style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 900, fontSize: 32, color: "var(--blue)" }}>{fp(p.price)}</span>
                {p.oldPrice && <span style={{ color: "#bbb", fontSize: 16, textDecoration: "line-through" }}>{fp(p.oldPrice)}</span>}
              </div>
              <div style={{ marginBottom: 18 }}>
                <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 10, color: "var(--muted)" }}>Presentación:</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {p.sizes.map(s => (
                    <button key={s} onClick={() => setSelectedSize(prev => ({ ...prev, [p.id]: s }))} style={{ padding: "7px 16px", borderRadius: 8, border: `2px solid ${sz === s ? "var(--blue)" : "var(--border)"}`, background: sz === s ? "var(--blue)" : "#fff", color: sz === s ? "#fff" : "var(--text)", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: 13, cursor: "pointer", transition: "all .18s" }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button className={`btn btn-blue${addedAnim === p.id ? " popanim" : ""}`} style={{ flex: 1, padding: 14, fontSize: 15 }} onClick={() => addCart(p, sz)}>
                  🛒 Agregar al carrito
                </button>
                <button onClick={() => toggleWish(p)} className={wishAnim === p.id ? "hpop" : ""} style={{ width: 48, height: 48, borderRadius: 10, background: inW ? "#c8102e18" : "#fff", border: `2px solid ${inW ? "var(--red)" : "var(--border)"}`, fontSize: 20, cursor: "pointer", transition: "all .2s", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {inW ? "❤️" : "🤍"}
                </button>
              </div>
              <div style={{ marginTop: 14, fontSize: 13, color: "var(--muted)" }}>
                🚚 Envío gratis en CABA · 💳 Mercado Pago cuotas · 🔄 Devolución 30 días
              </div>
            </div>
          </div>
        </div>
        {notif && <div className="notif si" style={{ borderColor: notif.type === "err" ? "var(--red)" : notif.type === "info" ? "var(--blue)" : "#0a7a39" }}>{notif.msg}</div>}
        <ChatWidget chatOpen={chatOpen} setChatOpen={setChatOpen} msgs={msgs} chatIn={chatIn} setChatIn={setChatIn} sendChat={sendChat} chatLoading={chatLoading} msgEnd={msgEnd} />
      </div>
    );
  }

  // ════════════════════════════════════════
  // CHECKOUT VIEW
  // ════════════════════════════════════════
  if (view === "checkout") return (
    <div style={{ fontFamily: "'Open Sans',sans-serif", background: "var(--off)", minHeight: "100vh", padding: 24 }}>
      <style>{CSS}</style>
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
          <button className="btn btn-out" style={{ padding: "8px 14px", fontSize: 13 }} onClick={() => setView("shop")}>← Volver</button>
          <h2 style={{ fontSize: 22 }}>Checkout seguro 🔒</h2>
        </div>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 28 }}>
          {["Datos", "Envío", "Pago"].map((l, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", flex: i < 2 ? 1 : "auto" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div className={`step-d ${step > i + 1 ? "s-done" : step === i + 1 ? "s-act" : "s-pen"}`}>{step > i + 1 ? "✓" : i + 1}</div>
                <span style={{ fontSize: 13, fontWeight: 600, color: step === i + 1 ? "var(--blue)" : step > i + 1 ? "#0a7a39" : "#aaa" }}>{l}</span>
              </div>
              {i < 2 && <div style={{ flex: 1, height: 2, background: step > i + 1 ? "#0a7a39" : "var(--border)", margin: "0 10px", transition: "background .3s" }} />}
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20, alignItems: "start" }}>
          <div className="card" style={{ padding: 28 }}>
            {step === 1 && <div className="fu">
              <h3 style={{ fontSize: 17, marginBottom: 20 }}>Tus datos personales</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[["nombre", "Nombre completo", "text", "1/-1"], ["email", "Email", "email", "auto"], ["tel", "Teléfono", "tel", "auto"]].map(([k, l, t, gc]) => (
                  <div key={k} style={{ gridColumn: gc }}>
                    <label style={{ fontSize: 12, color: "var(--muted)", display: "block", marginBottom: 5, fontWeight: 600 }}>{l}</label>
                    <input className={`inp${errs[k] ? " err" : ""}`} type={t} value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} placeholder={l} />
                    {errs[k] && <p style={{ color: "var(--red)", fontSize: 11, marginTop: 3 }}>{errs[k]}</p>}
                  </div>
                ))}
              </div>
              <button className="btn btn-blue" style={{ marginTop: 20, width: "100%", padding: 13 }} onClick={() => { const e = {}; if (!form.nombre.trim()) e.nombre = "Requerido"; if (!form.email.includes("@")) e.email = "Email inválido"; if (!form.tel.trim()) e.tel = "Requerido"; setErrs(e); if (!Object.keys(e).length) setStep(2); }}>Continuar →</button>
            </div>}
            {step === 2 && <div className="fu">
              <h3 style={{ fontSize: 17, marginBottom: 20 }}>Dirección de envío</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[["calle", "Calle", "1/-1"], ["numero", "Número", "auto"], ["piso", "Piso/Depto", "auto"], ["ciudad", "Ciudad", "auto"], ["cp", "Código Postal", "auto"]].map(([k, l, gc]) => (
                  <div key={k} style={{ gridColumn: gc }}>
                    <label style={{ fontSize: 12, color: "var(--muted)", display: "block", marginBottom: 5, fontWeight: 600 }}>{l}</label>
                    <input className={`inp${errs[k] ? " err" : ""}`} value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} placeholder={l} />
                    {errs[k] && <p style={{ color: "var(--red)", fontSize: 11, marginTop: 3 }}>{errs[k]}</p>}
                  </div>
                ))}
                <div style={{ gridColumn: "1/-1" }}>
                  <label style={{ fontSize: 12, color: "var(--muted)", display: "block", marginBottom: 5, fontWeight: 600 }}>Provincia</label>
                  <select className="inp" value={form.provincia} onChange={e => setForm(f => ({ ...f, provincia: e.target.value }))}>
                    {PROVINCES.map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div style={{ gridColumn: "1/-1" }}>
                  <label style={{ fontSize: 12, color: "var(--muted)", display: "block", marginBottom: 5, fontWeight: 600 }}>Notas para el envío</label>
                  <input className="inp" value={form.notas} onChange={e => setForm(f => ({ ...f, notas: e.target.value }))} placeholder="Ej: portero, timbre..." />
                </div>
              </div>
              <div style={{ marginTop: 16, padding: "12px 16px", background: "var(--off)", borderRadius: 10, border: "1px solid var(--border)", fontSize: 14, display: "flex", justifyContent: "space-between" }}>
                <span>🚚 Envío a {form.provincia}</span>
                <span style={{ fontWeight: 700, color: shipFinal === 0 ? "#0a7a39" : "var(--blue)" }}>{shipFinal === 0 ? "¡GRATIS! 🎁" : fp(shipFinal)}</span>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                <button className="btn btn-out" style={{ flex: 1, padding: 12 }} onClick={() => setStep(1)}>← Atrás</button>
                <button className="btn btn-blue" style={{ flex: 2, padding: 12 }} onClick={() => { const e = {}; if (!form.calle.trim()) e.calle = "Requerido"; if (!form.ciudad.trim()) e.ciudad = "Requerido"; if (!form.cp.trim()) e.cp = "Requerido"; setErrs(e); if (!Object.keys(e).length) setStep(3); }}>Continuar →</button>
              </div>
            </div>}
            {step === 3 && <div className="fu">
              <h3 style={{ fontSize: 17, marginBottom: 6 }}>Método de pago</h3>
              <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 18 }}>Procesado de forma segura por Mercado Pago 🔒</p>
              <div style={{ marginBottom: 20, padding: 16, background: "var(--off)", borderRadius: 12, border: "1px solid var(--border)" }}>
                <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 10 }}>🎟️ ¿Tenés un cupón?</p>
                <div style={{ display: "flex", gap: 8 }}>
                  <input className="inp" style={{ flex: 1, fontSize: 13 }} placeholder="TERSI10 · PINTURA20 · ENVIOGRATIS" value={coupon} onChange={e => setCoupon(e.target.value.toUpperCase())} onKeyDown={e => e.key === "Enter" && applyCoupon()} />
                  <button className="btn btn-out" style={{ padding: "10px 16px", fontSize: 13 }} onClick={applyCoupon}>Aplicar</button>
                </div>
                {applied && <div style={{ marginTop: 8, fontSize: 13, color: "#0a7a39", fontWeight: 600 }}>✅ {applied.label} aplicado!</div>}
              </div>
              <div style={{ background: "#e8f4fd", borderRadius: 12, padding: 20, marginBottom: 20, border: "1px solid #b3d4f0" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 42, height: 42, background: "#009ee3", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>💳</div>
                  <div>
                    <div style={{ fontWeight: 700, fontFamily: "'Montserrat',sans-serif" }}>Mercado Pago</div>
                    <div style={{ fontSize: 12, color: "var(--muted)" }}>Tarjeta · Efectivo · CVU · Cuotas sin interés</div>
                  </div>
                  <div className="tag tag-g" style={{ marginLeft: "auto" }}>Seguro</div>
                </div>
                <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>✓ Visa, Mastercard, Amex<br />✓ Rapipago, Pago Fácil<br />✓ Transferencia / CVU<br />✓ Hasta 12 cuotas sin interés</div>
              </div>
              {paying ? (
                <div style={{ textAlign: "center", padding: 24 }}>
                  <div style={{ width: 40, height: 40, border: "3px solid #b3d4f0", borderTop: "3px solid var(--blue)", borderRadius: "50%", margin: "0 auto 12px", animation: "spin 1s linear infinite" }} />
                  <p style={{ color: "var(--muted)", fontSize: 14 }}>Procesando pago...</p>
                </div>
              ) : (
                <div style={{ display: "flex", gap: 10 }}>
                  <button className="btn btn-out" style={{ flex: 1, padding: 12 }} onClick={() => setStep(2)}>← Atrás</button>
                  <button className="btn btn-blue" style={{ flex: 2, padding: 13, fontSize: 14 }} onClick={handlePay}>Pagar {fp(total)} →</button>
                </div>
              )}
            </div>}
          </div>
          <div className="card" style={{ padding: 20, position: "sticky", top: 20 }}>
            <h3 style={{ fontSize: 15, marginBottom: 14 }}>Tu pedido</h3>
            {cart.map(i => (
              <div key={i.id + i.size} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderBottom: "1px solid var(--off)" }}>
                <span style={{ fontSize: 20 }}>{i.fallbackImg}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{i.name}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)" }}>{i.size} ×{i.qty}</div>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: "var(--blue)" }}>{fp(i.price * i.qty)}</span>
              </div>
            ))}
            <div style={{ paddingTop: 12, fontSize: 13 }}>
              <div style={{ display: "flex", justifyContent: "space-between", color: "var(--muted)", marginBottom: 5 }}><span>Subtotal</span><span>{fp(subtotal)}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "var(--muted)", marginBottom: 5 }}><span>Envío</span><span style={{ color: shipFinal === 0 ? "#0a7a39" : "inherit" }}>{shipFinal === 0 ? "Gratis" : fp(shipFinal)}</span></div>
              {discount > 0 && <div style={{ display: "flex", justifyContent: "space-between", color: "#0a7a39", marginBottom: 5 }}><span>Descuento</span><span>-{fp(discount)}</span></div>}
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: 19, paddingTop: 8, borderTop: "1px solid var(--border)" }}>
                <span>Total</span><span style={{ color: "var(--blue)" }}>{fp(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // ════════════════════════════════════════
  // SHOP VIEW (PRINCIPAL)
  // ════════════════════════════════════════
  return (
    <div style={{ fontFamily: "'Open Sans',sans-serif", background: "var(--off)", minHeight: "100vh", color: "var(--text)" }}>
      <style>{CSS}</style>

      {/* NOTIF */}
      {notif && <div className="notif si" style={{ borderColor: notif.type === "err" ? "var(--red)" : notif.type === "info" ? "var(--blue)" : "#0a7a39" }}>{notif.msg}</div>}

      {/* OFERTA POPUP */}
      {showOffer && (
        <div className="modal-bg" onClick={() => setShowOffer(false)}>
          <div className="card fu" style={{ maxWidth: 400, padding: 36, textAlign: "center" }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 52, marginBottom: 12 }}>🎨</div>
            <h2 style={{ fontSize: 22, marginBottom: 8 }}>¡Bienvenido a TersiStore!</h2>
            <p style={{ color: "var(--muted)", marginBottom: 16 }}>Distribuidora oficial de pinturas <strong>Tersuave</strong> en Argentina</p>
            <div style={{ background: "var(--blue)", color: "#fff", borderRadius: 12, padding: "14px 24px", fontSize: 22, fontFamily: "'Montserrat',sans-serif", fontWeight: 900, letterSpacing: 4, marginBottom: 8 }}>TERSI10</div>
            <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 20 }}>10% OFF en tu primera compra. Ingresalo en el checkout.</p>
            <button className="btn btn-blue" style={{ width: "100%", padding: 13, fontSize: 15 }} onClick={() => setShowOffer(false)}>¡Aprovechar oferta!</button>
          </div>
        </div>
      )}

      {/* HEADER */}
      <header style={{ background: "var(--blue)", padding: "0 28px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50, boxShadow: "0 2px 20px rgba(26,58,110,.3)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => setView("shop")}>
          <div style={{ width: 36, height: 36, background: "var(--red)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🎨</div>
          <div>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 900, fontSize: 20, color: "#fff", lineHeight: 1 }}>TersiStore</div>
            <div style={{ fontSize: 10, color: "#ffffff99", letterSpacing: 1 }}>DISTRIBUIDORA TERSUAVE</div>
          </div>
        </div>
        <input className="inp" style={{ width: 220, fontSize: 13, padding: "8px 14px", background: "rgba(255,255,255,.15)", border: "1px solid rgba(255,255,255,.3)", color: "#fff" }} placeholder="🔍 Buscar productos..." value={search} onChange={e => setSearch(e.target.value)} />
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button style={{ background: "rgba(255,255,255,.15)", border: "1px solid rgba(255,255,255,.3)", color: "#fff", borderRadius: 8, padding: "7px 12px", fontSize: 12, cursor: "pointer", fontFamily: "'Montserrat',sans-serif", fontWeight: 600 }} onClick={() => setView("orders")}>📦 Pedidos</button>
          <button style={{ background: "rgba(255,255,255,.15)", border: "1px solid rgba(255,255,255,.3)", color: "#fff", borderRadius: 8, padding: "7px 12px", fontSize: 12, cursor: "pointer", fontFamily: "'Montserrat',sans-serif", fontWeight: 600, position: "relative" }} onClick={() => notify("Favoritos: " + (wishlist.map(w => w.name).join(", ") || "Vacío"), "info")}>
            ❤️ {wishlist.length > 0 && <span className="badge" style={{ position: "absolute", top: -6, right: -6, fontSize: 9 }}>{wishlist.length}</span>}
          </button>
          <button style={{ background: "var(--red)", border: "none", color: "#fff", borderRadius: 8, padding: "8px 18px", fontSize: 13, cursor: "pointer", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }} onClick={() => setCartOpen(true)}>
            🛒 {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </button>
        </div>
      </header>

      {/* BANNER HERO */}
      <div style={{ background: "linear-gradient(135deg, var(--blue) 0%, var(--blue2) 60%, #0a1a40 100%)", padding: "44px 28px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 300, height: "100%", background: "linear-gradient(135deg, transparent, rgba(200,16,46,.15))", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -20, left: -20, width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,.03)", pointerEvents: "none" }} />
        <p style={{ color: "rgba(255,255,255,.7)", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: 4, textTransform: "uppercase", marginBottom: 10 }}>🇦🇷 Distribuidora oficial · Jujuy</p>
        <h1 style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "clamp(28px,5vw,52px)", fontWeight: 900, lineHeight: 1.05, marginBottom: 12, letterSpacing: "-1px", color: "#fff" }}>
          Pinturas <span style={{ color: "#f5a623" }}>Tersuave</span><br />al mejor precio
        </h1>
        <p style={{ color: "rgba(255,255,255,.75)", fontSize: 15, maxWidth: 480, margin: "0 auto 24px" }}>
          💳 Mercado Pago · 🚚 Envío a todo el país · 🔄 30 días devolución · 🤖 Asesoramiento IA
        </p>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
          {CATS.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)} style={{ padding: "7px 16px", borderRadius: 20, border: `1.5px solid ${cat === c.id ? "#f5a623" : "rgba(255,255,255,.3)"}`, background: cat === c.id ? "#f5a623" : "rgba(255,255,255,.1)", color: cat === c.id ? "#1a1a2e" : "#fff", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: 12, cursor: "pointer", transition: "all .18s" }}>
              {c.icon} {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* SORT + COUNT */}
      <div style={{ padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", borderBottom: "1px solid var(--border)" }}>
        <p style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600 }}>{filtered.length} producto{filtered.length !== 1 ? "s" : ""} encontrados</p>
        <div style={{ display: "flex", gap: 6 }}>
          {[["featured", "Destacados"], ["price_asc", "Menor precio"], ["price_desc", "Mayor precio"], ["rating", "Mejor rating"], ["sold", "Más vendidos"]].map(([v, l]) => (
            <button key={v} className={`chip${sort === v ? " on" : ""}`} style={{ fontSize: 11, padding: "5px 11px" }} onClick={() => setSort(v)}>{l}</button>
          ))}
        </div>
      </div>

      {/* WISHLIST BANNER */}
      {wishlist.length > 0 && (
        <div style={{ padding: "10px 28px", background: "#fff4f4", borderBottom: "1px solid #ffd6d6" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontSize: 13 }}>❤️ <strong>{wishlist.length}</strong> en favoritos:</span>
            {wishlist.slice(0, 3).map(w => (
              <button key={w.id} className="chip" style={{ fontSize: 11, padding: "3px 10px" }} onClick={() => { setSelProd(w); setView("product"); }}>
                {w.fallbackImg} {w.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* PRODUCTS GRID */}
      <section style={{ padding: "24px 28px 80px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(210px,1fr))", gap: 18 }}>
          {filtered.map(p => {
            const inW = wishlist.some(i => i.id === p.id);
            const sz = selectedSize[p.id] || p.sizes[0];
            return (
              <div key={p.id} className="card" style={{ padding: 0, overflow: "hidden" }}>
                {/* Top color bar */}
                <div style={{ height: 4, background: p.color }} />
                <div style={{ padding: 18 }}>
                  {/* Tags row */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <div className="tag tag-b" style={{ fontSize: 9 }}>Línea {p.line}</div>
                    <div style={{ display: "flex", gap: 6 }}>
                      {p.tag && <div className={`tag ${p.tag === "Oferta" ? "tag-r" : p.tag === "Nuevo" ? "tag-b" : p.tag === "Tendencia" ? "tag-o" : "tag-g"}`}>{p.tag}</div>}
                      <button onClick={() => toggleWish(p)} className={wishAnim === p.id ? "hpop" : ""} style={{ background: "none", border: "none", fontSize: 16, cursor: "pointer", lineHeight: 1 }}>{inW ? "❤️" : "🤍"}</button>
                    </div>
                  </div>
                  {/* Product image */}
                  <div style={{ display: "flex", justifyContent: "center", marginBottom: 12, height: 80, alignItems: "center", cursor: "pointer" }} onClick={() => { setSelProd(p); setView("product"); }}>
                    <ProdImg p={p} size={72} />
                  </div>
                  {/* Name */}
                  <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: 13, marginBottom: 4, cursor: "pointer", lineHeight: 1.3 }} onClick={() => { setSelProd(p); setView("product"); }}>{p.name}</div>
                  <div style={{ color: "var(--muted)", fontSize: 11, marginBottom: 8, lineHeight: 1.4 }}>{p.desc.substring(0, 55)}...</div>
                  {/* Rating */}
                  <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 10 }}>
                    <div style={{ display: "flex" }}>{[1,2,3,4,5].map(s => <span key={s} style={{ color: p.rating >= s ? "#f5a623" : "#ddd", fontSize: 11 }}>★</span>)}</div>
                    <span style={{ fontSize: 11, fontWeight: 600 }}>{p.rating}</span>
                    <span style={{ fontSize: 10, color: "var(--muted)" }}>({p.reviews})</span>
                    {p.stock <= 5 && <span style={{ marginLeft: "auto", fontSize: 10, color: "var(--red)", fontWeight: 600 }}>⚠️ {p.stock} uds</span>}
                  </div>
                  {/* Size selector */}
                  <div style={{ display: "flex", gap: 4, marginBottom: 12, flexWrap: "wrap" }}>
                    {p.sizes.map(s => (
                      <button key={s} onClick={() => setSelectedSize(prev => ({ ...prev, [p.id]: s }))} style={{ padding: "3px 8px", borderRadius: 6, border: `1.5px solid ${sz === s ? "var(--blue)" : "var(--border)"}`, background: sz === s ? "var(--blue)" : "#fff", color: sz === s ? "#fff" : "var(--muted)", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: 10, cursor: "pointer", transition: "all .15s" }}>
                        {s}
                      </button>
                    ))}
                  </div>
                  {/* Price + add */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ color: "var(--blue)", fontFamily: "'Montserrat',sans-serif", fontWeight: 900, fontSize: 18 }}>{fp(p.price)}</div>
                      {p.oldPrice && <div style={{ color: "#bbb", fontSize: 11, textDecoration: "line-through" }}>{fp(p.oldPrice)}</div>}
                    </div>
                    <button className={`btn btn-blue${addedAnim === p.id ? " popanim" : ""}`} style={{ padding: "8px 14px", fontSize: 12 }} onClick={() => addCart(p, sz)}>
                      {addedAnim === p.id ? "✓" : "+ Carrito"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CART SIDEBAR */}
      <div className={`ovl${cartOpen ? " show" : ""}`} onClick={() => setCartOpen(false)} />
      <div className={`side${cartOpen ? " open" : ""}`}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", background: "var(--blue)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: 17, color: "#fff" }}>Carrito {cartCount > 0 && <span className="badge">{cartCount}</span>}</span>
          <button onClick={() => setCartOpen(false)} style={{ background: "none", border: "none", color: "rgba(255,255,255,.7)", fontSize: 20, cursor: "pointer" }}>✕</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "12px 20px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", color: "var(--muted)", padding: "50px 0" }}>
              <div style={{ fontSize: 44, marginBottom: 8 }}>🛒</div>
              <p style={{ fontSize: 14 }}>Tu carrito está vacío</p>
              <p style={{ fontSize: 12, marginTop: 6 }}>¡Agregá productos Tersuave!</p>
            </div>
          ) : cart.map(item => (
            <div key={item.id + item.size} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 0", borderBottom: "1px solid var(--off)" }}>
              <div style={{ fontSize: 26 }}>{item.fallbackImg}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{item.name}</div>
                <div style={{ fontSize: 11, color: "var(--muted)" }}>{item.size}</div>
                <div style={{ color: "var(--blue)", fontWeight: 700, fontSize: 13 }}>{fp(item.price)}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <button onClick={() => updQty(item.id + item.size, -1)} style={{ background: "var(--off)", border: "1px solid var(--border)", color: "var(--text)", width: 24, height: 24, borderRadius: 6, cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center" }}>−</button>
                <span style={{ fontWeight: 700, fontSize: 13, minWidth: 16, textAlign: "center" }}>{item.qty}</span>
                <button onClick={() => updQty(item.id + item.size, 1)} style={{ background: "var(--off)", border: "1px solid var(--border)", color: "var(--text)", width: 24, height: 24, borderRadius: 6, cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
              </div>
              <button onClick={() => removeCart(item.id + item.size)} style={{ background: "none", border: "none", color: "#ccc", cursor: "pointer", fontSize: 15 }}>✕</button>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div style={{ padding: "16px 20px", borderTop: "1px solid var(--border)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 14, color: "var(--muted)" }}><span>Subtotal</span><span>{fp(subtotal)}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14, fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: 19 }}>
              <span>Total</span><span style={{ color: "var(--blue)" }}>{fp(subtotal)}</span>
            </div>
            <button className="btn btn-blue" style={{ width: "100%", padding: 13, fontSize: 14 }} onClick={() => { setCartOpen(false); setView("checkout"); }}>
              Finalizar compra →
            </button>
          </div>
        )}
      </div>

      {/* CHAT */}
      <ChatWidget chatOpen={chatOpen} setChatOpen={setChatOpen} msgs={msgs} chatIn={chatIn} setChatIn={setChatIn} sendChat={sendChat} chatLoading={chatLoading} msgEnd={msgEnd} />
    </div>
  );
}

function ChatWidget({ chatOpen, setChatOpen, msgs, chatIn, setChatIn, sendChat, chatLoading, msgEnd }) {
  return (
    <div className="chat-w">
      {chatOpen && (
        <div className="chat-p">
          <div style={{ padding: "12px 14px", background: "var(--blue)", display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <div style={{ width: 30, height: 30, background: "rgba(255,255,255,.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>🤖</div>
            <div>
              <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: 13, color: "#fff" }}>Asesor TersiStore</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,.7)" }}>● En línea · Experto Tersuave</div>
            </div>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: 12, display: "flex", flexDirection: "column", gap: 8 }}>
            {msgs.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.r === "user" ? "flex-end" : "flex-start" }}>
                <div className={m.r === "user" ? "bu" : "bai"}>{m.t}</div>
              </div>
            ))}
            {chatLoading && <div style={{ display: "flex" }}><div className="bai" style={{ color: "#aaa" }}>Escribiendo...</div></div>}
            <div ref={msgEnd} />
          </div>
          <div style={{ padding: "8px 10px", borderTop: "1px solid var(--border)", display: "flex", gap: 8, flexShrink: 0 }}>
            <input value={chatIn} onChange={e => setChatIn(e.target.value)} onKeyDown={e => e.key === "Enter" && sendChat()} placeholder="Preguntá sobre pinturas..." className="inp" style={{ fontSize: 13, padding: "8px 11px" }} />
            <button className="btn btn-blue" style={{ padding: "8px 12px", fontSize: 13 }} onClick={sendChat}>→</button>
          </div>
        </div>
      )}
      <button onClick={() => setChatOpen(o => !o)} style={{ width: 52, height: 52, borderRadius: "50%", background: "var(--blue)", border: "3px solid var(--red)", fontSize: 22, cursor: "pointer", boxShadow: "0 6px 24px rgba(26,58,110,.4)", display: "flex", alignItems: "center", justifyContent: "center", marginLeft: "auto" }}>
        {chatOpen ? "✕" : "💬"}
      </button>
    </div>
  );
}
