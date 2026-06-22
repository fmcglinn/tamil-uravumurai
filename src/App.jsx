import { useState, useMemo } from "react";

const RELATIONSHIPS = [
  // ── Immediate Family ──
  { id: 1, tamil: "அப்பா", trans: "Appā", familiar: "Appa", english: "Father", category: "immediate", gender: "m",
    alts: [
      { term: "அப்பன்", roman: "Appan", note: "Root/traditional form" },
      { term: "அய்யா", roman: "Ayya / Aiyan", note: "Respectful; also used for elders & scholars" },
      { term: "அச்சன்", roman: "Achchan", note: "Regional, more common near Kerala border" },
      { term: "தந்தை", roman: "Thanthai", note: "Literary / formal Tamil" },
    ],
    notes: "Appa is universal in spoken Tamil. The literary form Thanthai appears in formal writing and classical poetry." },

  { id: 2, tamil: "அம்மா", trans: "Ammā", familiar: "Amma", english: "Mother", category: "immediate", gender: "f",
    alts: [
      { term: "ஆத்தா", roman: "Aatha / Aattaa", note: "Familiar register, common in rural dialects" },
      { term: "அம்மை", roman: "Ammai", note: "Root form of 'mother'" },
      { term: "தாய்", roman: "Thaai", note: "Literary / formal Tamil" },
      { term: "அன்னை", roman: "Annai", note: "Highest register, literary" },
      { term: "அம்மையார்", roman: "Ammaiyar", note: "Highest formal register" },
    ],
    notes: "Amma is also used as a respectful address for any woman. Aatha is still heard in southern and rural Tamil Nadu." },

  { id: 3, tamil: "அண்ணன்", trans: "Aṇṇaṉ", familiar: "Annan / Anna", english: "Elder Brother", category: "immediate", gender: "m",
    alts: [
      { term: "அண்ணா", roman: "Annaa", note: "Informal shortened form, very common" },
      { term: "அண்ணாச்சி", roman: "Annaachi", note: "Affectionate/respectful variant in some regions" },
    ],
    notes: "Also used respectfully for any older male peer or stranger. Never used for a younger brother." },

  { id: 4, tamil: "தம்பி", trans: "Tampi", familiar: "Thambi", english: "Younger Brother", category: "immediate", gender: "m",
    alts: [],
    notes: "Used affectionately for any younger male, even non-relatives. A very common social address term." },

  { id: 5, tamil: "அக்கா", trans: "Akkā", familiar: "Akka", english: "Elder Sister", category: "immediate", gender: "f",
    alts: [],
    notes: "Used respectfully for any older woman. One of the most widely used kinship terms in social settings." },

  { id: 6, tamil: "தங்கை", trans: "Taṅkai", familiar: "Thangai", english: "Younger Sister", category: "immediate", gender: "f",
    alts: [
      { term: "தங்கச்சி", roman: "Thangachi", note: "Common spoken variant" },
    ],
    notes: "Used affectionately for younger females in general." },

  // ── Grandparents ──
  { id: 7, tamil: "தாத்தா", trans: "Tāttā", familiar: "Thatha / Tata", english: "Grandfather (general)", category: "grandparents", gender: "m",
    alts: [
      { term: "பாட்டன்", roman: "Paattan", note: "Formal / literary form" },
      { term: "அப்பப்பா", roman: "Appappa", note: "Father's father (literal: father's father)" },
      { term: "அம்மப்பா", roman: "Ammappa", note: "Mother's father (literal: mother's father)" },
      { term: "அய்யன்", roman: "Aiyan", note: "Paternal grandfather in some dialects" },
    ],
    notes: "Thatha is the most common general term. Some families distinguish paternal (Appappa) from maternal (Ammappa) grandfather." },

  { id: 8, tamil: "பாட்டி", trans: "Pāṭṭi", familiar: "Paatti", english: "Grandmother (general)", category: "grandparents", gender: "f",
    alts: [
      { term: "ஆயா", roman: "Aaya", note: "Used for grandmother in many families, especially maternal" },
      { term: "ஆச்சி", roman: "Aachi", note: "Rural and southern Tamil Nadu; also general elderly woman" },
      { term: "ஆத்தா", roman: "Aatha", note: "Familiar register, some rural dialects" },
      { term: "அம்மம்மா", roman: "Ammamma", note: "Mother's mother (literal: mother's mother)" },
      { term: "அம்மாயி", roman: "Ammayee", note: "Maternal grandmother in some communities" },
      { term: "அப்பாயி", roman: "Appayee", note: "Paternal grandmother in some communities" },
      { term: "மாம்மை", roman: "Maammai", note: "Mother's mother in some dialects" },
    ],
    notes: "Paatti is the most widely recognised term, but grandmother has the richest set of alternatives of any Tamil kinship term. Aaya, Aachi, and Ammamma are all actively used depending on family and region." },

  { id: 9, tamil: "கொள்ளு தாத்தா", trans: "Koḷḷu Tāttā", familiar: "Kollu Thatha", english: "Great-Grandfather", category: "grandparents", gender: "m",
    alts: [
      { term: "பூட்டன்", roman: "Poottan", note: "Traditional term for great-grandfather" },
    ],
    notes: "Kollu prefix means one generation further back. Poottan is the classical term." },

  { id: 10, tamil: "கொள்ளு பாட்டி", trans: "Koḷḷu Pāṭṭi", familiar: "Kollu Paatti", english: "Great-Grandmother", category: "grandparents", gender: "f",
    alts: [
      { term: "பூட்டி", roman: "Pootti", note: "Traditional term for great-grandmother" },
    ],
    notes: "" },

  { id: 50, tamil: "ஓட்டன்", trans: "Oṭṭaṉ", familiar: "Ottan", english: "Great-Great-Grandfather", category: "grandparents", gender: "m",
    alts: [],
    notes: "Tamil has unique terms going back seven generations. Ottan/Otti → Seyon/Seyol → Paran/Parai." },

  { id: 51, tamil: "ஓட்டி", trans: "Oṭṭi", familiar: "Otti", english: "Great-Great-Grandmother", category: "grandparents", gender: "f",
    alts: [],
    notes: "The word 'Paramparai' (lineage/tradition) derives from Paran + Parai, the ancestors seven generations back." },

  // ── Father's Side ──
  { id: 11, tamil: "பெரியப்பா", trans: "Periyappā", familiar: "Periyappa", english: "Father's Elder Brother", category: "paternal", gender: "m",
    alts: [
      { term: "பெரியவர்", roman: "Periyavar", note: "Respectful variant meaning 'the elder one'" },
    ],
    notes: "'Periya' means big/elder. A parallel relative — treated as a second father." },

  { id: 12, tamil: "பெரியம்மா", trans: "Periyammā", familiar: "Periyamma", english: "Father's Elder Brother's Wife", category: "paternal", gender: "f",
    alts: [],
    notes: "Treated as a second mother since her husband is your father's parallel relative." },

  { id: 13, tamil: "சித்தப்பா", trans: "Cittappā", familiar: "Chithappa", english: "Father's Younger Brother", category: "paternal", gender: "m",
    alts: [
      { term: "சின்னப்பா", roman: "Chinnappa", note: "Variant using 'chinna' (small) root" },
    ],
    notes: "'Chitha/Chinna' root means small/younger. Also a parallel relative — like a younger father." },

  { id: 14, tamil: "சித்தி", trans: "Citti", familiar: "Chithi", english: "Father's Younger Brother's Wife", category: "paternal", gender: "f",
    alts: [
      { term: "சித்தம்மா", roman: "Chithamma", note: "Full form" },
    ],
    notes: "Chithi is the shortened form. Treated as a younger mother figure." },

  { id: 15, tamil: "அத்தை", trans: "Attai", familiar: "Athai", english: "Father's Sister", category: "paternal", gender: "f",
    alts: [],
    notes: "A cross relative. In traditional Tamil culture, her children are the preferred marriage partners (cross-cousin marriage)." },

  { id: 16, tamil: "அத்தான்", trans: "Attāṉ", familiar: "Athaan", english: "Father's Sister's Husband", category: "paternal", gender: "m",
    alts: [
      { term: "அத்திம்பேர்", roman: "Athimber", note: "Variant used in some communities" },
    ],
    notes: "Also used for elder sister's husband in some families. A cross-relative by marriage." },

  // ── Mother's Side ──
  { id: 17, tamil: "மாமா", trans: "Māmā", familiar: "Mama", english: "Mother's Brother", category: "maternal", gender: "m",
    alts: [
      { term: "மாமன்", roman: "Maaman", note: "Root/literary form" },
    ],
    notes: "A cross relative. Also the term for father-in-law in cross-cousin marriage tradition — because if you marry your Mama's daughter, he literally becomes your father-in-law." },

  { id: 18, tamil: "மாமி", trans: "Māmi", familiar: "Maami", english: "Mother's Brother's Wife", category: "maternal", gender: "f",
    alts: [
      { term: "அத்தை", roman: "Athai", note: "Used in families with strong cross-cousin marriage tradition" },
    ],
    notes: "Sometimes called Athai because in the cross-cousin system, she is your potential mother-in-law." },

  { id: 19, tamil: "பெரியம்மா", trans: "Periyammā", familiar: "Periyamma", english: "Mother's Elder Sister", category: "maternal", gender: "f",
    alts: [],
    notes: "Same term as father's elder brother's wife — both are 'big mother' figures (parallel relatives)." },

  { id: 20, tamil: "பெரியப்பா", trans: "Periyappā", familiar: "Periyappa", english: "Mother's Elder Sister's Husband", category: "maternal", gender: "m",
    alts: [],
    notes: "Takes the parallel-parent term since his wife is your mother's parallel relative." },

  { id: 21, tamil: "சின்னம்மா", trans: "Ciṉṉammā", familiar: "Chinnamma", english: "Mother's Younger Sister", category: "maternal", gender: "f",
    alts: [
      { term: "சித்தி", roman: "Chithi", note: "Used interchangeably in many families" },
    ],
    notes: "'Chinna' means small/younger. A parallel relative — like a younger mother." },

  { id: 22, tamil: "சின்னப்பா", trans: "Ciṉṉappā", familiar: "Chinnappa", english: "Mother's Younger Sister's Husband", category: "maternal", gender: "m",
    alts: [
      { term: "சித்தப்பா", roman: "Chithappa", note: "Used interchangeably in many families" },
    ],
    notes: "" },

  // ── Spouse & In-Laws ──
  { id: 23, tamil: "கணவன்", trans: "Kaṇavaṉ", familiar: "Kanavan", english: "Husband", category: "inlaws", gender: "m",
    alts: [
      { term: "புருஷன்", roman: "Purushan", note: "Colloquial, very widely used" },
    ],
    notes: "Kanavan is the formal term. Purushan is the everyday spoken form." },

  { id: 24, tamil: "மனைவி", trans: "Maṉaivi", familiar: "Manaivi", english: "Wife", category: "inlaws", gender: "f",
    alts: [
      { term: "பொண்டாட்டி", roman: "Pondaatti", note: "Colloquial, very widely used" },
    ],
    notes: "Manaivi is formal. Pondaatti is the everyday spoken form." },

  { id: 25, tamil: "மாமனார்", trans: "Māmaṉār", familiar: "Mamanar", english: "Father-in-Law", category: "inlaws", gender: "m",
    alts: [],
    notes: "Literally 'respected Mama'. Reflects the cross-cousin tradition where your uncle becomes your father-in-law." },

  { id: 26, tamil: "மாமியார்", trans: "Māmiyār", familiar: "Maamiyar", english: "Mother-in-Law", category: "inlaws", gender: "f",
    alts: [],
    notes: "The respectful form of Maami." },

  { id: 27, tamil: "மச்சான்", trans: "Maccāṉ", familiar: "Machan", english: "Brother-in-Law (male addressing)", category: "inlaws", gender: "m",
    alts: [
      { term: "அத்தான்", roman: "Athaan", note: "Also used, especially for wife's elder brother" },
      { term: "மாமன்", roman: "Maaman", note: "Used when families were already related before marriage" },
    ],
    notes: "Wife's brother or sister's husband. 'Machan' has also become very common casual/friendly slang among Tamil men." },

  { id: 28, tamil: "மச்சினி", trans: "Macciṉi", familiar: "Machini", english: "Sister-in-Law (male addressing)", category: "inlaws", gender: "f",
    alts: [],
    notes: "Wife's sister or brother's wife." },

  { id: 44, tamil: "அண்ணி", trans: "Aṇṇi", familiar: "Anni", english: "Elder Brother's Wife / Wife's Elder Sister", category: "inlaws", gender: "f",
    alts: [],
    notes: "A very commonly used term. Also used as a social address for any slightly older married woman you're familiar with." },

  { id: 45, tamil: "கொழுந்தியா", trans: "Koḻuntiyā", familiar: "Kolunthiya", english: "Younger Brother's Wife / Wife's Younger Sister", category: "inlaws", gender: "f",
    alts: [
      { term: "கொழுந்தியார்", roman: "Kozhundiyar", note: "More respectful form" },
    ],
    notes: "The younger counterpart to Anni." },

  { id: 29, tamil: "கொழுந்தன்", trans: "Koḻuntaṉ", familiar: "Kozhundan", english: "Husband's Younger Brother", category: "inlaws", gender: "m",
    alts: [
      { term: "கொழுந்தனார்", roman: "Kozhundanar", note: "Respectful form" },
    ],
    notes: "Used by a woman for her husband's younger brother." },

  { id: 46, tamil: "முத்தார்", trans: "Muttār", familiar: "Muthaar", english: "Husband's Elder Brother", category: "inlaws", gender: "m",
    alts: [],
    notes: "Used by a woman for her husband's elder brother." },

  { id: 31, tamil: "நாத்தனார்", trans: "Nāttaṉār", familiar: "Naathanar", english: "Husband's Sister", category: "inlaws", gender: "f",
    alts: [],
    notes: "A woman uses this for her husband's sister." },

  { id: 47, tamil: "சகலை", trans: "Cakalai", familiar: "Sagalai", english: "Co-Brother-in-Law", category: "inlaws", gender: "m",
    alts: [],
    notes: "Wife's sister's husband. Brothers through marriage — their children become Panggali (parallel, treated as siblings)." },

  { id: 48, tamil: "ஒருபடி", trans: "Orupadi", familiar: "Orupadi", english: "Co-Sister-in-Law", category: "inlaws", gender: "f",
    alts: [],
    notes: "Husband's brother's wife. Sisters through marriage." },

  // ── Children & Descendants ──
  { id: 32, tamil: "மகன்", trans: "Makaṉ", familiar: "Magan", english: "Son", category: "children", gender: "m",
    alts: [
      { term: "பையன்", roman: "Paiyan", note: "Colloquial for boy/son" },
    ],
    notes: "" },

  { id: 33, tamil: "மகள்", trans: "Makaḷ", familiar: "Magal", english: "Daughter", category: "children", gender: "f",
    alts: [
      { term: "பொண்ணு", roman: "Ponnu", note: "Colloquial, literally 'gold' — term of endearment" },
    ],
    notes: "Ponnu (gold) as a name for daughter reflects how daughters are valued." },

  { id: 34, tamil: "பேரன்", trans: "Pēraṉ", familiar: "Peran", english: "Grandson", category: "children", gender: "m",
    alts: [
      { term: "பேயரன்", roman: "Peyaran", note: "Traditional / literary form" },
    ],
    notes: "" },

  { id: 35, tamil: "பேத்தி", trans: "Pētti", familiar: "Pethi", english: "Granddaughter", category: "children", gender: "f",
    alts: [
      { term: "பேயர்த்தி", roman: "Peyarti", note: "Traditional / literary form" },
    ],
    notes: "" },

  { id: 36, tamil: "மருமகன்", trans: "Marumakaṉ", familiar: "Marumagan", english: "Son-in-Law", category: "children", gender: "m",
    alts: [],
    notes: "'Maru' prefix indicates the in-law relationship. Also used for sister's son (by a male) and cross-nephew." },

  { id: 37, tamil: "மருமகள்", trans: "Marumakaḷ", familiar: "Marumagal", english: "Daughter-in-Law", category: "children", gender: "f",
    alts: [],
    notes: "Also used for brother's daughter (by a male) in some contexts." },

  // ── Cousins & Extended ──
  { id: 38, tamil: "அத்தை மகன்", trans: "Attai Makaṉ", familiar: "Athai Magan", english: "Father's Sister's Son (Cross-Cousin)", category: "cousins", gender: "m",
    alts: [
      { term: "அத்தான்", roman: "Attan", note: "Cross-cousin (by a female); also potential husband" },
      { term: "முறை மாப்பிள்ளை", roman: "Murai Mappillai", note: "Lit. 'rightful groom' — traditional marriage partner" },
    ],
    notes: "A cross-cousin. In traditional Tamil culture, preferred marriage partner. Often addressed as Annan or Thambi based on age." },

  { id: 39, tamil: "அத்தை மகள்", trans: "Attai Makaḷ", familiar: "Athai Magal", english: "Father's Sister's Daughter (Cross-Cousin)", category: "cousins", gender: "f",
    alts: [
      { term: "அத்தாச்சி", roman: "Athachi", note: "Cross-cousin (by a male); also potential wife" },
      { term: "முறை பெண்", roman: "Murai Pen", note: "Lit. 'rightful bride'" },
    ],
    notes: "Cross-cousin. Traditionally the preferred marriage partner for a man." },

  { id: 40, tamil: "மாமா மகன்", trans: "Māmā Makaṉ", familiar: "Mama Magan", english: "Mother's Brother's Son (Cross-Cousin)", category: "cousins", gender: "m",
    alts: [],
    notes: "Another cross-cousin. Same marriage preference as Athai Magan." },

  { id: 41, tamil: "மாமா மகள்", trans: "Māmā Makaḷ", familiar: "Mama Magal", english: "Mother's Brother's Daughter (Cross-Cousin)", category: "cousins", gender: "f",
    alts: [],
    notes: "Cross-cousin. Traditionally a preferred match." },

  { id: 42, tamil: "பங்காளி", trans: "Paṅkāḷi", familiar: "Panggali", english: "Parallel Cousin (any)", category: "cousins", gender: "m",
    alts: [],
    notes: "Father's brother's children or mother's sister's children. Treated as siblings — addressed as Annan/Akka/Thambi/Thangai by age. Marriage would be considered improper." },

  { id: 49, tamil: "முறைப்பசங்க", trans: "Muraipacaṅka", familiar: "Muraipasangga", english: "Cross-Cousin (collective)", category: "cousins", gender: "m",
    alts: [],
    notes: "Collective term for all cross-cousins — the people 'in line' for marriage alliance. Complementary to Panggali." },
];

