import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { App } from "./App";
describe("App", () => {
  it("renders the loading state before study data is ready", () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    expect(html).toContain("LOADING STUDY WORKSPACE");
  });
  it("renders a recoverable error state", () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <App initialDataState="error" />
      </MemoryRouter>,
    );
    expect(html).toContain("WORKSPACE UNAVAILABLE");
    expect(html).toContain("Retry workspace");
  });
});
