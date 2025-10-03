export interface Resource {
  id: number;
  title: string;
  type: 'image' | 'document' | 'video' | 'music';
  url: string;
  thumbnail: string;
  size?: string;
  category: 'prove' | 'historical' | 'identity' | 'culture';
  tags?: string[];
}

export const resourcesData: Resource[] = [
  {
    id: 1,
    title: "Palestine Solidarity Movement Guide",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/blogImage/blogImage1.webp",
    size: "2.5MB",
    category: "prove",
    tags: ["solidarity", "movement", "guide", "palestine"]
  },
  {
    id: 2,
    title: "Gaza Emergency Relief Protocol",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/blogImage/blogImage2.webp",
    size: "1.8MB",
    category: "prove",
    tags: ["gaza", "emergency", "relief", "crisis"]
  },
  {
    id: 3,
    title: "Palestinian Rights Advocacy Toolkit",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/blogImage/blogImage3.webp",
    size: "3.2MB",
    category: "prove",
    tags: ["rights", "advocacy", "toolkit", "justice"]
  },
  {
    id: 4,
    title: "West Bank Community Support",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/blogImage/blogImage4.jpg",
    size: "2.1MB",
    category: "prove",
    tags: ["west-bank", "community", "support", "solidarity"]
  },
  {
    id: 5,
    title: "Palestinian Cultural Heritage",
    type: "image",
    url: "#",
    thumbnail: "/assets/img/blogImage/blogImage5.webp",
    size: "1.5MB",
    category: "culture",
    tags: ["heritage", "tradition", "identity", "cultural-sites"]
  },
  {
    id: 6,
    title: "Jerusalem Historical Documentation",
    type: "image",
    url: "#",
    thumbnail: "/assets/img/blogImage/blogImage6.webp",
    size: "2.8MB",
    category: "historical",
    tags: ["jerusalem", "history", "documentation", "archaeology"]
  },
  {
    id: 7,
    title: "Palestinian Refugee Support",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/blogImage/blogImage7.webp",
    size: "1.9MB",
    category: "prove",
    tags: ["refugees", "support", "humanitarian", "aid"]
  },
  {
    id: 8,
    title: "Palestinian Youth Empowerment",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/blogImage/blogImage8.webp",
    size: "2.3MB",
    category: "identity",
    tags: ["youth", "empowerment", "development", "future"]
  },
  {
    id: 9,
    title: "Palestine Freedom Struggle",
    type: "video",
    url: "#",
    thumbnail: "/assets/img/blogImage/blogImage9.webp",
    size: "1.7MB",
    category: "historical",
    tags: ["freedom", "struggle", "resistance", "liberation"]
  },
  {
    id: 10,
    title: "Palestinian Medical Aid",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/blogImage/blogImage1.webp",
    size: "2.6MB",
    category: "prove",
    tags: ["medical-aid", "healthcare", "crisis", "emergency"]
  },
  {
    id: 11,
    title: "Palestine Education Initiative",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/blogImage/blogImage2.webp",
    size: "1.4MB",
    category: "identity",
    tags: ["education", "initiative", "learning", "knowledge"]
  },
  {
    id: 12,
    title: "Palestinian Land Rights",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/blogImage/blogImage3.webp",
    size: "2.0MB",
    category: "prove",
    tags: ["land-rights", "justice", "territory", "ownership"]
  },
  {
    id: 13,
    title: "Palestine Water Crisis",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/blogImage/blogImage4.jpg",
    size: "1.6MB",
    category: "prove",
    tags: ["water-crisis", "environment", "resources", "sustainability"]
  },
  {
    id: 14,
    title: "Palestinian Women's Rights",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/blogImage/blogImage5.webp",
    size: "1.2MB",
    category: "identity",
    tags: ["women-rights", "gender", "equality", "empowerment"]
  },
  {
    id: 15,
    title: "Palestine Economic Development",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/blogImage/blogImage6.webp",
    size: "2.4MB",
    category: "identity",
    tags: ["economic-development", "economy", "growth", "progress"]
  },
  {
    id: 16,
    title: "Palestine International Solidarity",
    type: "video",
    url: "#",
    thumbnail: "/assets/img/blogImage/blogImage7.webp",
    size: "3.1MB",
    category: "prove",
    tags: ["international-solidarity", "global-support", "unity", "movement"]
  },
  {
    id: 17,
    title: "Proof: Palestinian Healthcare System",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/NGOs/MedicalAidforPalestinians.jpg",
    size: "2.8MB",
    category: "prove",
    tags: ["healthcare", "medical-system", "palestine", "crisis"]
  },
  {
    id: 18,
    title: "Proof: Palestinian Educational Achievements",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/NGOs/anera.png",
    size: "1.9MB",
    category: "prove",
    tags: ["education", "achievements", "palestine", "learning"]
  },
  {
    id: 19,
    title: "Historical: Palestinian Refugee Camps",
    type: "image",
    url: "#",
    thumbnail: "/assets/img/NGOs/unrwa.png",
    size: "2.3MB",
    category: "historical",
    tags: ["refugee-camps", "history", "palestine", "displacement"]
  },
  {
    id: 20,
    title: "Cultural: Palestinian Traditional Music",
    type: "music",
    url: "#",
    thumbnail: "/assets/img/NGOs/islamic-relief-palestine.jpg",
    size: "4.2MB",
    category: "culture",
    tags: ["traditional-music", "culture", "palestine", "heritage"]
  },
  {
    id: 21,
    title: "Proof: Palestinian Agricultural Heritage",
    type: "image",
    url: "#",
    thumbnail: "/assets/img/NGOs/human-appeal.png",
    size: "1.7MB",
    category: "prove",
    tags: ["agriculture", "heritage", "olives", "palestine"]
  },
  {
    id: 22,
    title: "Identity: Palestinian Youth Leadership",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/NGOs/muslim-hands.jpg",
    size: "2.1MB",
    category: "identity",
    tags: ["youth-leadership", "empowerment", "palestine", "future"]
  },
  {
    id: 23,
    title: "Historical: Palestinian Resistance Movement",
    type: "video",
    url: "#",
    thumbnail: "/assets/img/NGOs/doctors-without-borders.svg",
    size: "3.5MB",
    category: "historical",
    tags: ["resistance", "movement", "history", "palestine"]
  },
  {
    id: 24,
    title: "Cultural: Palestinian Art & Crafts",
    type: "image",
    url: "#",
    thumbnail: "/assets/img/NGOs/muslim-aid.jpg",
    size: "2.0MB",
    category: "culture",
    tags: ["art", "crafts", "culture", "palestine"]
  },
  {
    id: 25,
    title: "Proof: Palestinian Water Rights",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/NGOs/pcrf.jpg",
    size: "1.8MB",
    category: "prove",
    tags: ["water-rights", "resources", "palestine", "justice"]
  },
  {
    id: 26,
    title: "Identity: Palestinian Women's Empowerment",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/NGOs/penny-appeal.jpg",
    size: "2.4MB",
    category: "identity",
    tags: ["women-empowerment", "gender", "palestine", "rights"]
  },
  {
    id: 27,
    title: "Historical: Palestinian Land Documentation",
    type: "image",
    url: "#",
    thumbnail: "/assets/img/NGOs/al-khair-foundation.jpg",
    size: "2.6MB",
    category: "historical",
    tags: ["land-documentation", "history", "palestine", "territory"]
  },
  {
    id: 28,
    title: "Cultural: Palestinian Traditional Dance",
    type: "video",
    url: "#",
    thumbnail: "/assets/img/NGOs/muslim-hands.png",
    size: "2.9MB",
    category: "culture",
    tags: ["traditional-dance", "culture", "palestine", "heritage"]
  },
  {
    id: 29,
    title: "Proof: Palestinian Economic Resilience",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/NGOs/anera.png",
    size: "2.2MB",
    category: "prove",
    tags: ["economic-resilience", "economy", "palestine", "development"]
  },
  {
    id: 30,
    title: "Identity: Palestinian Community Networks",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/NGOs/human-appeal.png",
    size: "1.6MB",
    category: "identity",
    tags: ["community-networks", "solidarity", "palestine", "unity"]
  },
  {
    id: 31,
    title: "Historical: Palestinian Cultural Sites",
    type: "image",
    url: "#",
    thumbnail: "/assets/img/NGOs/islamic-relief-palestine.jpg",
    size: "3.1MB",
    category: "historical",
    tags: ["cultural-sites", "history", "palestine", "heritage"]
  },
  {
    id: 32,
    title: "Cultural: Palestinian Language Preservation",
    type: "document",
    url: "#",
    thumbnail: "/assets/img/NGOs/MedicalAidforPalestinians.jpg",
    size: "1.9MB",
    category: "culture",
    tags: ["language-preservation", "culture", "palestine", "identity"]
  }
];
