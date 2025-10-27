import { useState, useEffect } from 'react';

import { questionBank } from '../data/questions';
import Results from './results';

function Quiz() {
  const initialAnswers = [null, null, null];
  const [userAnswers, setUserAnswers] = useState(initialAnswers);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);

  const selectedAnswer = userAnswers[currentQuestion];

  function handleSelectOption(option) {
    const newUserAnswers = [...userAnswers];
   
    newUserAnswers[currentQuestion] = option;

    setUserAnswers(newUserAnswers);
  }

  function goToNext() {
    if (currentQuestion === questionBank.length - 1) {
      setIsQuizFinished(true);
    } else {
      setCurrentQuestion(currentQuestion + 1);
    }
  }

  function goToPrev() {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  }

  function restartQuiz() {
    setUserAnswers(initialAnswers);
    setCurrentQuestion(0);
    setIsQuizFinished(false);
  }

  useEffect(() => {
      console.log(userAnswers)
  }, [userAnswers]);

  if (isQuizFinished) {
    return (
      <Results userAnswers={userAnswers} questionBank={questionBank} restartQuiz={restartQuiz} />
    );
  }

  return (
    <div>
      <h2>Question {currentQuestion + 1}</h2>
      <p className="question">{questionBank[currentQuestion].question}</p>
      {questionBank[currentQuestion].options.map((option) => (
        
        <button
          key={option.id}
          className={'option' + (selectedAnswer === option.text ? ' selected' : '')}
          onClick={() => handleSelectOption(option.text)}
        >
          {option.text}
        </button>
      ))}

      <div className="nav-buttons">
        <button onClick={goToPrev} disabled={currentQuestion === 0}>
          Previous
        </button>
        <button onClick={goToNext} disabled={!selectedAnswer}>
          {currentQuestion === questionBank.length - 1 ? 'finishQuiz' : 'Next'}
        </button>
      </div>
    </div>
  );
}

export default Quiz;
