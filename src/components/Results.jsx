import './Results.css';

export default function Results({ score, total, onPlayAgain, onBack }) {
  const percentage = Math.round((score / total) * 100);
  const stars = percentage >= 90 ? 3 : percentage >= 70 ? 2 : percentage >= 50 ? 1 : 0;
  
  let message = '';
  let emoji = '';
  
  if (percentage >= 90) {
    message = 'Отлично! Ты суперзвезда! 🌟';
    emoji = '🏆';
  } else if (percentage >= 70) {
    message = 'Молодец! Очень хорошо! 👏';
    emoji = '🎉';
  } else if (percentage >= 50) {
    message = 'Хороший результат! Продолжай! 💪';
    emoji = '😊';
  } else {
    message = 'Попробуй ещё раз! У тебя получится! 🌈';
    emoji = '💪';
  }

  return (
    <div className="results-container">
      <div className="results-card">
        <div className="results-emoji">{emoji}</div>
        <h2 className="results-title">Результат</h2>
        
        <div className="results-score">
          <span className="score-number">{score}/{total}</span>
          <span className="score-percent">{percentage}%</span>
        </div>

        <div className="stars">
          {[1, 2, 3].map(i => (
            <span key={i} className={`star ${i <= stars ? 'filled' : ''}`}>
              ⭐
            </span>
          ))}
        </div>

        <p className="results-message">{message}</p>

        <div className="results-buttons">
          <button className="result-btn again-btn" onClick={onPlayAgain}>
            🔄 Ещё раз
          </button>
          <button className="result-btn back-btn" onClick={onBack}>
            🏠 На главную
          </button>
        </div>
      </div>
    </div>
  );
}
