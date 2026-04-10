import { useState, useEffect } from 'react';
import './Quiz.css';

export default function Quiz({ words, onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [options, setOptions] = useState([]);
  const [showResult, setShowResult] = useState(false);

  const currentWord = words[currentIndex];

  const generateOptions = () => {
    const correctAnswer = currentWord.ru;
    const otherAnswers = words
      .filter(w => w.ru !== correctAnswer)
      .map(w => w.ru)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    
    const allOptions = [...otherAnswers, correctAnswer].sort(() => Math.random() - 0.5);
    setOptions(allOptions);
  };

  useEffect(() => {
    generateOptions();
  }, [currentIndex]);

  const handleAnswer = (answer) => {
    if (selectedAnswer) return;
    
    setSelectedAnswer(answer);
    const correct = answer === currentWord.ru;
    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentIndex < words.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setSelectedAnswer(null);
        setIsCorrect(null);
        setShowResult(false);
      } else {
        const finalScore = correct ? score + 1 : score;
        onComplete(finalScore, words.length);
      }
    }, 1500);
  };

  const getButtonClass = (option) => {
    if (!showResult) return 'quiz-option-btn';
    if (option === currentWord.ru) return 'quiz-option-btn correct';
    if (option === selectedAnswer) return 'quiz-option-btn wrong';
    return 'quiz-option-btn';
  };

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="quiz-progress">
          <span>Вопрос {currentIndex + 1} из {words.length}</span>
        </div>
        <div className="quiz-score">
          ⭐ {score} очков
        </div>
      </div>

      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${((currentIndex + 1) / words.length) * 100}%` }}
        />
      </div>

      <div className="quiz-question">
        <div className="question-emoji">{currentWord.emoji}</div>
        <h2 className="question-word">{currentWord.en}</h2>
        <p className="question-text">Как это будет по-русски?</p>
      </div>

      <div className="quiz-options">
        {options.map((option, index) => (
          <button
            key={index}
            className={getButtonClass(option)}
            onClick={() => handleAnswer(option)}
            disabled={selectedAnswer !== null}
          >
            {option}
          </button>
        ))}
      </div>

      {showResult && (
        <div className={`result-message ${isCorrect ? 'correct' : 'wrong'}`}>
          {isCorrect ? '🎉 Правильно!' : `😔 Неправильно! Правильный ответ: ${currentWord.ru}`}
        </div>
      )}
    </div>
  );
}
