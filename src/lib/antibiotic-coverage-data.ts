/**
 * Antibiotic coverage teaching content for LBH Protocols Beta.
 * Provenance: ICU pharmacist educational brief supplied by Jarvis.
 * This is staff teaching / institutional reference material — NOT an LBH
 * board/P&T protocol PDF. Expand one class at a time as Jarvis adds detail.
 */

export type AbxRoute = "IV" | "PO";

export type SpectrumTagId =
  | "mssa"
  | "strep"
  | "enterobacterales-basic"
  | "hflu-moraxella"
  | "anaerobes"
  | "strep-pneumo"
  | "cns"
  | "pseudomonas"
  | "mrsa"
  | "cre-mdr";

export interface SpectrumTag {
  id: SpectrumTagId;
  label: string;
  shortLabel: string;
}

export const SPECTRUM_TAGS: readonly SpectrumTag[] = [
  { id: "mssa", label: "MSSA", shortLabel: "MSSA" },
  { id: "strep", label: "Streptococci", shortLabel: "Strep" },
  { id: "enterobacterales-basic", label: "E. coli / Klebsiella / Proteus", shortLabel: "EKP" },
  { id: "hflu-moraxella", label: "H. influenzae / Moraxella", shortLabel: "Hflu/Mcat" },
  { id: "anaerobes", label: "Anaerobes", shortLabel: "Anaerobes" },
  { id: "strep-pneumo", label: "S. pneumoniae", shortLabel: "S.pneumo" },
  { id: "cns", label: "CNS penetration (meningitis doses)", shortLabel: "CNS" },
  { id: "pseudomonas", label: "Pseudomonas", shortLabel: "Pseudo" },
  { id: "mrsa", label: "MRSA", shortLabel: "MRSA" },
  { id: "cre-mdr", label: "Carbapenem-resistant / tough GNR", shortLabel: "CRE/MDR" },
] as const;

export interface CephalosporinAgent {
  id: string;
  name: string;
  routes: readonly AbxRoute[];
  /** Optional subclass label (e.g. cephamycin). */
  subclass?: string;
  highlights: readonly string[];
  spectrum: readonly SpectrumTagId[];
  pearls?: readonly string[];
}

export interface CephalosporinGeneration {
  id: string;
  generation: string;
  title: string;
  /** One-line spectrum shift for the visual timeline. */
  spectrumShift: string;
  /** Accent used in UI (tailwind-safe token key). */
  accent: "rose" | "orange" | "amber" | "emerald" | "sky" | "violet" | "fuchsia" | "slate";
  agents: readonly CephalosporinAgent[];
  summary: string;
}

export interface AbxCoverageClass {
  id: string;
  label: string;
  shortLabel: string;
  kind: "educational-brief";
  authority: string;
  disclaimer: string;
  updated: string;
}

export const ANTIBIOTIC_COVERAGE_META: AbxCoverageClass = {
  id: "abx-coverage",
  label: "Antibiotic Coverages",
  shortLabel: "Abx Coverage",
  kind: "educational-brief",
  authority:
    "ICU pharmacist educational brief (Jarvis). Staff teaching / institutional reference — not an LBH board or P&T protocol document.",
  disclaimer:
    "Educational spectrum overview for clinicians. Verify local susceptibility, site of infection, allergy history, and LBH formulary/restrictions before use. Not patient-facing medical advice.",
  updated: "2026-12-05",
};

