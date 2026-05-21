// VESPER FIELDCRAFT — M1 Cranial Mesh System
// Deadpan-serious satirical PDP. Brand vibe swap via Tweaks.

const { useState, useEffect, useMemo, useRef } = React;

// ────────────────────────────────────────────────────────────────
// DATA
// ────────────────────────────────────────────────────────────────
const COLORWAYS = [
  { id: "ash",   name: "Talus Ash",      hex: "#9a958a", code: "M1-TA",  sub: "warm pewter" },
  { id: "moss",  name: "Cirque Moss",    hex: "#4a5a3e", code: "M1-CM",  sub: "saturated olive" },
  { id: "rust",  name: "Larch Rust",     hex: "#b04f1f", code: "M1-LR",  sub: "oxidized copper" },
  { id: "ink",   name: "Obsidian",       hex: "#1a1b17", code: "M1-OB",  sub: "near black" },
];

const SIZES = [
  { id: "xs", label: "XS",  inseam: "52–55cm", stock: true  },
  { id: "s",  label: "S",   inseam: "55–58cm", stock: true  },
  { id: "m",  label: "M",   inseam: "58–61cm", stock: true  },
  { id: "l",  label: "L",   inseam: "61–64cm", stock: true  },
  { id: "xl", label: "XL",  inseam: "64–67cm", stock: false },
];

const FEATURES = [
  { ix: "01", title: "Aerospace-grade Ti-mesh canopy",
    body: "Cold-drawn titanium filament woven at 184 threads/cm². Indistinguishable from air at conversational distance.",
    tag: "Spec — Ti–6Al–4V" },
  { ix: "02", title: "Pheromone-occluding nano-coat",
    body: "Plasma-deposited ceramic film masks the wearer's CO₂ and lactic-acid signature for up to 11 hours.",
    tag: "Spec — Plasma vapor" },
  { ix: "03", title: "HEPA H13 respiration valve",
    body: "Inhalation routed through a one-way 99.97% filter rated for pollen, ash, midges, and spore-bearing fungi.",
    tag: "Spec — H13, 99.97%" },
  { ix: "04", title: "Acoustic emitter array",
    body: "Six ultrasonic transducers detune mosquito wingbeat at 17–21 kHz. Imperceptible to mammals over 18 months.",
    tag: "Spec — 17–21 kHz" },
  { ix: "05", title: "Bluetooth 5.3 pest telemetry",
    body: "Integrated lidar identifies 412 species of biting arthropod. Logs to the companion app at 2 Hz.",
    tag: "Spec — 5.3 LE" },
  { ix: "06", title: "Hand-loomed in the Aosta Valley",
    body: "Each canopy is finished by one of seven cloistered weavers at the Monastero di San Beda, est. 1184.",
    tag: "Origin — Italy, IT" },
  { ix: "07", title: "Carbon-fibre jaw armature",
    body: "Unidirectional 3K weave holds the canopy 22mm clear of the philtrum. Tested to 88 N occlusal load.",
    tag: "Spec — 3K UD CF" },
  { ix: "08", title: "Magnetic quick-doff for sneezing",
    body: "Twelve neodymium nodes part the canopy in 240ms and re-seat without realignment. Verified at NASA Glenn (µg).",
    tag: "Spec — 12× N52" },
  { ix: "09", title: "Selectively bee-permissive lattice",
    body: "Aperture geometry permits Apis mellifera passage by default. Wasp/hornet exclusion remains active.",
    tag: "Mode — Apian–safe" },
  { ix: "10", title: "Threat-class triage (M.A.I. v3)",
    body: "Onboard classifier ranks proximate threats Low / Pursuant / Engaged and primes the emitter array accordingly.",
    tag: "AI — M.A.I. v3" },
  { ix: "11", title: "Lifetime heirloom registry",
    body: "Each unit carries a hallmark and registry number. Free re-meshing for the original purchaser and two descendants.",
    tag: "Program — Heirloom" },
  { ix: "12", title: "Compatible with corrective lenses",
    body: "Internal frame clears prescriptions to ±8.00 D. Anti-fog coating rated to 0°C dew-point delta.",
    tag: "Fit — to ±8.00 D" },
];

