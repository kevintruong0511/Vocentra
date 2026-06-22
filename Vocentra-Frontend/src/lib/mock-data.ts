// Dummy data layer for UI preview. Replaced by real API calls in Phase 1.

export type Skill = "READING" | "LISTENING" | "WRITING" | "SPEAKING";

export type QuestionType =
  | "MULTIPLE_CHOICE"
  | "TRUE_FALSE_NOT_GIVEN"
  | "FILL_IN_BLANK"
  | "MATCHING_HEADINGS";

export interface MockOption {
  key: string;
  label: string;
}

export interface MockQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  options?: MockOption[];
  correct: string; // dummy answer key for the review screen
}

export interface MockTest {
  id: string;
  skill: Skill;
  title: string;
  description: string;
  durationMin: number;
  questionCount: number;
  level: "Band 5.0-6.0" | "Band 6.0-7.0" | "Band 7.0+";
  // Reading: passage text. Listening: transcript preview. Writing/Speaking: prompt.
  passage?: string;
  prompt?: string;
  questions: MockQuestion[];
}

export const MOCK_USER = {
  name: "Khang Nguyen",
  email: "khang@example.com",
  targetBand: 7.0,
};

const READING_PASSAGE = `The history of urban green spaces reflects a changing relationship between cities and nature. In the nineteenth century, rapid industrialisation drove millions of people into crowded, polluted cities. Reformers argued that public parks were not a luxury but a necessity for public health, providing what one campaigner called "the lungs of the city".

Early parks such as Birkenhead Park, opened in 1847, were deliberately designed to feel rural, with winding paths, artificial lakes and carefully placed trees. The intention was to give working people a taste of the countryside without requiring them to travel. These designs proved hugely influential and were studied by planners around the world.

Today, the value of green space is measured not only in terms of recreation but also in climate resilience. Trees lower urban temperatures, absorb rainwater that would otherwise overwhelm drains, and capture airborne pollutants. As cities grow denser, the competition between housing and green space has become one of the central challenges of urban planning.`;

const READING_QUESTIONS: MockQuestion[] = [
  {
    id: "rq1",
    type: "TRUE_FALSE_NOT_GIVEN",
    prompt: "Public parks in the 19th century were mainly built for the wealthy.",
    options: [
      { key: "TRUE", label: "True" },
      { key: "FALSE", label: "False" },
      { key: "NOT_GIVEN", label: "Not Given" },
    ],
    correct: "FALSE",
  },
  {
    id: "rq2",
    type: "TRUE_FALSE_NOT_GIVEN",
    prompt: "Birkenhead Park was designed to imitate a natural, rural landscape.",
    options: [
      { key: "TRUE", label: "True" },
      { key: "FALSE", label: "False" },
      { key: "NOT_GIVEN", label: "Not Given" },
    ],
    correct: "TRUE",
  },
  {
    id: "rq3",
    type: "MULTIPLE_CHOICE",
    prompt: "According to the passage, modern green spaces are valued mainly for",
    options: [
      { key: "A", label: "their historical importance" },
      { key: "B", label: "recreation and climate resilience" },
      { key: "C", label: "increasing property prices" },
      { key: "D", label: "reducing the need for housing" },
    ],
    correct: "B",
  },
  {
    id: "rq4",
    type: "FILL_IN_BLANK",
    prompt: 'One campaigner described public parks as the "________ of the city".',
    correct: "lungs",
  },
  {
    id: "rq5",
    type: "MATCHING_HEADINGS",
    prompt: "Choose the best heading for the final paragraph.",
    options: [
      { key: "i", label: "i. The origins of park design" },
      { key: "ii", label: "ii. Green space and the modern climate challenge" },
      { key: "iii", label: "iii. The decline of public health" },
    ],
    correct: "ii",
  },
];

const LISTENING_QUESTIONS: MockQuestion[] = [
  {
    id: "lq1",
    type: "FILL_IN_BLANK",
    prompt: "The library is open until ________ pm on weekdays.",
    correct: "9",
  },
  {
    id: "lq2",
    type: "MULTIPLE_CHOICE",
    prompt: "How can students renew a book?",
    options: [
      { key: "A", label: "Only at the front desk" },
      { key: "B", label: "Online or by phone" },
      { key: "C", label: "By email only" },
    ],
    correct: "B",
  },
  {
    id: "lq3",
    type: "FILL_IN_BLANK",
    prompt: "A maximum of ________ books can be borrowed at once.",
    correct: "12",
  },
  {
    id: "lq4",
    type: "MULTIPLE_CHOICE",
    prompt: "The speaker recommends booking a study room",
    options: [
      { key: "A", label: "at least 24 hours in advance" },
      { key: "B", label: "on the day" },
      { key: "C", label: "a week ahead" },
    ],
    correct: "A",
  },
];