export const CEPHALOSPORIN_GENERATIONS: readonly CephalosporinGeneration[] = [
  {
    id: "ceph-1",
    generation: "1st",
    title: "First generation",
    spectrumShift: "Primarily gram-positive",
    accent: "rose",
    summary:
      "Primarily covers gram positives. MSSA and strep, plus some E. coli, Klebsiella, and Proteus.",
    agents: [
      {
        id: "cefazolin",
        name: "Cefazolin",
        routes: ["IV"],
        highlights: ["MSSA", "Strep", "Some EKP"],
        spectrum: ["mssa", "strep", "enterobacterales-basic"],
        pearls: [
          "Go-to for surgical prophylaxis",
          "Go-to for MSSA bacteremia",
        ],
      },
      {
        id: "cephalexin",
        name: "Cephalexin",
        routes: ["PO"],
        highlights: ["MSSA", "Strep", "Some EKP"],
        spectrum: ["mssa", "strep", "enterobacterales-basic"],
      },
      {
        id: "cefadroxil",
        name: "Cefadroxil",
        routes: ["PO"],
        highlights: ["MSSA", "Strep", "Some EKP"],
        spectrum: ["mssa", "strep", "enterobacterales-basic"],
      },
    ],
  },
  {
    id: "ceph-2",
    generation: "2nd",
    title: "Second generation",
    spectrumShift: "Adds more gram-negative",
    accent: "orange",
    summary:
      "Adds more gram-negative coverage, including H. flu and Moraxella. Related cephamycins add anaerobic coverage.",
    agents: [
      {
        id: "cefuroxime",
        name: "Cefuroxime",
        routes: ["IV", "PO"],
        highlights: ["H. flu", "Moraxella", "Expanded GNR"],
        spectrum: ["mssa", "strep", "enterobacterales-basic", "hflu-moraxella"],
      },
      {
        id: "cefaclor",
        name: "Cefaclor",
        routes: ["PO"],
        highlights: ["H. flu", "Moraxella"],
        spectrum: ["mssa", "strep", "enterobacterales-basic", "hflu-moraxella"],
      },
      {
        id: "cefoxitin",
        name: "Cefoxitin",
        routes: ["IV"],
        subclass: "Cephamycin",
        highlights: ["Anaerobes", "Expanded GNR"],
        spectrum: ["mssa", "strep", "enterobacterales-basic", "hflu-moraxella", "anaerobes"],
        pearls: ["Cephamycin — adds anaerobic coverage"],
      },
      {
        id: "cefotetan",
        name: "Cefotetan",
        routes: ["IV"],
        subclass: "Cephamycin",
        highlights: ["Anaerobes", "Expanded GNR"],
        spectrum: ["mssa", "strep", "enterobacterales-basic", "hflu-moraxella", "anaerobes"],
        pearls: ["Cephamycin — adds anaerobic coverage"],
      },
    ],
  },
  {
    id: "ceph-3",
    generation: "3rd",
    title: "Third generation",
    spectrumShift: "Shifts toward gram-negative",
    accent: "amber",
    summary:
      "Generally more gram-negative coverage. Ceftriaxone/cefotaxime: strong S. pneumo and CNS at meningitis doses. Ceftazidime: Pseudomonas with weaker gram-positive activity.",
    agents: [
      {
        id: "ceftriaxone",
        name: "Ceftriaxone",
        routes: ["IV"],
        highlights: ["S. pneumo", "CNS (meningitis doses)", "Strong GNR"],
        spectrum: ["strep", "enterobacterales-basic", "hflu-moraxella", "strep-pneumo", "cns"],
        pearls: ["Great strep pneumo coverage", "Good CNS penetration at meningitis doses"],
      },
      {
        id: "cefotaxime",
        name: "Cefotaxime",
        routes: ["IV"],
        highlights: ["S. pneumo", "CNS (meningitis doses)", "Strong GNR"],
        spectrum: ["strep", "enterobacterales-basic", "hflu-moraxella", "strep-pneumo", "cns"],
        pearls: ["Great strep pneumo coverage", "Good CNS penetration at meningitis doses"],
      },
      {
        id: "ceftazidime",
        name: "Ceftazidime",
        routes: ["IV"],
        highlights: ["Pseudomonas", "Weaker gram-positive"],
        spectrum: ["enterobacterales-basic", "pseudomonas"],
        pearls: ["Covers Pseudomonas", "Weaker gram-positive activity than other 3rd gens"],
      },
      {
        id: "cefdinir",
        name: "Cefdinir",
        routes: ["PO"],
        highlights: ["PO 3rd gen"],
        spectrum: ["strep", "enterobacterales-basic", "hflu-moraxella", "strep-pneumo"],
      },
      {
        id: "cefpodoxime",
        name: "Cefpodoxime",
        routes: ["PO"],
        highlights: ["PO 3rd gen"],
        spectrum: ["strep", "enterobacterales-basic", "hflu-moraxella", "strep-pneumo"],
      },
      {
        id: "cefixime",
        name: "Cefixime",
        routes: ["PO"],
        highlights: ["PO 3rd gen"],
        spectrum: ["strep", "enterobacterales-basic", "hflu-moraxella"],
      },
    ],
  },
  {
    id: "ceph-4",
    generation: "4th",
    title: "Fourth generation",
    spectrumShift: "Broad G+ and G− including Pseudomonas",
    accent: "emerald",
    summary:
      "Primarily IV cefepime. Covers gram positives and gram negatives including Pseudomonas; relatively stable against beta-lactamases. Watch neurotoxicity in renal impairment.",
    agents: [
      {
        id: "cefepime",
        name: "Cefepime",
        routes: ["IV"],
        highlights: ["G+", "G−", "Pseudomonas", "β-lactamase stable"],
        spectrum: ["mssa", "strep", "enterobacterales-basic", "hflu-moraxella", "strep-pneumo", "pseudomonas"],
        pearls: [
          "Relatively stable against beta-lactamases",
          "Watch for neurotoxicity, especially in renal impairment",
        ],
      },
    ],
  },
  {
    id: "ceph-5",
    generation: "5th",
    title: "Fifth generation",
    spectrumShift: "Adds MRSA",
    accent: "sky",
    summary: "Unique among cephalosporins for MRSA coverage.",
    agents: [
      {
        id: "ceftaroline",
        name: "Ceftaroline",
        routes: ["IV"],
        highlights: ["MRSA"],
        spectrum: ["mssa", "strep", "enterobacterales-basic", "hflu-moraxella", "strep-pneumo", "mrsa"],
        pearls: ["Covers MRSA"],
      },
      {
        id: "ceftobiprole",
        name: "Ceftobiprole",
        routes: ["IV"],
        highlights: ["MRSA"],
        spectrum: ["mssa", "strep", "enterobacterales-basic", "hflu-moraxella", "strep-pneumo", "mrsa"],
        pearls: ["Covers MRSA"],
      },
    ],
  },
  {
    id: "ceph-beyond",
    generation: "Beyond",
    title: "Beyond traditional generations",
    spectrumShift: "Tough gram-negatives / resistance",
    accent: "violet",
    summary:
      "Newer cephalosporin activity against tough gram negatives such as carbapenem-resistant organisms, plus key beta-lactamase inhibitor combinations used for resistant pathogens.",
    agents: [
      {
        id: "newer-ceph-cre",
        name: "Newer cephalosporin (CRE / tough GNR activity)",
        routes: ["IV"],
        highlights: ["Carbapenem-resistant organisms"],
        spectrum: ["cre-mdr", "enterobacterales-basic"],
        pearls: [
          "Activity against tough gram negatives including carbapenem-resistant organisms",
          "Exact agent naming can be expanded as you add formulary detail",
        ],
      },
      {
        id: "ceftolozane-tazobactam",
        name: "Ceftolozane-tazobactam",
        routes: ["IV"],
        subclass: "Cephalosporin + BLI",
        highlights: ["Resistance mechanisms", "Pseudomonas-leaning"],
        spectrum: ["enterobacterales-basic", "pseudomonas"],
        pearls: ["BLI combination — helps overcome specific resistance mechanisms"],
      },
      {
        id: "ceftazidime-avibactam",
        name: "Ceftazidime-avibactam",
        routes: ["IV"],
        subclass: "Cephalosporin + BLI",
        highlights: ["Resistance mechanisms", "CRE-leaning"],
        spectrum: ["enterobacterales-basic", "pseudomonas", "cre-mdr"],
        pearls: ["BLI combination — helps overcome specific resistance mechanisms"],
      },
      {
        id: "meropenem-vaborbactam",
        name: "Meropenem-vaborbactam",
        routes: ["IV"],
        subclass: "Carbapenem + BLI (listed with advanced combos)",
        highlights: ["Resistance mechanisms", "CRE-leaning"],
        spectrum: ["mssa", "strep", "enterobacterales-basic", "pseudomonas", "anaerobes", "cre-mdr"],
        pearls: [
          "Carbapenem + BLI combination (included here with advanced resistance combos from the brief)",
          "Helps overcome different bacterial resistance mechanisms than the ceph-BLI pairs",
        ],
      },
    ],
  },
] as const;

