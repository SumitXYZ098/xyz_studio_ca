export function JsonLd({
  data,
  graph,
}: {
  data?: Record<string, unknown>;
  graph?: Record<string, unknown>[];
}) {
  const payload = graph
    ? {
        "@context": "https://schema.org",
        "@graph": graph,
      }
    : {
        "@context": "https://schema.org",
        ...data,
      };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
