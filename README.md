Quiz App
A simple, interactive quiz application built with React. Users can answer multiple-choice questions, navigate between them, and view their final score upon completion.
🚀 Features
- ✅ Multiple-choice questions with dynamic option rendering
- ✅ Navigation between questions (Previous / Next)
- ✅ Answer tracking with visual feedback
- ✅ Final score calculation and result screen
- ✅ Restart functionality to retake the quiz
- ✅ Modular architecture with reusable components

📁 Project Structure
src/
├── components/
│   ├── Quiz.js         # Main quiz logic and UI
│   └── Results.js      # Final score display and restart button
├── data/
│   └── questions.js    # Question bank with randomized option IDs
├── index.css           # Basic styling
├── App.js              # Root component



🧩 How It Works
- State Management: Uses useState to track userAnswers, currentQuestion, and quiz completion.
- Answer Selection: handleSelectOption(optionText) updates the answer for the current question.
- Navigation: goToNext() and goToPrev() allow users to move between questions.
- Scoring: Results component compares userAnswers to correct answers and displays the score.
- Restart: Resets all state to initial values for a fresh quiz attempt.

🛠️ Customization
To add or modify questions, update data/questions.js:
export const questionBank = [
  {
    question: 'What is the capital of France?',
    options: ['Berlin', 'London', 'Paris', 'Rome'].map(text => ({ id: crypto.randomUUID(), text })),
    answer: 'Paris',
  },
  // Add more questions here
];



🎨 Styling
Basic styles are defined in index.css. You can customize button states, layout, and typography to match your design preferences.

📚 Future Enhancements
- ⏱️ Add a timer or countdown
- 📊 Track correct vs incorrect answers visually
- 🧩 Modularize into a reusable quiz engine
- 🧠 Add difficulty levels or categories


🧑‍💻 Author
  This project was originally created by PedroTech, whose tutorials can be found on YouTube @PedroTechnologies. I'm using it as a hands-on learning tool to deepen my understanding of React fundamentals and front-end architecture. While the core structure comes from PedroTech’s excellent walkthroughs, I’m actively building on it — enhancing functionality, refining patterns, and exploring advanced concepts to make it my own.


