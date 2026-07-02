export default function LocalBusiness() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: "BRO Bakery & Cake",
    image: "https://brobakery.vercel.app/opengraph-image.png",
    url: "https://brobakery.vercel.app",
    telephone: "+6282246364552",
    address: {
      "@type": "PostalAddress",
      streetAddress: "VPH8+H8R, RT.5/RW.11, Tegal Alur",
      addressLocality: "Kalideres",
      addressRegion: "DKI Jakarta",
      postalCode: "11820",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "-6.1210625",
      longitude: "106.7158125",
    },
    openingHours: "Mo-Su 07:00-21:00",
    servesCuisine: "Bakery",
    priceRange: "$",
    sameAs: [
      "https://www.instagram.com/brobakery",
      "https://wa.me/6282246364552",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}
    />
  );
}