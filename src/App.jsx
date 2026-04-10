import { useState } from 'react';
import { wordSets } from './data/wordSets';
import FlashCard from './components/FlashCard';
import Quiz from './components/Quiz';
import Results from './components/Results';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedSet, setSelectedSet] = useState(null);
  const [gameMode, setGameMode] = useState(null);
  const [cardIndex, setCardIndex] = useState(0);
  const [quizResults, setQuizResults] = useState(null);

  const handleSelectSet = (setKey) => {
    setSelectedSet(setKey);
    setCurrentView('mode-select');
  };

  const handleStartCards = () => {
    setGameMode('cards');
    setCardIndex(0);
    setCurrentView('game');
  };

  const handleStartQuiz = () => {
    setGameMode('quiz');
    setQuizResults(null);
    setCurrentView('game');
  };

  const handleQuizComplete = (score, total) => {
    setQuizResults({ score, total });
    setCurrentView('results');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedSet(null);
    setGameMode(null);
    setQuizResults(null);
  };

  const handlePlayAgain = () => {
    if (gameMode === 'quiz') {
      handleStartQuiz();
    }
  };

  const renderHome = () => (
    <div className="home-container">
      <h1 className="title">🌟 Учим английский! 🌟</h1>
      <p className="subtitle">Выбери тему для изучения</p>
      
      <div className="topics-grid">
        {Object.entries(wordSets).map(([key, set]) => (
          <button
            key={key}
            className="topic-card"
            style={{ '--topic-color': set.color }}
            onClick={() => handleSelectSet(key)}
          >
            <div className="topic-icon">{set.icon}</div>
            <h3 className="topic-name">{set.name}</h3>
            <p className="topic-count">{set.words.length} слов</p>
          </button>
        ))}
      </div>
    </div>
  );

  const renderModeSelect = () => {
    const set = wordSets[selectedSet];
    return (
      <div className="mode-select-container">
        <h1 className="title">{set.name}</h1>
        <p className="subtitle">Выбери режим</p>
        
        <div className="mode-buttons">
          <button className="mode-btn cards-btn" onClick={handleStartCards}>
            <span className="mode-icon">🎴</span>
            <span className="mode-title">Карточки</span>
            <span className="mode-desc">Учи слова с карточками</span>
          </button>
          
          <button className="mode-btn quiz-btn" onClick={handleStartQuiz}>
            <span className="mode-icon">🧠</span>
            <span className="mode-title">Квиз</span>
            <span className="mode-desc">Проверь свои знания</span>
          </button>
        </div>
        
        <button className="back-home-btn" onClick={handleBackToHome}>
          ← Назад
        </button>
      </div>
    );
  };

  const renderGame = () => {
    const set = wordSets[selectedSet];
    
    if (gameMode === 'cards') {
      return (
        <div>
          <button className="back-btn-small" onClick={handleBackToHome}>← На главную</button>
          <FlashCard
            word={set.words[cardIndex]}
            currentIndex={cardIndex}
            total={set.words.length}
            onNext={() => setCardIndex(Math.min(cardIndex + 1, set.words.length - 1))}
            onPrev={() => setCardIndex(Math.max(cardIndex - 1, 0))}
          />
        </div>
      );
    }
    
    if (gameMode === 'quiz') {
      return (
        <div>
          <button className="back-btn-small" onClick={handleBackToHome}>← На главную</button>
          <Quiz words={set.words} onComplete={handleQuizComplete} />
        </div>
      );
    }
  };

  const renderResults = () => {
    if (!quizResults) return null;
    
    return (
      <div>
        <button className="back-btn-small" onClick={handleBackToHome}>← На главную</button>
        <Results
          score={quizResults.score}
          total={quizResults.total}
          onPlayAgain={handlePlayAgain}
          onBack={handleBackToHome}
        />
      </div>
    );
  };

  return (
    <div className="app">
      {currentView === 'home' && renderHome()}
      {currentView === 'mode-select' && renderModeSelect()}
      {currentView === 'game' && renderGame()}
      {currentView === 'results' && renderResults()}
    </div>
  );
}

export default App;
