type FAQ = {
  id: number;
  question: string;
  answer: string;
};

const faqs: FAQ[] = [
  {
    id: 1,
    question:
      "What subscription options are available, how do I choose the right plan?",
    answer:
      "SAInterview offers various plans tailored to different user needs, with features and pricing listed for easy selection.",
  },
  {
    id: 2,
    question: "What are the benefits of SAInterview?",
    answer:
      "By using SAInterview, recruiters can save time and resources by automating the interview process. The platform offers customizable interview scripts, real-time candidate feedback, and data analytics to help recruiters make informed hiring decisions quickly.",
  },
  {
    id: 3,
    question:
      "Is SAInterview customizable to specific job roles or industries?",
    answer:
      "Yes, SAInterview offers customization options to tailor the interview experience to specific job roles, industries, and company cultures. Recruiters can create personalized interview scripts and adjust the questioning style to match the requirements of each position.",
  },
  {
    id: 4,
    question: "How secure is SAInterview?",
    answer:
      "SAInterview takes data security and privacy seriously. We use industry-standard encryption and security protocols to protect user data. Additionally, access to the platform is restricted to authorized users only, ensuring that sensitive information remains confidential.",
  },
];

export { faqs };
