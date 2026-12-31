// Writes the component reference that ships in the npm package (packages/core/docs) from the types,
// the JSDoc, the recipes and packages/core/examples. Run after changing a component's API or an
// example; a test fails while the docs and the sources disagree. guide.md is written by hand.
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { basename, join, relative } from "node:path";
import ts from "typescript";

const root = join(import.meta.dirname, "..");
export const docsDir = join(root, "packages/core/docs");
const examplesDir = join(root, "packages/core/examples");
const HANDWRITTEN = ["guide.md"];

/** Which source files each page documents. A component file missing from here is an error. */
const PAGES = [
  { file: "controls.md", title: "Buttons and controls", sources: ["base/src/controls/Button.tsx", "base/src/controls/Input.tsx", "base/src/controls/Select.tsx", "base/src/controls/Switch.tsx", "base/src/controls/Badge.tsx", "base/src/controls/Card.tsx"] },
  { file: "forms.md", title: "Native form elements", sources: ["base/src/html/form.tsx"] },
  { file: "text.md", title: "Text, links and lists", sources: ["base/src/html/typography.tsx", "base/src/html/link.tsx", "base/src/html/lists.tsx"] },
  { file: "layout.md", title: "Layout, media and static tables", sources: ["base/src/html/layout.tsx", "base/src/html/media.tsx", "base/src/html/table.tsx"] },
  { file: "overlays.md", title: "Dialogs, tabs and accordions", sources: ["functional/src/Modal.tsx", "functional/src/ConfirmModal.tsx", "functional/src/DeleteButton.tsx", "functional/src/Tabs.tsx", "functional/src/Accordion.tsx", "functional/src/LocaleSwitch.tsx"] },
  { file: "data.md", title: "Data tables, search, filters and pagination", sources: ["functional/src/DataTable.tsx", "functional/src/ListToolbar.tsx", "functional/src/Filters.tsx"] },
  { file: "uploads-and-colors.md", title: "Image uploads and colour pickers", sources: ["functional/src/ImageDropzone.tsx", "functional/src/optimizeImage.ts", "functional/src/ColorPickers.tsx"] },
  { file: "content.md", title: "Blog content modules", sources: ["content/src/registry.tsx", "content/src/ParagraphWithImage.tsx", "content/src/Quote.tsx", "content/src/Markdown.tsx", "content/src/SimpleHero.tsx", "content/src/GridHero.tsx", "content/src/Spacer.tsx"] },
  { file: "editors.md", title: "Blog content editors", importFrom: "@dem-ui/core/content/editors", sources: ["content/src/editors/index.tsx"] },
  { file: "admin.md", title: "Admin shell, forms and login", sources: ["ui/src/Layout.tsx", "ui/src/Form.tsx"] },
  { file: "provider.md", title: "Provider, config, colour mode and themes", sources: ["foundation/src/theme/UIProvider.tsx", "foundation/src/theme/defineConfig.ts", "foundation/src/theme/colorMode.ts", "foundation/src/theme/defineTheme.ts"] },
];

/** Every public file of these packages has to be on a page. */
const COVERED = ["base/src/index.ts", "functional/src/index.ts", "content/src/index.ts", "ui/src/index.ts"];

const read = (path) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");
const slash = (path) => path.replace(/\\/g, "/");
const inPackages = (fileName) => slash(relative(join(root, "packages"), fileName));
const isOurs = (node) => !/^\.\.|node_modules/.test(inPackages(node.getSourceFile().fileName));

function createProgram() {
  const config = ts.getParsedCommandLineOfConfigFile(join(root, "tsconfig.json"), {}, { ...ts.sys, onUnRecoverableConfigFileDiagnostic: (d) => { throw new Error(String(d.messageText)); } });
  const entries = [...PAGES.flatMap((page) => page.sources), ...COVERED, "foundation/src/theme/recipes.ts"].map((path) => join(root, "packages", path));
  return ts.createProgram(entries, config.options);
}