export function listCephalosporinAgents() {
  return CEPHALOSPORIN_GENERATIONS.flatMap((generation) =>
    generation.agents.map((agent) => ({ generation, agent })),
  );
}

export function searchCephalosporinCoverage(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return CEPHALOSPORIN_GENERATIONS.map((generation) => ({
      generation,
      agents: generation.agents,
      generationMatch: false,
    }));
  }

  return CEPHALOSPORIN_GENERATIONS.map((generation) => {
    const generationHaystack = [
      generation.title,
      generation.generation,
      generation.spectrumShift,
      generation.summary,
    ]
      .join(" ")
      .toLowerCase();
    const generationMatch = generationHaystack.includes(normalized);
    const agents = generation.agents.filter((agent) => {
      const spectrumText = agent.spectrum
        .map((id) => {
          const tag = SPECTRUM_TAGS.find((entry) => entry.id === id);
          return tag ? `${tag.id} ${tag.label} ${tag.shortLabel}` : id;
        })
        .join(" ");
      const agentHaystack = [
        agent.name,
        agent.subclass ?? "",
        ...agent.highlights,
        ...(agent.pearls ?? []),
        spectrumText,
        ...agent.routes,
      ]
        .join(" ")
        .toLowerCase();
      return generationMatch || agentHaystack.includes(normalized);
    });
    return { generation, agents, generationMatch };
  }).filter((row) => row.agents.length > 0 || row.generationMatch);
}

export function spectrumLabel(id: SpectrumTagId): string {
  return SPECTRUM_TAGS.find((tag) => tag.id === id)?.label ?? id;
}
