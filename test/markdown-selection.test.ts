import { describe, expect, test } from "bun:test";
import { domNodeToMarkdown, type DomNodeLike } from "../src/markdown-selection.js";

function txt(text: string): DomNodeLike {
  return {
    nodeType: 3,
    nodeName: "#text",
    textContent: text,
    childNodes: [],
  };
}

function el(
  tag: string,
  attrs: Record<string, string | boolean | undefined> = {},
  children: Array<DomNodeLike | string> = [],
): DomNodeLike {
  const childNodes = children.map((c) => (typeof c === "string" ? txt(c) : c));
  const dataset: Record<string, string | undefined> = {};
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith("data-") && typeof v === "string") {
      const camel = k
        .slice(5)
        .replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
      dataset[camel] = v;
    }
  }
  return {
    nodeType: 1,
    nodeName: tag.toUpperCase(),
    textContent: childNodes.map((c) => c.textContent ?? "").join(""),
    childNodes,
    className: typeof attrs.class === "string" ? attrs.class : undefined,
    checked: typeof attrs.checked === "boolean" ? attrs.checked : undefined,
    dataset,
    getAttribute(name: string) {
      const val = attrs[name];
      if (val === undefined || val === false) return null;
      return val === true ? "" : String(val);
    },
  };
}

describe("domNodeToMarkdown", () => {
  test("converts headings, inline styles, links, local links, and session refs", () => {
    const root = el("div", {}, [
      el("h2", {}, ["Title ", el("code", {}, ["x`y"])]),
      el("p", {}, [
        "Text with ",
        el("strong", {}, ["bold"]),
        ", ",
        el("em", {}, ["italic"]),
        ", ",
        el("del", {}, ["old"]),
        ", ",
        el("a", { href: "https://example.com" }, ["link"]),
        ", and ",
        el("a", { "data-local-link": "src/gui.tsx" }, ["gui"]),
        " and ",
        el("span", { "data-session-reference": "ses_123" }, ["ref"]),
        ".",
      ]),
    ]);

    expect(domNodeToMarkdown(root)).toBe(
      [
        "## Title ``x`y``",
        "",
        "Text with **bold**, *italic*, ~~old~~, [link](https://example.com), and [gui](src/gui.tsx) and `ses_123`.",
      ].join("\n"),
    );
  });

  test("converts fenced code blocks while stripping markdown-code-toolbar chrome", () => {
    const root = el("div", { "data-component": "markdown-code", "data-language": "ts" }, [
      el("div", { "data-slot": "markdown-code-toolbar" }, [
        el("button", {}, ["Copy"]),
      ]),
      el("pre", {}, [
        el("code", { class: "language-ts" }, ["const x = 1;\nconsole.log(x);\n"]),
      ]),
    ]);

    expect(domNodeToMarkdown(root)).toBe("```ts\nconst x = 1;\nconsole.log(x);\n```");
  });

  test("converts nested lists, task checkboxes, blockquotes, and tables", () => {
    const root = el("div", {}, [
      el("blockquote", {}, [el("p", {}, ["Quoted line"])]),
      el("ul", {}, [
        el("li", {}, [el("input", { type: "checkbox", checked: true }), "Done"]),
        el("li", {}, [
          el("input", { type: "checkbox", checked: false }),
          "Todo",
          el("ol", { start: "3" }, [
            el("li", {}, ["Three"]),
            el("li", {}, ["Four"]),
          ]),
        ]),
      ]),
      el("table", {}, [
        el("thead", {}, [
          el("tr", {}, [el("th", {}, ["A"]), el("th", {}, ["B"])]),
        ]),
        el("tbody", {}, [
          el("tr", {}, [el("td", {}, ["1"]), el("td", {}, ["a|b"])]),
        ]),
      ]),
    ]);

    expect(domNodeToMarkdown(root)).toBe(
      [
        "> Quoted line",
        "",
        "- [x] Done",
        "- [ ] Todo",
        "  3. Three",
        "  4. Four",
        "",
        "| A | B |",
        "| --- | --- |",
        "| 1 | a\\|b |",
      ].join("\n"),
    );
  });

  test("extracts KaTeX annotations as inline and block math", () => {
    const root = el("div", {}, [
      el("p", {}, [
        "Inline ",
        el("span", { class: "katex" }, [
          el("span", { class: "katex-mathml" }, [
            el("annotation", { encoding: "application/x-tex" }, ["a^2 + b^2"]),
          ]),
          el("span", { "aria-hidden": "true" }, ["a2+b2"]),
        ]),
        ".",
      ]),
      el("span", { class: "katex katex-display" }, [
        el("annotation", { encoding: "application/x-tex" }, ["\\sum_{i=1}^n i"]),
      ]),
    ]);

    expect(domNodeToMarkdown(root)).toBe("Inline $a^2 + b^2$.\n\n$$\n\\sum_{i=1}^n i\n$$");
  });
});
