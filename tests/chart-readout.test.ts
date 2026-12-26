import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { CardRuntime, compile } from "../core/program";
import { EnvContext, type IrisEnv } from "../ui/env";
import { usePalette } from "../ui/palette";
import { renderNodes } from "../ui/render";

vi.hoisted(() => Object.assign(globalThis, { __IRIS_VERSION__: "0.0.0-test" }));
vi.mock("@get-bb/plugin-sdk/app", () => import("../site/sdk-shim"));

it("shows the full category and distinguishes series with the same prefix in the chart tooltip", () => {
  const source = `<Chart data={[{day: "First Monday of the summer holidays", a: 86, b: 54}]} x="day" y={["a", "b"]}
    series={[{key: "a", label: "Books borrowed from Central Library"}, {key: "b", label: "Books borrowed from Riverside Library"}]}
    highlight="First Monday of the summer holidays" />`;
  const program = compile(source);
  const runtime = new CardRuntime(program);
  function Card() {
    const env: IrisEnv = {
      runtime, source, palette: usePalette(), mode: "fence", streaming: false, threadId: null,
      run: vi.fn(), perform: vi.fn(), report: vi.fn(), viewImage: vi.fn(), drawnImage: vi.fn(),
    };
    return createElement(EnvContext.Provider, { value: env }, renderNodes(program.nodes, runtime.globals));
  }
  const html = renderToStaticMarkup(createElement(Card));
  const tooltip = html.split("iris-readout")[1];
  expect(tooltip).toContain("First Monday of the summer holidays");
  expect(tooltip).toContain("Books borrowed from Central Library");
  expect(tooltip).toContain("Books borrowed from Riverside Library");
});
