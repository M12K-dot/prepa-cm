// Données structurées schema.org pour Google et les moteurs d'IA ; « < » échappé pour ne jamais fermer la balise.
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }} />;
}
