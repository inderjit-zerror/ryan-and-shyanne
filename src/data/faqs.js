/**
 * Guests' questions, in the order of the content document. The couple are still writing the
 * answers: fill in `answer` and it replaces the "to follow" line on the FAQ page and joins the
 * structured data and llms.txt, which only ever list answered questions.
 */
export const faqs = [
  { question: "When and how do I RSVP?", answer: "" },
  { question: "May I bring a guest?", answer: "" },
  { question: "Are children invited?", answer: "" },
  { question: "How should I share any food allergies or dietary restrictions?", answer: "" },
  { question: "When should I plan to arrive in Nice if I’d like to attend the welcome party?", answer: "" },
  {
    question:
      "If I’m making my own way to the villa, what time should I arrive, and where can I park or be dropped off?",
    answer: "",
  },
  { question: "Is there step-free access to the ceremony and reception?", answer: "" },
  { question: "Do you have a wedding registry?", answer: "" },
  { question: "Who should I contact if I need to update my RSVP or have a question?", answer: "" },
];

export const answeredFaqs = faqs.filter(({ answer }) => answer);
