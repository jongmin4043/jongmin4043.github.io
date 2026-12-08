"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const { KO, translate } = require("../language.js");
const source = fs.readFileSync(path.join(__dirname, "../language.js"), "utf8");

// A deliberately small DOM harness for language state, identity, and keyboard tests.
// It is not a substitute for browser visual QA.
function setup({ saved = null, blocked = false, nativeDialog = true } = {}) {
  const events = {}, observers = [], storage = new Map();
  if (saved !== null) storage.set("jm-site-language", saved);
  let doc;
  class Text {
    constructor(data) { this.data = data; this.nodeType = 3; this.parentElement = null; }
    get textContent() { return this.data; }
    get isConnected() { return Boolean(this.parentElement); }
  }
  class Element {
    constructor(tag) {
      this.tagName = tag.toUpperCase(); this.nodeType = 1; this.childNodes = [];
      this.parentElement = null; this.attrs = {}; this.dataset = {}; this.style = {};
      this.events = {}; this.inert = false;
      this.classList = { add: () => {} };
      if (tag === "dialog" && nativeDialog) {
        this.showModal = () => { this.setAttribute("open", ""); };
        this.close = () => { this.removeAttribute("open"); };
      }
    }
    get children() { return this.childNodes.filter((x) => x.nodeType === 1); }
    get open() { return this.hasAttribute("open"); }
    get isConnected() { return Boolean(this.parentElement); }
    get textContent() { return this.childNodes.map((x) => x.textContent).join(""); }
    set textContent(value) { this.childNodes = []; this.append(new Text(value)); }
    set innerHTML(_value) {
      for (const language of ["en", "ko"]) {
        const button = new Element("button"); button.dataset.language = language;
        button.textContent = language === "en" ? "English" : "한국어"; this.append(button);
      }
    }
    append(...nodes) { for (const node of nodes) { node.parentElement = this; this.childNodes.push(node); } }
    before(node) {
      const siblings = this.parentElement.childNodes;
      node.parentElement = this.parentElement; siblings.splice(siblings.indexOf(this), 0, node);
    }
    setAttribute(key, value) { this.attrs[key] = String(value); }
    getAttribute(key) { return this.attrs[key] ?? null; }
    hasAttribute(key) { return key in this.attrs; }
    removeAttribute(key) { delete this.attrs[key]; }
    closest(_selector) {
      for (let e = this; e; e = e.parentElement) {
        if (["SCRIPT", "STYLE", "NOSCRIPT", "CODE", "PRE", "TEXTAREA", "SVG"].includes(e.tagName) || "languageUi" in e.dataset || e.attrs.translate === "no") return e;
      }
      return null;
    }
    querySelectorAll(selector) {
      const descendants = []; const visit = (node) => { for (const e of node.children) { descendants.push(e); visit(e); } }; visit(this);
      return selector === "[data-language]" ? descendants.filter((x) => "language" in x.dataset) : [];
    }
    addEventListener(name, callback) { this.events[name] = callback; }
    focus() { doc.activeElement = this; }
  }
  doc = {
    title: "Jongmin Park — Portfolio", activeElement: null,
    documentElement: new Element("html"), body: new Element("body"),
    createElement: (tag) => new Element(tag),
    createTreeWalker(root) {
      const nodes = []; const visit = (node) => { for (const child of node.childNodes || []) { nodes.push(child); visit(child); } }; visit(root);
      let i = 0; return { nextNode: () => nodes[i++] || null };
    },
    querySelector: () => footer,
    querySelectorAll: () => [description],
  };
  doc.documentElement.lang = saved === "ko" ? "ko" : "en";
  doc.documentElement.style.overflow = "auto";
  doc.documentElement.append(doc.body);
  const description = { content: "Architecture student exploring quant, software, and apps." };
  const paragraph = new Element("p");
  const staticText = new Text("  Favorite books \n"); paragraph.append(staticText);
  paragraph.setAttribute("aria-label", "Primary navigation");
  const emphasis = new Element("em"); emphasis.textContent = "markets";
  const code = new Element("code"); code.textContent = "Buy";
  const footer = new Element("footer"); footer.className = "site-footer";
  doc.body.append(paragraph, emphasis, code, footer); doc.activeElement = doc.body;
  const context = {
    document: doc, WeakMap, module: undefined,
    localStorage: { getItem(k) { if (blocked) throw Error("blocked"); return storage.get(k) ?? null; }, setItem(k, v) { if (blocked) throw Error("blocked"); storage.set(k, v); } },
    addEventListener(name, callback) { events[name] = callback; },
    dispatchEvent(event) { events[event.type]?.(event); },
    CustomEvent: class { constructor(type, options) { this.type = type; this.detail = options.detail; } },
    MutationObserver: class {
      constructor(callback) { this.callback = callback; observers.push(this); }
      observe() { this.connected = true; } disconnect() { this.connected = false; }
    },
  };
  context.window = context;
  vm.runInNewContext(source, context);
  const controls = doc.body.children.find((x) => x.className === "language-control section-shell");
  const dialog = doc.body.children.find((x) => x.id === "language-dialog");
  return { doc, paragraph, staticText, emphasis, code, description, storage, context, dialog, controls, observer: observers[0], Text, Element };
}

test("English is an exact identity, including whitespace, metadata, titles, and technical strings", () => {
  for (const en of Object.keys(KO)) assert.equal(translate(en, "en"), en);
  for (const text of ["Faker - the Goat", "GOAT", "T1", "Quant Live Lab", "UPRO", "5m", "jongmin4043@snu.ac.kr"]) assert.equal(translate(text, "ko"), text);
  assert.equal(translate(" \n Favorite books  ", "ko"), " \n 좋아하는 책  ");
});

