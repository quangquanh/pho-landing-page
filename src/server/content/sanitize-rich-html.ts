import sanitizeHtml from "sanitize-html";

const colorValue = /^(#[0-9a-f]{3,8}|rgba?\([\d\s,.%]+\)|hsla?\([\d\s,.%]+\)|[a-z]+)$/i;
const sizeValue = /^(?:[8-9]|[1-7]\d|80)(?:px|pt)$|^(?:0\.[5-9]|[1-3](?:\.\d+)?)rem$/i;

export function sanitizeRichHtml(content: string) {
  return sanitizeHtml(content, {
    allowedTags: [
      "p",
      "br",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "strong",
      "b",
      "em",
      "i",
      "u",
      "s",
      "code",
      "pre",
      "blockquote",
      "ul",
      "ol",
      "li",
      "a",
      "img",
      "figure",
      "figcaption",
      "span",
      "div",
      "hr",
      "table",
      "thead",
      "tbody",
      "tr",
      "th",
      "td",
    ],
    allowedAttributes: {
      "*": ["class", "style"],
      a: ["href", "title", "target", "rel"],
      img: [
        "src",
        "alt",
        "title",
        "width",
        "height",
        "loading",
        "class",
        "style",
      ],
      td: ["colspan", "rowspan"],
      th: ["colspan", "rowspan", "scope"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedStyles: {
      "*": {
        color: [colorValue],
        "background-color": [colorValue],
        "font-family": [/^[\w\s,'"-]+$/],
        "font-size": [sizeValue],
        "line-height": [/^(?:1|1\.[0-9]|2)$/],
        "text-align": [/^(left|center|right|justify)$/],
      },
      img: {
        width: [/^(?:\d{1,4}px|100%)$/],
        height: [/^(?:auto|\d{1,4}px)$/],
      },
    },
    transformTags: {
      a: (_tagName, attribs) => ({
        tagName: "a",
        attribs: {
          ...attribs,
          ...(attribs.target === "_blank"
            ? { rel: "noopener noreferrer" }
            : {}),
        },
      }),
      img: (_tagName, attribs) => ({
        tagName: "img",
        attribs: {
          ...attribs,
          alt: attribs.alt ?? "",
          loading: attribs.loading ?? "lazy",
        },
      }),
    },
  });
}
