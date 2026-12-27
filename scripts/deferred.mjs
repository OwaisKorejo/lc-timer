import { globSync, readFileSync } from "node:fs";

export function deferredQuestions() {
  const root = new URL("../imports/deferred/", import.meta.url);
  return globSync("*/questions.json", { cwd: root })
    .sort()
    .flatMap((path) => {
      const year = Number(path.split("/")[0]);
      return JSON.parse(readFileSync(new URL(path, root), "utf8")).map((q) => {
        if (q.year !== year)
          throw new Error(`Incorrect sitting year in ${path}`);
        return { ...q, sitting: "Deferred", page: q.pages[0] };
      });
    });
}