test("book entries are localized and classical works keep their catalogued titles", () => {
  const html = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
  const books = html.slice(html.indexOf('id="books-popover"')).split("</ul>")[0];
  const bookTitles = [...books.matchAll(/<li>([^<]+)<\/li>/g)].map((match) => match[1].replaceAll("&amp;", "&"));
  assert.equal(bookTitles.length, 34);
  assert.doesNotMatch(books, /Currently reading/);
  assert.ok(bookTitles.includes("The Myth of Sisyphus - Albert Camus"));
  for (const title of bookTitles) assert.match(translate(title, "ko"), /[가-힣]/, title);

  const works = html.slice(html.indexOf('id="music-popover"')).split("</ul>")[0];
  const entries = [...works.matchAll(/<li>\s*<span lang="en" translate="no">([^<]+)<\/span> — <span>([^<]+)<\/span>\s*<\/li>/g)];
  assert.equal(entries.length, 16);
  assert.equal(entries.length, [...works.matchAll(/<li>/g)].length);
  for (const [, title, composer] of entries) {
    assert.match(title, /\b(?:Op|S)\. \d+/, title);
    assert.match(translate(composer, "ko"), /[가-힣]/, composer);
  }
});

test("all public pages load the language bootstrap, shared stylesheet and deferred controller", () => {
  for (const file of ["index.html", "testing-machine.html", "project-footprint.html", "quant-upcoming.html", "essays.html"]) {
    const html = fs.readFileSync(path.join(__dirname, "..", file), "utf8");
    for (const asset of ["language-init.js", "language.css", "language.js"]) assert.ok(html.includes(asset), `${file}: ${asset}`);
    assert.ok(html.indexOf("language.js") < html.indexOf('src="script.js'));
    assert.ok(html.indexOf("language-init.js") < html.indexOf('href="style.css'));
  }
});

test("first visit opens compact modal; English preserves existing text and stores preference", () => {
  const h = setup(); assert.equal(h.dialog.open, true);
  assert.equal(h.staticText.data, "  Favorite books \n");
  assert.equal(h.doc.documentElement.style.overflow, "hidden");
  h.dialog.children[0].events.click();
  assert.equal(h.dialog.open, false); assert.equal(h.storage.get("jm-site-language"), "en");
  assert.equal(h.doc.documentElement.style.overflow, "auto");
  assert.equal(h.doc.activeElement, h.doc.body);
});

test("Korean selection, metadata, reversible text identity, and return switcher", () => {
  const h = setup(); h.dialog.children[1].events.click();
  assert.equal(h.staticText.data, "  좋아하는 책 \n");
  assert.equal(h.doc.documentElement.lang, "ko");
  assert.equal(h.storage.get("jm-site-language"), "ko");
  assert.equal(h.doc.title, "박종민 — 포트폴리오");
  assert.equal(h.paragraph.getAttribute("aria-label"), "주요 메뉴");
  assert.equal(h.code.textContent, "Buy"); // Exclude code and data from translation.
  assert.equal(h.paragraph.childNodes[0], h.staticText); // No HTML replacement.
  h.controls.children[0].events.click(); assert.equal(h.dialog.open, true);
  h.dialog.children[0].events.click();
  assert.equal(h.staticText.data, "  Favorite books \n");
  assert.equal(h.emphasis.textContent, "markets");
  assert.equal(h.doc.title, "Jongmin Park — Portfolio");
  assert.equal(h.description.content, "Architecture student exploring quant, software, and apps.");
  assert.equal(h.paragraph.getAttribute("aria-label"), "Primary navigation");
});

test("saved preference, invalid preference, storage failures, cross-tab changes", () => {
  const h = setup({ saved: "ko" }); assert.equal(h.dialog.open, false); assert.match(h.staticText.data, /좋아하는 책/);
  h.context.dispatchEvent({ type: "storage", key: "jm-site-language", newValue: "en" });
  assert.match(h.staticText.data, /Favorite books/);
  assert.equal(setup({ saved: "invalid" }).dialog.open, true);
  const blocked = setup({ blocked: true }); blocked.dialog.children[1].events.click();
  assert.equal(blocked.doc.documentElement.lang, "ko"); assert.equal(blocked.dialog.open, false);
});

test("dynamic music and chart text updates translate and restore without observer loops", () => {
  const h = setup({ saved: "ko" });
  const text = new h.Text("Now playing"); h.paragraph.append(text);
  h.observer.callback([{ type: "childList", addedNodes: [text] }]); assert.equal(text.data, "재생 중");
  h.observer.callback([{ type: "characterData", target: text }]); assert.equal(text.data, "재생 중");
  text.data = "Paused";
  h.observer.callback([{ type: "characterData", target: text }]); assert.equal(text.data, "일시 정지");
  h.context.SiteI18n.setLanguage("en"); assert.equal(text.data, "Paused");
  assert.equal(translate("12 fills", "ko"), "12건 체결");
  assert.equal(translate("TQQQ Buy 10 shares\nPrice $141.00 · Fees $0.35", "ko"), "TQQQ 매수 10주\n가격 $141.00 · 비용 $0.35");
});

test("keyboard containment, Escape dismissal, and non-native dialog fallback", () => {
  const h = setup({ nativeDialog: false });
  assert.equal(h.paragraph.inert, true);
  h.dialog.children[1].focus();
  let prevented = false;
  h.dialog.events.keydown({ key: "Tab", shiftKey: false, preventDefault() { prevented = true; } });
  assert.equal(prevented, true); assert.equal(h.doc.activeElement, h.dialog.children[0]);
  h.dialog.events.keydown({ key: "Escape", preventDefault() {} });
  assert.equal(h.dialog.open, false); assert.equal(h.paragraph.inert, false);
  assert.equal(h.storage.get("jm-site-language"), "en");
});
