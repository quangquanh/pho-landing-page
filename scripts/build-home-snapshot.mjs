import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const source = path.join(root, "reference-site/raw/index.html");
const output = path.join(root, "src/content/home-body.html");

const documentHtml = await readFile(source, "utf8");
const match = documentHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i);

if (!match) {
  throw new Error("Không tìm thấy nội dung <body> trong snapshot trang chủ.");
}

const bodyHtml = match[1]
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, "")
  .replace(/<div class="bg_ddirty">[\s\S]*?<\/div>/gi, "")
  .replace(/href="index\.html(?:#[^"]*)?"/g, 'href="/"')
  .replace(/action="index\.html(#[^"]*)?"/g, 'action="/$1"')
  .replace(/\sdata-magnify-src="https:\/\/dauhomemade\.vn[^"]*"/g, "")
  .trim();

await mkdir(path.dirname(output), { recursive: true });
await writeFile(output, bodyHtml, "utf8");

console.log(`Đã tạo ${path.relative(root, output)} (${bodyHtml.length} ký tự).`);
