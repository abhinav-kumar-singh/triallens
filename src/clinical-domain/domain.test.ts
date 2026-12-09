import { describe, it, expect } from "vitest";
import {
  applicableProtocol,
  diffProtocols,
  protocols,
  sites,
  visitWindow,
} from "./domain";
describe("TrialLens domain rules", () => {
  it("detects the three amendment changes", () =>
    expect(
      diffProtocols(protocols[0], protocols[1]).map((x) => x.kind),
    ).toEqual(["Window", "Assessment added", "Assessment removed"]));
  it("applies V2 by site effective date", () => {
    expect(applicableProtocol(sites[0], "2026-12-01").id).toBe("v2");
    expect(applicableProtocol(sites[1], "2026-12-14").id).toBe("v1");
  });
  it("evaluates inclusive visit boundaries", () => {
    const v = protocols[1].visits[2];
    expect(visitWindow(v, 25).within).toBe(true);
    expect(visitWindow(v, 31).within).toBe(true);
    expect(visitWindow(v, 32).within).toBe(false);
  });
});
