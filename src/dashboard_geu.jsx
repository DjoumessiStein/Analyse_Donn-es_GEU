import { useState } from "react";
import {
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, Sector
} from "recharts";

// ─── PALETTE ────────────────────────────────────────────────────────────────
const TEAL    = "#028090";
const NAVY    = "#0A2647";
const MINT    = "#02C39A";
const RED     = "#C0392B";
const ORANGE  = "#E67E22";
const PURPLE  = "#6C3483";
const GREEN   = "#1E8449";
const GOLD    = "#F39C12";
const GRAY    = "#64748B";
const LGRAY   = "#EBF5FB";

const PIE_COLORS = [TEAL, NAVY, MINT, ORANGE, PURPLE, GREEN, RED, GOLD];

// ─── DONNÉES ─────────────────────────────────────────────────────────────────
const DATA = {
  age: [
    { name: "<20 ans", n: 17, pct: 16.7 },
    { name: "20–24 ans", n: 31, pct: 30.4 },
    { name: "25–29 ans", n: 20, pct: 19.6 },
    { name: "30–34 ans", n: 8,  pct: 7.8  },
    { name: "35–39 ans", n: 10, pct: 9.8  },
    { name: "40–44 ans", n: 13, pct: 12.7 },
    { name: "45+ ans",   n: 3,  pct: 2.9  },
  ],
  instruction: [
    { name: "Supérieur",  n: 49, pct: 48.0 },
    { name: "Secondaire", n: 46, pct: 45.1 },
    { name: "Primaire",   n: 6,  pct: 5.9  },
    { name: "Aucun",      n: 1,  pct: 1.0  },
  ],
  matrimoniale: [
    { name: "Célibataire",      n: 42, pct: 41.2 },
    { name: "Mariée",           n: 29, pct: 28.4 },
    { name: "Union libre",      n: 28, pct: 27.5 },
    { name: "Divorcée / Veuve", n: 3,  pct: 2.9  },
  ],
  gestite: [
    { name: "0", n: 23 }, { name: "1", n: 28 }, { name: "2", n: 21 },
    { name: "3", n: 8  }, { name: "4", n: 11 }, { name: "5+", n: 11 },
  ],
  ageRapport: [
    { name: "≤15 ans", n: 9  },
    { name: "16 ans",  n: 12 },
    { name: "17 ans",  n: 30 },
    { name: "18 ans",  n: 8  },
    { name: "19 ans",  n: 17 },
    { name: "20 ans",  n: 13 },
    { name: "21–23",   n: 13 },
  ],
  partenaires: [
    { name: "1 seul",      n: 82, pct: 80.4 },
    { name: "2 à 3",       n: 14, pct: 13.7 },
    { name: "Plus de 3",   n: 6,  pct: 5.9  },
  ],
  ist: [
    { name: "Sans IST", n: 81, pct: 79.4 },
    { name: "Avec IST", n: 21, pct: 20.6 },
  ],
  istType: [
    { name: "Chlamydia", n: 20 },
    { name: "Gonocoque", n: 1  },
  ],
  chirurgie: [
    { name: "Sans chir.", n: 80, pct: 78.4 },
    { name: "Avec chir.", n: 22, pct: 21.6 },
  ],
  chirType: [
    { name: "Césarienne",     n: 15, pct: 68.2 },
    { name: "Appendicectomie",n: 6,  pct: 27.3 },
    { name: "Autre",          n: 1,  pct: 4.5  },
  ],
  contraception: [
    { name: "Sans contra.", n: 58, pct: 56.9 },
    { name: "Avec contra.", n: 44, pct: 43.1 },
  ],
  contraType: [
    { name: "Contraceptif oral", n: 25, pct: 56.8 },
    { name: "DIU (Stérilet)",    n: 7,  pct: 15.9 },
    { name: "Implant",           n: 5,  pct: 11.4 },
    { name: "Préservatifs",      n: 4,  pct: 9.1  },
    { name: "Injectable",        n: 2,  pct: 4.5  },
    { name: "Microprogestatif",  n: 1,  pct: 2.3  },
  ],
  geuAntecedent: [
    { name: "Pas d'antécédent", n: 94, pct: 92.2 },
    { name: "Antécédent GEU",   n: 8,  pct: 7.8  },
  ],
  localisation: [
    { name: "Ovarienne",  n: 4, pct: 44.4 },
    { name: "Abdominale", n: 3, pct: 33.3 },
    { name: "Ampullaire", n: 2, pct: 22.2 },
  ],
  trompe: [
    { name: "Trompe droite", n: 6, pct: 66.7 },
    { name: "Trompe gauche", n: 3, pct: 33.3 },
  ],
  rupture: [
    { name: "Sans rupture",  n: 10, pct: 83.3 },
    { name: "Rupture tubaire", n: 2, pct: 16.7 },
  ],
  autresFacteurs: [
    { name: "Infertilité",        n: 6,  pct: 5.9  },
    { name: "Salpingite",         n: 2,  pct: 2.0  },
    { name: "Doul. pelviennes",   n: 13, pct: 12.7 },
    { name: "Tabagisme",          n: 4,  pct: 3.9  },
  ],
  facteurRadar: [
    { facteur: "IST",           pct: 20.6 },
    { facteur: "Chir. pelv.",   pct: 21.6 },
    { facteur: "Doul. pelv.",   pct: 12.7 },
    { facteur: "Antéc. GEU",   pct: 7.8  },
    { facteur: "Infertilité",   pct: 5.9  },
    { facteur: "Salpingite",    pct: 2.0  },
    { facteur: "Tabagisme",     pct: 3.9  },
  ],
  croiseeIST: [
    { groupe: "Sans IST",  sansPrecedent: 76, avecPrecedent: 5 },
    { groupe: "Avec IST",  sansPrecedent: 18, avecPrecedent: 3 },
  ],
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const fmt = (n, dec = 1) => Number(n).toFixed(dec);

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, pct, name }) => {
  if (pct < 5) return null;
  const r = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight="bold">
      {fmt(pct)}%
    </text>
  );
};

// ─── SOUS-COMPOSANTS ─────────────────────────────────────────────────────────
function KpiCard({ value, label, sub, color = TEAL, icon, alert }) {
  return (
    <div style={{ background: color, borderRadius: 12, padding: "16px 14px", color: "white", position: "relative", boxShadow: "0 4px 16px rgba(0,0,0,0.18)", minWidth: 0 }}>
      {alert && <span style={{ position: "absolute", top: 8, right: 10, background: RED, borderRadius: 20, padding: "1px 7px", fontSize: 9, fontWeight: 700 }}>⚠ ALERTE</span>}
      <div style={{ fontSize: 11, opacity: 0.8, marginBottom: 2 }}>{icon} {sub}</div>
      <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1.1 }}>{value}</div>
      <div style={{ fontSize: 11, opacity: 0.85, marginTop: 2, fontWeight: 600 }}>{label}</div>
    </div>
  );
}

function SectionTitle({ title, icon, color = NAVY }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "28px 0 14px", borderLeft: `4px solid ${TEAL}`, paddingLeft: 10 }}>
      <span style={{ fontSize: 20 }}>{icon}</span>
      <h2 style={{ margin: 0, fontSize: 16, fontWeight: 800, color }}>{title}</h2>
    </div>
  );
}

function ChartCard({ title, children, note, width = "100%", badge, badgeColor = TEAL }) {
  return (
    <div style={{ background: "white", borderRadius: 12, padding: 18, boxShadow: "0 2px 12px rgba(0,0,0,0.08)", width, boxSizing: "border-box", border: "1px solid #E8F4FD" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: NAVY }}>{title}</div>
        {badge && <span style={{ background: badgeColor, color: "white", borderRadius: 20, padding: "2px 10px", fontSize: 10, fontWeight: 700 }}>{badge}</span>}
      </div>
      {children}
      {note && <div style={{ marginTop: 10, fontSize: 10, color: "#666", background: LGRAY, borderRadius: 6, padding: "6px 10px", borderLeft: `3px solid ${TEAL}` }}>⚕ {note}</div>}
    </div>
  );
}

function AlertBand({ text, color = RED, bg }) {
  return (
    <div style={{ background: bg || (color + "15"), border: `1.5px solid ${color}`, borderRadius: 8, padding: "10px 14px", fontSize: 11.5, color, fontWeight: 600, margin: "6px 0", display: "flex", gap: 8, alignItems: "center" }}>
      <span style={{ fontSize: 16 }}>⚠️</span> {text}
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "white", border: `1px solid ${TEAL}`, borderRadius: 8, padding: "8px 12px", boxShadow: "0 2px 8px rgba(0,0,0,0.12)", fontSize: 12 }}>
      <div style={{ fontWeight: 700, color: NAVY, marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || TEAL }}>
          {p.name}: <strong>{p.value}</strong>
        </div>
      ))}
    </div>
  );
};