const CATEGORIES = [
  { key: "immediate", label: "Immediate", icon: "🏠", desc: "Parents & Siblings" },
  { key: "grandparents", label: "Elders", icon: "🪔", desc: "Grandparents & Great-Grandparents" },
  { key: "paternal", label: "Appa's Side", icon: "◐", desc: "Father's Relatives" },
  { key: "maternal", label: "Amma's Side", icon: "◑", desc: "Mother's Relatives" },
  { key: "inlaws", label: "Marriage", icon: "💍", desc: "Spouse, In-Laws & Co-Relations" },
  { key: "children", label: "Children", icon: "⟡", desc: "Descendants" },
  { key: "cousins", label: "Cousins", icon: "⬡", desc: "Parallel & Cross" },
];

function AltBadge({ alt }) {
  return (
    <div style={{
      display: "flex",
      gap: 8,
      alignItems: "baseline",
      padding: "7px 0",
    }}>
      <span style={{
        fontFamily: "'Noto Sans Tamil', sans-serif",
        fontSize: 16,
        color: "#8B1A2B",
        fontWeight: 600,
        flexShrink: 0,
      }}>{alt.term}</span>
      <span style={{ fontSize: 13, color: "#7A5C3E", fontWeight: 600 }}>{alt.roman}</span>
      {alt.note && (
        <span style={{ fontSize: 12, color: "#9A8A7A", fontStyle: "italic", marginLeft: "auto", textAlign: "right" }}>
          {alt.note}
        </span>
      )}
    </div>
  );
}

