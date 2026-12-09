import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { OverviewPage } from "./OverviewPage";
describe("OverviewPage", () => {
  it("renders derived metrics and site rollout", () => {
    const html = renderToStaticMarkup(
      <OverviewPage
        metrics={{ conflicts: 8, gaps: 5 }}
        findings={[]}
        nav={vi.fn()}
      />,
    );
    expect(html).toContain("Open findings");
    expect(html).toContain("V2.0 rollout");
    expect(html).toContain("Boston Research Center");
  });
});
