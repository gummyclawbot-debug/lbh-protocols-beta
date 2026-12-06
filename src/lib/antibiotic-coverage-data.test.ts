import { describe, expect, it } from "vitest";
import {
  ANTIBIOTIC_COVERAGE_META,
  CEPHALOSPORIN_GENERATIONS,
  listCephalosporinAgents,
  searchCephalosporinCoverage,
  SPECTRUM_TAGS,
} from "./antibiotic-coverage-data";

describe("antibiotic coverage educational brief — cephalosporins", () => {
  it("labels content as educational brief, not board protocol", () => {
    expect(ANTIBIOTIC_COVERAGE_META.kind).toBe("educational-brief");
    expect(ANTIBIOTIC_COVERAGE_META.authority.toLowerCase()).toContain("icu pharmacist");
    expect(ANTIBIOTIC_COVERAGE_META.authority.toLowerCase()).toContain("not an lbh board");
    expect(ANTIBIOTIC_COVERAGE_META.disclaimer.toLowerCase()).toContain("educational");
  });

  it("keeps six cephalosporin generation groups with unique agent ids", () => {
    expect(CEPHALOSPORIN_GENERATIONS).toHaveLength(6);
    expect(CEPHALOSPORIN_GENERATIONS.map((g) => g.id)).toEqual([
      "ceph-1",
      "ceph-2",
      "ceph-3",
      "ceph-4",
      "ceph-5",
      "ceph-beyond",
    ]);
    const agents = listCephalosporinAgents();
    expect(agents.length).toBeGreaterThanOrEqual(18);
    const ids = agents.map(({ agent }) => agent.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const { agent } of agents) {
      expect(agent.name.trim()).not.toBe("");
      expect(agent.routes.length).toBeGreaterThan(0);
      expect(agent.highlights.length).toBeGreaterThan(0);
      expect(agent.spectrum.length).toBeGreaterThan(0);
    }
  });

  it("pins ICU-brief clinical pearls for key agents", () => {
    const byId = Object.fromEntries(
      listCephalosporinAgents().map(({ agent }) => [agent.id, agent]),
    );
    expect(byId.cefazolin?.pearls).toEqual(
      expect.arrayContaining(["Go-to for surgical prophylaxis", "Go-to for MSSA bacteremia"]),
    );
    expect(byId.ceftazidime?.spectrum).toContain("pseudomonas");
    expect(byId.ceftazidime?.pearls?.join(" ")).toMatch(/weaker gram-positive/i);
    expect(byId.cefepime?.pearls?.join(" ")).toMatch(/neurotoxicity/i);
    expect(byId.ceftaroline?.spectrum).toContain("mrsa");
    expect(byId.ceftobiprole?.spectrum).toContain("mrsa");
    expect(byId["ceftazidime-avibactam"]?.subclass).toMatch(/BLI/i);
    expect(byId["meropenem-vaborbactam"]?.name).toBe("Meropenem-vaborbactam");
  });

  it("exposes spectrum tags used by the visual matrix", () => {
    expect(SPECTRUM_TAGS.map((t) => t.id)).toEqual([
      "mssa",
      "strep",
      "enterobacterales-basic",
      "hflu-moraxella",
      "anaerobes",
      "strep-pneumo",
      "cns",
      "pseudomonas",
      "mrsa",
      "cre-mdr",
    ]);
  });

  it("searches agents and generations without inventing rows", () => {
    expect(searchCephalosporinCoverage("").every((row) => row.agents.length > 0)).toBe(true);
    const mrsa = searchCephalosporinCoverage("MRSA");
    expect(mrsa.some((row) => row.agents.some((a) => a.id === "ceftaroline"))).toBe(true);
    const cefazolin = searchCephalosporinCoverage("cefazolin");
    expect(cefazolin).toHaveLength(1);
    expect(cefazolin[0]?.agents.map((a) => a.id)).toEqual(["cefazolin"]);
    expect(searchCephalosporinCoverage("not-a-real-drug-zzz")).toHaveLength(0);
  });
});