function RelationshipCard({ rel, expanded, onToggle }) {
  const hasAlts = rel.alts && rel.alts.length > 0;

  return (
    <div
      onClick={onToggle}
      style={{
        background: expanded ? "#FFF" : "#FFFBF5",
        border: expanded ? "2px solid #C9963B" : "1.5px solid #E8D5B8",
        borderRadius: 14,
        padding: "16px 18px",
        marginBottom: 10,
        cursor: "pointer",
        transition: "all 0.2s ease",
        boxShadow: expanded ? "0 4px 20px rgba(139,26,43,0.1)" : "0 1px 4px rgba(0,0,0,0.04)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <div style={{
            fontFamily: "'Noto Sans Tamil', sans-serif",
            fontSize: 26,
            color: "#8B1A2B",
            lineHeight: 1.3,
            fontWeight: 600,
          }}>
            {rel.tamil}
          </div>
          <div style={{
            fontSize: 17,
            color: "#5A3E28",
            fontWeight: 600,
            marginTop: 2,
            letterSpacing: "0.01em",
          }}>
            {rel.familiar}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4, marginLeft: 12 }}>
          <div style={{
            background: "#F5E6D3",
            borderRadius: 8,
            padding: "6px 12px",
            fontSize: 13,
            color: "#7A5C3E",
            fontWeight: 500,
            whiteSpace: "nowrap",
          }}>
            {rel.english}
          </div>
          {hasAlts && !expanded && (
            <div style={{
              fontSize: 11,
              color: "#B8A080",
              fontWeight: 500,
            }}>
              +{rel.alts.length} alt{rel.alts.length > 1 ? "s" : ""}
            </div>
          )}
        </div>
      </div>

      {expanded && (
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid #EDE0D0" }}>
          {/* Transliteration */}
          <div style={{
            fontSize: 13, color: "#9A8A7A", marginBottom: 4,
            letterSpacing: "0.03em", textTransform: "uppercase", fontWeight: 600,
          }}>Transliteration</div>
          <div style={{ fontSize: 15, color: "#5A3E28", marginBottom: hasAlts ? 14 : (rel.notes ? 14 : 0) }}>
            {rel.trans}
          </div>

          {/* Alternative names */}
          {hasAlts && (
            <>
              <div style={{
                fontSize: 13, color: "#9A8A7A", marginBottom: 6,
                letterSpacing: "0.03em", textTransform: "uppercase", fontWeight: 600,
              }}>Also known as</div>
              <div style={{
                background: "#FBF5EC",
                borderRadius: 10,
                padding: "6px 14px",
                marginBottom: rel.notes ? 14 : 0,
                borderLeft: "3px solid #C9963B",
              }}>
                {rel.alts.map((alt, i) => (
                  <div key={i} style={{
                    borderBottom: i < rel.alts.length - 1 ? "1px solid #EDE0D0" : "none",
                  }}>
                    <AltBadge alt={alt} />
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Cultural context */}
          {rel.notes && (
            <>
              <div style={{
                fontSize: 13, color: "#9A8A7A", marginBottom: 6,
                letterSpacing: "0.03em", textTransform: "uppercase", fontWeight: 600,
              }}>Cultural Context</div>
              <div style={{
                fontSize: 14, color: "#6B5744", lineHeight: 1.55, fontStyle: "italic",
              }}>
                {rel.notes}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function BrowseView() {
  const [activeCategory, setActiveCategory] = useState("immediate");
  const [expandedId, setExpandedId] = useState(null);

  const filtered = RELATIONSHIPS.filter((r) => r.category === activeCategory);
  const activeCat = CATEGORIES.find((c) => c.key === activeCategory);
  const totalAlts = filtered.reduce((sum, r) => sum + (r.alts?.length || 0), 0);

  return (
    <div>
      <div style={{
        display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20,
      }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            onClick={() => { setActiveCategory(cat.key); setExpandedId(null); }}
            style={{
              background: activeCategory === cat.key ? "#8B1A2B" : "#FFF",
              color: activeCategory === cat.key ? "#FFF" : "#5A3E28",
              border: activeCategory === cat.key ? "2px solid #8B1A2B" : "1.5px solid #DDD0C0",
              borderRadius: 24, padding: "8px 14px", fontSize: 13,
              fontWeight: 600, cursor: "pointer", transition: "all 0.15s", whiteSpace: "nowrap",
            }}
          >
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>

      <div style={{ fontSize: 13, color: "#9A8A7A", marginBottom: 16, fontWeight: 500 }}>
        {activeCat?.desc} — {filtered.length} terms{totalAlts > 0 ? `, ${totalAlts} alternatives` : ""}
      </div>

      {filtered.map((rel) => (
        <RelationshipCard
          key={rel.id} rel={rel}
          expanded={expandedId === rel.id}
          onToggle={() => setExpandedId(expandedId === rel.id ? null : rel.id)}
        />
      ))}
    </div>
  );
}

function SearchView() {
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return RELATIONSHIPS.filter((r) =>
      r.english.toLowerCase().includes(q) ||
      r.familiar.toLowerCase().includes(q) ||
      r.trans.toLowerCase().includes(q) ||
      r.tamil.includes(q) ||
      r.notes.toLowerCase().includes(q) ||
      (r.alts || []).some(a =>
        a.roman.toLowerCase().includes(q) ||
        a.term.includes(q) ||
        a.note.toLowerCase().includes(q)
      )
    );
  }, [query]);

  return (
    <div>
      <div style={{ position: "relative", marginBottom: 20 }}>
        <input
          type="text" value={query}
          onChange={(e) => { setQuery(e.target.value); setExpandedId(null); }}
          placeholder='Try "athai", "uncle", "aaya", "cross cousin"…'
          style={{
            width: "100%", padding: "14px 18px 14px 44px", fontSize: 16,
            border: "2px solid #DDD0C0", borderRadius: 12, background: "#FFFBF5",
            color: "#2D1810", outline: "none", boxSizing: "border-box", fontFamily: "inherit",
          }}
          onFocus={(e) => e.target.style.borderColor = "#C9963B"}
          onBlur={(e) => e.target.style.borderColor = "#DDD0C0"}
        />
        <span style={{
          position: "absolute", left: 16, top: "50%",
          transform: "translateY(-50%)", fontSize: 18, opacity: 0.4,
        }}>🔍</span>
      </div>

      {query && results.length === 0 && (
        <div style={{ textAlign: "center", padding: 40, color: "#9A8A7A", fontSize: 15 }}>
          No matches found. Try "uncle", "mama", "grandmother", or "aachi".
        </div>
      )}

      {!query && (
        <div style={{
          textAlign: "center", padding: "30px 20px", color: "#9A8A7A", fontSize: 15, lineHeight: 1.6,
        }}>
          Search by English ("father's sister"), Tamil script, transliteration ("athai"), or alternative names ("aaya", "aachi").
        </div>
      )}

      {results.map((rel) => (
        <RelationshipCard
          key={rel.id} rel={rel}
          expanded={expandedId === rel.id}
          onToggle={() => setExpandedId(expandedId === rel.id ? null : rel.id)}
        />
      ))}
    </div>
  );
}

function ConceptView() {
  const [openSection, setOpenSection] = useState("parallel");

  const sections = [
    {
      key: "parallel", title: "Parallel Relatives", emoji: "↕️",
      content: `Your father's brothers and your mother's sisters are "parallel" relatives — they run parallel to your parents. They're treated as additional parents, which is why their terms mirror parent terms: Periyappa (big father), Chithappa (small father), Periyamma (big mother), Chinnamma (small mother). Their children are your Panggali — like siblings. Marriage between parallel cousins is traditionally not practiced.`
    },
    {
      key: "cross", title: "Cross Relatives", emoji: "✕",
      content: `Your father's sisters and your mother's brothers "cross" the gender line. These are Athai (father's sister) and Mama (mother's brother). Their children — your Muraipasangga (cross-cousins) — are the traditional preferred marriage partners. This is why Mama also means father-in-law: if you marry Mama's daughter, he becomes your father-in-law. The entire in-law vocabulary is shared with cross-relative terms.`
    },
    {
      key: "elder", title: "Elder vs Younger", emoji: "⬆️",
      content: `Tamil encodes birth order into the term itself. Father's elder brother is Periyappa (periya = big), younger is Chithappa (chinna = small). Mother's elder sister is Periyamma, younger is Chinnamma. Siblings too: Annan/Akka (elder) vs Thambi/Thangai (younger). This reflects the deep respect for seniority in Tamil culture — you would never call an elder by a younger-sibling term.`
    },
    {
      key: "alts", title: "Why So Many Alternatives?", emoji: "🗺️",
      content: `Tamil Nadu spans diverse regions, castes, and dialects. Grandmother alone has at least seven terms: Paatti, Aaya, Aachi, Aatha, Ammamma, Ammayee, Appayee. Some are regional (Aachi is southern/rural), some encode which side (Ammamma = mother's mother, Appayee = father's mother), and some reflect formality (Paatti is standard, Aatha is intimate). The variation isn't random — it maps to geography, lineage, and the specific relationship being expressed.`
    },
    {
      key: "address", title: "Beyond Family", emoji: "🗣️",
      content: `Tamil kinship terms extend well beyond family. A shopkeeper might be Anna or Akka, an older stranger Mama or Athai, any elderly person Thatha or Paatti. Machan (brother-in-law) has become casual slang between male friends. Anni is used for any familiar slightly-older married woman. These terms create a social fabric of respect and warmth that structures all Tamil interaction — everyone is placed into a kinship frame.`
    },
    {
      key: "seven", title: "Seven Generations Deep", emoji: "🌳",
      content: `Tamil uniquely has specific terms going back seven generations: Thatha/Paatti → Poottan/Pootti → Ottan/Otti → Seyon/Seyol → Paran/Parai. The word 'Paramparai' (meaning lineage or tradition) derives from 'Paran' + 'Parai' — the ancestors seven generations back. And 'Parampariyam' (tradition) comes from 'Paramparai Niyayam'. Your language for tradition literally traces back to your deepest known ancestors.`
    },
  ];

  return (
    <div>
      <p style={{ fontSize: 15, color: "#6B5744", lineHeight: 1.65, marginTop: 0, marginBottom: 24 }}>
        The Tamil kinship system is built on a few elegant rules that generate dozens of specific terms. Understanding these principles makes the whole system click.
      </p>
      {sections.map((s) => (
        <div key={s.key} style={{
          background: openSection === s.key ? "#FFF" : "#FFFBF5",
          border: openSection === s.key ? "2px solid #C9963B" : "1.5px solid #E8D5B8",
          borderRadius: 14, marginBottom: 10, overflow: "hidden", transition: "all 0.2s",
        }}>
          <button onClick={() => setOpenSection(openSection === s.key ? null : s.key)}
            style={{
              width: "100%", padding: "16px 18px", background: "none", border: "none",
              cursor: "pointer", display: "flex", alignItems: "center", gap: 12, textAlign: "left",
            }}>
            <span style={{ fontSize: 22 }}>{s.emoji}</span>
            <span style={{ fontSize: 16, fontWeight: 700, color: "#2D1810" }}>{s.title}</span>
            <span style={{
              marginLeft: "auto", fontSize: 18, color: "#9A8A7A",
              transform: openSection === s.key ? "rotate(180deg)" : "none", transition: "transform 0.2s",
            }}>▾</span>
          </button>
          {openSection === s.key && (
            <div style={{ padding: "0 18px 18px", fontSize: 14, color: "#6B5744", lineHeight: 1.7 }}>
              {s.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function MiniTree() {
  const boxStyle = (side, isCenter) => ({
    background: isCenter ? "#8B1A2B" : side === "paternal" ? "#F0E4D4" : side === "maternal" ? "#E4E0F0" : "#FFF",
    color: isCenter ? "#FFF" : "#2D1810",
    border: isCenter ? "none" : `1.5px solid ${side === "paternal" ? "#D4C4A8" : "#C8C0E0"}`,
    borderRadius: 10, padding: "8px 10px", fontSize: 12, textAlign: "center",
    lineHeight: 1.4, fontWeight: isCenter ? 700 : 500, minWidth: 70, whiteSpace: "pre-line",
  });

  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{
        fontSize: 13, color: "#9A8A7A", marginBottom: 12, fontWeight: 600,
        textTransform: "uppercase", letterSpacing: "0.05em",
      }}>Overview</div>
      <div style={{ overflowX: "auto", paddingBottom: 8 }}>
        <div style={{ minWidth: 600, padding: "10px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-around", marginBottom: 8 }}>
            <div style={{ display: "flex", gap: 6 }}>
              <div style={boxStyle("paternal")}>தாத்தா{"\n"}Thatha</div>
              <div style={boxStyle("paternal")}>பாட்டி{"\n"}Paatti</div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <div style={boxStyle("maternal")}>தாத்தா{"\n"}Thatha</div>
              <div style={boxStyle("maternal")}>பாட்டி{"\n"}Paatti</div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-around", marginBottom: 8 }}>
            <div style={{ width: 1, height: 16, background: "#D4C4A8", margin: "0 auto" }} />
            <div style={{ width: 1, height: 16, background: "#C8C0E0", margin: "0 auto" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-around", marginBottom: 8 }}>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center", maxWidth: 280 }}>
              <div style={boxStyle("paternal")}>பெரியப்பா{"\n"}Periyappa</div>
              <div style={{ ...boxStyle("paternal"), border: "2.5px solid #C9963B", fontWeight: 700 }}>அப்பா{"\n"}Appa ★</div>
              <div style={boxStyle("paternal")}>சித்தப்பா{"\n"}Chithappa</div>
              <div style={boxStyle("paternal")}>அத்தை{"\n"}Athai</div>
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center", maxWidth: 280 }}>
              <div style={{ ...boxStyle("maternal"), border: "2.5px solid #C9963B", fontWeight: 700 }}>அம்மா{"\n"}Amma ★</div>
              <div style={boxStyle("maternal")}>மாமா{"\n"}Mama</div>
              <div style={boxStyle("maternal")}>பெரியம்மா{"\n"}Periyamma</div>
              <div style={boxStyle("maternal")}>சின்னம்மா{"\n"}Chinnamma</div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
            <div style={{ width: 2, height: 20, background: "#C9963B" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 8 }}>
            <div style={boxStyle(null, true)}>
              <div style={{ fontSize: 16 }}>நான்</div>
              <div style={{ fontSize: 11, opacity: 0.8 }}>YOU</div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 6, flexWrap: "wrap" }}>
            <div style={boxStyle("paternal")}>அண்ணன்{"\n"}Annan</div>
            <div style={boxStyle("paternal")}>தம்பி{"\n"}Thambi</div>
            <div style={boxStyle("maternal")}>அக்கா{"\n"}Akka</div>
            <div style={boxStyle("maternal")}>தங்கை{"\n"}Thangai</div>
          </div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#7A5C3E" }}>
          <div style={{ width: 12, height: 12, borderRadius: 3, background: "#F0E4D4", border: "1px solid #D4C4A8" }} />
          Paternal
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#5A4C7A" }}>
          <div style={{ width: 12, height: 12, borderRadius: 3, background: "#E4E0F0", border: "1px solid #C8C0E0" }} />
          Maternal
        </div>
      </div>
    </div>
  );
}

export default function TamilKinshipExplorer() {
  const [view, setView] = useState("browse");
  const totalTerms = RELATIONSHIPS.length;
  const totalAlts = RELATIONSHIPS.reduce((sum, r) => sum + (r.alts?.length || 0), 0);

  const views = [
    { key: "browse", label: "Browse" },
    { key: "search", label: "Search" },
    { key: "concepts", label: "How It Works" },
  ];

  return (
    <div style={{
      fontFamily: "-apple-system, 'Noto Sans Tamil', BlinkMacSystemFont, 'Segoe UI', sans-serif",
      background: "#FFF8F0", minHeight: "100vh", color: "#2D1810",
    }}>
      <div style={{
        background: "linear-gradient(135deg, #8B1A2B 0%, #A62639 100%)",
        padding: "32px 20px 24px", color: "#FFF",
      }}>
        <div style={{
          fontFamily: "'Noto Sans Tamil', sans-serif",
          fontSize: 32, fontWeight: 700, letterSpacing: "-0.01em",
        }}>உறவு முறை</div>
        <div style={{
          fontSize: 15, fontWeight: 500, opacity: 0.85, marginTop: 4, letterSpacing: "0.02em",
        }}>Uravu Murai — Tamil Kinship Terms</div>
        <div style={{
          fontSize: 13, opacity: 0.65, marginTop: 8, lineHeight: 1.5,
        }}>
          {totalTerms} relationships · {totalAlts} regional alternatives · 7 generations deep
        </div>
      </div>

      <div style={{
        display: "flex", borderBottom: "2px solid #EDE0D0",
        background: "#FFFBF5", position: "sticky", top: 0, zIndex: 10,
      }}>
        {views.map((v) => (
          <button key={v.key} onClick={() => setView(v.key)}
            style={{
              flex: 1, padding: "14px 8px", background: "none", border: "none",
              borderBottom: view === v.key ? "3px solid #8B1A2B" : "3px solid transparent",
              color: view === v.key ? "#8B1A2B" : "#9A8A7A",
              fontSize: 14, fontWeight: 700, cursor: "pointer", transition: "all 0.15s",
              letterSpacing: "0.02em",
            }}
          >{v.label}</button>
        ))}
      </div>

      <div style={{ padding: "20px 16px 40px" }}>
        {view === "browse" && <><MiniTree /><BrowseView /></>}
        {view === "search" && <SearchView />}
        {view === "concepts" && <ConceptView />}
      </div>

      <div style={{
        textAlign: "center", padding: "20px 16px 32px",
        fontSize: 12, color: "#B8A898", lineHeight: 1.5,
      }}>
        Terms reflect common Tamil Nadu and Sri Lankan Tamil usage.
        <br />Regional, caste, and family variations are natural and expected.
        <br />Tap any card to see alternatives used in different communities.
      </div>
    </div>
  );
}
