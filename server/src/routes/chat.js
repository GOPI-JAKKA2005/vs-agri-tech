const quickReplies = [
  "Products",
  "Crop problem",
  "Contact team",
  "Admin help"
];

const answers = [
  {
    keywords: ["product", "products", "medicine", "pesticide", "fertilizer", "seed", "growth"],
    reply:
      "VS AGRI TECH offers crop protection, crop nutrition, seeds, fertilizers, fungicides, herbicides, pesticides, and growth promoters. Tell me your crop and issue, and I can point you to the right product category."
  },
  {
    keywords: ["pest", "disease", "fungus", "weed", "yellow", "leaf", "crop", "problem"],
    reply:
      "For crop problems, share the crop name, current stage, visible symptoms, and your location. A field advisor can confirm the exact product and dosage before you spray."
  },
  {
    keywords: ["contact", "phone", "call", "whatsapp", "dealer", "buy", "price"],
    reply:
      "You can contact VS AGRI TECH through WhatsApp, phone, or the contact form. Please include your crop, village or city, and the product or issue you need help with."
  },
  {
    keywords: ["admin", "login", "firebase", "upload", "image", "video"],
    reply:
      "The admin portal uses Firebase login. After signing in, you can manage products, gallery images, videos, announcements, and contact messages."
  }
];

function normalizeMessage(message) {
  return String(message || "")
    .trim()
    .toLowerCase();
}

export function createChatReply(message) {
  const normalized = normalizeMessage(message);

  if (!normalized) {
    return {
      reply: "Ask me about VS AGRI TECH products, crop issues, uploads, or contact options.",
      suggestions: quickReplies
    };
  }

  const match = answers.find((answer) => answer.keywords.some((keyword) => normalized.includes(keyword)));

  return {
    reply:
      match?.reply ||
      "I can help with crop products, pest or disease guidance, admin uploads, and contact details. For exact product dosage, please confirm with the VS AGRI TECH field team.",
    suggestions: quickReplies
  };
}
