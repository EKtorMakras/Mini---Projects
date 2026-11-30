/**
 * Scaffold one demo component: `pnpm new <category> <tag>`.
 * - Creates src/components/<category>/<tag>/<tag>.{html,scss,js}.
 * - The SCSS starts from <category>/_boilerplate.scss when that file exists.
 */
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const componentsDir = fileURLToPath(new URL("../src/components/", import.meta.url));
const [category, tag] = process.argv.slice(2);

// Custom element names need a hyphen; the folder name doubles as the tag.
const TAG_PATTERN = /^[a-z][a-z0-9]*(-[a-z0-9]+)+$/;
const CATEGORY_PATTERN = /^[a-z][a-z0-9-]*$/;

if (!CATEGORY_PATTERN.test(category ?? "") || !TAG_PATTERN.test(tag ?? "")) {
  console.error("Usage: pnpm new <category> <tag>   e.g. pnpm new toggle toggle-btn-16");
  process.exit(1);
}

const toCamelCase = (name) => name.replace(/-([a-z0-9])/g, (_match, letter) => letter.toUpperCase());
const classPrefix = toCamelCase(tag);
const className = classPrefix.charAt(0).toUpperCase() + classPrefix.slice(1);

const categoryDir = path.join(componentsDir, category);
const componentDir = path.join(categoryDir, tag);

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function readBoilerplate() {
  const boilerplate = path.join(categoryDir, "_boilerplate.scss");

  if (await exists(boilerplate)) {
    const source = await readFile(boilerplate, "utf8");
    const withoutIntro = source.replace(/^(\/\/.*\n)+/, "");
    return withoutIntro.replaceAll("demoName", classPrefix);
  }

  return `@use "@/sass/Abstracts/abstracts" as *;\n\n.${classPrefix} {\n}\n`;
}

if (await exists(componentDir)) {
  console.error(`${path.relative(process.cwd(), componentDir)} already exists.`);
  process.exit(1);
}

const files = {
  [`${tag}.html`]: `<div class="${classPrefix}__element"></div>\n`,
  [`${tag}.scss`]: await readBoilerplate(),
  [`${tag}.js`]: `import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./${tag}.html?raw";
import "./${tag}.scss";

class ${className} extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("${tag}", ${className});
`,
};

await mkdir(componentDir, { recursive: true });

for (const [name, content] of Object.entries(files)) {
  await writeFile(path.join(componentDir, name), content);
}

console.log(`Created ${path.relative(process.cwd(), componentDir)}. Add <${tag}></${tag}> inside a .bg in index.html.`);
