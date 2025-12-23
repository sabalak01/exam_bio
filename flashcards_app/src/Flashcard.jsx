// src/Flashcard.jsx
import React, { useState } from 'react';

const Flashcard = ({ card }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const cardClasses = `flashcard ${isFlipped ? 'flipped' : ''}`;

  // Функция для очистки текста от LaTeX-тегов и замены индексов
  const renderContent = (content) => {
    let cleanedContent = content.replace(/\\text\{([^{}]*)\}/g, '$1');
    cleanedContent = cleanedContent.replace(/\^\{([^{}]*)\}/g, '<sup>$1</sup>');
    cleanedContent = cleanedContent.replace(/_\{([^{}]*)\}/g, '<sub>$1</sub>');
    cleanedContent = cleanedContent.replace(/\\/g, ''); 

    return cleanedContent;
  };


  return (
    <div 
      className={cardClasses}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className="card-inner">
        {/* ЛИЦЕВАЯ СТОРОНА (ВОПРОС) */}
        <div className="card-face card-front">
          <p className="card-category">🧠 **{card.category}**</p>
          <hr />
          <h3 className="question-text">{renderContent(card.question)}</h3>
          <p className="hint-text">Нажмите, чтобы увидеть ответ 👆</p>
        </div>
        
        {/* ОБРАТНАЯ СТОРОНА (ОТВЕТ) */}
        <div className="card-face card-back">
          <p className="card-category">✨ Ответ:</p>
          <hr />
          {/* Рендеринг ответа с индексами */}
          <p className="answer-text" dangerouslySetInnerHTML={{ __html: renderContent(card.answer) }} />
          <p className="hint-text">Нажмите, чтобы вернуться к вопросу 👇</p>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;