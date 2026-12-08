export type BlogArticle = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTime: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
};

export const blogArticles: BlogArticle[] = [
  {
    slug: "custom-hoodie-design-guide",
    title: "Custom Hoodie Design Guide",
    description:
      "Learn how to choose artwork, placement, and garment details for a custom hoodie.",
    excerpt:
      "Turn an idea into a hoodie that looks intentional, reads clearly, and feels comfortable to wear.",
    category: "Design Guides",
    publishedAt: "2026-12-08",
    readTime: "5 min read",
    sections: [
      {
        heading: "Start with a clear purpose",
        paragraphs: [
          "A strong custom hoodie begins with the result you want to achieve. Decide whether the design is for a brand, an event, a gift, or everyday personal wear. This helps you choose the right size, placement, color, and amount of detail.",
          "Simple artwork usually works best on clothing. A clean mark, short phrase, or well-balanced illustration remains recognizable when viewed from across a room.",
        ],
      },
      {
        heading: "Choose front or back placement",
        paragraphs: [
          "Front placement is ideal for small logos, pocket-sized graphics, and subtle statements. Back placement gives larger artwork more room and is often a better choice for detailed illustrations or vertical typography.",
          "You can compare both options before ordering with Heritage Studio's live apparel customizer.",
        ],
      },
      {
        heading: "Prepare artwork for a cleaner print",
        paragraphs: [
          "Upload a high-resolution PNG, JPG, or WebP file with enough detail for the final print size. Avoid heavily compressed screenshots and keep important text away from the file edges.",
          "After uploading, use the preview controls to adjust the design scale and position. A small test adjustment can improve balance across the hoodie.",
        ],
      },
    ],
  },
  {
    slug: "prepare-artwork-for-printing",
    title: "How to Prepare Artwork for Clothing Printing",
    description:
      "A practical guide to preparing PNG, JPG, and WebP artwork for custom apparel printing.",
    excerpt:
      "Small changes to your artwork file can create a noticeably sharper and more professional printed result.",
    category: "Printing Tips",
    publishedAt: "2026-12-08",
    readTime: "4 min read",
    sections: [
      {
        heading: "Use the highest quality source available",
        paragraphs: [
          "Start from the original design file rather than a social-media export or screenshot. Original artwork has more detail and does not contain unnecessary compression.",
          "If your design includes text, use a large, editable source and make sure the text is easy to read at the selected print size.",
        ],
      },
      {
        heading: "Keep a clean background",
        paragraphs: [
          "A transparent PNG is useful when you only want the artwork itself to appear on the garment. If the background is not transparent, its full shape may be visible in the final preview.",
          "Before uploading, remove unwanted borders, shadows, or accidental marks that will distract from the intended design.",
        ],
      },
      {
        heading: "Check the preview before ordering",
        paragraphs: [
          "The customizer preview helps you confirm the scale and placement. Keep the design comfortably away from seams and choose a size that remains readable without overwhelming the garment.",
          "When you are satisfied, add the selected garment to your cart and review it with the rest of your order.",
        ],
      },
    ],
  },
  {
    slug: "hoodie-vs-sweatshirt",
    title: "Hoodie vs Sweatshirt: Which Should You Choose?",
    description:
      "Compare hoodies and sweatshirts for comfort, styling, and custom printed apparel.",
    excerpt:
      "Both garments are versatile, but the right choice depends on your look, climate, and custom print plan.",
    category: "Apparel Advice",
    publishedAt: "2026-12-08",
    readTime: "4 min read",
    sections: [
      {
        heading: "Choose a hoodie for versatile layering",
        paragraphs: [
          "Hoodies add an adjustable hood and often work well for streetwear, outdoor layers, and relaxed everyday outfits. They are a strong choice when you want a laid-back silhouette with additional coverage.",
          "Hoodies also give custom prints a casual, expressive setting that suits bold typography and larger artwork.",
        ],
      },
      {
        heading: "Choose a sweatshirt for a cleaner profile",
        paragraphs: [
          "A sweatshirt has a simpler collar and is easier to style under a jacket or over a base layer. It can suit subtle graphics, minimalist branding, and polished casual outfits.",
          "Sweatshirts are also a practical option when you want the warmth of a long-sleeve garment without an additional hood.",
        ],
      },
      {
        heading: "Match the garment to the design",
        paragraphs: [
          "Detailed artwork often benefits from a larger back placement. Minimal logos can look stronger on the front with an oversized or relaxed fit.",
          "Browse Heritage Studio hoodies and sweatshirts to compare sizes and find the garment that matches your design.",
        ],
      },
    ],
  },
  {
    slug: "custom-streetwear-brand-ideas",
    title: "Custom Streetwear Ideas for Your Brand",
    description:
      "Explore practical custom streetwear ideas for building a recognizable clothing brand.",
    excerpt:
      "Create a consistent apparel concept with simple branding, limited releases, and wearable signature details.",
    category: "Brand Ideas",
    publishedAt: "2026-12-08",
    readTime: "6 min read",
    sections: [
      {
        heading: "Build around one recognizable idea",
        paragraphs: [
          "A focused streetwear brand is easier to recognize than one that changes direction with every release. Choose a visual theme, tone, or recurring symbol to connect different garments.",
          "You do not need dozens of designs. A strong core logo, one statement back print, and a limited color palette can form the start of a coherent collection.",
        ],
      },
      {
        heading: "Create collections rather than isolated items",
        paragraphs: [
          "A hoodie and sweatshirt can share a mark, slogan, or visual motif while offering different silhouettes. This gives customers choices without losing brand consistency.",
          "Consider a limited series with a shared release name, artwork theme, and matching product photography.",
        ],
      },
      {
        heading: "Test the design before a larger release",
        paragraphs: [
          "Order or preview a sample first. Check the artwork scale, placement, and whether your brand name remains readable at a normal viewing distance.",
          "Use the Heritage Studio customizer to test a concept and gather feedback before turning it into a full collection.",
        ],
      },
    ],
  },
  {
    slug: "apparel-print-placement-guide",
    title: "How to Choose the Right Print Placement",
    description:
      "Learn which apparel print placement works best for logos, text, illustrations, and custom graphics.",
    excerpt:
      "Placement affects visibility, balance, and how a custom garment feels in everyday use.",
    category: "Design Guides",
    publishedAt: "2026-12-08",
    readTime: "5 min read",
    sections: [
      {
        heading: "Use front placement for small statements",
        paragraphs: [
          "Front placement is familiar and immediate. It works well for logos, small icons, short phrases, and designs intended to create an understated personal effect.",
          "Keep small front artwork centered and use enough contrast to distinguish it from the garment color.",
        ],
      },
      {
        heading: "Use back placement for larger artwork",
        paragraphs: [
          "The back offers more uninterrupted space and is useful for detailed graphics, long compositions, event artwork, or typography that needs room to breathe.",
          "Preview the design at the intended scale so it does not sit too high or too low on the garment.",
        ],
      },
      {
        heading: "Combine placement with a clear hierarchy",
        paragraphs: [
          "If using both placements, let one carry the brand and the other carry the larger visual idea. Matching colors or motifs can make the result feel coordinated.",
          "The customizer lets you preview front and back versions before choosing the final garment setup.",
        ],
      },
    ],
  },
];

export function getBlogArticle(slug: string) {
  return blogArticles.find((article) => article.slug === slug);
}