const ANATOMY = [
  { n: "01", nm: "Outer canopy",        desc: "Titanium 184-thread mesh, nano-coated.",                     tag: "Ti–6Al–4V" },
  { n: "02", nm: "Acoustic perimeter",  desc: "Six ultrasonic transducers, 17–21 kHz active.",              tag: "6× Tx" },
  { n: "03", nm: "Respiration valve",   desc: "HEPA H13 cartridge, field-swappable in 90 seconds.",         tag: "H13" },
  { n: "04", nm: "Jaw armature",        desc: "Carbon-fibre under-skeleton, 22mm canopy stand-off.",        tag: "3K UD CF" },
  { n: "05", nm: "Magnetic seam",       desc: "Twelve N52 neodymium nodes for quick-doff & re-seat.",       tag: "12× N52" },
  { n: "06", nm: "Telemetry hub",       desc: "Bluetooth 5.3 LE, USB-C, 38-hour battery.",                  tag: "BT 5.3" },
  { n: "07", nm: "Apian aperture",      desc: "Selective lattice permitting honey-bee passage.",             tag: "5.4mm" },
  { n: "08", nm: "Registry hallmark",   desc: "Etched serial, owner number, monastic loom signature.",      tag: "Engraved" },
];

const COMPARE = [
  { row: "Mesh material",          ours: "Titanium Ti–6Al–4V",  a: "Polyester knit",     b: "Nylon",            c: "Cotton voile" },
  { row: "Thread density",         ours: "184 / cm²",            a: "62 / cm²",            b: "48 / cm²",         c: "24 / cm²" },
  { row: "Pheromone occlusion",    ours: "11h, plasma ceramic",  a: "None",                b: "None",             c: "None" },
  { row: "Acoustic deterrence",    ours: "17–21 kHz, 6× Tx",     a: "—",                   b: "—",                c: "—" },
  { row: "HEPA respiration",       ours: "H13, 99.97%",          a: "—",                   b: "—",                c: "—" },
  { row: "Bee-permissive mode",    ours: "Yes",                  a: "No",                  b: "No",               c: "No" },
  { row: "Lifetime re-meshing",    ours: "Heirloom program",     a: "30 days",             b: "1 year",           c: "Final sale" },
  { row: "Origin",                 ours: "Aosta Valley, IT",     a: "Foshan, CN",          b: "Hanoi, VN",        c: "—" },
  { row: "Price",                  ours: "$1,200",               a: "$28",                 b: "$14",              c: "$6" },
];

const REVIEWS = [
  { stars: 5, ttl: "Survived three weeks in Boundary Waters.",
    body: "I was the only one in camp without bites. The unit's emitter handled black flies without complaint. The mesh has not pilled. Worth it.",
    by: "Henrik J. — Duluth, MN", v: true, badge: "Verified field test" },
  { stars: 5, ttl: "I wear it on my commute.",
    body: "The Obsidian colorway reads as a beekeeping hat from a distance and a cycling accessory up close. People stop me on the train.",
    by: "Marisol O. — Brooklyn, NY", v: true, badge: "Verified owner" },
  { stars: 5, ttl: "The bees genuinely walk in and out.",
    body: "I keep apiaries on the Olympic Peninsula. The aperture works exactly as described. Hornets cannot follow them in. Remarkable.",
    by: "Dr. P. Ellingsen — Sequim, WA", v: true, badge: "Apiarist, 22 yrs" },
  { stars: 5, ttl: "Took it to the Atacama for tinamou survey.",
    body: "The canopy held against high UV and abrasive dust. The HEPA cartridge tinted faintly red and was changed without issue at camp.",
    by: "M. Larrea — Antofagasta, CL", v: true, badge: "Field ornithologist" },
  { stars: 4, ttl: "The companion app counts your near-misses.",
    body: "Last Sunday in the Catskills my unit logged 412 successful exclusions in four hours. The graph is genuinely soothing.",
    by: "B. Whitcomb — Hudson, NY", v: true, badge: "Verified owner" },
  { stars: 5, ttl: "My father's M1 still reads in the registry.",
    body: "I sent my father's 2019 unit in for re-meshing under the heirloom program. It returned with his original hallmark intact and a new H13 cartridge.",
    by: "S. Tagaq-Murray — Iqaluit, NU", v: true, badge: "Second-generation owner" },
];

