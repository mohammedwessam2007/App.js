import { useState, useEffect, useRef } from "react";

const TOPICS = [
  {
    id: 1,
    yield: "HIGH",
    specimen: "Slice of Liver",
    code: "D105-2",
    diagnosis: "Liver Steatosis",
    subtitle: "Fatty Change",
    emoji: "🫀",
    color: "#f59e0b",
    gradient: "linear-gradient(135deg, #f59e0b, #d97706)",
    grossImg: "https://webpath.med.utah.edu/LIVEHTML/LIVER007.jpg",
    microImg: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Hepaticsteatosis_low.jpg/800px-Hepaticsteatosis_low.jpg",
    grossPoints: ["Enlarged liver", "Smooth surface", "Diffuse YELLOW color", "Rounded borders", "Soft consistency"],
    microPoints: ["Hepatocytes distended by empty cytoplasmic vacuoles", "Nucleus pushed to periphery → Signet ring appearance", "Fat dissolved in xylol/alcohol during paraffin prep"],
    keyFact: "Signet ring = fat pushes nucleus to side",
    mnemonic: "Fat → Flat nucleus → Signet ring 💍",
    differentials: ["Glycogen storage disease", "Water change (cloudy swelling)"],
  },
  {
    id: 2,
    yield: "HIGH",
    specimen: "Heart with Open Chambers",
    code: "C19-1",
    diagnosis: "Fatty Change of Heart",
    subtitle: "Tabby Cat Appearance + Atherosclerosis",
    emoji: "❤️",
    color: "#ef4444",
    gradient: "linear-gradient(135deg, #ef4444, #dc2626)",
    grossImg: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Blausen_0257_CoronaryArteryDisease_02.png/800px-Blausen_0257_CoronaryArteryDisease_02.png",
    microImg: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Atherosclerosis_-_lipid_laden_macrophages.jpg/800px-Atherosclerosis_-_lipid_laden_macrophages.jpg",
    grossPoints: ["Myocardium: YELLOW color", "Columnae carnae: brown + yellow dots = TABBY CAT", "LV: hypertrophy and dilatation", "Aorta & mitral valve: yellow atherosclerotic patches"],
    microPoints: ["Fat droplets in cardiomyocytes", "Alternating normal (brown) + fatty (yellow) fibers", "Atherosclerotic plaques in vessel walls"],
    keyFact: "Tabby cat = alternating yellow fat + brown normal stripes",
    mnemonic: "Tabby Cat Heart = Fat stripes like a cat's fur 🐱",
    differentials: ["Brown atrophy", "Hypertrophic cardiomyopathy"],
  },
  {
    id: 3,
    yield: "HIGH",
    specimen: "Heart with Open Left Side",
    code: "C18-1",
    diagnosis: "Brown Atrophy",
    subtitle: "Brown Atrophy + Serous Atrophy of Pericardium",
    emoji: "🤎",
    color: "#92400e",
    gradient: "linear-gradient(135deg, #92400e, #78350f)",
    grossImg: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Heart_anterior_exterior_view.jpg/800px-Heart_anterior_exterior_view.jpg",
    microImg: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Lipofuscin_in_neurons.jpg/800px-Lipofuscin_in_neurons.jpg",
    grossPoints: ["REDUCED size (compare to aorta)", "Myocardium: dark BROWN", "Coronaries: tortuous", "Pericardial fat: replaced by edematous gelatinous tissue", "Aorta: yellow atherosclerotic patches"],
    microPoints: ["Lipofuscin granules in cardiomyocytes (brown perinuclear)", "Wear-and-tear pigment", "Serous atrophy = fat replaced by fluid-filled tissue"],
    keyFact: "Lipofuscin = wear-and-tear pigment in elderly/cachexia",
    mnemonic: "Old hearts turn BROWN from lipofuscin wear 🍂",
    differentials: ["Hemosiderin deposition", "Melanin pigment"],
  },
  {
    id: 4,
    yield: "HIGH",
    specimen: "Section in Tumor Mass",
    code: "S10-1",
    diagnosis: "Subcutaneous Fibroma",
    subtitle: "With Dystrophic Calcification",
    emoji: "⬜",
    color: "#6366f1",
    gradient: "linear-gradient(135deg, #6366f1, #4f46e5)",
    grossImg: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Fibroma_durumMRT.jpg/800px-Fibroma_durumMRT.jpg",
    microImg: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Dystrophic_calcification_-_high_mag.jpg/800px-Dystrophic_calcification_-_high_mag.jpg",
    grossPoints: ["Round and CAPSULATED mass", "Cut section: grayish white", "Granular chalky white foci of calcification"],
    microPoints: ["Fibrotic tissue with calcium deposits", "Blue BASOPHILIC calcium on H&E", "Ragged/torn foci (hard to cut by microtome)", "Some inflammatory cells"],
    keyFact: "Dystrophic = dead tissue calcifies, NORMAL serum calcium",
    mnemonic: "Dystrophic = Dying tissue gets calcified 💀+🪨",
    differentials: ["Metastatic calcification (high serum Ca²⁺)", "Calcified lymph node"],
  },
  {
    id: 5,
    yield: "HIGH",
    specimen: "Section from Adipose Tissue",
    code: "MICRO-1",
    diagnosis: "Traumatic Fat Necrosis",
    subtitle: "Foreign Body Reaction to Fat",
    emoji: "👻",
    color: "#10b981",
    gradient: "linear-gradient(135deg, #10b981, #059669)",
    grossImg: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Fat_necrosis_of_the_breast.jpg/800px-Fat_necrosis_of_the_breast.jpg",
    microImg: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Fat_necrosis_micro.jpg/800px-Fat_necrosis_micro.jpg",
    grossPoints: ["Firm chalky white area", "Common in breast trauma", "Ill-defined borders"],
    microPoints: ["GHOST fat cells (outlines only, no nucleus/cytoplasm)", "Surrounded by FOAMY MACROPHAGES (engulf fat)", "MULTINUCLEATED GIANT CELLS (foreign body reaction)"],
    keyFact: "Ghost fat cells + foamy macrophages + giant cells",
    mnemonic: "Fat trauma → Ghost cells haunted by foam macrophages 👻",
    differentials: ["Lipoma necrosis", "Breast carcinoma"],
  },
  {
    id: 6,
    yield: "HIGH",
    specimen: "Section in Spleen",
    code: "MICRO-2",
    diagnosis: "Hyaline Degeneration",
    subtitle: "Hyalinosis of Spleen",
    emoji: "🔮",
    color: "#ec4899",
    gradient: "linear-gradient(135deg, #ec4899, #db2777)",
    grossImg: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Spleen_-_annotated.jpg/800px-Spleen_-_annotated.jpg",
    microImg: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Hyaline_degeneration.jpg/800px-Hyaline_degeneration.jpg",
    grossPoints: ["Firm, thickened capsule", "White glistening appearance", "Reduced flexibility"],
    microPoints: ["Capsule + trabeculae: THICKENED, STRUCTURELESS, homogenous PINK", "Central arterioles: hyaline degeneration (hyalinosis)", "Arteriolar wall: thickened, lumen NARROWED"],
    keyFact: "Hyaline = pink, homogenous, structureless, glassy on H&E",
    mnemonic: "Hyaline = glassy pink = H&E pink glass 🔮",
    differentials: ["Amyloidosis", "Fibrosis"],
  },
  {
    id: 7,
    yield: "HIGH",
    specimen: "Section of Kidney",
    code: "MICRO-3",
    diagnosis: "Renal Infarction",
    subtitle: "Coagulative Necrosis",
    emoji: "🫘",
    color: "#3b82f6",
    gradient: "linear-gradient(135deg, #3b82f6, #2563eb)",
    grossImg: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Renal_infarct.jpg/800px-Renal_infarct.jpg",
    microImg: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Renal_infarct_-_very_high_mag.jpg/800px-Renal_infarct_-_very_high_mag.jpg",
    grossPoints: ["Wedge-shaped pale area", "Base at cortex, apex at medulla", "Surrounded by hyperemic border"],
    microPoints: ["COAGULATIVE NECROSIS: architecture PRESERVED (ghost outlines)", "Dead cells with maintained shape", "Adjacent VIABLE renal tissue", "INFLAMMATORY CELLS at margin"],
    keyFact: "Coagulative = architecture preserved, cells dead (like cooked chicken)",
    mnemonic: "Coagulative = Cooked chicken 🍗 (structure intact, cells dead)",
    differentials: ["Liquefactive necrosis (brain)", "Caseous necrosis (TB)"],
  },
  {
    id: 8,
    yield: "MEDIUM",
    specimen: "Section in Liver",
    code: "SPECIAL-1",
    diagnosis: "Hemochromatosis",
    subtitle: "Iron Overload — Prussian Blue Stain",
    emoji: "🔵",
    color: "#0ea5e9",
    gradient: "linear-gradient(135deg, #0ea5e9, #0284c7)",
    grossImg: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Hemochromatosis_liver_iron.jpg/800px-Hemochromatosis_liver_iron.jpg",
    microImg: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Prussian_blue_stain_liver.jpg/800px-Prussian_blue_stain_liver.jpg",
    grossPoints: ["Enlarged liver", "Rusty brown/bronze color", "'Bronze diabetes' in clinical setting"],
    microPoints: ["Prussian Blue stain: hemosiderin = BLUE", "H&E stain: same deposits = BROWN", "Iron accumulates in hepatocytes, then other organs"],
    keyFact: "Prussian Blue = special stain for IRON",
    mnemonic: "Prussian Blue → Iron (Prussian steel = iron) ⚔️",
    differentials: ["Hemosiderosis", "Wilson's disease (copper)"],
  },
];