// ─── ONGLETS ─────────────────────────────────────────────────────────────────
const TABS = [
  { id: "overview",    label: "Vue d'ensemble",   icon: "📊" },
  { id: "demo",        label: "Démographie",       icon: "👩" },
  { id: "risque",      label: "Facteurs de risque",icon: "⚠️" },
  { id: "contraception",label: "Contraception",    icon: "💊" },
  { id: "clinique",    label: "Clinique GEU",      icon: "🏥" },
  { id: "comportement",label: "Comportement sexuel",icon: "🔬" },
  { id: "croisee",     label: "Analyses croisées", icon: "🔄" },
  { id: "donnees",     label: "Données brutes",    icon: "🗃️" },
];

// ─── DONNÉES BRUTES (102 patientes × 24 variables) ───────────────────────────
const RAW_COLS = ["#","Âge","Tranche d'âge","Profession","Instruction","Sit. matrimoniale","Gestité","Parité","Avortements","Antéc. GEU","Infertilité","Chir. pelvienne","Type chirurgie","Salpingite","IST","Traitement IST","Doul. pelv.","Contraception","Type contra.","Âge 1er rapport","Partenaires","Tabagisme","Localisation GEU","Trompe","Rupture tubaire"];

const RAW_ROWS = [["1","10","<20","enseignant","Supérieur","Divorcée / Veuve","1","1.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","15","1","Non","Abdominale","Gauche","Non"],["2","25","25-29","Ménagère","Secondaire","Célibataire","2","1.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Oui","Contraceptif oral","23","1","Non","Abdominale","Droite","Non"],["3","23","20-24","Étudiante","Secondaire","Célibataire","2","1.0","—","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","21","1","Non","Ampullaire","Droite","Non"],["4","28","25-29","Ménagère","Secondaire","Union libre","1","1.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","—","—"],["5","26","25-29","Commerçante","Secondaire","Union libre","1","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","19","1","Non","—","—","—"],["6","25","25-29","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","20","1","Non","—","—","—"],["7","30","30-34","Commerçante","Secondaire","Union libre","3","2.0","0.0","Non","Non","Oui","Césarienne","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","—","—"],["8","22","20-24","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","19","1","Non","—","—","—"],["9","19","<20","Étudiante","Secondaire","Célibataire","1","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","—","—"],["10","24","20-24","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","19","1","Non","—","—","—"],["11","22","20-24","Étudiante","Supérieur","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","18","1","Non","—","—","—"],["12","23","20-24","Étudiante","Supérieur","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","18","1","Non","—","—","—"],["13","21","20-24","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","—","—"],["14","19","<20","Étudiante","Secondaire","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","17","1","Non","—","—","—"],["15","17","<20","Étudiante","Secondaire","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","16","1","Non","—","—","—"],["16","28","25-29","Commerçante","Secondaire","Mariée","4","4.0","0.0","Non","Non","Oui","Césarienne","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","—","—"],["17","32","30-34","Ménagère","Secondaire","Mariée","4","4.0","0.0","Non","Non","Oui","Césarienne","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","—","—"],["18","29","25-29","Infirmière","Supérieur","Mariée","2","2.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Oui","Contraceptif oral","20","1","Non","—","—","—"],["19","25","25-29","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","20","1","Non","—","—","—"],["20","30","30-34","Ménagère","Secondaire","Union libre","2","1.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Oui","Contraceptif oral","19","1","Non","—","—","—"],["21","24","20-24","Étudiante","Supérieur","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","17","1","Non","—","—","—"],["22","20","20-24","Étudiante","Supérieur","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","17","2 à 3","Non","—","—","—"],["23","18","<20","Étudiante","Secondaire","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","—","—"],["24","22","20-24","Étudiante","Supérieur","Célibataire","1","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","19","1","Non","—","—","—"],["25","26","25-29","Commerçante","Secondaire","Union libre","2","1.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Oui","Contraceptif oral","17","2 à 3","Non","—","—","—"],["26","24","20-24","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","20","1","Non","—","—","—"],["27","28","25-29","Infirmière","Supérieur","Union libre","1","1.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Oui","Oui","DIU (Stérilet)","19","1","Non","—","Droite","Non"],["28","35","35-39","Ménagère","Secondaire","Mariée","4","4.0","0.0","Non","Non","Oui","Césarienne","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","—","—"],["29","40","40-44","Ménagère","Primaire","Mariée","6","5.0","1.0","Non","Non","Oui","Césarienne","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","—","—"],["30","38","35-39","Ménagère","Secondaire","Mariée","5","4.0","1.0","Non","Non","Oui","Césarienne","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","—","—"],["31","22","20-24","Étudiante","Supérieur","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","18","1","Non","—","—","—"],["32","19","<20","Étudiante","Secondaire","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","17","1","Non","—","—","—"],["33","23","20-24","Étudiante","Secondaire","Célibataire","1","1.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","17","1","Non","Ovarienne","Droite","Non"],["34","27","25-29","Sage-femme","Supérieur","Union libre","2","1.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Oui","Contraceptif oral","20","1","Non","—","—","—"],["35","20","20-24","Étudiante","Secondaire","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","17","1","Non","—","—","—"],["36","24","20-24","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","20","1","Non","—","—","—"],["37","42","40-44","Ménagère","Primaire","Mariée","8","8.0","0.0","Non","Non","Oui","Césarienne","Non","Non","Inconnu","Non","Non","—","16","1","Non","—","—","—"],["38","41","40-44","Commerçante","Secondaire","Union libre","5","4.0","1.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","16","1","Non","—","—","—"],["39","19","<20","Étudiante","Secondaire","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","17","2 à 3","Non","—","—","—"],["40","22","20-24","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","19","1","Non","—","—","—"],["41","26","25-29","Commerçante","Secondaire","Union libre","1","1.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Oui","Implant","17","1","Non","—","—","—"],["42","44","40-44","Ménagère","Primaire","Mariée","9","8.0","1.0","Non","Non","Oui","Appendicectomie","Non","Non","Inconnu","Non","Non","—","15","1","Non","—","—","—"],["43","17","<20","Étudiante","Secondaire","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","15","1","Non","—","—","—"],["44","20","20-24","Étudiante","Secondaire","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","17","1","Non","—","—","—"],["45","35","35-39","Commerçante","Secondaire","Union libre","3","2.0","1.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Oui","Contraceptif oral","17","1","Non","—","—","—"],["46","21","20-24","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","19","1","Non","—","—","—"],["47","18","<20","Étudiante","Secondaire","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","—","—"],["48","23","20-24","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","22","1","Non","—","—","—"],["49","28","25-29","Infirmière","Supérieur","Mariée","2","2.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Oui","DIU (Stérilet)","20","1","Non","—","Droite","Non"],["50","46","45+","Ménagère","Secondaire","Mariée","6","5.0","1.0","Non","Non","Oui","Césarienne","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","—","—"],["51","25","25-29","Étudiante","Supérieur","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","18","2 à 3","Non","—","—","—"],["52","19","<20","Étudiante","Secondaire","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","—","—"],["53","22","20-24","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","19","1","Non","—","—","—"],["54","36","35-39","Ménagère","Secondaire","Mariée","4","4.0","0.0","Non","Non","Oui","Césarienne","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","—","—"],["55","40","40-44","Ménagère","Secondaire","Mariée","5","4.0","1.0","Non","Non","Oui","Césarienne","Non","Non","Inconnu","Non","Non","—","16","1","Non","—","—","—"],["56","23","20-24","Étudiante","Secondaire","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","20","1","Non","—","—","—"],["57","21","20-24","Étudiante","Supérieur","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","18","1","Non","—","—","—"],["58","18","<20","Étudiante","Secondaire","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","—","—"],["59","29","25-29","Enseignante","Supérieur","Mariée","1","1.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Oui","Contraceptif oral","22","1","Non","—","—","—"],["60","26","25-29","Commerçante","Secondaire","Union libre","2","1.0","1.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Oui","Implant","17","1","Non","—","—","—"],["61","20","20-24","Étudiante","Secondaire","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","18","1","Non","—","—","—"],["62","24","20-24","Commerçante","Secondaire","Union libre","2","1.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Oui","Oui","Contraceptif oral","17","2 à 3","Non","—","—","—"],["63","38","35-39","Ménagère","Secondaire","Mariée","5","4.0","1.0","Oui","Non","Oui","Appendicectomie","Non","Non","Inconnu","Non","Non","—","17","1","Non","Ovarienne","Droite","Oui"],["64","18","<20","Étudiante","Secondaire","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","16","1","Non","—","—","—"],["65","15","<20","Étudiante","Primaire","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","14","Plus de 3","Non","—","—","—"],["66","22","20-24","Étudiante","Supérieur","Célibataire","1","1.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Oui","Contraceptif oral","19","1","Non","—","—","—"],["67","33","30-34","Infirmière","Supérieur","Mariée","2","2.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Oui","DIU (Stérilet)","20","1","Non","—","Droite","Non"],["68","19","<20","Étudiante","Secondaire","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","17","1","Non","—","—","—"],["69","42","40-44","Ménagère","Secondaire","Mariée","5","4.0","1.0","Non","Non","Oui","Appendicectomie","Non","Non","Inconnu","Non","Non","—","16","1","Non","—","—","—"],["70","27","25-29","Commerçante","Secondaire","Union libre","2","1.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Oui","Contraceptif oral","17","1","Non","—","—","—"],["71","20","20-24","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","19","1","Non","—","—","—"],["72","23","20-24","Étudiante","Supérieur","Célibataire","1","0.0","1.0","Oui","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","18","1","Non","Ovarienne","Droite","Non"],["73","45","40-44","Ménagère","Primaire","Mariée","6","5.0","1.0","Non","Non","Oui","Appendicectomie","Non","Non","Inconnu","Non","Non","—","16","1","Non","—","—","—"],["74","18","<20","Étudiante","Secondaire","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","—","—"],["75","26","25-29","Technicienne","Supérieur","Union libre","1","1.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Oui","Implant","20","1","Non","—","—","—"],["76","22","20-24","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","20","1","Non","—","—","—"],["77","29","25-29","Commerçante","Secondaire","Union libre","2","2.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Oui","DIU (Stérilet)","17","1","Non","—","Gauche","Non"],["78","19","<20","Étudiante","Secondaire","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","17","2 à 3","Non","—","—","—"],["79","31","30-34","Enseignante","Supérieur","Mariée","2","2.0","0.0","Non","Non","Oui","Césarienne","Non","Non","Inconnu","Non","Oui","Contraceptif oral","20","1","Non","—","—","—"],["80","24","20-24","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","20","1","Non","—","—","—"],["81","36","35-39","Ménagère","Secondaire","Mariée","4","4.0","0.0","Oui","Non","Oui","Césarienne","Non","Non","Inconnu","Non","Non","—","17","1","Non","Ovarienne","Droite","Oui"],["82","20","20-24","Étudiante","Secondaire","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","17","2 à 3","Non","—","—","—"],["83","21","20-24","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","19","1","Non","—","—","—"],["84","43","40-44","Ménagère","Secondaire","Union libre","5","4.0","1.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","16","1","Non","—","—","—"],["85","26","25-29","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","20","1","Non","—","—","—"],["86","24","20-24","Commerçante","Secondaire","Union libre","1","1.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Oui","Contraceptif oral","17","1","Non","—","—","—"],["87","23","20-24","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","19","1","Non","—","—","—"],["88","19","<20","Étudiante","Secondaire","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","—","—"],["89","28","25-29","Infirmière","Supérieur","Union libre","1","1.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Oui","DIU (Stérilet)","19","1","Non","—","Gauche","Non"],["90","21","20-24","Étudiante","Secondaire","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","18","1","Non","—","—","—"],["91","38","35-39","Ménagère","Secondaire","Union libre","4","3.0","1.0","Oui","Non","Oui","Appendicectomie","Non","Oui","Chlamydia","Oui","Non","—","17","1","Non","—","Droite","Non"],["92","17","<20","Étudiante","Secondaire","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","16","Plus de 3","Non","—","—","—"],["93","44","40-44","Ménagère","Secondaire","Mariée","6","5.0","1.0","Non","Non","Oui","Césarienne","Non","Non","Inconnu","Non","Non","—","15","1","Non","—","—","—"],["94","22","20-24","Étudiante","Supérieur","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Non","—","18","2 à 3","Non","—","—","—"],["95","30","30-34","Ménagère","Secondaire","Mariée","3","2.0","1.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Oui","Contraceptif oral","17","1","Non","—","—","—"],["96","20","20-24","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","19","1","Non","—","—","—"],["97","25","25-29","Commerçante","Secondaire","Union libre","2","1.0","1.0","Non","Non","Non","—","Non","Oui","Chlamydia","Non","Oui","Implant","17","2 à 3","Non","—","—","—"],["98","19","<20","Étudiante","Secondaire","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","—","—"],["99","23","20-24","Étudiante","Supérieur","Célibataire","1","0.0","1.0","Non","Non","Non","—","Non","Oui","Gonocoque","Non","Non","—","18","Plus de 3","Non","—","—","—"],["100","35","35-39","Ménagère","Secondaire","Union libre","3","2.0","1.0","Oui","Oui","Oui","Autre (à préciser)","Non","Non","Inconnu","Oui","Oui","DIU (Stérilet)","17","1","Oui","—","Droite","Non"],["101","22","20-24","Étudiante","Supérieur","Célibataire","0","0.0","0.0","Non","Non","Non","—","Non","Non","Inconnu","Non","Non","—","20","1","Non","—","—","—"],["102","48","45+","Ménagère","Aucun","Mariée","6","5.0","1.0","Oui","Oui","Oui","Césarienne","Non","Non","Inconnu","Non","Non","—","17","1","Non","—","Droite","Non"]];

