import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = fileURLToPath(new URL("../", import.meta.url));
const projects = JSON.parse(
    await readFile(
        new URL("standalone-projects.json", import.meta.url),
        "utf8",
    ),
);
const targets = ["0)Set-ups/Simple", ...projects];
const { compile, compileString } = await import(
    new URL(
        "../0)Set-ups/Mini-Projects--small-vite/node_modules/sass/sass.node.mjs",
        import.meta.url,
    )
);
const normalize = (css) =>
    compileString(css, { syntax: "css", style: "compressed" }).css;
let failed = 0;
for (const project of targets) {
    const cwd = path.join(root, project);
    const check = spawnSync(
        process.execPath,
        [fileURLToPath(new URL("check-simple.mjs", import.meta.url)), cwd],
        {
            cwd: root,
            encoding: "utf8",
        },
    );
    if (check.error) throw check.error;
    let errors = check.status !== 0 ? check.stdout + check.stderr : "";
    let hasSass = false;
    try {
        await readFile(path.join(cwd, "style.scss"));
        hasSass = true;
    } catch (error) {
        if (error.code !== "ENOENT") throw error;
    }
    if (hasSass) {
        try {
            const warnings = [];
            const result = compile(path.join(cwd, "style.scss"), {
                logger: { warn: (message) => warnings.push(message) },
            });
            const saved = await readFile(
                path.join(cwd, "css/style.css"),
                "utf8",
            );
            if (normalize(saved) !== normalize(result.css))
                errors += "Committed CSS does not match style.scss.\n";
            if (warnings.length) errors += warnings.join("\n");
        } catch (error) {
            errors += error.message;
        }
    }
    if (errors) {
        failed++;
        console.error(`FAIL ${project}\n${errors}`);
    } else {
        const tests = check.stdout.match(/ℹ tests (\d+)/)?.[1] ?? "?";
        console.log(
            `PASS ${project} (${tests} tests, lint, formatting${hasSass ? ", Sass/CSS parity" : ""})`,
        );
        const warnings = check.stdout.match(/.*warning.*/g);
        if (warnings) console.log(warnings.join("\n"));
    }
}
console.log(
    `${targets.length - failed}/${targets.length} standalone targets passed.`,
);
if (failed) process.exit(1);