function collect() {
  const program = createProgram();
  const checker = program.getTypeChecker();
  const source = (path) => {
    const file = program.getSourceFile(slash(join(root, "packages", path)));
    if (!file) throw new Error(`Not found: packages/${path}`);
    return file;
  };
  const exportsOf = (file) => {
    const symbol = checker.getSymbolAtLocation(file);
    if (!symbol) return [];
    return checker.getExportsOfModule(symbol).map((s) => (s.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(s) : s));
  };
  const docOf = (symbol) => ts.displayPartsToString(symbol.getDocumentationComment(checker)).replace(/\s*\n\s*/g, " ").trim();
  const oneLine = (text) => text.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").trim();

  const recipesFile = source("foundation/src/theme/recipes.ts");
  const recipesSymbol = exportsOf(recipesFile).find((s) => s.name === "coreRecipes");
  const recipes = new Map(
    checker.getTypeOfSymbolAtLocation(recipesSymbol, recipesFile).getProperties().map((recipe) => {
      const slots = checker.getTypeOfSymbolAtLocation(recipe, recipesFile).getProperty("slots");
      return [recipe.name, checker.getTypeOfSymbolAtLocation(slots, recipesFile).getProperties().map((s) => s.name)];
    }),
  );

  /** String unions are spelled out, as the names of their aliases say nothing. */
  function typeText(declaration) {
    const node = declaration.type;
    if (!node) return checker.typeToString(checker.getTypeAtLocation(declaration));
    const members = [];
    const visit = (part) => {
      if (ts.isParenthesizedTypeNode(part)) return visit(part.type);
      if (ts.isUnionTypeNode(part)) return part.types.every(visit);
      if (ts.isLiteralTypeNode(part)) return members.push(part.getText()) > 0;
      if (ts.isIntersectionTypeNode(part) && part.getText() === "string & {}") return members.push("string") > 0;
      if (ts.isTypeReferenceNode(part) && !part.typeArguments) {
        let symbol = checker.getSymbolAtLocation(part.typeName);
        if (symbol && symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
        const alias = symbol?.declarations?.find(ts.isTypeAliasDeclaration);
        return alias && isOurs(alias) ? visit(alias.type) : false;
      }
      return false;
    };
    return visit(node) ? members.join(" | ") : oneLine(node.getText());
  }

  /** A plain union reads better on one line; one with comments or objects keeps its layout. */
  const aliasText = (declaration) => {
    const text = declaration.getText().replace(/\r\n/g, "\n");
    return /[{/]/.test(text) ? text : oneLine(text).replace("= | ", "= ");
  };

  /** Default values, read from every destructuring in the component. */
  function defaultsOf(fn) {
    const defaults = new Map();
    const visit = (node) => {
      if (ts.isBindingElement(node) && node.initializer && ts.isObjectBindingPattern(node.parent)) {
        const name = (node.propertyName ?? node.name).getText().replace(/^"|"$/g, "");
        if (!defaults.has(name)) defaults.set(name, oneLine(node.initializer.getText()));
      }
      // Functions inside the component have parameters of their own.
      if (node === fn || !ts.isFunctionLike(node)) ts.forEachChild(node, visit);
    };
    visit(fn);
    return defaults;
  }

  function recipeOf(node) {
    let found;
    const visit = (child) => {
      if (!found && ts.isCallExpression(child) && /^use(Styles|Defaults)$/.test(child.expression.getText())) {
        const [name] = child.arguments;
        if (name && ts.isStringLiteral(name)) found = name.text;
      }
      if (!found) ts.forEachChild(child, visit);
    };
    visit(node);
    return found;
  }

  const componentNames = new Set(PAGES.flatMap((page) => page.sources.flatMap((path) => exportsOf(source(path)).map((s) => s.name))).filter((name) => /^[A-Z]/.test(name)));
  /** The component whose props interface declares this prop, or `TextStyleProps`, which text.md lists. */
  const ownerOf = (declaration) => {
    const name = ts.isInterfaceDeclaration(declaration.parent) ? declaration.parent.name.text : "";
    if (name === "TextStyleProps") return name;
    const component = name.replace(/Props$/, "");
    return component !== name && componentNames.has(component) ? component : undefined;
  };

  function propsOf(name, type, defaults) {
    const props = new Map();
    // Props that belong to another component are listed there, once.
    const borrowed = new Map();
    let hasInherited = false;
    for (const member of type.isUnion() ? type.types : [type]) {
      for (const symbol of checker.getPropertiesOfType(member)) {
        const declaration = symbol.declarations?.find((d) => isOurs(d));
        if (!declaration) {
          hasInherited = true;
          continue;
        }
        const owner = ownerOf(declaration);
        if (owner && owner !== name) {
          if (!borrowed.has(owner)) borrowed.set(owner, { all: declaration.parent.members.map((m) => m.name?.getText().replace(/"/g, "")), taken: new Set() });
          borrowed.get(owner).taken.add(symbol.name);
          continue;
        }
        const text = typeText(declaration);
        const known = props.get(symbol.name);
        if (known) {
          if (!known.types.includes(text)) known.types.push(text);
          continue;
        }
        props.set(symbol.name, { name: symbol.name, types: [text], isOptional: Boolean(symbol.flags & ts.SymbolFlags.Optional), doc: docOf(symbol), default: defaults.get(symbol.name) });
      }
    }
    const others = [...borrowed].map(([owner, { all, taken }]) => ({ owner, except: all.filter((prop) => !taken.has(prop) && !props.has(prop)) }));
    return { props: [...props.values()], others, hasInherited };
  }

  function describe(symbol) {
    const declaration = symbol.valueDeclaration ?? symbol.declarations?.[0];
    if (!declaration) return undefined;
    const doc = docOf(symbol);
    if (ts.isInterfaceDeclaration(declaration) || ts.isTypeAliasDeclaration(declaration)) {
      return { kind: "type", name: symbol.name, doc, text: ts.isInterfaceDeclaration(declaration) ? declaration.getText().replace(/\r\n/g, "\n") : aliasText(declaration) };
    }
    const type = checker.getTypeOfSymbolAtLocation(symbol, declaration);
    const [signature] = type.getCallSignatures();
    if (!signature) return { kind: "value", name: symbol.name, doc, text: "" };
    if (!/^[A-Z]/.test(symbol.name)) {
      return { kind: "function", name: symbol.name, doc, text: oneLine(checker.signatureToString(signature, declaration, ts.TypeFormatFlags.NoTruncation)) };
    }
    const [param] = signature.getParameters();
    const defaults = ts.isFunctionDeclaration(declaration) ? defaultsOf(declaration) : new Map();
    const paramType = param && checker.getTypeOfSymbolAtLocation(param, declaration);
    const { props, others, hasInherited } = paramType ? propsOf(symbol.name, paramType, defaults) : { props: [], others: [], hasInherited: false };
    const recipe = recipeOf(declaration);
    return { kind: "component", name: symbol.name, doc, props, others, hasInherited, recipe };
  }

  const covered = new Set(PAGES.flatMap((page) => page.sources));
  for (const entry of COVERED) {
    for (const symbol of exportsOf(source(entry))) {
      const file = inPackages((symbol.valueDeclaration ?? symbol.declarations[0]).getSourceFile().fileName);
      if (!covered.has(file)) throw new Error(`packages/${file} exports ${symbol.name} but is on no page: add it to PAGES in scripts/generate-docs.mjs.`);
    }
  }

  const pages = PAGES.map((page) => ({ ...page, entries: page.sources.flatMap((path) => exportsOf(source(path)).map(describe).filter(Boolean)) }));
  return { pages, recipes };
}

const cell = (text) => text.replace(/\|/g, "\\|");

function renderProps(entry) {
  const required = entry.props.filter((prop) => !prop.isOptional);
  const lines = [...required, ...entry.props.filter((prop) => prop.isOptional)].map((prop) => {
    const fallback = prop.default === undefined ? "" : ` = \`${prop.default}\``;
    return `- \`${prop.name}${prop.isOptional ? "?" : ""}: ${prop.types.join(" or ")}\`${fallback}${prop.doc ? `: ${prop.doc}` : ""}`;
  });
  for (const { owner, except } of entry.others) {
    const without = except.length ? `, except ${except.map((name) => `\`${name}\``).join(", ")}` : "";
    lines.push(owner === "TextStyleProps" ? `- Also takes the text props of \`TextStyleProps\`, under Types in text.md${without}.` : `- Also takes the props of \`${owner}\`${without}.`);
  }
  if (entry.hasInherited) lines.push("- Also takes the attributes of the HTML element it renders.");
  return lines.join("\n");
}

function renderPage(page, examples) {
  const from = page.importFrom ?? "@dem-ui/core";
  const out = [`<!-- Generated by scripts/generate-docs.mjs. Do not edit. -->`, `# ${page.title}`, `Import from \`${from}\`. \`?\` marks an optional prop, \`=\` its default.`];
  const seen = new Map();
  for (const entry of page.entries.filter((e) => e.kind === "component")) {
    out.push(`## ${entry.name}`);
    if (entry.doc) out.push(entry.doc);
    const props = renderProps(entry);
    if (props.length > 200 && seen.has(props)) out.push(`Same props as \`${seen.get(props)}\`.`);
    else if (props) out.push(props);
    if (!seen.has(props)) seen.set(props, entry.name);
    if (entry.recipe) out.push(`Recipe \`${entry.recipe}\`.`);
    const example = examples.get(entry.name);
    if (example) out.push(`\`\`\`tsx\n${example}\n\`\`\``);
  }
  const functions = page.entries.filter((e) => e.kind === "function");
  if (functions.length) out.push("## Functions", functions.map((e) => `- \`${e.name}${e.text}\`${e.doc ? `: ${e.doc}` : ""}`).join("\n"));
  // The props are already listed above, component by component.
  const listed = new Set(page.entries.filter((e) => e.kind === "component").map((e) => `${e.name}Props`));
  const types = page.entries.filter((e) => e.kind === "type" && !listed.has(e.name));
  if (types.length) out.push("## Types", `\`\`\`ts\n${types.map((e) => e.text).join("\n\n")}\n\`\`\``);
  return `${out.join("\n\n")}\n`;
}

function renderIndex(pages) {
  const rows = pages.map((page) => {
    const names = page.entries.filter((e) => e.kind === "component" || e.kind === "function").map((e) => `\`${e.name}\``);
    return `| [${page.file}](${page.file}) | ${cell(page.title)} | ${names.join(", ")} |`;
  });
  return `<!-- Generated by scripts/generate-docs.mjs. Do not edit. -->
# Dem UI documentation

Read [guide.md](guide.md) first: setup, rules and common mistakes. Then open only the page with the components you need.

| File | Topic | Exports |
|---|---|---|
| [guide.md](guide.md) | Setup, rules, common mistakes | |
${rows.join("\n")}
| [tokens.md](tokens.md) | Token names, their Tailwind classes, recipe slots | |
`;
}

function renderTokens(recipes) {
  const { colors, other } = JSON.parse(read(join(root, "packages/foundation/styles/tokens.json")));
  const list = (names) => names.map((name) => `\`${name}\``).join(", ");
  return `<!-- Generated by scripts/generate-docs.mjs. Do not edit. -->
# Tokens and recipes

Set tokens in \`dem-ui.config.ts\` without the prefix, \`tokens: { primary: "#924044" }\`, or in CSS as \`--ui-primary\`.

## Colours

Each is a Tailwind colour: \`bg-primary\`, \`text-on-primary\`, \`border-border\`. Put \`on-x\` text on an \`x\` background.

${list(colors)}

## Other tokens

\`rounded-control\`, \`shadow-card\`, \`font-display\` and the like exist for the \`radius-*\`, \`shadow-*\` and \`font-*\` tokens.

${list(other)}

## Recipes and their slots

For \`recipes: { button: { slots: { root: "..." } } }\` in the config. Components with a \`classNames\` prop take the same slot names there, for one instance.

${[...recipes].map(([name, slots]) => `- \`${name}\`: ${slots.join(", ")}`).join("\n")}
`;
}

/** Every generated file, by name. */
export function renderDocs() {
  const { pages, recipes } = collect();
  const examples = new Map(readdirSync(examplesDir).map((file) => [basename(file, ".tsx"), read(join(examplesDir, file)).trim()]));
  const components = new Set(pages.flatMap((page) => page.entries.filter((e) => e.kind === "component").map((e) => e.name)));
  for (const name of examples.keys()) if (!components.has(name)) throw new Error(`packages/core/examples/${name}.tsx has the name of no component.`);
  return new Map([
    ["index.md", renderIndex(pages)],
    ...pages.map((page) => [page.file, renderPage(page, examples)]),
    ["tokens.md", renderTokens(recipes)],
  ]);
}

if (process.argv[1] && import.meta.filename === process.argv[1]) {
  const docs = renderDocs();
  for (const file of existsSync(docsDir) ? readdirSync(docsDir) : []) if (!docs.has(file) && !HANDWRITTEN.includes(file)) rmSync(join(docsDir, file));
  for (const [file, content] of docs) writeFileSync(join(docsDir, file), content);
  console.log(`Wrote ${docs.size} files to ${docsDir}`);
}