const ANNCS = [
  "Free carbon-neutral freight on registered units",
  "Lot 014 — released 04 of 22 — Aosta Valley, IT",
  "Heirloom Program: lifetime re-meshing for the original purchaser",
  "Companion app — VESPER OS v3.2 — iOS & Android",
];

const ADDONS = [
  { id: "h13",    nm: "H13 Cartridge — 6-pack",     pr: 84,  sub: "Field-swappable, sealed" },
  { id: "case",   nm: "Pelican-spec Travel Case",   pr: 188, sub: "Crushable to 2,400 kg" },
  { id: "loom",   nm: "Loom Service (recurring)",   pr: 0,   sub: "Annual, no charge — registered owners" },
];

const VIBES = {
  outdoor: { label: "Outdoor — Default",  brand: "VESPER FIELDCRAFT", tag: "Field-tested personal mesh systems" },
  tactical:{ label: "Tactical",           brand: "VESPER FIELDCRAFT", tag: "Personal aerial threat mitigation" },
  luxury:  { label: "Luxury",             brand: "Vesper",            tag: "Couture mesh for the considered face" },
  scifi:   { label: "Sci-fi",             brand: "VESPER//OS",        tag: "Cranial perimeter system — M1" },
};

// ────────────────────────────────────────────────────────────────
// SMALL HELPERS
// ────────────────────────────────────────────────────────────────
const fmtUsd = (n) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
const Stars = ({ n=5 }) => <span className="stars">{"★".repeat(n)}{"☆".repeat(5-n)}</span>;

// ────────────────────────────────────────────────────────────────
// COMPONENTS
// ────────────────────────────────────────────────────────────────
function Announcement(){
  const [i,setI] = useState(0);
  useEffect(()=>{ const t=setInterval(()=>setI(x=>(x+1)%ANNCS.length), 4200); return ()=>clearInterval(t); },[]);
  return (
    <div className="annc">
      <span>VESPER LOT 014 / 22</span>
      <span style={{flex:1,textAlign:"center"}}>{ANNCS[i]}</span>
      <span className="num">EST. 2018</span>
    </div>
  );
}

function Nav({ brand, onOpenCart, cartCount }){
  return (
    <header className="nav">
      <div className="links">
        <a>Shop</a>
        <a>Field Notes</a>
        <a>Heirloom Program</a>
        <a>Loom Service</a>
      </div>
      <div className="brand">{brand}</div>
      <div className="right">
        <a>Sign in</a>
        <a>Registry</a>
        <button onClick={onOpenCart} className="cartbtn" style={{background:"transparent",border:0,padding:0}}>
          Bag <span className="mono num">[{cartCount}]</span>
        </button>
      </div>
    </header>
  );
}

