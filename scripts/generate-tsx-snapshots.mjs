import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseFragment } from "parse5";

const root = process.cwd();
const outputDirectory = path.join(root, "src/generated/content");
let changedFileCount = 0;

async function writeFileIfChanged(file, content) {
  try {
    if ((await readFile(file, "utf8")) === content) return;
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }

  await writeFile(file, content, "utf8");
  changedFileCount += 1;
}

const attributeNames = {
  class: "className",
  for: "htmlFor",
  srcset: "srcSet",
  tabindex: "tabIndex",
  maxlength: "maxLength",
  minlength: "minLength",
  readonly: "readOnly",
  novalidate: "noValidate",
  autocomplete: "autoComplete",
  autofocus: "autoFocus",
  autoplay: "autoPlay",
  crossorigin: "crossOrigin",
  enctype: "encType",
  "accept-charset": "acceptCharset",
  "http-equiv": "httpEquiv",
  charset: "charSet",
  colspan: "colSpan",
  rowspan: "rowSpan",
  datetime: "dateTime",
  itemprop: "itemProp",
  itemscope: "itemScope",
  itemtype: "itemType",
  itemid: "itemID",
  itemref: "itemRef",
  contenteditable: "contentEditable",
  spellcheck: "spellCheck",
  referrerpolicy: "referrerPolicy",
  usemap: "useMap",
  playsinline: "playsInline",
  allowfullscreen: "allowFullScreen",
  frameborder: "frameBorder",
  marginwidth: "marginWidth",
  marginheight: "marginHeight",
  cellpadding: "cellPadding",
  cellspacing: "cellSpacing",
  fetchpriority: "fetchPriority",
  "clip-rule": "clipRule",
  "fill-rule": "fillRule",
  "stroke-dasharray": "strokeDasharray",
  "stroke-dashoffset": "strokeDashoffset",
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
  "stroke-miterlimit": "strokeMiterlimit",
  "stroke-width": "strokeWidth",
};

const booleanAttributes = new Set([
  "allowfullscreen",
  "async",
  "autofocus",
  "autoplay",
  "checked",
  "controls",
  "default",
  "defer",
  "disabled",
  "formnovalidate",
  "hidden",
  "inert",
  "itemscope",
  "loop",
  "multiple",
  "muted",
  "nomodule",
  "novalidate",
  "open",
  "playsinline",
  "readonly",
  "required",
  "reversed",
  "selected",
]);

function splitDeclarations(style) {
  const declarations = [];
  let current = "";
  let quote = "";
  let depth = 0;

  for (const character of style) {
    if (quote) {
      current += character;
      if (character === quote) quote = "";
      continue;
    }
    if (character === '"' || character === "'") {
      quote = character;
      current += character;
    } else if (character === "(") {
      depth += 1;
      current += character;
    } else if (character === ")") {
      depth = Math.max(0, depth - 1);
      current += character;
    } else if (character === ";" && depth === 0) {
      if (current.trim()) declarations.push(current.trim());
      current = "";
    } else {
      current += character;
    }
  }

  if (current.trim()) declarations.push(current.trim());
  return declarations;
}

function cssPropertyName(property) {
  if (property.startsWith("--")) return property;
  const camelCase = property.replace(/-([a-z])/g, (_match, letter) => letter.toUpperCase());
  if (camelCase.startsWith("webkit")) return `Webkit${camelCase.slice(6)}`;
  if (camelCase.startsWith("moz")) return `Moz${camelCase.slice(3)}`;
  return camelCase;
}

function parseStyle(style) {
  const result = {};
  for (const declaration of splitDeclarations(style)) {
    const separator = declaration.indexOf(":");
    if (separator === -1) continue;
    const property = declaration.slice(0, separator).trim();
    const value = declaration.slice(separator + 1).trim();
    if (property && value) result[cssPropertyName(property)] = value;
  }
  return result;
}

function createProps(node) {
  if (!node.attrs?.length) return "null";
  const props = {};

  for (const attribute of node.attrs) {
    if (attribute.name.toLowerCase().startsWith("on")) continue;
    let name = attributeNames[attribute.name] ?? attribute.name;
    let value = booleanAttributes.has(attribute.name) ? true : attribute.value;

    if (attribute.name === "style") {
      name = "style";
      value = parseStyle(attribute.value);
    } else if (node.tagName === "input" && attribute.name === "value") {
      name = "defaultValue";
    } else if (node.tagName === "input" && attribute.name === "checked") {
      name = "defaultChecked";
      value = true;
    }

    props[name] = value;
  }

  return JSON.stringify(props);
}