export const MOCK_TESTS: MockTest[] = [
  {
    id: "read-1",
    skill: "READING",
    title: "Vocentra Practice Reading 1 — Urban Green Spaces",
    description:
      "Một passage học thuật về công viên đô thị với các dạng True/False/Not Given, trắc nghiệm và điền từ.",
    durationMin: 20,
    questionCount: READING_QUESTIONS.length,
    level: "Band 6.0-7.0",
    passage: READING_PASSAGE,
    questions: READING_QUESTIONS,
  },
  {
    id: "read-2",
    skill: "READING",
    title: "Vocentra Practice Reading 2 — The Science of Sleep",
    description:
      "Passage khoa học về giấc ngủ, tập trung vào kỹ năng matching headings và scanning.",
    durationMin: 20,
    questionCount: 13,
    level: "Band 7.0+",
    passage: READING_PASSAGE,
    questions: READING_QUESTIONS,
  },
  {
    id: "listen-1",
    skill: "LISTENING",
    title: "Vocentra Practice Listening 1 — Library Orientation",
    description:
      "Đoạn hội thoại giới thiệu thư viện trường, dạng điền từ và trắc nghiệm. Audio phát một lần.",
    durationMin: 15,
    questionCount: LISTENING_QUESTIONS.length,
    level: "Band 5.0-6.0",
    questions: LISTENING_QUESTIONS,
  },
  {
    id: "listen-2",
    skill: "LISTENING",
    title: "Vocentra Practice Listening 2 — Booking a Tour",
    description: "Cuộc gọi đặt tour du lịch, luyện nghe số liệu và tên riêng.",
    durationMin: 15,
    questionCount: 10,
    level: "Band 6.0-7.0",
    questions: LISTENING_QUESTIONS,
  },
  {
    id: "write-1",
    skill: "WRITING",
    title: "Vocentra Practice Writing 1 — Task 2 Opinion Essay",
    description:
      "Viết luận 250 từ. Sẽ được AI chấm band theo 4 tiêu chí và đưa feedback chi tiết.",
    durationMin: 40,
    questionCount: 1,
    level: "Band 6.0-7.0",
    prompt:
      "Some people believe that universities should focus on providing skills for employment, while others think their main purpose is to pursue knowledge for its own sake. Discuss both views and give your own opinion.\n\nWrite at least 250 words.",
    questions: [],
  },
  {
    id: "speak-1",
    skill: "SPEAKING",
    title: "Vocentra Practice Speaking 1 — Part 2 Cue Card",
    description:
      "Nói 1-2 phút theo cue card. Ghi âm sẽ được chuyển thành văn bản và AI đánh giá band.",
    durationMin: 5,
    questionCount: 1,
    level: "Band 6.0-7.0",
    prompt:
      "Describe a place you enjoy visiting.\n\nYou should say:\n- where it is\n- how often you go there\n- what you do there\n- and explain why you enjoy visiting it.",
    questions: [],
  },
];

export interface MockAttempt {
  id: string;
  testId: string;
  title: string;
  skill: Skill;
  date: string;
  band: number | null; // null = chưa chấm (Writing/Speaking đang xử lý)
  rawScore?: string;
}

export const MOCK_HISTORY: MockAttempt[] = [
  {
    id: "att-1",
    testId: "read-1",
    title: "Vocentra Practice Reading 1 — Urban Green Spaces",
    skill: "READING",
    date: "2026-06-18",
    band: 7.0,
    rawScore: "32/40",
  },
  {
    id: "att-2",
    testId: "listen-1",
    title: "Vocentra Practice Listening 1 — Library Orientation",
    skill: "LISTENING",
    date: "2026-06-17",
    band: 6.5,
    rawScore: "28/40",
  },
  {
    id: "att-3",
    testId: "read-2",
    title: "Vocentra Practice Reading 2 — The Science of Sleep",
    skill: "READING",
    date: "2026-06-15",
    band: 6.0,
    rawScore: "26/40",
  },
];

export function getTest(testId: string): MockTest | undefined {
  return MOCK_TESTS.find((t) => t.id === testId);
}

export function getAttempt(attemptId: string): MockAttempt | undefined {
  return MOCK_HISTORY.find((a) => a.id === attemptId);
}