function HeroStage({ color, view, onView }){
  const views = [
    { k:"f", lbl:"Front — three-quarter",  img:"media/hero-front.png" },
    { k:"s", lbl:"Profile — left",         img:"media/hero-profile.png" },
    { k:"t", lbl:"Top-down — canopy",      img:"media/hero-topdown.png" },
    { k:"d", lbl:"Detail — magnetic seam", img:"media/hero-detail.png" },
  ];
  const active = views.find(v=>v.k===view) || views[0];
  return (
    <div>
      <div className="stage">
        <img src={active.img} alt={active.lbl}
             style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
        {/* Subtle color-wash tied to colorway */}
        <div style={{position:"absolute",inset:0,background:`linear-gradient(180deg, transparent 60%, color-mix(in oklab, ${color.hex} 22%, transparent))`,mixBlendMode:"multiply",pointerEvents:"none"}}/>
        <div className="label" style={{color:"rgba(255,255,255,.72)",mixBlendMode:"difference"}}>
          VES&middot;M1&middot;{color.code} / FIG.{views.indexOf(active)+1}
        </div>
        <div className="label right" style={{color:"rgba(255,255,255,.72)",mixBlendMode:"difference"}}>
          f/8 — 1/250 — ISO 200
        </div>
        <div className="label bot" style={{color:"rgba(255,255,255,.72)",mixBlendMode:"difference"}}>
          SCALE 1:1 — APPROX 280 G
        </div>
        <div className="label right bot" style={{color:"var(--accent)"}}>● REC</div>
      </div>
      <div className="thumbs">
        {views.map(v=>(
          <button key={v.k} className={"thumb"+(v.k===view?" active":"")} onClick={()=>onView(v.k)}
                  style={{background:"transparent",border:".5px solid var(--line)",padding:0,overflow:"hidden"}}>
            <img src={v.img} alt={v.lbl}
                 style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}}/>
            <div className="mono" style={{color:"rgba(255,255,255,.85)",mixBlendMode:"difference",zIndex:2}}>FIG.{views.indexOf(v)+1}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function PDP({ color, setColor, size, setSize, onAdd }){
  return (
    <div className="pdp">
      <div className="crumb">Shop / Cranial Mesh / M1</div>
      <h1>M1 Cranial<br/>Mesh System</h1>
      <p className="sub">A personal aerial-threat mitigation canopy, hand-loomed in titanium and finished in the Aosta Valley. The original VESPER, in continuous production since 2018. Heirloom-registered. Apian-permissive.</p>

      <div className="price-row">
        <div className="price num">{fmtUsd(1200)}<span className="strike num">{fmtUsd(1380)}</span></div>
        <div className="afterpay">or 4 × $300 with field-credit</div>
      </div>

      <div className="spec-grid">
        <div className="cell"><div className="k">Mass</div><div className="v num">282 g</div></div>
        <div className="cell"><div className="k">Mesh</div><div className="v num">184/cm²</div></div>
        <div className="cell"><div className="k">Filter</div><div className="v">HEPA H13</div></div>
        <div className="cell"><div className="k">Battery</div><div className="v num">38 h</div></div>
      </div>

      <div className="picker-block">
        <div className="head">
          <span className="lbl">Colorway</span>
          <span className="val">{color.name} <span className="mono" style={{color:"var(--muted)",fontWeight:400,marginLeft:6,letterSpacing:".06em"}}>{color.code}</span></span>
        </div>
        <div className="swatches">
          {COLORWAYS.map(c=>(
            <button key={c.id} className={"sw"+(c.id===color.id?" active":"")} onClick={()=>setColor(c)}
                    style={{background:"var(--paper)"}}>
              <span className="dot" style={{background:c.hex}}/>
              <span className="nm">{c.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="picker-block">
        <div className="head">
          <span className="lbl">Cranial Inseam</span>
          <span className="val mono" style={{fontFamily:"var(--mono)",fontSize:11,letterSpacing:".06em"}}>Fit guide ↗</span>
        </div>
        <div className="swatches">
          {SIZES.map(s=>(
            <button key={s.id}
                    className={"sw sz-sw"+(s.id===size?" active":"")+(!s.stock?" disabled":"")}
                    onClick={()=>s.stock && setSize(s.id)}>
              <span className="sz">{s.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="cta-row">
        <button className="btn-primary" onClick={onAdd}>
          <span>Add to Bag</span>
          <span className="num">{fmtUsd(1200)}</span>
        </button>
        <button className="btn-secondary" title="Save to registry">♡ Registry</button>
      </div>

      <div className="meta-line">
        <span><span className="dot"/>In stock — lot 014</span>
        <span>Ships within 5 business days from Aosta, IT</span>
        <span>Carbon-neutral DHL Express</span>
      </div>
    </div>
  );
}

function Press(){
  const logos = [
    { t:"OUTSIDE",       c:"small" },
    { t:"Monocle",       c:"italic" },
    { t:"FIELD JOURNAL", c:"small" },
    { t:"Garden + Gun",  c:"serif" },
    { t:"WIRED",         c:"small" },
    { t:"Cabin Annual",  c:"serif" },
  ];
  return (
    <section className="press">
      <div className="press-grid">
        <div className="lbl">As reported in</div>
        {logos.map((l,i)=> <div key={i} className={"press-logo "+l.c}>{l.t}</div>)}
      </div>
    </section>
  );
}

function FeaturesSection(){
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <div className="eyebrow">§ 02 — System</div>
          <h2>Every consideration<br/>given to your face.</h2>
        </div>
        <p className="deck">Twelve concurrent subsystems, engineered in Aosta and finished in our Vermont loft. None of them obvious from across the table.</p>
      </div>
      <div className="feature-grid">
        {FEATURES.map(f=>(
          <div className="fc" key={f.ix}>
            <div className="ix mono">— {f.ix} / 12</div>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
            <div className="tag">{f.tag}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function AnatomySection(){
  // Annotated technical diagram. The figure is a placeholder; annotation lines + numbers use simple primitives.
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <div className="eyebrow">§ 03 — Anatomy</div>
          <h2>Eight subsystems<br/>per canopy.</h2>
        </div>
        <p className="deck">Architecturally legible. Every part is named, numbered, and serviced individually. Nothing is glued.</p>
      </div>
      <div className="anatomy">
        <div className="figure" style={{overflow:"hidden"}}>
          <img src="media/anatomy.png" alt="Exploded view"
               style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
        </div>
        <div className="callouts">
          {ANATOMY.map(a=>(
            <div className="row" key={a.n}>
              <div className="num mono">— {a.n}</div>
              <div>
                <h4 className="nm">{a.nm}</h4>
                <div className="desc">{a.desc}</div>
              </div>
              <div className="tag mono">{a.tag}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CompareSection(){
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <div className="eyebrow">§ 04 — Comparison</div>
          <h2>Against the<br/>category.</h2>
        </div>
        <p className="deck">A standard polyester insect-net hood costs less and protects less. We measured.</p>
      </div>
      <table className="compare">
        <thead>
          <tr>
            <th></th>
            <th className="ours">VESPER M1</th>
            <th className="col">Premium camping hood</th>
            <th className="col">Drugstore mesh</th>
            <th className="col">Bandana</th>
          </tr>
        </thead>
        <tbody>
          {COMPARE.map((r,i)=>(
            <tr key={i}>
              <td className="rowlbl">{r.row}</td>
              <td className="ours">{r.ours}</td>
              <td>{r.a}</td>
              <td>{r.b}</td>
              <td>{r.c}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function ReviewsSection(){
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <div className="eyebrow">§ 05 — Owners</div>
          <h2>Field notes,<br/>verbatim.</h2>
        </div>
        <p className="deck">All reviews from registry-linked owners. We do not solicit, and we do not edit.</p>
      </div>
      <div className="reviews-top">
        <div>
          <div className="big num">4.96</div>
          <div className="of mono">on 1,184 verified reviews</div>
        </div>
        <div style={{justifySelf:"end",textAlign:"right"}}>
          <div className="stars" style={{fontFamily:"var(--mono)",letterSpacing:".18em",fontSize:18,color:"var(--accent)"}}>★★★★★</div>
          <div className="of mono" style={{marginTop:6}}>96.4% would re-enroll in heirloom program</div>
        </div>
      </div>
      <div className="review-grid">
        {REVIEWS.map((r,i)=>(
          <div className="rc" key={i}>
            <div className="stars">{"★".repeat(r.stars)}{"☆".repeat(5-r.stars)}</div>
            <h4>{r.ttl}</h4>
            <p>{r.body}</p>
            <div className="by">— {r.by}<span className="verified">{r.badge}</span></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FounderSection(){
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <div className="eyebrow">§ 06 — Origin</div>
          <h2>One unit at a time,<br/>since 2018.</h2>
        </div>
        <p className="deck">VESPER FIELDCRAFT was founded by Annika Vesper and her father, the textile engineer Olav Vesper, in Brattleboro, VT.</p>
      </div>
      <div className="founder">
        <div className="portrait" style={{overflow:"hidden"}}>
          <img src="media/founder.png" alt="Annika Vesper at the Aosta loom"
               style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
          <div className="cap" style={{color:"rgba(255,235,200,.85)",mixBlendMode:"normal"}}>A. VESPER &middot; 03/2024 &middot; AOSTA, IT &middot; SHOT ON SUPERIA 400</div>
        </div>
        <div className="body">
          <p>In the summer of 2017 my father was driven from the lake at Caspian by black flies. He came indoors with a notebook. He had drawn, on the back page, the cross-section of a canopy that would later become the M1.</p>
          <p>Olav was not a sentimental engineer. He insisted the mesh be titanium, because he intended for one unit to be passed between three generations. He insisted on the cloistered weavers at San Beda because he had grown up two valleys over and trusted no one else with the loom.</p>
          <div className="pull">"A net is not a fashion. It is the smallest piece of architecture a person can wear."</div>
          <p>We have not changed his architecture. We have only added the things he would have added: the H13 valve, the acoustic perimeter, the bee-permissive lattice. We will not change it again.</p>
          <div className="sig">— Annika Vesper, Brattleboro</div>
        </div>
      </div>
    </section>
  );
}

function HeirloomBanner({ onAdd }){
  return (
    <section className="heirloom">
      <div className="inner">
        <div>
          <div className="ey">§ 07 — Heirloom Program</div>
          <h2>One canopy.<br/>Three lifetimes.</h2>
        </div>
        <div>
          <p>Every registered M1 carries a hallmark and a registry number. We will re-mesh, re-coat, and re-cartridge your unit free of charge — for you, for your child, and for theirs.</p>
          <p style={{marginTop:16}}>Coverage transfers via signed deed. Units that pass to a fourth generation are accepted into the VESPER Archive at the Aosta loom.</p>
          <div className="strip">
            <span>Lifetime re-meshing — original purchaser</span>
            <span>2 deeded descendants</span>
            <span>No charge for cartridges in year one</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ brand }){
  return (
    <footer>
      <div className="top">
        <div>
          <div className="mark">{brand}</div>
          <p style={{marginTop:14,maxWidth:42,fontSize:13,color:"var(--ink-2)",maxWidth:"36ch"}}>
            Field-tested personal mesh systems. Designed in Brattleboro, VT. Hand-loomed in the Aosta Valley.
          </p>
        </div>
        <div>
          <h5>Shop</h5>
          <ul>
            <li>M1 Cranial Mesh</li>
            <li>H13 Cartridges</li>
            <li>Travel Case</li>
            <li>Apparel — Apian</li>
            <li>Archive</li>
          </ul>
        </div>
        <div>
          <h5>Program</h5>
          <ul>
            <li>Heirloom Registry</li>
            <li>Loom Service</li>
            <li>Field Repair</li>
            <li>Deeded Transfer</li>
            <li>Recycling</li>
          </ul>
        </div>
        <div>
          <h5>Stockists</h5>
          <ul>
            <li>Brattleboro, VT — flagship</li>
            <li>Aosta, IT — loom</li>
            <li>Tokyo, JP — Daikanyama</li>
            <li>Reykjavík, IS — Skólavörðustígur</li>
            <li>Aspen, CO — by appt.</li>
          </ul>
        </div>
      </div>
      <div className="bot">
        <span>© VESPER FIELDCRAFT 2018–2026</span>
        <span>VES.M1.014 / Aosta, IT</span>
        <span>Privacy &middot; Terms &middot; Carbon</span>
      </div>
    </footer>
  );
}

// ────────────────────────────────────────────────────────────────
// CART DRAWER
// ────────────────────────────────────────────────────────────────
function CartDrawer({ open, onClose, items, setQty, addons, addAddon, removeAddon }){
  const subtotal = items.reduce((s,i)=>s + i.pr * i.qty, 0) + addons.reduce((s,a)=>s + a.pr, 0);
  const tax = Math.round(subtotal * 0.06);
  return (
    <>
      <div className={"scrim"+(open?" open":"")} onClick={onClose}/>
      <aside className={"drawer"+(open?" open":"")} aria-hidden={!open}>
        <div className="head">
          <h3>Bag — Lot 014</h3>
          <button className="close" onClick={onClose}>Close ✕</button>
        </div>
        <div className="body">
          {items.length===0 && <div className="empty">Bag is empty.<br/>Loom is quiet.</div>}
          {items.map((it,idx)=>(
            <div className="item" key={idx}>
              <div className="pic" style={{overflow:"hidden"}}>
                <img src="media/hero-front.png" alt=""
                     style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}}/>
                <div style={{position:"absolute",inset:0,background:`color-mix(in oklab, ${it.color.hex} 30%, transparent)`,mixBlendMode:"multiply"}}/>
              </div>
              <div>
                <h4>{it.nm}</h4>
                <div className="vt">{it.color.name} &middot; Size {it.size.toUpperCase()} &middot; {it.color.code}</div>
                <div className="qty">
                  <button onClick={()=>setQty(idx, Math.max(1, it.qty-1))}>−</button>
                  <span className="num">{it.qty}</span>
                  <button onClick={()=>setQty(idx, it.qty+1)}>+</button>
                </div>
              </div>
              <div className="pr num">{fmtUsd(it.pr * it.qty)}</div>
            </div>
          ))}

          {items.length>0 && (
            <div style={{padding:"18px 0 4px",borderBottom:".5px solid var(--line)"}}>
              <div className="mono" style={{fontSize:10.5,letterSpacing:".1em",textTransform:"uppercase",color:"var(--muted)",marginBottom:6}}>
                Frequently fitted with
              </div>
              {ADDONS.map(a=>{
                const added = addons.find(x=>x.id===a.id);
                return (
                  <div className="upsell" key={a.id}>
                    <div className="mini"><div className="stripes"/></div>
                    <div className="tx">
                      <div className="ttl">{a.nm}</div>
                      <div className="sub">{a.sub} &middot; {a.pr===0 ? "Included" : fmtUsd(a.pr)}</div>
                    </div>
                    <button className="add" onClick={()=> added ? removeAddon(a.id) : addAddon(a)}>
                      {added ? "Remove" : (a.pr===0 ? "Enroll" : "Add")}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        {items.length>0 && (
          <div className="foot">
            <div className="tax"><span>Subtotal</span><span className="num">{fmtUsd(subtotal)}</span></div>
            <div className="tax"><span>Estimated Tax</span><span className="num">{fmtUsd(tax)}</span></div>
            <div className="tax"><span>Shipping — DHL Express, Aosta</span><span>Included</span></div>
            <div className="tot"><span>Total</span><span className="num">{fmtUsd(subtotal+tax)}</span></div>
            <button className="pay">
              <span>Reserve from Lot 014</span>
              <span>→</span>
            </button>
            <div className="tax" style={{justifyContent:"center"}}>
              <span>Ships within 5 business days &middot; carbon-neutral</span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

// ────────────────────────────────────────────────────────────────
// APP
// ────────────────────────────────────────────────────────────────
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "vibe": "outdoor",
  "showBadges": true,
  "stickyAnnouncement": true
}/*EDITMODE-END*/;

function App(){
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const [color, setColor] = useState(COLORWAYS[3]);  // Obsidian default — looks luxe
  const [size, setSize] = useState("m");
  const [view, setView] = useState("f");

  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [addons, setAddons] = useState([]);
  const [toast, setToast] = useState("");

  // Apply vibe to body
  useEffect(()=>{
    document.body.dataset.vibe = t.vibe || "outdoor";
  }, [t.vibe]);

  const addToBag = () => {
    setItems(prev => {
      const found = prev.findIndex(p => p.color.id===color.id && p.size===size);
      if(found >= 0){
        const copy = [...prev]; copy[found] = {...copy[found], qty: copy[found].qty+1}; return copy;
      }
      return [...prev, { nm:"M1 Cranial Mesh System", color, size, qty:1, pr:1200 }];
    });
    setToast("Reserved from Lot 014");
    setOpen(true);
    setTimeout(()=> setToast(""), 1800);
  };
  const setQty = (idx, q) => setItems(prev => {
    if(q<=0){ return prev.filter((_,i)=>i!==idx); }
    const copy=[...prev]; copy[idx]={...copy[idx], qty:q}; return copy;
  });
  const addAddon = (a) => setAddons(prev => prev.some(x=>x.id===a.id)?prev:[...prev,a]);
  const removeAddon = (id) => setAddons(prev => prev.filter(x=>x.id!==id));

  const brand = (VIBES[t.vibe] || VIBES.outdoor).brand;

  return (
    <>
      {t.stickyAnnouncement && <Announcement/>}
      <Nav brand={brand} onOpenCart={()=>setOpen(true)} cartCount={items.reduce((s,i)=>s+i.qty,0)} />

      <section className="hero">
        <div className="hero-grid">
          <HeroStage color={color} view={view} onView={setView}/>
          <PDP color={color} setColor={setColor} size={size} setSize={setSize} onAdd={addToBag}/>
        </div>
      </section>

      <Press/>
      <FeaturesSection/>
      <AnatomySection/>
      <CompareSection/>
      <ReviewsSection/>
      <FounderSection/>
      <HeirloomBanner onAdd={addToBag}/>
      <Footer brand={brand}/>

      <CartDrawer
        open={open} onClose={()=>setOpen(false)}
        items={items} setQty={setQty}
        addons={addons} addAddon={addAddon} removeAddon={removeAddon}
      />

      <div className={"toast"+(toast?" show":"")}>{toast || "—"}</div>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Brand vibe" />
        <TweakRadio
          label="Vibe"
          value={t.vibe}
          options={["outdoor","tactical","luxury","scifi"]}
          onChange={(v)=> setTweak("vibe", v)}
        />
        <div style={{fontSize:10.5,color:"rgba(41,38,27,.55)",lineHeight:1.5,marginTop:-2}}>
          Swaps palette + typography wholesale.<br/>
          <b>Outdoor</b> — Arc'teryx / Patagonia.<br/>
          <b>Tactical</b> — survivalist greens.<br/>
          <b>Luxury</b> — Italian editorial serif.<br/>
          <b>Sci-fi</b> — biohacker dark.
        </div>
        <TweakSection label="Page" />
        <TweakToggle label="Announcement bar" value={t.stickyAnnouncement}
                     onChange={(v)=> setTweak("stickyAnnouncement", v)}/>
        <TweakToggle label="Press badges" value={t.showBadges}
                     onChange={(v)=> setTweak("showBadges", v)}/>
        <TweakSection label="Cart" />
        <TweakButton label="Open bag drawer" onClick={()=>setOpen(true)}/>
        <TweakButton label="Reset bag" onClick={()=>{ setItems([]); setAddons([]); }}/>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