function classList(node) {
  const attribute = node.attrs?.find((item) => item.name === "class");
  return new Set(attribute?.value.split(/\s+/).filter(Boolean) ?? []);
}

function nodeId(node) {
  return node.attrs?.find((item) => item.name === "id")?.value;
}

const overlayClasses = new Set([
  "bg_dirty",
  "bg_site",
  "james__cta",
  "menu_fixed_right",
  "texture",
]);

function isSiteChromeNode(node) {
  const id = nodeId(node);
  const classes = classList(node);

  return (
    id === "header_site" ||
    id === "footer_site" ||
    id === "order_form" ||
    id === "book_now" ||
    [...overlayClasses].some((className) => classes.has(className))
  );
}

function hasDescendantClass(node, className) {
  return (node.childNodes ?? []).some(
    (child) => classList(child).has(className) || hasDescendantClass(child, className),
  );
}

function hasDescendantId(node, id) {
  return (node.childNodes ?? []).some(
    (child) => nodeId(child) === id || hasDescendantId(child, id),
  );
}

function dynamicReplacement(node, depth, slug) {
  const indent = "  ".repeat(depth);
  const classes = classList(node);
  if (
    slug === "menu" &&
    classes.has("col-sm-4") &&
    hasDescendantId(node, "menu_cat_product")
  ) {
    return `${indent}h(ProductCategoryNav, { categories, activeCategory })`;
  }
  if (slug === "menu" && classes.has("col-sm-8") && hasDescendantClass(node, "wrap_product")) {
    return `${indent}h(ProductGrid, { products })`;
  }
  if (slug === "tin-tuc" && classes.has("post_featured")) {
    return `${indent}h(FeaturedArticle, { article: articles[0] })`;
  }
  if (slug === "tin-tuc" && classes.has("list_post")) {
    return `${indent}h(ArticleList, { articles: articles.slice(1) })`;
  }
  if (slug === "tuyen-dung" && classes.has("post_list")) {
    return `${indent}h(JobList, { jobs })`;
  }
  return null;
}

function renderNode(node, depth = 1, slug = "", preserveSiteChrome = false) {
  const indent = "  ".repeat(depth);
  const childIndent = "  ".repeat(depth + 1);

  if (node.nodeName === "#text") return `${indent}${JSON.stringify(node.value)}`;
  if (node.nodeName === "#comment" || !node.tagName) return null;
  if (!preserveSiteChrome && isSiteChromeNode(node)) return null;
  const replacement = dynamicReplacement(node, depth, slug);
  if (replacement) return replacement;

  const children = (node.childNodes ?? [])
    .map((child) => renderNode(child, depth + 1, slug, preserveSiteChrome))
    .filter(Boolean);
  const argumentsList = [
    `${childIndent}${JSON.stringify(node.tagName)}`,
    `${childIndent}${createProps(node)}`,
    ...children,
  ];

  return `${indent}h(\n${argumentsList.join(",\n")}\n${indent})`;
}

function componentName(slug) {
  return `${slug
    .split(/[^a-z0-9]+/i)
    .filter(Boolean)
    .map((part) => `${part[0].toUpperCase()}${part.slice(1)}`)
    .join("")}Content`;
}

const dynamicComponents = {
  menu: {
    imports: 'import type { Product, ProductCategory } from "@/src/generated/prisma/client";\nimport { ProductCategoryNav, ProductGrid } from "@/components/backend-content";',
    signature: "{ products = [], categories = [], activeCategory }: { products?: Product[]; categories?: ProductCategory[]; activeCategory?: string }",
  },
  "tin-tuc": {
    imports: 'import type { Article } from "@/src/generated/prisma/client";\nimport { ArticleList, FeaturedArticle } from "@/components/backend-content";',
    signature: "{ articles = [] }: { articles?: Article[] }",
  },
  "tuyen-dung": {
    imports: 'import type { JobPosting } from "@/src/generated/prisma/client";\nimport { JobList } from "@/components/backend-content";',
    signature: "{ jobs = [] }: { jobs?: JobPosting[] }",
  },
};

async function generateComponent(sourceFile, outputFile, name, slug = "") {
  const html = await readFile(sourceFile, "utf8");
  const fragment = parseFragment(html);
  const children = fragment.childNodes
    .filter((node) => !isSiteChromeNode(node))
    .map((node) => renderNode(node, 2, slug))
    .filter(Boolean);
  const dynamic = dynamicComponents[slug];
  const extraImports = dynamic ? `\n${dynamic.imports}` : "";
  const signature = dynamic?.signature ?? "";
  const source = `// File được tạo tự động từ snapshot bằng npm run generate:tsx.\nimport { createElement, Fragment, type ElementType, type ReactNode } from "react";${extraImports}\n\nconst h = (\n  type: ElementType,\n  props: Record<string, unknown> | null,\n  ...children: ReactNode[]\n) => createElement(type, props, ...children);\n\nexport default function ${name}(${signature}) {\n  return h(\n    Fragment,\n    null${children.length ? `,\n${children.join(",\n")}` : ""}\n  );\n}\n`;
  await writeFileIfChanged(outputFile, source);
}

