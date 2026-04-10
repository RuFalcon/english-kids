import { useState } from 'react';
import './FlashCard.css';

export default function FlashCard({ word, onNext, onPrev, currentIndex, total }) {
  const [flipped, setFlipped] = useState(false);

  const handleFlip = () => {
    setFlipped(!flipped);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setFlipped(false);
    onNext();
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setFlipped(false);
    onPrev();
  };

  return (
    <div className="flashcard-container">
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${((currentIndex + 1) / total) * 100}%` }}
        />
      </div>
      <p className="card-counter">
        Карточка {currentIndex + 1} из {total}
      </p>

      <div 
        className={`flashcard ${flipped ? 'flipped' : ''}`} 
        onClick={handleFlip}
      >
        <div className="flashcard-inner">
          <div className="flashcard-front">
            <div className="card-emoji">{word.emoji}</div>
            <h2 className="card-word">{word.en}</h2>
            <p className="flip-hint">👆 Нажми, чтобы увидеть перевод</p>
          </div>
          <div className="flashcard-back">
            <div className="card-emoji">{word.emoji}</div>
            <h2 className="card-word">{word.ru}</h2>
            <p className="flip-hint">👆 Нажми, чтобы вернуться</p>
          </div>
        </div>
      </div>

      <div className="card-buttons">
        <button 
          className="nav-btn prev-btn" 
          onClick={handlePrev}
          disabled={currentIndex === 0}
        >
          ← Назад
        </button>
        <button 
          className="nav-btn next-btn" 
          onClick={handleNext}
          disabled={currentIndex === total - 1}
        >
          Вперёд →
        </button>
      </div>
    </div>
  );
}