const QUIZ = [
  { q: "Hepatocytes with empty vacuoles pushing nucleus to periphery is called:", opts: ["Owl-eye","Signet ring","Tabby cat","Ghost cell"], ans: 1, exp: "Fat vacuoles displace the nucleus to the cell periphery, creating a signet ring appearance. Fat dissolves during paraffin preparation leaving empty vacuoles.", topic: "Liver Steatosis" },
  { q: "Alternating yellow and brown dots on Columnae carnae of the heart is:", opts: ["Brown atrophy","Serous atrophy","Tabby cat appearance","Tigroid pattern"], ans: 2, exp: "Tabby cat appearance = alternating yellow (fat) + brown (normal myocardium) stripes, like a tabby cat's fur coat.", topic: "Fatty Change of Heart" },
  { q: "Brown atrophy of the heart is caused by accumulation of:", opts: ["Hemosiderin","Melanin","Lipofuscin","Bilirubin"], ans: 2, exp: "Lipofuscin = wear-and-tear pigment. Accumulates in elderly/cachectic patients. Gives myocardium its dark brown color.", topic: "Brown Atrophy" },
  { q: "Calcium in necrotic tissue with NORMAL serum calcium =", opts: ["Metastatic calcification","Dystrophic calcification","Calcinosis universalis","Calciphylaxis"], ans: 1, exp: "Dystrophic calcification = dead/degenerated tissue + normal serum Ca²⁺. Basophilic (blue) on H&E. Opposite: metastatic = normal tissue + high serum Ca²⁺.", topic: "Dystrophic Calcification" },
  { q: "Which stain specifically identifies iron (hemosiderin)?", opts: ["PAS stain","Congo red","Prussian blue","Masson trichrome"], ans: 2, exp: "Prussian blue (Perl's stain) = iron/hemosiderin → BLUE. On H&E, hemosiderin appears brown.", topic: "Hemochromatosis" },
  { q: "Traumatic fat necrosis shows ghost fat cells surrounded by:", opts: ["Neutrophils only","Foamy macrophages + multinucleated giant cells","Lymphocytes + plasma cells","Eosinophils"], ans: 1, exp: "Fat necrosis = ghost outlines + foamy macrophages (lipid-laden) + multinucleated giant cells (foreign body reaction to released fat).", topic: "Fat Necrosis" },
  { q: "Coagulative necrosis is characterized by:", opts: ["Loss of architecture + liquefaction","Preserved architecture + dead cells","Caseous material with no architecture","Fat saponification"], ans: 1, exp: "Coagulative = architecture PRESERVED (ghost outlines) but cells are dead. Like cooked chicken. Caused by ischemia (except brain). Inflammatory cells at margin.", topic: "Renal Infarction" },
  { q: "In hyaline degeneration of the spleen, arterioles show:", opts: ["Thinned walls, dilated lumen","Thickened walls, narrowed lumen","Normal walls","Fibrinoid necrosis"], ans: 1, exp: "Hyalinosis of central arterioles: thickened structureless pink walls, narrowed lumen. Also affects capsule and trabeculae.", topic: "Hyaline Degeneration" },
  { q: "Serous atrophy of pericardial fat means fat is replaced by:", opts: ["Fibrous tissue","Gelatinous/edematous tissue","Calcium","Inflammatory cells"], ans: 1, exp: "Serous atrophy = fat replaced by fluid-filled gelatinous tissue, seen in severe cachexia/malnutrition.", topic: "Brown Atrophy" },
  { q: "A capsulated subcutaneous mass with granular chalky white foci on cut section is:", opts: ["Lipoma","Fibroma with dystrophic calcification","Metastatic deposit","Calcified lymph node"], ans: 1, exp: "Subcutaneous fibroma: round, capsulated. Dystrophic calcification = granular chalky white foci. Blue basophilic on H&E. Ragged edges from microtome difficulty.", topic: "Fibroma + Dystrophic Calcification" },
];

