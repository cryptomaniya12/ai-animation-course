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
  title: "AI Animation Course — Create Stunning 2D Animation Videos",
  tagline:
    "Cartoon Story, Explainer Video, YouTube Shorts & Instagram Reels ke liye 80M+ Views wali 2D AI Animation Videos banana seekho — bilkul zero se!",
  bannerImage: "/images/course-banner.jpg",
  priceINR: 499,
  originalPriceINR: 1999,
  discountLabel: "75% OFF • Launch Offer",
  language: "Hindi / Hinglish",
  totalDuration: "57 Mins • 3 Complete Masterclass Parts",
  studentsCount: "1,200+ Creators",
  rating: "4.9",
  highlights: [
    "Cartoon Story, Explainer Video & YouTube Shorts Workflow",
    "Consistent 2D Village/Family Cartoon Characters Kaise Banaye",
    "15M+ to 80M+ Views Wala Emotional Storytelling Formula",
    "100% Free/Budget AI Tools (Mobile + PC dono par)",
    "Lifetime Access to All 3 Masterclass Parts",
  ],
  workflowSteps: [
    {
      step: "01",
      title: "Cartoon Story & Hook",
      desc: "Dil chhu lene wali village/family emotional kahani aur pehle 3 seconds ka viral hook likhna seekho.",
    },
    {
      step: "02",
      title: "2D Character Consistency",
      desc: "Har scene mein same Indian cartoon characters aur emotional expressions generate karne ka exact secret.",
    },
    {
      step: "03",
      title: "2D AI Animation",
      desc: "Static 2D cartoon scenes ko smooth talking, walking aur expressive animation mein badalna.",
    },
    {
      step: "04",
      title: "Voice, BGM & Viral Edit",
      desc: "Heart-touching Hindi voiceover, BGM timing aur Reels/YouTube Shorts export settings.",
    },
  ],
  modules: [
    {
      id: "mod-1",
      title: "Complete AI Animation Masterclass (3 Parts)",
      subtitle: "3 Full Videos • 56 mins 44 secs",
      lessons: [
        {
          id: "part1",
          title: "Part 1: Story, Characters & 2D Scene Generation (Free Preview)",
          duration: "17:22",
          isFreePreview: true,
          description:
            "Is Part 1 mein seekho kaise @gaon_ghar.ai jaisi viral 2D cartoon emotional story ki script aur consistent characters banaye jaate hain.",
          videoUrl: "https://www.youtube.com/embed/C8nvJtkOSFA?rel=0&modestbranding=1",
        },
        {
          id: "part2",
          title: "Part 2: 2D Animation, Lip-Sync & Scene Flow",
          duration: "19:26",
          description:
            "Part 2 mein dekho kaise cartoon characters ko animate karna hai, natural expressions aur smooth camera movement laana hai.",
          videoUrl: "https://www.youtube.com/embed/PrXem4bqhGw?rel=0&modestbranding=1",
        },
        {
          id: "part3",
          title: "Part 3: Emotional Voiceover, BGM & Final Viral Edit",
          duration: "19:56",
          description:
            "Part 3 mein complete final editing, emotional BGM sync, sound effects aur Instagram/YouTube Shorts par viral karne ki strategy.",
          videoUrl: "https://www.youtube.com/embed/wgrxCw5oDYc?rel=0&modestbranding=1",
        },
      ],
    },
  ] as Module[],
  faqs: [
    {
      q: "Kya iske liye mehnga laptop ya PC chahiye?",
      a: "Bilkul nahi! Poora workflow aap apne smartphone ya normal laptop par kar sakte hain. Saare AI tools browser mein chalte hain.",
    },
    {
      q: "Course mein kitne videos hain?",
      a: "Course mein 3 complete in-depth Parts hain (Part 1: 17:22, Part 2: 19:26, Part 3: 19:56 — total ~57 minutes pure practical training).",
    },
    {
      q: "Payment karne ke baad course kaise milega?",
      a: "Jaise hi aap email se sign up karke UPI/Card se payment complete karenge, aapka Course Dashboard turant unlock ho jayega aur teeno Parts play ho jayenge.",
    },
    {
      q: "Course kis language mein hai?",
      a: "Poora course aasan Hindi / Hinglish mein hai, taaki har koi bina kisi confusion ke step-by-step follow kar sake.",
    },
  ],
};
