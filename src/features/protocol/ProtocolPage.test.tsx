import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { ProtocolPage } from "./ProtocolPage";

describe("ProtocolPage", () => {
  it("renders both protocol versions and the calculated amendment changes", () => {
    const html = renderToStaticMarkup(<ProtocolPage />);
    expect(html).toContain("V1.0");
    expect(html).toContain("V2.0");
    expect(html).toContain("Assessment added");
    expect(html).toContain("Assessment removed");
  });
});