const YIELD_COL = { HIGH: "#ef4444", MEDIUM: "#f59e0b", LOW: "#10b981" };

function ImageWithFallback({ src, alt, style }) {
  const [err, setErr] = useState(false);
  if (err) return (
    <div style={{ ...style, background: "rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 8 }}>
      <div style={{ fontSize: 32 }}>🔬</div>
      <div style={{ fontSize: 11, color: "#64748b", textAlign: "center" }}>{alt}</div>
    </div>
  );
  return <img src={src} alt={alt} style={style} onError={() => setErr(true)} />;
}

export default function PathApp() {
  const [mode, setMode] = useState("home");
  const [cardIdx, setCardIdx] = useState(0);
  const [side, setSide] = useState("front"); // front | gross | micro
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [wrong, setWrong] = useState([]);
  const [mastered, setMastered] = useState([]);
  const [imgMode, setImgMode] = useState("gross");
  const [particles] = useState(() => Array.from({length: 20}, (_, i) => ({
    id: i, x: Math.random() * 100, y: Math.random() * 100,
    size: Math.random() * 4 + 2, delay: Math.random() * 4, dur: Math.random() * 6 + 4
  })));

  const card = TOPICS[cardIdx];
  const q = QUIZ[qIdx];
  const pct = Math.round((score / QUIZ.length) * 100);

  function answer(i) {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.ans) setScore(s => s + 1);
    else setWrong(w => [...w, qIdx]);
  }

  function nextQ() {
    setSelected(null);
    if (qIdx + 1 >= QUIZ.length) setDone(true);
    else setQIdx(qIdx + 1);
  }

  function restart() {
    setQIdx(0); setSelected(null); setScore(0); setDone(false); setWrong([]);
  }

  const NAV = [
    { id: "home", label: "Home", icon: "⚡" },
    { id: "flashcards", label: "Cards", icon: "🃏" },
    { id: "quiz", label: "Quiz", icon: "🎯" },
    { id: "summary", label: "Ref", icon: "📋" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#060612", color: "#e2e8f0", fontFamily: "'Segoe UI', system-ui, sans-serif", overflowX: "hidden" }}>

      {/* Animated background particles */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        {particles.map(p => (
          <div key={p.id} style={{
            position: "absolute", left: `${p.x}%`, top: `${p.y}%`,
            width: p.size, height: p.size, borderRadius: "50%",
            background: "rgba(99,102,241,0.3)",
            animation: `float ${p.dur}s ease-in-out ${p.delay}s infinite alternate`
          }} />
        ))}
        <div style={{ position: "absolute", top: "10%", left: "20%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.08), transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "20%", right: "10%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(236,72,153,0.06), transparent 70%)" }} />
      </div>

      <style>{`
        @keyframes float { from { transform: translateY(0px) scale(1); } to { transform: translateY(-20px) scale(1.2); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
        @keyframes slideIn { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        .card-hover:hover { transform: translateY(-2px); transition: transform 0.2s; }
        .btn-press:active { transform: scale(0.97); }
      `}</style>

      {/* HEADER */}
      <div style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(6,6,18,0.85)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(99,102,241,0.2)", padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #6366f1, #ec4899)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🔬</div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 900, letterSpacing: 1, background: "linear-gradient(90deg, #818cf8, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>PATHACE</div>
            <div style={{ fontSize: 9, color: "#475569", letterSpacing: 2, textTransform: "uppercase" }}>Practical Pathology · 1st Year</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {NAV.map(n => (
            <button key={n.id} onClick={() => { setMode(n.id); setSide("front"); }} className="btn-press" style={{
              padding: "6px 12px", borderRadius: 20, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 700,
              background: mode === n.id ? "linear-gradient(135deg, #6366f1, #4f46e5)" : "rgba(255,255,255,0.05)",
              color: mode === n.id ? "#fff" : "#64748b", transition: "all 0.2s",
              boxShadow: mode === n.id ? "0 4px 15px rgba(99,102,241,0.4)" : "none"
            }}>{n.icon} {n.label}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 820, margin: "0 auto", padding: "24px 16px", position: "relative", zIndex: 1 }}>

        {/* ===================== HOME ===================== */}
        {mode === "home" && (
          <div style={{ animation: "slideIn 0.4s ease" }}>
            {/* Hero */}
            <div style={{ textAlign: "center", padding: "32px 0 40px", position: "relative" }}>
              <div style={{ fontSize: 56, marginBottom: 12 }}>🧬</div>
              <h1 style={{ fontSize: 32, fontWeight: 900, margin: "0 0 8px", background: "linear-gradient(90deg, #818cf8, #ec4899, #f59e0b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Practical Pathology
              </h1>
              <p style={{ color: "#64748b", fontSize: 14, margin: 0 }}>8 Specimens · 10 MCQs · High-yield to low · Dr. Tarek</p>
              <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 20 }}>
                {[["8", "Specimens"], ["10", "Questions"], [mastered.length, "Mastered"]].map(([n, l]) => (
                  <div key={l} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 28, fontWeight: 900, color: "#818cf8" }}>{n}</div>
                    <div style={{ fontSize: 11, color: "#475569" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick actions */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 28 }}>
              <div onClick={() => setMode("flashcards")} className="card-hover btn-press" style={{ background: "linear-gradient(135deg, #1e1b4b, #312e81)", border: "1px solid rgba(99,102,241,0.3)", borderRadius: 20, padding: 24, cursor: "pointer", boxShadow: "0 8px 32px rgba(99,102,241,0.2)" }}>
                <div style={{ fontSize: 36, marginBottom: 8 }}>🃏</div>
                <div style={{ fontSize: 17, fontWeight: 800 }}>Flashcards</div>
                <div style={{ fontSize: 12, color: "#6366f1", marginTop: 4 }}>Gross + Micro images</div>
                <div style={{ marginTop: 12, fontSize: 11, color: "#475569" }}>Tap to flip · Mark mastered</div>
              </div>
              <div onClick={() => { setMode("quiz"); restart(); }} className="card-hover btn-press" style={{ background: "linear-gradient(135deg, #1f0a0a, #450a0a)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 20, padding: 24, cursor: "pointer", boxShadow: "0 8px 32px rgba(239,68,68,0.2)" }}>
                <div style={{ fontSize: 36, marginBottom: 8 }}>🎯</div>
                <div style={{ fontSize: 17, fontWeight: 800 }}>MCQ Quiz</div>
                <div style={{ fontSize: 12, color: "#ef4444", marginTop: 4 }}>10 exam-style questions</div>
                <div style={{ marginTop: 12, fontSize: 11, color: "#475569" }}>Instant feedback · Explanations</div>
              </div>
            </div>

            {/* Specimen list */}
            <div style={{ marginBottom: 8, fontSize: 11, color: "#475569", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>All Specimens</div>
            <div style={{ display: "grid", gap: 8 }}>
              {TOPICS.map((t, i) => (
                <div key={t.id} onClick={() => { setCardIdx(i); setSide("front"); setMode("flashcards"); }} className="card-hover btn-press" style={{
                  background: "rgba(255,255,255,0.03)", border: `1px solid ${t.color}22`,
                  borderLeft: `3px solid ${t.color}`, borderRadius: 14, padding: "14px 18px",
                  cursor: "pointer", display: "flex", alignItems: "center", gap: 14, transition: "all 0.2s"
                }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: t.gradient, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{t.emoji}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                      <span style={{ fontSize: 9, fontWeight: 700, padding: "2px 7px", borderRadius: 8, background: YIELD_COL[t.yield] + "22", color: YIELD_COL[t.yield] }}>{t.yield}</span>
                      <span style={{ fontSize: 14, fontWeight: 800, color: "#f1f5f9" }}>{t.diagnosis}</span>
                    </div>
                    <div style={{ fontSize: 11, color: "#475569" }}>{t.specimen} · {t.code}</div>
                  </div>
                  {mastered.includes(t.id) ? <div style={{ color: "#10b981", fontSize: 20 }}>✓</div> : <div style={{ color: "#334155", fontSize: 16 }}>→</div>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================== FLASHCARDS ===================== */}
        {mode === "flashcards" && (
          <div style={{ animation: "slideIn 0.3s ease" }}>
            {/* Progress */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ fontSize: 12, color: "#475569" }}>{cardIdx + 1} / {TOPICS.length}</div>
              <div style={{ display: "flex", gap: 5 }}>
                {TOPICS.map((t, i) => (
                  <div key={i} onClick={() => { setCardIdx(i); setSide("front"); }} style={{
                    width: mastered.includes(t.id) ? 14 : 8, height: 8, borderRadius: 4, cursor: "pointer", transition: "all 0.3s",
                    background: mastered.includes(t.id) ? "#10b981" : i === cardIdx ? t.color : "rgba(255,255,255,0.1)"
                  }} />
                ))}
              </div>
              <div style={{ fontSize: 12, color: "#10b981", fontWeight: 700 }}>{mastered.length}/{TOPICS.length} done</div>
            </div>

            {/* Main Card */}
            <div style={{
              background: `linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))`,
              border: `1px solid ${card.color}44`, borderRadius: 24,
              overflow: "hidden", boxShadow: `0 20px 60px ${card.color}15`, marginBottom: 14
            }}>
              {/* Card Header */}
              <div style={{ background: card.gradient, padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, opacity: 0.8, textTransform: "uppercase" }}>{card.code}</div>
                  <div style={{ fontSize: 20, fontWeight: 900, color: "#fff", marginTop: 2 }}>{card.diagnosis}</div>
                  <div style={{ fontSize: 12, opacity: 0.8, marginTop: 2 }}>{card.subtitle}</div>
                </div>
                <div style={{ fontSize: 40 }}>{card.emoji}</div>
              </div>

              {/* Tab switcher */}
              <div style={{ display: "flex", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {["front", "gross", "micro"].map(s => (
                  <button key={s} onClick={() => setSide(s)} style={{
                    flex: 1, padding: "12px 0", border: "none", background: "transparent",
                    color: side === s ? card.color : "#475569", fontWeight: 700, fontSize: 12,
                    cursor: "pointer", borderBottom: side === s ? `2px solid ${card.color}` : "2px solid transparent",
                    transition: "all 0.2s", textTransform: "uppercase", letterSpacing: 1
                  }}>
                    {s === "front" ? "📌 Overview" : s === "gross" ? "👁 Gross" : "🔬 Micro"}
                  </button>
                ))}
              </div>

              {/* Card Content */}
              <div style={{ padding: 24, minHeight: 280 }}>
                {side === "front" && (
                  <div style={{ animation: "slideIn 0.3s ease" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
                      <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 14, padding: 16 }}>
                        <div style={{ fontSize: 10, color: "#475569", fontWeight: 700, marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Gross Points</div>
                        {card.grossPoints.slice(0,3).map((p,i) => (
                          <div key={i} style={{ fontSize: 12, padding: "4px 0", display: "flex", gap: 6, alignItems: "flex-start" }}>
                            <span style={{ color: card.color, marginTop: 2 }}>▸</span><span>{p}</span>
                          </div>
                        ))}
                      </div>
                      <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 14, padding: 16 }}>
                        <div style={{ fontSize: 10, color: "#475569", fontWeight: 700, marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Micro Points</div>
                        {card.microPoints.slice(0,3).map((p,i) => (
                          <div key={i} style={{ fontSize: 12, padding: "4px 0", display: "flex", gap: 6, alignItems: "flex-start" }}>
                            <span style={{ color: "#6366f1", marginTop: 2 }}>▸</span><span>{p}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div style={{ background: `${card.color}15`, border: `1px solid ${card.color}33`, borderRadius: 14, padding: 16, marginBottom: 14 }}>
                      <div style={{ fontSize: 10, color: "#f59e0b", fontWeight: 700, marginBottom: 6, letterSpacing: 1 }}>⚡ KEY FACT</div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "#f1f5f9" }}>{card.keyFact}</div>
                    </div>
                    <div style={{ background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.2)", borderRadius: 14, padding: 14 }}>
                      <div style={{ fontSize: 10, color: "#fbbf24", fontWeight: 700, marginBottom: 4, letterSpacing: 1 }}>🧠 MNEMONIC</div>
                      <div style={{ fontSize: 14, color: "#fde68a", fontStyle: "italic" }}>{card.mnemonic}</div>
                    </div>
                  </div>
                )}

                {side === "gross" && (
                  <div style={{ animation: "slideIn 0.3s ease" }}>
                    <ImageWithFallback src={card.grossImg} alt={`${card.diagnosis} gross pathology`} style={{ width: "100%", height: 200, objectFit: "cover", borderRadius: 14, marginBottom: 16 }} />
                    <div style={{ fontSize: 11, color: "#475569", fontWeight: 700, marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Gross Pathology</div>
                    {card.grossPoints.map((p, i) => (
                      <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: card.color, marginTop: 5, flexShrink: 0 }} />
                        <div style={{ fontSize: 13 }}>{p}</div>
                      </div>
                    ))}
                  </div>
                )}

                {side === "micro" && (
                  <div style={{ animation: "slideIn 0.3s ease" }}>
                    <ImageWithFallback src={card.microImg} alt={`${card.diagnosis} histology`} style={{ width: "100%", height: 200, objectFit: "cover", borderRadius: 14, marginBottom: 16 }} />
                    <div style={{ fontSize: 11, color: "#475569", fontWeight: 700, marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Microscopy (H&E)</div>
                    {card.microPoints.map((p, i) => (
                      <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#6366f1", marginTop: 5, flexShrink: 0 }} />
                        <div style={{ fontSize: 13 }}>{p}</div>
                      </div>
                    ))}
                    {card.differentials && (
                      <div style={{ marginTop: 14, background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: 12 }}>
                        <div style={{ fontSize: 10, color: "#475569", fontWeight: 700, marginBottom: 6, letterSpacing: 1 }}>DIFFERENTIALS</div>
                        {card.differentials.map((d,i) => <div key={i} style={{ fontSize: 12, color: "#94a3b8", padding: "2px 0" }}>· {d}</div>)}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Nav buttons */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              <button onClick={() => { if (cardIdx > 0) { setCardIdx(cardIdx-1); setSide("front"); } }} className="btn-press" style={{ padding: 14, borderRadius: 14, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)", color: "#64748b", cursor: "pointer", fontWeight: 700, fontSize: 13 }}>← Prev</button>
              <button onClick={() => { setMastered(m => m.includes(card.id) ? m : [...m, card.id]); if (cardIdx+1 < TOPICS.length) { setCardIdx(cardIdx+1); setSide("front"); } }} className="btn-press" style={{ padding: 14, borderRadius: 14, border: "none", background: mastered.includes(card.id) ? "rgba(16,185,129,0.2)" : "linear-gradient(135deg, #10b981, #059669)", color: "#fff", cursor: "pointer", fontWeight: 800, fontSize: 13, boxShadow: mastered.includes(card.id) ? "none" : "0 4px 15px rgba(16,185,129,0.3)" }}>
                {mastered.includes(card.id) ? "✓ Done" : "✓ Master"}
              </button>
              <button onClick={() => { if (cardIdx+1 < TOPICS.length) { setCardIdx(cardIdx+1); setSide("front"); } }} className="btn-press" style={{ padding: 14, borderRadius: 14, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)", color: "#64748b", cursor: "pointer", fontWeight: 700, fontSize: 13 }}>Next →</button>
            </div>
          </div>
        )}

        {/* ===================== QUIZ ===================== */}
        {mode === "quiz" && !done && (
          <div style={{ animation: "slideIn 0.3s ease" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <div style={{ fontSize: 12, color: "#475569" }}>Question {qIdx+1} of {QUIZ.length}</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#10b981" }}>Score: {score}/{qIdx}</div>
            </div>
            <div style={{ height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 4, marginBottom: 24 }}>
              <div style={{ height: "100%", width: `${(qIdx/QUIZ.length)*100}%`, background: "linear-gradient(90deg, #6366f1, #ec4899)", borderRadius: 4, transition: "width 0.5s" }} />
            </div>

            <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 20, padding: 24, marginBottom: 16 }}>
              <div style={{ fontSize: 10, color: "#6366f1", fontWeight: 700, letterSpacing: 2, marginBottom: 10, textTransform: "uppercase" }}>{q.topic}</div>
              <div style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.7, color: "#f1f5f9" }}>{q.q}</div>
            </div>

            <div style={{ display: "grid", gap: 10, marginBottom: 16 }}>
              {q.opts.map((opt, i) => {
                let bg = "rgba(255,255,255,0.03)";
                let border = "1px solid rgba(255,255,255,0.08)";
                let col = "#cbd5e1";
                if (selected !== null) {
                  if (i === q.ans) { bg = "rgba(16,185,129,0.12)"; border = "1px solid #10b981"; col = "#6ee7b7"; }
                  else if (i === selected) { bg = "rgba(239,68,68,0.12)"; border = "1px solid #ef4444"; col = "#fca5a5"; }
                }
                return (
                  <button key={i} onClick={() => answer(i)} className="btn-press" style={{ padding: "16px 20px", borderRadius: 14, border, background: bg, color: col, cursor: selected === null ? "pointer" : "default", textAlign: "left", fontSize: 14, fontWeight: 500, display: "flex", gap: 12, alignItems: "flex-start", transition: "all 0.25s" }}>
                    <span style={{ fontWeight: 900, minWidth: 22, color: selected === null ? "#6366f1" : col }}>{String.fromCharCode(65+i)}.</span>
                    <span style={{ flex: 1 }}>{opt}</span>
                    {selected !== null && i === q.ans && <span>✅</span>}
                    {selected !== null && i === selected && selected !== q.ans && <span>❌</span>}
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <>
                <div style={{ background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: 16, padding: 18, marginBottom: 14, animation: "slideIn 0.3s ease" }}>
                  <div style={{ fontSize: 10, color: "#818cf8", fontWeight: 700, letterSpacing: 1, marginBottom: 6 }}>💡 EXPLANATION</div>
                  <div style={{ fontSize: 13, lineHeight: 1.7, color: "#cbd5e1" }}>{q.exp}</div>
                </div>
                <button onClick={nextQ} className="btn-press" style={{ width: "100%", padding: 16, borderRadius: 14, border: "none", background: "linear-gradient(135deg, #6366f1, #4f46e5)", color: "#fff", fontWeight: 800, fontSize: 15, cursor: "pointer", boxShadow: "0 6px 20px rgba(99,102,241,0.4)" }}>
                  {qIdx+1 >= QUIZ.length ? "See Results 🏆" : "Next Question →"}
                </button>
              </>
            )}
          </div>
        )}

        {/* QUIZ RESULTS */}
        {mode === "quiz" && done && (
          <div style={{ textAlign: "center", animation: "slideIn 0.4s ease" }}>
            <div style={{ fontSize: 72, marginBottom: 16 }}>{pct >= 90 ? "🏆" : pct >= 70 ? "💪" : pct >= 50 ? "📚" : "🔄"}</div>
            <div style={{ fontSize: 52, fontWeight: 900, background: pct >= 80 ? "linear-gradient(90deg,#10b981,#059669)" : pct >= 60 ? "linear-gradient(90deg,#f59e0b,#d97706)" : "linear-gradient(90deg,#ef4444,#dc2626)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>{pct}%</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#f1f5f9", marginBottom: 6 }}>{score} / {QUIZ.length} correct</div>
            <div style={{ fontSize: 13, color: "#64748b", marginBottom: 28 }}>{pct===100?"Flawless. Ready for the exam.":pct>=80?"Excellent! Minor review needed.":pct>=60?"Good — review your weak spots.":"Keep studying — use the flashcards!"}</div>

            {wrong.length > 0 && (
              <div style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 16, padding: 18, marginBottom: 20, textAlign: "left" }}>
                <div style={{ fontSize: 11, color: "#ef4444", fontWeight: 700, letterSpacing: 1, marginBottom: 12 }}>REVIEW THESE</div>
                {wrong.map(i => (
                  <div key={i} style={{ fontSize: 13, padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.04)", color: "#fca5a5", display: "flex", gap: 8 }}>
                    <span>✗</span><span><b>{QUIZ[i].topic}</b> — {QUIZ[i].q.substring(0,55)}...</span>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <button onClick={restart} className="btn-press" style={{ padding: 16, borderRadius: 14, border: "none", background: "linear-gradient(135deg,#6366f1,#4f46e5)", color: "#fff", fontWeight: 800, cursor: "pointer", boxShadow: "0 6px 20px rgba(99,102,241,0.3)" }}>🔄 Retake</button>
              <button onClick={() => setMode("flashcards")} className="btn-press" style={{ padding: 16, borderRadius: 14, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.04)", color: "#e2e8f0", fontWeight: 700, cursor: "pointer" }}>📚 Review Cards</button>
            </div>
          </div>
        )}

        {/* ===================== SUMMARY ===================== */}
        {mode === "summary" && (
          <div style={{ animation: "slideIn 0.3s ease" }}>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 22, fontWeight: 900, margin: "0 0 4px", background: "linear-gradient(90deg, #818cf8, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Quick Reference</h2>
              <p style={{ color: "#475569", fontSize: 12, margin: 0 }}>Everything compressed · print-ready format</p>
            </div>

            {TOPICS.map(t => (
              <div key={t.id} style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${t.color}22`, borderLeft: `4px solid ${t.color}`, borderRadius: 16, padding: 18, marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 8, background: t.gradient, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>{t.emoji}</div>
                    <div>
                      <span style={{ fontSize: 9, fontWeight: 700, padding: "1px 6px", borderRadius: 6, background: YIELD_COL[t.yield]+"22", color: YIELD_COL[t.yield], marginRight: 6 }}>{t.yield}</span>
                      <span style={{ fontSize: 14, fontWeight: 800, color: t.color }}>{t.diagnosis}</span>
                    </div>
                  </div>
                  <span style={{ fontSize: 10, color: "#334155", background: "rgba(255,255,255,0.04)", padding: "3px 8px", borderRadius: 6 }}>{t.code}</span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
                  <div>
                    <div style={{ fontSize: 9, color: "#f59e0b", fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>GROSS</div>
                    {t.grossPoints.map((p,i) => <div key={i} style={{ fontSize: 11, color: "#94a3b8", padding: "1px 0" }}>· {p}</div>)}
                  </div>
                  <div>
                    <div style={{ fontSize: 9, color: "#6366f1", fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>MICRO</div>
                    {t.microPoints.map((p,i) => <div key={i} style={{ fontSize: 11, color: "#94a3b8", padding: "1px 0" }}>· {p}</div>)}
                  </div>
                </div>

                <div style={{ background: "rgba(251,191,36,0.06)", borderRadius: 8, padding: "8px 12px", display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontSize: 12 }}>🧠</span>
                  <span style={{ fontSize: 11, color: "#fde68a", fontStyle: "italic" }}>{t.mnemonic}</span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
