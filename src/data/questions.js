export const questionBank = [
    {
      question: 'What is the capital of France?',
      options: ['Berlin', 'London', 'Paris', 'Rome'].map((text) => ({
        id: crypto.randomUUID(),
        text,
      })),
      answer: 'Paris',
    },
    {
      question: 'Whic language is used for web apps?',
      options: ['PHP', 'Python', 'Javascript', 'All'].map((text) => ({
        id: crypto.randomUUID(),
        text,
      })),
      answer: 'All',
    },
    {
      question: 'What does JSX stand for?',
      options: [
        'JavaScript XML',
        'Java Syntax eXtension',
        'Just a Simple example',
        'None of the above',
      ].map((text) => ({
        id: crypto.randomUUID(),
        text,
      })),
      answer: 'JavaScript XML',
    },
  ];