import Study from "./Study";
import { origin, pageMetadata } from "./site";

export const metadata = pageMetadata([]);
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "studyfree",
            url: origin,
            inLanguage: "en-IE",
          }),
        }}
      />
      <Study />
    </>
  );
}
