// 24 Curated rectangular stock photos matching the exact reference composition and aspect ratios

export const imageConfigs = [
  // --- TOP LEFT QUADRANT ---
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&auto=format&fit=crop&q=80",
    alt: "Man walking with dog outdoors",
    x: 17,       // % from left
    y: 13,       // % from top
    width: 140,
    height: 140, // square aspect ratio
    depth: 0.8,  // foreground tier
    speed: 1.1,
    scale: 1.0,
    rotation: 0,
    opacity: 0.95,
    drift: { dx: 18, dy: 24, dRot: 3, duration: 11.5, delay: 0.1 }
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&auto=format&fit=crop&q=80",
    alt: "Shoe sole walking in yellow sand",
    x: 36,
    y: 14,
    width: 120,
    height: 120, // square rectangle
    depth: 0.5,  // mid background
    speed: 0.9,
    scale: 0.88,
    rotation: 0,
    opacity: 0.85,
    drift: { dx: -15, dy: 20, dRot: -2, duration: 13.8, delay: 0.5 }
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500&auto=format&fit=crop&q=80",
    alt: "Climber on yellow ladder behind text A portfolio",
    x: 16,       // overlaps behind "A portfolio"
    y: 43,
    width: 155,
    height: 195, // portrait rectangle
    depth: 0.35, // behind text layer (z-index below text)
    speed: 0.7,
    scale: 0.92,
    rotation: 0,
    opacity: 0.65,
    drift: { dx: 22, dy: -18, dRot: 2, duration: 14.5, delay: 0.2 }
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80",
    alt: "Hands holding behind A portfolio",
    x: 29,
    y: 45,
    width: 125,
    height: 135,
    depth: 0.3,   // behind text
    speed: 0.8,
    scale: 0.85,
    rotation: 0,
    opacity: 0.6,
    drift: { dx: -12, dy: -22, dRot: -3, duration: 12.0, delay: 0.7 }
  },

  // --- TOP RIGHT QUADRANT ---
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1508427953056-b00b8d78ebf5?w=500&auto=format&fit=crop&q=80",
    alt: "Figure sitting outdoors top right",
    x: 76,
    y: 4,
    width: 130,
    height: 155,
    depth: 0.75,
    speed: 1.2,
    scale: 0.95,
    rotation: 0,
    opacity: 0.9,
    drift: { dx: -20, dy: 22, dRot: 3, duration: 15.0, delay: 0.3 }
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1513094735237-8f2714d57c13?w=500&auto=format&fit=crop&q=80",
    alt: "Model crouching in white outfit",
    x: 53,
    y: 42,
    width: 110,
    height: 110, // square rectangle
    depth: 0.45,
    speed: 0.85,
    scale: 0.85,
    rotation: 0,
    opacity: 0.75,
    drift: { dx: 14, dy: 16, dRot: -2, duration: 11.2, delay: 0.9 }
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&auto=format&fit=crop&q=80",
    alt: "Outdoor landscape in open shed",
    x: 86,
    y: 46,
    width: 140,
    height: 140, // square
    depth: 0.85,
    speed: 1.3,
    scale: 1.0,
    rotation: 0,
    opacity: 0.95,
    drift: { dx: -24, dy: -20, dRot: 4, duration: 13.2, delay: 0.4 }
  },

  // --- MIDDLE & LOWER RIGHT FLANKING ---
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&auto=format&fit=crop&q=80",
    alt: "Person in green jacket doorway",
    x: 59,
    y: 53,
    width: 120,
    height: 120, // square
    depth: 0.35, // behind text "built for every"
    speed: 0.75,
    scale: 0.85,
    rotation: 0,
    opacity: 0.65,
    drift: { dx: 16, dy: 20, dRot: -2, duration: 16.0, delay: 1.1 }
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=500&auto=format&fit=crop&q=80",
    alt: "Person in green hoodie standing in entrance",
    x: 53,
    y: 65,
    width: 110,
    height: 145, // portrait rectangle
    depth: 0.4,
    speed: 0.8,
    scale: 0.85,
    rotation: 0,
    opacity: 0.7,
    drift: { dx: -18, dy: -18, dRot: 2, duration: 12.5, delay: 0.8 }
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80",
    alt: "Person running on outdoor trail",
    x: 82,
    y: 58,
    width: 120,
    height: 140, // portrait rectangle
    depth: 0.9,
    speed: 1.25,
    scale: 0.95,
    rotation: 0,
    opacity: 0.95,
    drift: { dx: -22, dy: 24, dRot: -3, duration: 10.5, delay: 0.35 }
  },

  // --- BOTTOM LEFT & BOTTOM CENTER ---
  {
    id: 11,
    src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&auto=format&fit=crop&q=80",
    alt: "Runner in teal top bottom left",
    x: 11,
    y: 90,
    width: 140,
    height: 110, // landscape rectangle
    depth: 0.8,
    speed: 1.1,
    scale: 0.92,
    rotation: 0,
    opacity: 0.9,
    drift: { dx: 20, dy: -25, dRot: 3, duration: 13.5, delay: 0.6 }
  },
  {
    id: 12,
    src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80",
    alt: "Sneaker shoes top view bottom center",
    x: 59,
    y: 84,
    width: 130,
    height: 130, // square rectangle
    depth: 0.7,
    speed: 1.0,
    scale: 0.9,
    rotation: 0,
    opacity: 0.88,
    drift: { dx: -16, dy: -20, dRot: -2, duration: 14.0, delay: 0.45 }
  },
  {
    id: 13,
    src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=80",
    alt: "Person crouching bottom center",
    x: 44,
    y: 93,
    width: 140,
    height: 105,
    depth: 0.6,
    speed: 0.9,
    scale: 0.86,
    rotation: 0,
    opacity: 0.8,
    drift: { dx: 18, dy: -18, dRot: 2, duration: 12.8, delay: 0.85 }
  },

  // --- BOTTOM RIGHT ---
  {
    id: 14,
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80",
    alt: "Person standing at white door bottom right",
    x: 69,
    y: 75,
    width: 110,
    height: 130, // portrait rectangle
    depth: 0.65,
    speed: 0.95,
    scale: 0.88,
    rotation: 0,
    opacity: 0.82,
    drift: { dx: -18, dy: -22, dRot: -3, duration: 15.5, delay: 0.7 }
  },

  // --- ADDITIONAL EDGE & DEPTH ACCENTS ---
  {
    id: 15,
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&auto=format&fit=crop&q=80",
    alt: "Modern minimalist building detail",
    x: -1,
    y: 70,
    width: 120,
    height: 150,
    depth: 0.5,
    speed: 0.85,
    scale: 0.82,
    rotation: 0,
    opacity: 0.7,
    drift: { dx: 22, dy: -16, dRot: 2, duration: 16.5, delay: 1.0 }
  },
  {
    id: 16,
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80",
    alt: "High fashion editorial coat profile",
    x: 94,
    y: 18,
    width: 125,
    height: 155,
    depth: 0.85,
    speed: 1.2,
    scale: 0.94,
    rotation: 0,
    opacity: 0.9,
    drift: { dx: -25, dy: 20, dRot: -4, duration: 11.8, delay: 0.3 }
  },
  {
    id: 17,
    src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&auto=format&fit=crop&q=80",
    alt: "Urban studio concept space",
    x: 48,
    y: 20,
    width: 115,
    height: 115,
    depth: 0.3,   // subtle background
    speed: 0.7,
    scale: 0.75,
    rotation: 0,
    opacity: 0.5,
    drift: { dx: 12, dy: 18, dRot: 2, duration: 17.5, delay: 1.2 }
  },
  {
    id: 18,
    src: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500&auto=format&fit=crop&q=80",
    alt: "Outdoor footwear close-up",
    x: 92,
    y: 82,
    width: 135,
    height: 135,
    depth: 0.9,
    speed: 1.3,
    scale: 0.96,
    rotation: 0,
    opacity: 0.92,
    drift: { dx: -22, dy: -24, dRot: 3, duration: 13.0, delay: 0.5 }
  }
];
