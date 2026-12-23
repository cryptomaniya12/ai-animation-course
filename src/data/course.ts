export interface Lesson {
  id: string;
  title: string;
  duration: string;
  isFreePreview?: boolean;
  description: string;
  videoUrl: string;
  resources?: { label: string; url: string }[];
}

export interface Module {
  id: string;
  title: string;
  subtitle: string;
  lessons: Lesson[];
}

export const COURSE_INFO = {
  brandName: "Brajesh Kumar",
  instagramHandle: "@gaon_ghar.ai",
  instagramUrl: "https://www.instagram.com/gaon_ghar.ai?cnvx=NDVkMmVibjNranp3",
  title: "2D AI Cartoon Video Course",
  tagline:
    "Cartoon Story, Emotional Reels aur YouTube Shorts ke liye 80M+ Views wali 2D AI Animation Videos banana seekho — bilkul zero se, easy Hinglish mein!",
  bannerImage: "/images/course-banner.jpg",
  priceINR: 249,
  originalPriceINR: 1999,
  discountLabel: "Special Offer • Instant Access",
  language: "Easy Hindi / Hinglish",
  totalDuration: "57 Mins • 3 Complete Practical Parts",
  studentsCount: "1,200+ Creators",
  rating: "4.9",
  highlights: [
    "Cartoon Story, Emotional Reels & YouTube Shorts ka Complete Workflow",
    "Har Scene Mein Same 2D Indian Cartoon Character Kaise Banaye",
    "15M se 80M+ Views Lane Wali Emotional Story Formula",
    "Mobile + PC Dono Par — Free & Easy AI Tools Se",
    "Teeno Video Parts Ka Lifetime Access",
  ],
  workflowSteps: [
    {
      step: "01",
      title: "Emotional Story & Hook",
      desc: "Dil chhu lene wali village/family kahani aur pehle 3 seconds mein viewer ko rokne wala hook likhna seekho.",
    },
    {
      step: "02",
      title: "Same 2D Cartoon Character",
      desc: "Har scene mein same face, kapde aur emotional expressions generate karne ka exact secret.",
    },
    {
      step: "03",
      title: "Photo Se 2D Animation",
      desc: "Static cartoon images mein natural bolne, chalne aur emotion wale movements daalna.",
    },
    {
      step: "04",
      title: "Voice, Music & Viral Edit",
      desc: "Heart-touching Hindi voiceover, background music timing aur Reels/Shorts viral export settings.",
    },
  ],
  modules: [
    {
      id: "mod-1",
      title: "Complete 2D AI Animation Course (3 Parts)",
      subtitle: "3 Full Practical Videos • 57 Mins Total",
      lessons: [
        {
          id: "part1",
          title: "Part 1: Story, Characters & 2D Scene Generation",
          duration: "17:22",
          isFreePreview: false,
          description:
            "Part 1 mein seekho kaise @gaon_ghar.ai jaisi viral 2D cartoon emotional story ki script aur consistent characters banaye jaate hain.",
          videoUrl: "https://www.youtube.com/embed/HEUnOxybvoI?rel=0&modestbranding=1",
        },
        {
          id: "part2",
          title: "Part 2: 2D Animation, Lip-Sync & Scene Flow",
          duration: "19:26",
          isFreePreview: false,
          description:
            "Part 2 mein dekho kaise cartoon characters ko animate karna hai aur video mein natural emotion laana hai.",
          videoUrl: "https://www.youtube.com/embed/PrXem4bqhGw?rel=0&modestbranding=1",
        },
        {
          id: "part3",
          title: "Part 3: Emotional Voiceover, BGM & Final Viral Edit",
          duration: "19:56",
          isFreePreview: false,
          description:
            "Part 3 mein complete final editing, emotional BGM sync, sound effects aur Instagram/YouTube par viral karne ki strategy.",
          videoUrl: "https://www.youtube.com/embed/wgrxCw5oDYc?rel=0&modestbranding=1",
        },
      ],
    },
  ] as Module[],
  faqs: [
    {
      q: "Kya iske liye mehnga laptop ya PC chahiye?",
      a: "Bilkul nahi! Poora workflow aap apne mobile phone ya normal laptop par kar sakte hain. Saare AI tools browser mein chalte hain.",
    },
    {
      q: "Course mein kitne videos milenge?",
      a: "Course mein 3 complete practical video parts hain (total ~57 minutes pure step-by-step training, bina time waste kiye).",
    },
    {
      q: "Payment karne ke baad course kaise khulega?",
      a: "Jaise hi aap email se sign up karke UPI/Card se payment complete karenge, aapka Course Dashboard turant unlock ho jayega aur teeno Parts chalne lagenge.",
    },
    {
      q: "Course kis language mein hai?",
      a: "Poora course bilkul simple Hindi / Hinglish mein hai, taaki har koi aasani se dekh kar seekh sake.",
    },
  ],
};
