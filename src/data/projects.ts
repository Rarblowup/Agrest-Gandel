export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  location: string;
  description: string;
  goals: string[];
  execution: string;
  services: string[];
  gallery: {
    url: string;
    caption: string;
  }[];
  mainImage: string;
}

export const projects: Project[] = [
  {
    id: "breukelen-houses",
    title: "Breukelen Houses",
    category: "Community Center",
    year: "2018",
    location: "Brooklyn, New York",
    mainImage: "https://images.unsplash.com/photo-1549886478-4330fd8ca37b?auto=format&fit=crop&q=80&w=1600",
    description: "The Breukelen Houses Community Center represents a major architectural intervention in a public housing complex in Brooklyn. The project focus is on providing safe gathering spaces and social infrastructure for the local residents.",
    goals: [
      "Create a secure yet inviting hub for community multi-generational interaction.",
      "Integrate social and environmental resiliency within a challenging urban footprint.",
      "Provide modern educational facilities, including a computer center and library spaces."
    ],
    execution: "The structure utilizes a palette of durable, high-end materials that provide a sense of dignity and permanence. Cinematic light-wells were designed to bring natural light into the deep core of the building, transforming the interior experience through solar narrativity.",
    services: [
      "Building Design",
      "Community Infrastructure Planning",
      "Interior Architecture",
      "Social Field Mapping"
    ],
    gallery: [
      { url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200", caption: "Main Hall Interior showing cinematic lighting." },
      { url: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=1200", caption: "Community gathering and education zone." },
      { url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200", caption: "Exterior structural detail." }
    ]
  },
  {
    id: "manhattan-residence",
    title: "Manhattan Residence",
    category: "Private Domain",
    year: "2020",
    location: "New York, NY",
    mainImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1600",
    description: "A private high-end residential interior that explores the boundaries between domestic intimacy and metropolitan visibility.",
    goals: [
      "Redefine luxury through material restraint and geometric clarity.",
      "Optimize sightlines to maximize the cinematic relationship with the Manhattan skyline.",
      "Integrate custom-engineered furniture into the architectural structure."
    ],
    execution: "The residence features bespoke stone craftsmanship and a rigorous semiotic reading of the internal flow. Every junction between materials is treated as a moment of critical detail.",
    services: [
      "Interior Design",
      "Custom Furniture Design",
      "Lighting Strategy"
    ],
    gallery: [
      { url: "https://images.unsplash.com/photo-1600607687940-47a000dfed5a?auto=format&fit=crop&q=80&w=1200", caption: "Main Living Space." },
      { url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200", caption: "Kitchen architectural detail." }
    ]
  },
  {
    id: "equestrian-complex",
    title: "Equestrian Complex",
    category: "Architecture",
    year: "2015",
    location: "Wellington, FL",
    mainImage: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80&w=1600",
    description: "A large-scale architectural complex designed for elite equestrian activities, focusing on the choreography of human and animal movement.",
    goals: [
      "Harmonize massive-scale structures with the sensitive ecological landscape.",
      "Optimize air circulation and natural cooling through structural ventilation.",
      "Create a cinematic sequence of arrival for both horses and spectators."
    ],
    execution: "Utilizing sustainable timber and site-specific materials, the complex acts as an extension of the Florida landscape, providing a narrative of structural lightness amid rural density.",
    services: [
      "Master Planning",
      "Architectural Design",
      "Environmental Integration"
    ],
    gallery: []
  },
  {
    id: "des-moines-art-center",
    title: "Des Moines Art Center",
    category: "Institutional",
    year: "1999",
    location: "Des Moines, IA",
    mainImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600",
    description: "A major institutional expansion that bridges the historic past of the art center with a vision for future cultural dissemination.",
    goals: [
      "Reinvigorate the original architectural narrative through critical counter-geometry.",
      "Expand gallery volume while maintaining intimate human-scale experiences.",
      "Facilitate new social gathering modes within the museum context."
    ],
    execution: "The expansion uses formal abstraction to differentiate itself from the existing structure, creating a dialogue between the different architectural eras of the museum.",
    services: [
      "Institutional Expansion",
      "Museum Design",
      "Theoretical Contextualization"
    ],
    gallery: []
  }
];
