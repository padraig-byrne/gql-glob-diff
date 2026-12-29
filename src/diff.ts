import { Glob } from "bun";

const dry = Bun.argv.includes("-n");
const files = [...new Glob(Bun.argv[2] ?? "*.graphql").scanSync(".")].sort();
if (files.length >= 2) {
  const a = (await Bun.file(files[0]).text()).split("\n");
  const b = (await Bun.file(files[1]).text()).split("\n");
  if (dry) console.log(`dry-run: ${files[0]} vs ${files[1]}`);
  else for (const l of b.filter((x) => !a.includes(x))) console.log(`+${l}`);
}