async function generateSiteChrome(sourceFile, outputFile) {
  const html = await readFile(sourceFile, "utf8");
  const fragment = parseFragment(html);
  const header = fragment.childNodes.find((node) => nodeId(node) === "header_site");
  const footer = fragment.childNodes.find((node) => nodeId(node) === "footer_site");
  const overlays = fragment.childNodes.filter((node) => {
    const id = nodeId(node);
    return (
      id === "order_form" ||
      id === "book_now" ||
      [...overlayClasses].some((className) => classList(node).has(className))
    );
  });

  if (!header || !footer) {
    throw new Error("Snapshot trang chủ không có header/footer dùng chung.");
  }

  const headerSource = renderNode(header, 2, "", true);
  const footerSource = renderNode(footer, 2, "", true);
  const overlaySource = overlays
    .map((node) => renderNode(node, 2, "", true))
    .filter(Boolean);
  const source = `// File được tạo tự động từ snapshot bằng npm run generate:tsx.\nimport { createElement, Fragment, type ElementType, type ReactNode } from "react";\n\nconst h = (\n  type: ElementType,\n  props: Record<string, unknown> | null,\n  ...children: ReactNode[]\n) => createElement(type, props, ...children);\n\nexport function SiteHeader() {\n  return ${headerSource};\n}\n\nexport function SiteFooter() {\n  return ${footerSource};\n}\n\nexport function SiteOverlays() {\n  return h(\n    Fragment,\n    null${overlaySource.length ? `,\n${overlaySource.join(",\n")}` : ""}\n  );\n}\n`;

  await writeFileIfChanged(outputFile, source);
}

await mkdir(outputDirectory, { recursive: true });

const pageManifest = JSON.parse(
  await readFile(path.join(root, "src/content/static-pages.json"), "utf8"),
);
const detailManifest = JSON.parse(
  await readFile(path.join(root, "src/content/detail-pages.json"), "utf8"),
);

const groups = { pages: [], articles: [], products: [] };

await generateSiteChrome(
  path.join(root, "src/content/home-body.html"),
  path.join(outputDirectory, "site-chrome.tsx"),
);

await generateComponent(
  path.join(root, "src/content/home-body.html"),
  path.join(outputDirectory, "home.tsx"),
  "HomeContent",
);

for (const slug of Object.keys(pageManifest)) {
  const name = componentName(slug);
  await generateComponent(
    path.join(root, "src/content/pages", `${slug}.html`),
    path.join(outputDirectory, `page-${slug}.tsx`),
    name,
    slug,
  );
  groups.pages.push({ slug, name, file: `page-${slug}` });
}

for (const [kind, manifest] of Object.entries({
  articles: detailManifest.articles,
  products: detailManifest.products,
})) {
  for (const slug of Object.keys(manifest)) {
    const name = componentName(slug);
    await generateComponent(
      path.join(root, "src/content/details", kind, `${slug}.html`),
      path.join(outputDirectory, `${kind}-${slug}.tsx`),
      name,
    );
    groups[kind].push({ slug, name, file: `${kind}-${slug}` });
  }
}

const imports = [
  'export { SiteFooter, SiteHeader, SiteOverlays } from "./site-chrome";',
  'import HomeContent from "./home";',
  ...Object.values(groups).flatMap((group) =>
    group.map(({ name, file }) => `import ${name} from "./${file}";`),
  ),
];
const mapSource = (group) =>
  `{\n${group.map(({ slug, name }) => `  ${JSON.stringify(slug)}: ${name},`).join("\n")}\n}`;
const indexSource = `${imports.join("\n")}\n\nexport { HomeContent };\nexport const pageComponents = ${mapSource(groups.pages)} as const;\nexport const articleComponents = ${mapSource(groups.articles)} as const;\nexport const productComponents = ${mapSource(groups.products)} as const;\n`;
await writeFileIfChanged(path.join(outputDirectory, "index.ts"), indexSource);

console.log(
  `Đã kiểm tra ${2 + groups.pages.length + groups.articles.length + groups.products.length} React TSX content components; cập nhật ${changedFileCount} file.`,
);
