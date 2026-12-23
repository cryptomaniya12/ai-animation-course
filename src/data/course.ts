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
  title: "2D AI कार्टून वीडियो कोर्स",
  tagline:
    "गांव-घर की इमोशनल कहानियां, कार्टून स्टोरी और YouTube Shorts बनाना सीखें — बिल्कुल ज़ीरो से, आसान हिंदी में!",
  bannerImage: "/images/course-banner.jpg",
  priceINR: 5,
  originalPriceINR: 1999,
  discountLabel: "75% छूट • स्पेशल ऑफर",
  language: "सरल हिंदी / Hinglish",
  totalDuration: "57 मिनट • 3 पूरे प्रैक्टिकल पार्ट्स",
  studentsCount: "1,200+ क्रिएटर्स",
  rating: "4.9",
  highlights: [
    "कार्टून स्टोरी, इमोशनल रील और YouTube Shorts का पूरा तरीका",
    "हर सीन में एक जैसा (Same) 2D भारतीय कार्टून किरदार बनाना सीखें",
    "15M से 80M+ व्यूज़ लाने वाली इमोशनल कहानी लिखने का फॉर्मूला",
    "फ़ोन और कंप्यूटर दोनों से — आसान और सस्ते/फ़्री AI टूल्स से",
    "तीनों पूरे वीडियो पार्ट्स का लाइफटाइम एक्सेस",
  ],
  workflowSteps: [
    {
      step: "01",
      title: "इमोशनल कहानी और हुक",
      desc: "दिल को छूने वाली गांव-घर की कहानी लिखना और पहले 3 सेकंड में दर्शक को रोकने का तरीका सीखें।",
    },
    {
      step: "02",
      title: "एक जैसा 2D कार्टून किरदार",
      desc: "हर सीन में वही चेहरा, साड़ी/कपड़े और इमोशनल एक्सप्रेशन बनाने का असली तरीका।",
    },
    {
      step: "03",
      title: "तस्वीर से 2D एनीमेशन",
      desc: "बनाई हुई कार्टून तस्वीरों में बोलने, चलने और इमोशन के नैचुरल मूवमेंट डालना।",
    },
    {
      step: "04",
      title: "आवाज़, संगीत और एडिटिंग",
      desc: "दिल को छूने वाली हिंदी आवाज़, बैकग्राउंड म्यूज़िक और वायरल एडिटिंग की पूरी सेटिंग।",
    },
  ],
  modules: [
    {
      id: "mod-1",
      title: "पूरा 2D AI एनीमेशन कोर्स (3 पार्ट्स)",
      subtitle: "3 पूरे वीडियो • लगभग 57 मिनट की प्रैक्टिकल ट्रेनिंग",
      lessons: [
        {
          id: "part1",
          title: "पार्ट 1: कहानी, किरदार और 2D सीन बनाना",
          duration: "17:22",
          isFreePreview: false,
          description:
            "पार्ट 1 में सीखें कि @gaon_ghar.ai जैसी वायरल 2D कार्टून इमोशनल कहानी और एक जैसे किरदार कैसे बनाए जाते हैं।",
          videoUrl: "https://www.youtube.com/embed/HEUnOxybvoI?rel=0&modestbranding=1",
        },
        {
          id: "part2",
          title: "पार्ट 2: 2D एनीमेशन, लिप-सिंक और सीन फ्लो",
          duration: "19:26",
          isFreePreview: false,
          description:
            "पार्ट 2 में देखें कि कार्टून किरदारों को कैसे चलाना-बोलवाना है और वीडियो में नैचुरल इमोशन कैसे लाना है।",
          videoUrl: "https://www.youtube.com/embed/PrXem4bqhGw?rel=0&modestbranding=1",
        },
        {
          id: "part3",
          title: "पार्ट 3: इमोशनल आवाज़, बैकग्राउंड म्यूज़िक और फाइनल एडिट",
          duration: "19:56",
          isFreePreview: false,
          description:
            "पार्ट 3 में पूरी फाइनल एडिटिंग, दर्द/खुशी वाला म्यूज़िक, साउंड इफ़ेक्ट्स और Instagram/YouTube पर वायरल करने की रणनीति।",
          videoUrl: "https://www.youtube.com/embed/wgrxCw5oDYc?rel=0&modestbranding=1",
        },
      ],
    },
  ] as Module[],
  faqs: [
    {
      q: "क्या इसके लिए महंगा लैपटॉप या कंप्यूटर चाहिए?",
      a: "बिल्कुल नहीं! आप यह पूरा काम अपने मोबाइल फ़ोन या सामान्य लैपटॉप पर भी कर सकते हैं। सारे टूल्स इंटरनेट ब्राउज़र में चलते हैं।",
    },
    {
      q: "कोर्स में कितने वीडियो मिलेंगे?",
      a: "कोर्स में 3 पूरे प्रैक्टिकल वीडियो पार्ट्स हैं (लगभग 57 मिनट की बिना घुमा-फिराए सीधी ट्रेनिंग)।",
    },
    {
      q: "पेमेंट करने के बाद कोर्स कैसे खुलेगा?",
      a: "जैसे ही आप अपने ईमेल से साइन-अप करके UPI/Card से पेमेंट करेंगे, आपका कोर्स डैशबोर्ड तुरंत खुल जाएगा और तीनों पार्ट चलने लगेंगे।",
    },
    {
      q: "कोर्स किस भाषा में है?",
      a: "पूरा कोर्स बिल्कुल सरल हिंदी में है, ताकि हर कोई आसानी से देखकर सीख सके।",
    },
  ],
};
