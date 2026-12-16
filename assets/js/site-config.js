/* =====================================================================
   CENTRAL CONFIGURATION — one entry per customer (tenant).
   ---------------------------------------------------------------------
   Demo link for a customer:   https://harrybobs-ctrl.github.io/photographydemo5/?client=<id>
   e.g.                         .../?client=lotus-frames
   The chosen client is remembered while the visitor browses, and every
   internal link carries ?client=<id> so a copied link still shows the
   right business.

   To add a customer: copy the "sample" block, give it a new id (lowercase,
   hyphens only), fill in the details, save, and push to GitHub.
   Leave a social URL as "" to hide that icon.
   phone / whatsapp: digits with country code, no spaces or "+" (e.g. 919876543210).
   ===================================================================== */
window.SITE_CONFIG = {
  defaultClient: "pradeep",

  /* Shared media library (Cloudinary). Images are referenced by public id. */
  imageBase: "https://res.cloudinary.com/yrvv7xce/image/upload/",

  /* Footer credit shown on every demo. */
  credit: { label: "Codez Technology", url: "https://codeztechnology.com" },

  /* Shown for any client without its own "testimonials" list, with a note
     that they are sample reviews. Replace with real client words before going live. */
  sampleTestimonials: [
    { name: "Client Name", role: "Wedding Client", category: "Weddings", location: "Wedding Venue", image: "DSC00152-Edit",
      quote: "Sample review: describe how the team made your wedding day calm and joyful, and how the photographs and film made your family feel when they first saw them." },
    { name: "Client Name", role: "Maternity Session", category: "Maternity", location: "Studio", image: "DSC02478",
      quote: "Sample review: a few lines about how comfortable the maternity session felt, the styling and gowns, and how the final portraits became a keepsake for the family." },
    { name: "Client Name", role: "Baby Portraits", category: "Kids & Babies", location: "Home Session", image: "DSC08703",
      quote: "Sample review: share how patient the photographer was with your little one, how the session flowed, and how quickly the edited gallery was delivered to you." }
  ],

  clients: {
    pradeep: {
      businessName: "Pradeep Photography",
      shortName: "Pradeep",
      tagline: "Atelier Monographs & Nuptials",
      photographerName: "Pradeep Ethiraj",
      phone: "919566665499",
      whatsapp: "919566665499",
      email: "pradeepethiraj1505@gmail.com",
      address: "No 35, Azad Road, Thorapadi",
      city: "Vellore",
      state: "Tamil Nadu",
      pincode: "632002",
      areasServed: ["Vellore", "Katpadi", "Ranipet", "Arcot", "Gudiyatham", "Tiruvannamalai", "Chennai", "Bengaluru"],
      googleMapsUrl: "https://maps.google.com/?q=Azad+Road+Thorapadi+Vellore+632002",
      facebook: "",
      instagram: "https://www.instagram.com/pradeep_photograph._",
      instagramHandle: "@Pradeep_Photography",
      youtube: "",
      pinterest: "",
      logo: "pradeep-logo",          /* Cloudinary id or full URL; "" = camera icon */
      heroVideo: "https://www.pradeepphotography.in/images/hero%20video/Pradeep%20Rec%20Glimpse.mp4",
      heroPoster: "DSC00152-Edit",
      aboutImage: "pradeep-photo",
      foundedYear: 2015,
      stats: [["10+", "Years of Atelier Craft"], ["500+", "Nuptial Monographs"], ["08", "Archived Collections"], ["100%", "Bespoke Experience"]],
      testimonials: [
        { name: "Rahul & Ananya Sharma", role: "Destination Wedding Client", category: "Weddings", location: "Palace Resort", image: "DSC00152-Edit",
          quote: "Pradeep’s vision for our wedding photography was beyond our wildest expectations. Every frame feels like a high-fashion magazine cover. He captured moments we didn’t even realize occurred with breathtaking cinematic majesty." },
        { name: "Priya & Vikram Malhotra", role: "Maternity Fine Art Session", category: "Maternity", location: "Atelier Studio", image: "DSC02478",
          quote: "I wept when I saw my maternity portraits. Pradeep transformed what I thought was vulnerability into pure, regal, sculptural strength. It is the most sacred keepsake of our lives." },
        { name: "Meera Kapur", role: "Fashion Model", category: "Modeling Shoot", location: "London & India Studio", image: "DSC04935",
          quote: "Working with Pradeep on my high-fashion lookbook was an incredible experience. His mastery over shadow, natural lighting, and direction gave me a portfolio that landed international campaigns." }
      ],
      announcement: "2026 Atelier Commissions Now Open for Vellore & Destination Weddings"
    },

    /* Template with the placeholders — duplicate this for a new customer. */
    sample: {
      businessName: "[BUSINESS NAME]",
      shortName: "[BUSINESS]",
      tagline: "[TAGLINE]",
      photographerName: "[PHOTOGRAPHER NAME]",
      phone: "910000000000",
      whatsapp: "910000000000",
      email: "hello@example.com",
      address: "[FULL ADDRESS]",
      city: "[CITY]",
      state: "Tamil Nadu",
      pincode: "",
      areasServed: ["[SERVICE LOCATION 1]", "[SERVICE LOCATION 2]", "[SERVICE LOCATION 3]"],
      googleMapsUrl: "https://maps.google.com/",
      facebook: "https://www.facebook.com/",
      instagram: "https://www.instagram.com/",
      instagramHandle: "@your_studio",
      youtube: "https://www.youtube.com/",
      pinterest: "https://www.pinterest.com/",
      logo: "",
      heroVideo: "https://www.pradeepphotography.in/images/hero%20video/Pradeep%20Rec%20Glimpse.mp4",
      heroPoster: "DSC00152-Edit",
      aboutImage: "DSC06314",
      foundedYear: 2016,
      stats: [["10+", "Years of Atelier Craft"], ["500+", "Nuptial Monographs"], ["08", "Archived Collections"], ["100%", "Bespoke Experience"]],
      announcement: "2026 Wedding Commissions Now Open for [CITY] & Destination Weddings"
    },

    /* Example customer (fictional) to show how a filled-in demo looks. */
    "lotus-frames": {
      businessName: "Lotus Frames Studio",
      shortName: "Lotus Frames",
      tagline: "Wedding Stories & Fine Portraits",
      photographerName: "Karthik Raman",
      phone: "919000000001",
      whatsapp: "919000000001",
      email: "hello@lotusframes.example",
      address: "12, Gandhi Road, T. Nagar",
      city: "Chennai",
      state: "Tamil Nadu",
      pincode: "600017",
      areasServed: ["Chennai", "Kanchipuram", "Mahabalipuram", "Pondicherry", "Vellore"],
      googleMapsUrl: "https://maps.google.com/?q=T+Nagar+Chennai",
      facebook: "https://www.facebook.com/",
      instagram: "https://www.instagram.com/",
      instagramHandle: "@lotus_frames",
      youtube: "https://www.youtube.com/",
      pinterest: "",
      logo: "",
      heroVideo: "https://www.pradeepphotography.in/images/hero%20video/Pradeep%20Rec%20Glimpse.mp4",
      heroPoster: "DSC05560",
      aboutImage: "DSC06314",
      foundedYear: 2014,
      stats: [["12+", "Years of Wedding Craft"], ["650+", "Weddings Captured"], ["08", "Signature Collections"], ["100%", "Bespoke Experience"]],
      announcement: "2026 Wedding Dates Now Open for Chennai & Destination Weddings"
    }
  }
};
