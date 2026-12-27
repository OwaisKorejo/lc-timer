import { notFound, permanentRedirect } from "next/navigation";
import Study from "../Study";
import { pathFor, slug } from "../paths";
import { pageMetadata, routes } from "../site";
import catalogue from "../questions/catalogue.json";

const valid = new Map(routes().map((parts) => [pathFor(parts), parts]));
if (valid.size !== routes().length) throw Error("Duplicate study URL");

export function generateStaticParams() {
  return routes()
    .filter((path) => path.length === 1)
    .map((path) => ({ path }));
}

function resolve(path: string[]) {
  const match = valid.get("/" + path.join("/"));
  if (match) return match;
  const [section, subject, topic] = path;
  if (section === "questions" && path.length === 3) {
    const entry = Object.entries(catalogue).find(
      ([key]) => slug(key) === subject,
    )?.[1];
    const match = entry?.sections.find((s) =>
      s.tags.some((tag) => slug(tag) === topic),
    );
    if (match) permanentRedirect(pathFor([section, subject, match.name]));
    if (topic === "papers") permanentRedirect(pathFor(["papers", subject]));
  }
  notFound();
}

export async function generateMetadata({ params }: PageProps<"/[...path]">) {
  return pageMetadata(resolve((await params).path));
}

export default async function Page({ params }: PageProps<"/[...path]">) {
  const route = resolve((await params).path)
    .map(encodeURIComponent)
    .join("/");
  return <Study key={route} route={route} />;
}
