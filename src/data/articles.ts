export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  imageAlt: string;
  date: string;
  featured?: boolean;
  sections: ArticleSection[];
}

export const articleCategories = [
  "All articles",
  "Preventive care",
  "Lifestyle",
  "Wellbeing",
];

export const articles: Article[] = [
  {
    slug: "understanding-preventive-healthcare",
    title: "Understanding the importance of preventive healthcare",
    excerpt:
      "Explore how preventive healthcare and regular conversations with a healthcare professional can support informed decisions.",
    category: "Preventive care",
    image: "/images/articles/preventive-healthcare.webp",
    imageAlt: "Stethoscope and notebook on a desk",
    date: "2026-12-20",
    featured: true,
    sections: [
      {
        heading: "What is preventive healthcare?",
        paragraphs: [
          "Preventive healthcare focuses on reducing health risks and identifying potential concerns before they become more serious.",
          "It may include appropriate screening, vaccinations and discussions about lifestyle and individual risk factors.",
        ],
      },
      {
        heading: "Understanding individual needs",
        paragraphs: [
          "Healthcare needs vary depending on age, medical history, family history and other circumstances.",
          "A qualified healthcare professional can help determine which preventive measures are appropriate for an individual.",
        ],
      },
      {
        heading: "Preparing for a consultation",
        paragraphs: [
          "Preparing questions before a consultation can help make the conversation more productive.",
          "Discuss any concerns, relevant medical history and questions about recommended preventive measures with your healthcare professional.",
        ],
      },
    ],
  },
  {
    slug: "understanding-blood-pressure",
    title: "Understanding blood pressure",
    excerpt:
      "An introduction to blood pressure measurements and why professional interpretation matters.",
    category: "Preventive care",
    image: "/images/articles/blood-pressure.webp",
    imageAlt: "Digital blood pressure monitoring device",
    date: "2026-12-18",
    sections: [
      {
        heading: "What does blood pressure measure?",
        paragraphs: [
          "Blood pressure describes the force of circulating blood against artery walls.",
          "A measurement generally contains two numbers, known as systolic and diastolic pressure.",
        ],
      },
      {
        heading: "Why measurements can vary",
        paragraphs: [
          "Blood pressure readings can be influenced by activity, stress, measurement technique and other factors.",
          "A single reading may not provide a complete picture of someone's cardiovascular health.",
        ],
      },
      {
        heading: "Discussing your readings",
        paragraphs: [
          "A healthcare professional can interpret readings in the context of your individual circumstances.",
          "Do not start, stop or change prescribed medication based solely on information from an online article.",
        ],
      },
    ],
  },
  {
    slug: "building-healthier-habits",
    title: "Building healthier everyday habits",
    excerpt:
      "A thoughtful approach to creating sustainable routines around nutrition, movement and wellbeing.",
    category: "Lifestyle",
    image: "/images/articles/healthy-habits.webp",
    imageAlt: "Balanced meal with vegetables and grains",
    date: "2026-12-15",
    sections: [
      {
        heading: "Start with manageable changes",
        paragraphs: [
          "Sustainable habits often develop through gradual changes rather than attempting to transform every routine at once.",
          "Consider realistic goals that fit your circumstances and abilities.",
        ],
      },
      {
        heading: "Creating a balanced routine",
        paragraphs: [
          "Nutrition, physical activity, rest and social connections can all contribute to wellbeing.",
          "Individual requirements vary, particularly for people with existing medical conditions.",
        ],
      },
      {
        heading: "Making informed decisions",
        paragraphs: [
          "Seek appropriate professional guidance when making significant changes to your diet or exercise routine.",
        ],
      },
    ],
  },
  {
    slug: "understanding-healthy-sleep",
    title: "Understanding healthy sleep",
    excerpt:
      "Explore the relationship between sleep, everyday routines and general wellbeing.",
    category: "Wellbeing",
    image: "/images/articles/healthy-sleep.webp",
    imageAlt: "Bedroom with natural morning light",
    date: "2026-12-12",
    sections: [
      {
        heading: "The role of sleep",
        paragraphs: [
          "Sleep supports several important bodily functions, including cognitive performance and physical recovery.",
          "Sleep requirements and patterns vary across individuals and age groups.",
        ],
      },
      {
        heading: "Creating a supportive environment",
        paragraphs: [
          "A comfortable sleeping environment and consistent routines may support better sleep.",
          "Factors such as noise, lighting and daily schedules can influence sleep quality.",
        ],
      },
      {
        heading: "When to seek guidance",
        paragraphs: [
          "Persistent sleep difficulties or excessive daytime tiredness can warrant a discussion with a healthcare professional.",
        ],
      },
    ],
  },
  {
    slug: "preparing-for-medical-consultation",
    title: "Preparing for your medical consultation",
    excerpt:
      "Make your next healthcare appointment more productive by preparing relevant questions and information.",
    category: "Preventive care",
    image: "/images/articles/consultation-preparation.webp",
    imageAlt: "Notebook and pen on a consultation desk",
    date: "2026-12-10",
    sections: [
      {
        heading: "Prepare your questions",
        paragraphs: [
          "Before a consultation, consider writing down the concerns and questions you would like to discuss.",
          "Prioritising important questions may help you make effective use of your appointment.",
        ],
      },
      {
        heading: "Bring relevant information",
        paragraphs: [
          "Your healthcare professional may benefit from knowing your relevant medical history and current medications.",
          "Ask the clinic which documents or information you should bring.",
        ],
      },
      {
        heading: "Understand the next steps",
        paragraphs: [
          "Before leaving, clarify any recommendations and ask whether a follow-up consultation is appropriate.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string) {
  return articles.find(
    (article) => article.slug === slug
  );
}

export function getReadingTime(article: Article) {
  const content = [
    article.title,
    article.excerpt,
    ...article.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
    ]),
  ].join(" ");

  const words = content.trim().split(/\s+/).length;

  return Math.max(1, Math.ceil(words / 200));
}