// ─── PAGE: OVERVIEW ───────────────────────────────────────────────────────────
function PageOverview() {
  return (
    <div>
      {/* KPI strip */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
        <KpiCard value="102" label="Patientes incluses" sub="Total étude" icon="👩" color={NAVY} />
        <KpiCard value="27,5 ans" label="Âge moyen" sub="± 8,8 ans" icon="📅" color={TEAL} />
        <KpiCard value="20,6 %" label="Antécédent d'IST" sub="Facteur infectieux n°1" icon="🦠" color={RED} alert />
        <KpiCard value="7,8 %" label="Récidive GEU" sub="8 patientes" icon="🔁" color={PURPLE} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 24 }}>
        <KpiCard value="56,9 %" label="Sans contraception" sub="Couverture insuffisante" icon="🚫" color={ORANGE} alert />
        <KpiCard value="21,6 %" label="Chirurgie pelvienne" sub="Facteur mécanique" icon="🔪" color={GREEN} />
        <KpiCard value="12,7 %" label="Douleurs pelviennes" sub="Chroniques" icon="💢" color={GRAY} />
        <KpiCard value="16,7 %" label="Rupture tubaire" sub="Parmi cas documentés" icon="🚨" color={RED} alert />
      </div>

      {/* Overview charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr", gap: 16, marginBottom: 16 }}>
        <ChartCard title="Répartition par tranche d'âge" note="67 % des patientes ont entre 20 et 34 ans — femmes en pleine période reproductive">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={DATA.age} barSize={26}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="n" name="Effectif" radius={[4,4,0,0]}>
                {DATA.age.map((_, i) => <Cell key={i} fill={i === 1 || i === 2 ? RED : TEAL} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Situation matrimoniale" note="68,6 % non mariées (célibataires ou union libre)">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={DATA.matrimoniale} cx="50%" cy="45%" outerRadius={78} dataKey="n" labelLine={false} label={renderCustomLabel}>
                {DATA.matrimoniale.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip formatter={(v, n, p) => [`${v} (${fmt(p.payload.pct)}%)`, p.payload.name]} />
              <Legend iconType="circle" iconSize={9} formatter={v => <span style={{ fontSize: 10 }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Radar des facteurs de risque" note="Vue synthétique de la prévalence de chaque facteur (%)">
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={DATA.facteurRadar} cx="50%" cy="50%">
              <PolarGrid stroke="#e0e0e0" />
              <PolarAngleAxis dataKey="facteur" tick={{ fontSize: 9 }} />
              <Radar name="Prévalence %" dataKey="pct" stroke={RED} fill={RED} fillOpacity={0.28} strokeWidth={2} />
              <Tooltip formatter={v => [`${v}%`]} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Alertes */}
      <SectionTitle title="Alertes & Points Clés" icon="🔴" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <AlertBand text="56,9 % des patientes n'utilisent aucune contraception → risque élevé de grossesse non planifiée et de GEU" color={RED} />
        <AlertBand text="20,6 % ont un antécédent d'IST (Chlamydia 95 %) → principal facteur infectieux de lésion tubaire" color={ORANGE} />
        <AlertBand text="16,7 % des GEU documentées présentent une rupture tubaire → urgence vitale" color={PURPLE} />
        <AlertBand text="7,8 % de récidive GEU → un suivi rapproché post-GEU est impératif" color={NAVY} bg="#D6EAF8" />
      </div>

      {/* Mini résumé textuel */}
      <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
        {[
          { icon: "📌", title: "Profil type", text: "Femme jeune de 27,5 ans, célibataire (41 %), avec niveau d'instruction secondaire ou supérieur (93 %), sans contraception (57 %)." },
          { icon: "⚠️", title: "Principaux risques", text: "IST (Chlamydia), chirurgie pelvienne antérieure (césarienne), absence de contraception, multiplicité des partenaires sexuels." },
          { icon: "💡", title: "Levier d'action", text: "Dépistage IST systématique, éducation contraceptive ciblée 20-30 ans, protocoles de diagnostic précoce de la GEU." },
        ].map((c, i) => (
          <div key={i} style={{ background: LGRAY, borderRadius: 10, padding: 14, border: `1px solid #BEE3F8` }}>
            <div style={{ fontSize: 18, marginBottom: 6 }}>{c.icon}</div>
            <div style={{ fontSize: 12, fontWeight: 800, color: NAVY, marginBottom: 5 }}>{c.title}</div>
            <div style={{ fontSize: 11, color: "#444", lineHeight: 1.5 }}>{c.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PAGE: DÉMOGRAPHIE ────────────────────────────────────────────────────────
function PageDemo() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
        <KpiCard value="102" label="Patientes" sub="N total" icon="👩" color={NAVY} />
        <KpiCard value="27,5 ans" label="Âge moyen" sub="± 8,8 ans" icon="📅" color={TEAL} />
        <KpiCard value="2,0" label="Gestité moyenne" sub="Grossesses" icon="🤰" color={GREEN} />
        <KpiCard value="1,6" label="Parité moyenne" sub="Accouchements" icon="👶" color={PURPLE} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 16, marginBottom: 16 }}>
        <ChartCard title="Distribution par tranche d'âge" badge="Clé" badgeColor={RED} note="30,4 % dans la tranche 20-24 ans. Âge médian estimé à 22 ans — population très jeune">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={DATA.age} barSize={30}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} formatter={(v) => [v, "Patientes"]} />
              <Bar dataKey="n" name="Effectif" radius={[5,5,0,0]}>
                {DATA.age.map((_, i) => <Cell key={i} fill={[MINT, RED, TEAL, NAVY, ORANGE, PURPLE, GRAY][i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Niveau d'instruction" note="93,1 % ont atteint le secondaire ou le supérieur">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={DATA.instruction} cx="50%" cy="45%" outerRadius={85} innerRadius={35} dataKey="n" labelLine={false} label={renderCustomLabel}>
                {DATA.instruction.map((_, i) => <Cell key={i} fill={[NAVY, TEAL, MINT, GRAY][i]} />)}
              </Pie>
              <Tooltip formatter={(v, n, p) => [`${v} patientes (${fmt(p.payload.pct)}%)`, p.payload.name]} />
              <Legend iconType="circle" iconSize={9} formatter={v => <span style={{ fontSize: 10 }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        <ChartCard title="Situation matrimoniale" note="41 % célibataires — peut réduire l'accès aux soins gynécologiques préventifs">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={DATA.matrimoniale} cx="50%" cy="45%" outerRadius={75} dataKey="n" labelLine={false} label={renderCustomLabel}>
                {DATA.matrimoniale.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip formatter={(v, n, p) => [`${v} (${fmt(p.payload.pct)}%)`, p.payload.name]} />
              <Legend iconType="circle" iconSize={8} formatter={v => <span style={{ fontSize: 9.5 }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Distribution de la gestité" note="Gestité moyenne = 2,0 grossesses. 22,5 % nulligestites">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={DATA.gestite} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="n" name="Patientes" fill={TEAL} radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Âge au premier rapport sexuel" note="29,4 % ont eu leur premier rapport avant 17 ans — sexualité précoce">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={DATA.ageRapport} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="n" name="Patientes" radius={[4,4,0,0]}>
                {DATA.ageRapport.map((_, i) => <Cell key={i} fill={i <= 1 ? RED : TEAL} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}

// ─── PAGE: FACTEURS DE RISQUE ──────────────────────────────────────────────────
function PageRisque() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
        <KpiCard value="20,6 %" label="Antécédent IST" sub="21 / 102 patientes" icon="🦠" color={RED} alert />
        <KpiCard value="21,6 %" label="Chirurgie pelvienne" sub="22 / 102 patientes" icon="🔪" color={NAVY} />
        <KpiCard value="7,8 %" label="Récidive GEU" sub="8 / 102 patientes" icon="🔁" color={PURPLE} />
        <KpiCard value="12,7 %" label="Douleurs pelviennes" sub="13 / 102 patientes" icon="💢" color={ORANGE} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <ChartCard title="Antécédent d'IST — Vue globale" badge="Facteur n°1" badgeColor={RED}
          note="95,2 % des IST documentées = Chlamydia trachomatis, agent silencieux (asymptomatique dans 70-80 % des cas)">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={DATA.ist} cx="50%" cy="45%" outerRadius={75} innerRadius={30} dataKey="n" labelLine={false} label={renderCustomLabel}>
                <Cell fill="#E8F4FD" />
                <Cell fill={RED} />
              </Pie>
              <Tooltip formatter={(v, n, p) => [`${v} (${fmt(p.payload.pct)}%)`, p.payload.name]} />
              <Legend iconType="circle" iconSize={9} formatter={v => <span style={{ fontSize: 10 }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <div style={{ flex: 1, background: "#FADBD8", borderRadius: 8, padding: "8px 12px", textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: RED }}>20</div>
              <div style={{ fontSize: 10, color: RED, fontWeight: 600 }}>Chlamydia</div>
            </div>
            <div style={{ flex: 1, background: "#EBF5FB", borderRadius: 8, padding: "8px 12px", textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: PURPLE }}>1</div>
              <div style={{ fontSize: 10, color: PURPLE, fontWeight: 600 }}>Gonocoque</div>
            </div>
          </div>
        </ChartCard>

        <ChartCard title="Antécédent de chirurgie pelvienne"
          note="Césarienne = 68,2 % des chirurgies. Les adhérences post-opératoires perturbent la motilité tubaire">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={DATA.chirurgie} cx="50%" cy="45%" outerRadius={75} innerRadius={30} dataKey="n" labelLine={false} label={renderCustomLabel}>
                <Cell fill="#D6EAF8" />
                <Cell fill={NAVY} />
              </Pie>
              <Tooltip formatter={(v, n, p) => [`${v} (${fmt(p.payload.pct)}%)`, p.payload.name]} />
              <Legend iconType="circle" iconSize={9} formatter={v => <span style={{ fontSize: 10 }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
          <ResponsiveContainer width="100%" height={90}>
            <BarChart data={DATA.chirType} layout="vertical" barSize={16}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 9.5 }} width={95} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="n" name="Effectif" fill={NAVY} radius={[0,4,4,0]}>
                {DATA.chirType.map((_, i) => <Cell key={i} fill={[NAVY, TEAL, GRAY][i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        <ChartCard title="Antécédent de GEU (récidive)" badge="7,8 %" badgeColor={PURPLE}
          note="Risque de récidive estimé à 10-20 % selon littérature. Suivi systématique post-GEU indispensable">
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={DATA.geuAntecedent} cx="50%" cy="50%" outerRadius={70} dataKey="n" labelLine={false} label={renderCustomLabel}>
                <Cell fill="#D5F5E3" />
                <Cell fill={PURPLE} />
              </Pie>
              <Tooltip formatter={(v, n, p) => [`${v} (${fmt(p.payload.pct)}%)`, p.payload.name]} />
              <Legend iconType="circle" iconSize={8} formatter={v => <span style={{ fontSize: 9.5 }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Autres facteurs de risque" note="Douleurs pelviennes chroniques = signal d'alerte de pathologie tubaire sous-jacente">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={DATA.autresFacteurs} layout="vertical" barSize={18}>
              <XAxis type="number" tick={{ fontSize: 10 }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={100} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="n" name="Patientes" radius={[0,4,4,0]}>
                {DATA.autresFacteurs.map((_, i) => <Cell key={i} fill={[GREEN, TEAL, ORANGE, GRAY][i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Radar des facteurs de risque (%)" note="Vue synthétique — IST et chirurgie pelvienne dominent le profil de risque">
          <ResponsiveContainer width="100%" height={180}>
            <RadarChart data={DATA.facteurRadar} cx="50%" cy="50%">
              <PolarGrid stroke="#ddd" />
              <PolarAngleAxis dataKey="facteur" tick={{ fontSize: 8.5 }} />
              <Radar dataKey="pct" stroke={RED} fill={RED} fillOpacity={0.25} strokeWidth={2} />
              <Tooltip formatter={v => [`${v}%`, "Prévalence"]} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div style={{ marginTop: 16 }}>
        <AlertBand text="Association clé : Les patientes avec IST ont 2× plus de risque de récidive GEU (14,3 % vs 6,2 % sans IST). La Chlamydia endommage les cils tubaires de manière irréversible." color={RED} />
        <AlertBand text="Cumul de risque : IST + chirurgie pelvienne = profil à très haut risque de GEU et d'infertilité tubaire future." color={ORANGE} />
      </div>
    </div>
  );
}

// ─── PAGE: CONTRACEPTION ──────────────────────────────────────────────────────
function PageContraception() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
        <KpiCard value="56,9 %" label="Sans contraception" sub="58 / 102 patientes" icon="🚫" color={RED} alert />
        <KpiCard value="43,1 %" label="Avec contraception" sub="44 / 102 patientes" icon="💊" color={GREEN} />
        <KpiCard value="56,8 %" label="Contraceptif oral" sub="Parmi utilisatrices" icon="💊" color={TEAL} />
        <KpiCard value="15,9 %" label="DIU (Stérilet)" sub="⚠ Risque GEU résiduel" icon="⚠" color={ORANGE} alert />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 16, marginBottom: 16 }}>
        <ChartCard title="Utilisation de la contraception" badge="Alerte" badgeColor={RED}
          note="56,9 % sans aucune contraception → risque de grossesse non planifiée et indirectement de GEU très élevé">
          <ResponsiveContainer width="100%" height={230}>
            <PieChart>
              <Pie data={DATA.contraception} cx="50%" cy="45%" outerRadius={85} innerRadius={35} dataKey="n" labelLine={false} label={renderCustomLabel}>
                <Cell fill={RED} />
                <Cell fill={GREEN} />
              </Pie>
              <Tooltip formatter={(v, n, p) => [`${v} (${fmt(p.payload.pct)}%)`, p.payload.name]} />
              <Legend iconType="circle" iconSize={9} formatter={v => <span style={{ fontSize: 11 }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Types de contraception utilisés (parmi 44 utilisatrices)" badge="44 patientes" badgeColor={TEAL}
          note="Le DIU (15,9 %) ne protège PAS contre la GEU. En cas de grossesse accidentelle sous DIU, le risque d'implantation ectopique est 6× plus élevé">
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={DATA.contraType} layout="vertical" barSize={22}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10 }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={110} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="n" name="Effectif" radius={[0,5,5,0]}>
                {DATA.contraType.map((_, i) => <Cell key={i} fill={[TEAL, ORANGE, GREEN, NAVY, PURPLE, GRAY][i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Explication des méthodes */}
      <SectionTitle title="Évaluation des méthodes par rapport au risque GEU" icon="🎯" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
        {[
          { method: "Contraceptif oral", pct: "56,8 %", risk: "Faible", color: GREEN, icon: "✅", detail: "Protège efficacement contre la GEU. Méthode la plus utilisée dans cet échantillon." },
          { method: "DIU (Stérilet)", pct: "15,9 %", risk: "Attention", color: ORANGE, icon: "⚠️", detail: "Ne protège PAS contre la GEU. En cas de grossesse accidentelle, risque ectopique x6. Information patiente obligatoire." },
          { method: "Implant", pct: "11,4 %", risk: "Faible", color: GREEN, icon: "✅", detail: "Très efficace. Protection contre GEU par inhibition ovulation. Faible risque ectopique résiduel." },
          { method: "Préservatifs", pct: "9,1 %", risk: "Double", color: TEAL, icon: "🛡️", detail: "Double protection : contre la grossesse ET les IST. À promouvoir en priorité, notamment pour prévenir la Chlamydia." },
          { method: "Injectable", pct: "4,5 %", risk: "Faible", color: GREEN, icon: "✅", detail: "Progestatif injectables. Protection correcte contre la GEU. Peu utilisé dans cet échantillon." },
          { method: "Pas de contraception", pct: "56,9 %", risk: "Élevé", color: RED, icon: "🚨", detail: "Principal problème identifié. Absence totale de protection contre la grossesse et les IST." },
        ].map((m, i) => (
          <div key={i} style={{ background: "white", borderRadius: 10, padding: 14, border: `1.5px solid ${m.color}30`, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontSize: 18 }}>{m.icon}</span>
              <span style={{ background: m.color, color: "white", borderRadius: 20, padding: "2px 8px", fontSize: 9, fontWeight: 700 }}>Risque GEU : {m.risk}</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 800, color: NAVY, marginBottom: 2 }}>{m.method}</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: m.color, marginBottom: 6 }}>{m.pct}</div>
            <div style={{ fontSize: 10.5, color: "#555", lineHeight: 1.5 }}>{m.detail}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PAGE: CLINIQUE ───────────────────────────────────────────────────────────
function PageClinique() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
        <KpiCard value="9 cas" label="GEU localisées" sub="Sur 102 patientes" icon="📍" color={TEAL} />
        <KpiCard value="44,4 %" label="Ovarienne" sub="Localisation la + fréquente" icon="🥚" color={NAVY} />
        <KpiCard value="66,7 %" label="Trompe droite" sub="Prédominance droite" icon="➡️" color={GREEN} />
        <KpiCard value="16,7 %" label="Rupture tubaire" sub="Urgence vitale" icon="🚨" color={RED} alert />
      </div>

      <AlertBand text="Note sur la complétude des données : Seulement 9 à 12 cas sur 102 ont une documentation clinique complète (localisation, trompe, rupture). Cela souligne la nécessité d'améliorer la traçabilité dans les services de gynécologie-obstétrique." color={NAVY} bg="#D6EAF8" />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginTop: 16 }}>
        <ChartCard title="Localisation de la GEU" badge="9 cas documentés" badgeColor={TEAL}
          note="Localisation ovarienne inhabituellement élevée (44 % vs < 5 % en littérature). Possible biais de sélection ou particularité locale.">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={DATA.localisation} cx="50%" cy="45%" outerRadius={80} dataKey="n" labelLine={false} label={renderCustomLabel}>
                {DATA.localisation.map((_, i) => <Cell key={i} fill={[NAVY, TEAL, MINT][i]} />)}
              </Pie>
              <Tooltip formatter={(v, n, p) => [`${v} cas (${fmt(p.payload.pct)}%)`, p.payload.name]} />
              <Legend iconType="circle" iconSize={9} formatter={v => <span style={{ fontSize: 10 }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Trompe atteinte" badge="9 cas documentés" badgeColor={GREEN}
          note="Prédominance trompe droite (67 %) — corrélation possible avec antécédents d'appendicite/appendicectomie">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={DATA.trompe} cx="50%" cy="45%" outerRadius={80} dataKey="n" labelLine={false} label={renderCustomLabel}>
                <Cell fill={RED} />
                <Cell fill={TEAL} />
              </Pie>
              <Tooltip formatter={(v, n, p) => [`${v} cas (${fmt(p.payload.pct)}%)`, p.payload.name]} />
              <Legend iconType="circle" iconSize={9} formatter={v => <span style={{ fontSize: 10 }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Rupture tubaire" badge="12 cas documentés" badgeColor={RED}
          note="16,7 % de rupture tubaire → hémorragie interne potentiellement fatale. Le diagnostic précoce (β-hCG + écho) est vital.">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={DATA.rupture} cx="50%" cy="45%" outerRadius={80} dataKey="n" labelLine={false} label={renderCustomLabel}>
                <Cell fill={GREEN} />
                <Cell fill={RED} />
              </Pie>
              <Tooltip formatter={(v, n, p) => [`${v} cas (${fmt(p.payload.pct)}%)`, p.payload.name]} />
              <Legend iconType="circle" iconSize={9} formatter={v => <span style={{ fontSize: 10 }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Tableau clinique comparatif */}
      <SectionTitle title="Fiche Clinique de Référence — GEU" icon="📋" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {[
          { title: "Localisations (littérature vs cette étude)", rows: [
            ["Localisation", "Littérature", "Cette étude"],
            ["Tubaire (ampullaire)", "> 95 %", "22,2 %"],
            ["Ovarienne", "< 3 %", "44,4 % ⚠"],
            ["Abdominale", "< 1,5 %", "33,3 % ⚠"],
          ]},
          { title: "Indicateurs cliniques clés", rows: [
            ["Indicateur", "Résultat", "Signification"],
            ["Trompe droite", "66,7 %", "Prédominance droite"],
            ["Rupture tubaire", "16,7 %", "Urgence chirurgicale"],
            ["GEU documentées", "9 / 102", "Complétude à améliorer"],
          ]},
        ].map((tbl, ti) => (
          <div key={ti} style={{ background: "white", borderRadius: 10, overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", border: "1px solid #E8F4FD" }}>
            <div style={{ background: NAVY, color: "white", padding: "10px 14px", fontSize: 12, fontWeight: 700 }}>{tbl.title}</div>
            {tbl.rows.map((row, ri) => (
              <div key={ri} style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr", background: ri === 0 ? TEAL : ri % 2 === 0 ? LGRAY : "white", padding: "8px 14px", borderBottom: "1px solid #f0f0f0" }}>
                {row.map((cell, ci) => (
                  <span key={ci} style={{ fontSize: ri === 0 ? 10 : 11, fontWeight: ri === 0 || ci === 0 ? 700 : 400, color: ri === 0 ? "white" : (cell.includes("⚠") ? RED : NAVY) }}>
                    {cell}
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PAGE: COMPORTEMENT SEXUEL ────────────────────────────────────────────────
function PageComportement() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
        <KpiCard value="80,4 %" label="1 seul partenaire" sub="82 / 102 patientes" icon="👫" color={GREEN} />
        <KpiCard value="19,6 %" label="Partenaires multiples" sub="20 / 102 patientes" icon="⚠" color={RED} alert />
        <KpiCard value="17 ans" label="Âge médian 1er rapport" sub="Mode de la distribution" icon="📅" color={TEAL} />
        <KpiCard value="3,9 %" label="Tabagisme" sub="4 / 102 patientes" icon="🚬" color={GRAY} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 16, marginBottom: 16 }}>
        <ChartCard title="Nombre de partenaires sexuels"
          note="19,6 % avec partenaires multiples → risque d'exposition aux IST et donc de lésion tubaire chronique">
          <ResponsiveContainer width="100%" height={230}>
            <PieChart>
              <Pie data={DATA.partenaires} cx="50%" cy="45%" outerRadius={80} dataKey="n" labelLine={false} label={renderCustomLabel}>
                <Cell fill={GREEN} />
                <Cell fill={ORANGE} />
                <Cell fill={RED} />
              </Pie>
              <Tooltip formatter={(v, n, p) => [`${v} (${fmt(p.payload.pct)}%)`, p.payload.name]} />
              <Legend iconType="circle" iconSize={9} formatter={v => <span style={{ fontSize: 10 }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Âge au premier rapport sexuel"
          note="17 ans = mode de la distribution. Sexualité précoce (< 17 ans) chez 19,6 % → durée d'exposition aux IST plus longue">
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={DATA.ageRapport} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10.5 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="n" name="Patientes" radius={[4,4,0,0]}>
                {DATA.ageRapport.map((_, i) => <Cell key={i} fill={i <= 1 ? RED : (i === 2 ? NAVY : TEAL)} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <SectionTitle title="Liens entre comportement sexuel et risque GEU" icon="🔗" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
        {[
          { icon: "🔗", title: "Partenaires multiples → IST", detail: "La multiplicité des partenaires augmente le risque d'IST, notamment de Chlamydose et gonorrhée. Ces infections, souvent asymptomatiques, endommagent silencieusement les trompes.", color: RED },
          { icon: "🕐", title: "Sexualité précoce → durée d'exposition", detail: "Un premier rapport avant 17 ans allonge la durée potentielle d'exposition aux IST avant toute grossesse, augmentant le risque de lésions tubaires cumulées.", color: ORANGE },
          { icon: "🚬", title: "Tabagisme (3,9 %)", detail: "Facteur vasoconstricteur reconnu sur les trompes de Fallope. Peu fréquent dans cette population, son impact global est limité mais non négligeable chez les 4 patientes concernées.", color: GRAY },
        ].map((c, i) => (
          <div key={i} style={{ background: "white", borderRadius: 10, padding: 16, border: `1.5px solid ${c.color}30`, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 22, marginBottom: 8 }}>{c.icon}</div>
            <div style={{ fontSize: 13, fontWeight: 800, color: NAVY, marginBottom: 6 }}>{c.title}</div>
            <div style={{ fontSize: 10.5, color: "#555", lineHeight: 1.6 }}>{c.detail}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PAGE: ANALYSES CROISÉES ──────────────────────────────────────────────────
function PageCroisee() {
  const crossData = [
    { cat: "IST : Non", taux: 6.2,  n: 5,  total: 81, color: TEAL },
    { cat: "IST : Oui", taux: 14.3, n: 3,  total: 21, color: RED  },
    { cat: "Chir.: Non",taux: 7.5,  n: 6,  total: 80, color: TEAL },
    { cat: "Chir.: Oui",taux: 9.1,  n: 2,  total: 22, color: NAVY },
    { cat: "Contra: Non",taux: 8.6, n: 5,  total: 58, color: ORANGE },
    { cat: "Contra: Oui",taux: 6.8, n: 3,  total: 44, color: GREEN },
    { cat: "20-29 ans",  taux: 9.8, n: 5,  total: 51, color: PURPLE },
    { cat: "Autre âge",  taux: 5.9, n: 3,  total: 51, color: GRAY },
  ];

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
        <KpiCard value="14,3 %" label="Récidive si IST" sub="vs 6,2 % sans IST" icon="🦠" color={RED} alert />
        <KpiCard value="9,1 %" label="Récidive si Chirurgie" sub="vs 7,5 % sans chir." icon="🔪" color={NAVY} />
        <KpiCard value="8,6 %" label="Récidive sans contra." sub="vs 6,8 % avec contra." icon="🚫" color={ORANGE} />
        <KpiCard value="×2,3" label="Risque IST → GEU" sub="Ratio de risque" icon="📈" color={RED} alert />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16, marginBottom: 16 }}>
        <ChartCard title="Taux de récidive GEU selon les facteurs de risque (%)" badge="Analyse croisée" badgeColor={NAVY}
          note="Les patientes avec IST ont 2,3 fois plus de risque de récidive GEU. L'IST est le facteur le plus discriminant.">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={crossData} barSize={28} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10 }} domain={[0, 20]} unit="%" />
              <YAxis type="category" dataKey="cat" tick={{ fontSize: 10 }} width={85} />
              <Tooltip formatter={v => [`${v}%`, "Taux de récidive GEU"]} />
              <Bar dataKey="taux" name="Taux récidive %" radius={[0,5,5,0]}>
                {crossData.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Matrice IST × Antécédent GEU" note="La Chlamydia augmente significativement le risque de récidive GEU">
          <div style={{ marginTop: 8 }}>
            {/* Matrix */}
            {[
              ["", "GEU : Non", "GEU : Oui", "Total"],
              ["IST : Non", "76 (93,8 %)", "5 (6,2 %)", "81"],
              ["IST : Oui", "18 (85,7 %)", "3 (14,3 %)", "21"],
              ["Total", "94", "8", "102"],
            ].map((row, ri) => (
              <div key={ri} style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr 1fr 0.7fr", borderBottom: "1px solid #eee" }}>
                {row.map((cell, ci) => (
                  <div key={ci} style={{
                    padding: "9px 8px", fontSize: 10.5,
                    fontWeight: ri === 0 || ci === 0 ? 700 : 400,
                    background: ri === 0 ? TEAL : (ri === 3 || ci === 3 ? "#F0F8F8" : (ri === 2 && ci === 2 ? "#FADBD8" : "white")),
                    color: ri === 0 ? "white" : (ri === 2 && ci === 2 ? RED : NAVY),
                    textAlign: ci > 0 ? "center" : "left",
                  }}>
                    {cell}
                  </div>
                ))}
              </div>
            ))}
            <div style={{ marginTop: 10, padding: "8px 10px", background: "#FADBD8", borderRadius: 6, fontSize: 10, color: RED, fontWeight: 600 }}>
              ↑ 14,3 % de récidive GEU si IST vs 6,2 % sans IST = ratio ×2,3
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Summary table */}
      <SectionTitle title="Tableau de synthèse des associations" icon="📊" />
      <div style={{ background: "white", borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
        {[
          ["Facteur de risque", "N exposées", "N sans expo.", "Taux récidive exposées", "Taux récidive non-expo.", "Ratio de risque", "Interprétation"],
          ["Antécédent IST", "21", "81", "14,3 %", "6,2 %", "×2,3", "Association significative"],
          ["Chirurgie pelvienne", "22", "80", "9,1 %", "7,5 %", "×1,2", "Légère association"],
          ["Sans contraception", "58", "44", "8,6 %", "6,8 %", "×1,3", "Association modérée"],
          ["Âge 20-29 ans", "51", "51", "9,8 %", "5,9 %", "×1,7", "Association notable"],
        ].map((row, ri) => (
          <div key={ri} style={{ display: "grid", gridTemplateColumns: "1.3fr 0.7fr 0.7fr 1fr 1fr 0.7fr 1.2fr", borderBottom: "1px solid #f0f0f0" }}>
            {row.map((cell, ci) => (
              <div key={ci} style={{
                padding: "9px 10px", fontSize: ri === 0 ? 9.5 : 10.5,
                fontWeight: ri === 0 || ci === 0 ? 700 : 400,
                background: ri === 0 ? NAVY : (ri % 2 === 0 ? LGRAY : "white"),
                color: ri === 0 ? "white" : (ci === 5 && ri === 1 ? RED : NAVY),
              }}>
                {cell}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PAGE: DONNÉES BRUTES ─────────────────────────────────────────────────────
function PageDonnees() {
  const [search, setSearch]         = useState("");
  const [filterCol, setFilterCol]   = useState("Tous");
  const [filterVal, setFilterVal]   = useState("Tous");
  const [sortCol, setSortCol]       = useState(null);
  const [sortDir, setSortDir]       = useState("asc");
  const [page, setPage]             = useState(1);
  const [highlightIST, setHighlightIST]   = useState(false);
  const [highlightGEU, setHighlightGEU]   = useState(false);
  const [highlightRup, setHighlightRup]   = useState(false);
  const ROWS_PER_PAGE = 15;

  // Colonnes filtrables avec leurs index
  const FILTER_COLS = [
    "Tous","Tranche d'âge","Instruction","Sit. matrimoniale",
    "Antéc. GEU","IST","Chir. pelvienne","Contraception","Partenaires",
    "Tabagisme","Localisation GEU","Trompe","Rupture tubaire"
  ];
  const colIdx = (name) => RAW_COLS.indexOf(name);

  // Valeurs uniques pour le filtre valeur
  const uniqueVals = () => {
    if (filterCol === "Tous") return [];
    const idx = colIdx(filterCol);
    if (idx < 0) return [];
    const vals = [...new Set(RAW_ROWS.map(r => r[idx]))].sort();
    return vals;
  };

  // Filtrage + recherche
  let filtered = RAW_ROWS.filter(row => {
    const matchSearch = search === "" || row.some(cell => cell.toLowerCase().includes(search.toLowerCase()));
    const matchFilter = filterCol === "Tous" || filterVal === "Tous" || row[colIdx(filterCol)] === filterVal;
    return matchSearch && matchFilter;
  });

  // Tri
  if (sortCol !== null) {
    filtered = [...filtered].sort((a, b) => {
      const va = a[sortCol], vb = b[sortCol];
      const na = parseFloat(va), nb = parseFloat(vb);
      if (!isNaN(na) && !isNaN(nb)) return sortDir === "asc" ? na - nb : nb - na;
      return sortDir === "asc" ? va.localeCompare(vb) : vb.localeCompare(va);
    });
  }

  const totalPages = Math.ceil(filtered.length / ROWS_PER_PAGE);
  const pageRows = filtered.slice((page - 1) * ROWS_PER_PAGE, page * ROWS_PER_PAGE);

  const handleSort = (idx) => {
    if (sortCol === idx) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortCol(idx); setSortDir("asc"); }
    setPage(1);
  };

  const handleFilter = (col) => {
    setFilterCol(col);
    setFilterVal("Tous");
    setPage(1);
  };

  // Coloration conditionnelle d'une cellule
  const cellStyle = (row, ci, val) => {
    const base = { padding: "7px 8px", fontSize: 11, borderBottom: "1px solid #EEF2F7", whiteSpace: "nowrap", color: NAVY };
    if (ci === 0) return { ...base, fontWeight: 700, color: GRAY, textAlign: "center", width: 32, background: "#F8FBFD" };
    if (val === "—") return { ...base, color: "#CCC", textAlign: "center" };
    if (val === "Oui" && (ci === 8 || ci === 13)) return { ...base, background: "#FADBD8", color: RED, fontWeight: 700, textAlign: "center" };
    if (val === "Oui" && ci === 24) return { ...base, background: "#FADBD8", color: RED, fontWeight: 700, textAlign: "center" };
    if (val === "Oui" && (ci === 9 || ci === 10 || ci === 16)) return { ...base, background: "#FEF9E7", color: ORANGE, fontWeight: 600, textAlign: "center" };
    if (val === "Non" && (ci === 8 || ci === 9 || ci === 10 || ci === 13 || ci === 16 || ci === 24)) return { ...base, textAlign: "center", color: "#aaa" };
    if (ci === 2) return { ...base, background: "#F0FAF8", fontWeight: 600, textAlign: "center" };
    if (ci === 1) return { ...base, fontWeight: 700, color: TEAL, textAlign: "center" };
    if (["Abdominale","Ampullaire","Ovarienne"].includes(val)) return { ...base, background: "#EBF5FB", color: NAVY, fontWeight: 600, textAlign: "center" };
    if (["Droite","Gauche"].includes(val)) return { ...base, textAlign: "center" };
    return { ...base };
  };

  // Highlight de ligne
  const rowBg = (row, ri) => {
    if (highlightGEU && row[8] === "Oui") return "#FADBD8";
    if (highlightIST && row[13] === "Oui") return "#FEF9E7";
    if (highlightRup && row[24] === "Oui") return "#F9EBEA";
    return ri % 2 === 0 ? "#FAFCFE" : "white";
  };

  return (
    <div>
      {/* Stats rapides */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 10, marginBottom: 18 }}>
        <KpiCard value="102" label="Patientes totales" sub="Base complète" icon="👩" color={NAVY} />
        <KpiCard value="24" label="Variables" sub="Par patiente" icon="📋" color={TEAL} />
        <KpiCard value="21" label="Avec IST" sub="20,6 % de la cohorte" icon="🦠" color={RED} />
        <KpiCard value="22" label="Chirurgie pelvienne" sub="21,6 % de la cohorte" icon="🔪" color={PURPLE} />
        <KpiCard value="8" label="Récidive GEU" sub="7,8 % de la cohorte" icon="🔁" color={ORANGE} />
      </div>

      {/* Barre d'outils */}
      <div style={{ background: "white", borderRadius: 12, padding: "14px 18px", marginBottom: 14, boxShadow: "0 2px 10px rgba(0,0,0,0.07)", border: "1px solid #E8F4FD" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
          {/* Recherche globale */}
          <div style={{ position: "relative", flex: "1 1 200px", minWidth: 180 }}>
            <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: GRAY, fontSize: 14 }}>🔍</span>
            <input
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              placeholder="Rechercher dans toutes les colonnes…"
              style={{ width: "100%", paddingLeft: 32, paddingRight: 10, paddingTop: 8, paddingBottom: 8, border: `1.5px solid ${TEAL}`, borderRadius: 8, fontSize: 12, color: NAVY, outline: "none", boxSizing: "border-box" }}
            />
          </div>

          {/* Filtre colonne */}
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 11, color: GRAY, fontWeight: 600 }}>Filtrer par :</span>
            <select value={filterCol} onChange={e => handleFilter(e.target.value)}
              style={{ padding: "7px 10px", border: `1.5px solid #DDD`, borderRadius: 8, fontSize: 11, color: NAVY, background: "white", cursor: "pointer" }}>
              {FILTER_COLS.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          {/* Filtre valeur */}
          {filterCol !== "Tous" && (
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 11, color: GRAY, fontWeight: 600 }}>Valeur :</span>
              <select value={filterVal} onChange={e => { setFilterVal(e.target.value); setPage(1); }}
                style={{ padding: "7px 10px", border: `1.5px solid ${TEAL}`, borderRadius: 8, fontSize: 11, color: NAVY, background: "white", cursor: "pointer" }}>
                <option>Tous</option>
                {uniqueVals().map(v => <option key={v}>{v}</option>)}
              </select>
            </div>
          )}

          {/* Séparateur */}
          <div style={{ width: 1, height: 28, background: "#DDD" }} />

          {/* Surbrillances */}
          <span style={{ fontSize: 11, color: GRAY, fontWeight: 600 }}>Mettre en évidence :</span>
          {[
            { label: "Cas IST", state: highlightIST, set: setHighlightIST, color: ORANGE },
            { label: "Récidive GEU", state: highlightGEU, set: setHighlightGEU, color: RED },
            { label: "Rupture tubaire", state: highlightRup, set: setHighlightRup, color: PURPLE },
          ].map(h => (
            <button key={h.label} onClick={() => h.set(v => !v)}
              style={{ padding: "6px 12px", borderRadius: 20, border: `1.5px solid ${h.color}`, background: h.state ? h.color : "white", color: h.state ? "white" : h.color, fontSize: 10.5, fontWeight: 700, cursor: "pointer", transition: "all 0.15s" }}>
              {h.state ? "✓ " : ""}{h.label}
            </button>
          ))}

          {/* Reset */}
          {(search || filterCol !== "Tous" || filterVal !== "Tous") && (
            <button onClick={() => { setSearch(""); setFilterCol("Tous"); setFilterVal("Tous"); setPage(1); }}
              style={{ padding: "6px 12px", borderRadius: 20, border: `1.5px solid ${GRAY}`, background: "#f5f5f5", color: GRAY, fontSize: 10.5, fontWeight: 700, cursor: "pointer" }}>
              ✕ Réinitialiser
            </button>
          )}

          {/* Compteur */}
          <div style={{ marginLeft: "auto", fontSize: 11, color: GRAY, fontWeight: 600 }}>
            {filtered.length} / 102 patientes
          </div>
        </div>

        {/* Légende des couleurs */}
        <div style={{ display: "flex", gap: 16, marginTop: 10, flexWrap: "wrap" }}>
          {[
            { bg: "#FADBD8", color: RED, label: "Antécédent GEU / IST / Rupture = Oui" },
            { bg: "#FEF9E7", color: ORANGE, label: "Infertilité / Chir. / Contra. = Oui" },
            { bg: "#F0FAF8", color: TEAL, label: "Tranche d'âge" },
            { bg: "#EBF5FB", color: NAVY, label: "Localisation GEU documentée" },
          ].map((l, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 14, height: 14, background: l.bg, border: `1.5px solid ${l.color}`, borderRadius: 3 }} />
              <span style={{ fontSize: 9.5, color: "#555" }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tableau */}
      <div style={{ background: "white", borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.08)", border: "1px solid #E8F4FD" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "auto" }}>
            <thead>
              <tr style={{ background: NAVY, position: "sticky", top: 0, zIndex: 10 }}>
                {RAW_COLS.map((col, ci) => (
                  <th key={ci} onClick={() => handleSort(ci)}
                    style={{ padding: "10px 8px", fontSize: 9.5, fontWeight: 700, color: "white", textAlign: ci === 0 ? "center" : "left", whiteSpace: "nowrap", cursor: "pointer", userSelect: "none", borderRight: "1px solid rgba(255,255,255,0.1)" }}>
                    {col}
                    {sortCol === ci ? (sortDir === "asc" ? " ↑" : " ↓") : " ⇅"}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageRows.length === 0 ? (
                <tr><td colSpan={RAW_COLS.length} style={{ textAlign: "center", padding: 40, color: GRAY, fontSize: 13 }}>Aucune patiente ne correspond aux critères de recherche.</td></tr>
              ) : pageRows.map((row, ri) => (
                <tr key={ri} style={{ background: rowBg(row, ri), transition: "background 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#E8F4FD"}
                  onMouseLeave={e => e.currentTarget.style.background = rowBg(row, ri)}>
                  {row.map((val, ci) => (
                    <td key={ci} style={cellStyle(row, ci, val)}>{val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 18px", borderTop: "1px solid #EEF2F7", background: "#FAFCFE" }}>
          <div style={{ fontSize: 11, color: GRAY }}>
            Page <strong>{page}</strong> / {totalPages} &nbsp;·&nbsp; Lignes {(page-1)*ROWS_PER_PAGE+1}–{Math.min(page*ROWS_PER_PAGE, filtered.length)} sur {filtered.length}
          </div>
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <button onClick={() => setPage(1)} disabled={page === 1}
              style={{ padding: "5px 10px", borderRadius: 6, border: `1px solid ${page===1?"#DDD":TEAL}`, background: "white", color: page===1?"#CCC":TEAL, fontWeight: 700, cursor: page===1?"not-allowed":"pointer", fontSize: 12 }}>«</button>
            <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page === 1}
              style={{ padding: "5px 10px", borderRadius: 6, border: `1px solid ${page===1?"#DDD":TEAL}`, background: "white", color: page===1?"#CCC":TEAL, fontWeight: 700, cursor: page===1?"not-allowed":"pointer", fontSize: 12 }}>‹</button>
            {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
              let pg = i + 1;
              if (totalPages > 7) {
                if (page <= 4) pg = i + 1;
                else if (page >= totalPages - 3) pg = totalPages - 6 + i;
                else pg = page - 3 + i;
              }
              return (
                <button key={pg} onClick={() => setPage(pg)}
                  style={{ padding: "5px 10px", borderRadius: 6, border: `1px solid ${pg===page?TEAL:"#DDD"}`, background: pg===page?TEAL:"white", color: pg===page?"white":NAVY, fontWeight: pg===page?800:400, cursor: "pointer", fontSize: 11, minWidth: 32 }}>
                  {pg}
                </button>
              );
            })}
            <button onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page===totalPages}
              style={{ padding: "5px 10px", borderRadius: 6, border: `1px solid ${page===totalPages?"#DDD":TEAL}`, background: "white", color: page===totalPages?"#CCC":TEAL, fontWeight: 700, cursor: page===totalPages?"not-allowed":"pointer", fontSize: 12 }}>›</button>
            <button onClick={() => setPage(totalPages)} disabled={page===totalPages}
              style={{ padding: "5px 10px", borderRadius: 6, border: `1px solid ${page===totalPages?"#DDD":TEAL}`, background: "white", color: page===totalPages?"#CCC":TEAL, fontWeight: 700, cursor: page===totalPages?"not-allowed":"pointer", fontSize: 12 }}>»</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── APP PRINCIPALE ───────────────────────────────────────────────────────────
export default function App() {
  const [activeTab, setActiveTab] = useState("overview");

  const pages = {
    overview:     <PageOverview />,
    demo:         <PageDemo />,
    risque:       <PageRisque />,
    contraception:<PageContraception />,
    clinique:     <PageClinique />,
    comportement: <PageComportement />,
    croisee:      <PageCroisee />,
    donnees:      <PageDonnees />,
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', Arial, sans-serif", background: "#F0F6FA", minHeight: "100vh" }}>
      {/* HEADER */}
      <div style={{ background: NAVY, padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ color: MINT, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>Recherche Médicale 2026</div>
          <div style={{ color: "white", fontSize: 18, fontWeight: 800, marginTop: 2 }}>
            Tableau de Bord — Grossesse Extra-Utérine (GEU)
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 9 }}>BASE DE L'ÉTUDE</div>
            <div style={{ color: "white", fontWeight: 800, fontSize: 22 }}>102 patientes</div>
          </div>
          <div style={{ background: TEAL, borderRadius: 10, padding: "8px 14px", textAlign: "center" }}>
            <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 9 }}>VARIABLES</div>
            <div style={{ color: "white", fontWeight: 800, fontSize: 18 }}>45</div>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div style={{ background: "white", borderBottom: `3px solid ${TEAL}`, padding: "0 20px", display: "flex", gap: 2, overflowX: "auto" }}>
        {TABS.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            style={{
              background: "none", border: "none", padding: "12px 16px",
              cursor: "pointer", fontSize: 12, fontWeight: activeTab === tab.id ? 800 : 500,
              color: activeTab === tab.id ? TEAL : GRAY,
              borderBottom: activeTab === tab.id ? `3px solid ${TEAL}` : "3px solid transparent",
              marginBottom: -3, whiteSpace: "nowrap", transition: "all 0.2s",
            }}>
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* CONTENT */}
      <div style={{ padding: "20px 24px", maxWidth: 1280, margin: "0 auto" }}>
        {pages[activeTab]}
      </div>

      {/* FOOTER */}
      <div style={{ background: NAVY, color: "rgba(255,255,255,0.5)", textAlign: "center", padding: "10px", fontSize: 10, marginTop: 20 }}>
        Tableau de bord GEU — Étude épidémiologique descriptive transversale | Mars 2026 | N = 102 patientes | 45 variables analysées
      </div>
    </div>
  );
}
