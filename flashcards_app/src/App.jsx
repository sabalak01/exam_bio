// src/App.jsx
import React, { useState, useMemo } from 'react';
import Flashcard from './Flashcard';
import { flashcardsData } from './data';
import './index.css'; 

function App() {
  // 1. Состояние для фильтрации (по умолчанию 'All' - все)
  const [selectedCategory, setSelectedCategory] = useState('All');
  // 2. Состояние для текущего индекса карточки
  const [currentIndex, setCurrentIndex] = useState(0);

  // Получаем список уникальных категорий для фильтра
  const categories = useMemo(() => {
    const cats = [...new Set(flashcardsData.map(card => card.category))];
    return ['All', ...cats]; // Добавляем 'All' в начало списка
  }, []);

  // Фильтрация данных по выбранной категории
  const filteredCards = useMemo(() => {
    if (selectedCategory === 'All') {
      return flashcardsData;
    }
    return flashcardsData.filter(card => card.category === selectedCategory);
  }, [selectedCategory]);
  
  // При смене категории сбрасываем индекс на 0
  React.useEffect(() => {
    setCurrentIndex(0);
  }, [selectedCategory]);

  // Функции навигации
  const goToNext = () => {
    if (currentIndex < filteredCards.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const goToPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const currentCard = filteredCards[currentIndex];
  
  return (
    <div className="app-container">
      <h1>Удачи завтра на сессии</h1>
      

      {/* Выбор Категории */}
      <div className="category-select-container">
        <label htmlFor="category-select">Выбрать категорию:</label>
        <select
          id="category-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat} ({flashcardsData.filter(c => c.category === cat || cat === 'All').length})</option>
          ))}
        </select>
      </div>

      {/* Интерактивная Карточка (отображается только одна) */}
      <div className="interactive-card-area">
        {filteredCards.length > 0 ? (
          <Flashcard key={currentCard.id + selectedCategory} card={currentCard} />
        ) : (
          <p>Карточек по этой категории нет.</p>
        )}
      </div>

      {/* Панель Навигации */}
      {filteredCards.length > 0 && (
        <div className="navigation-controls">
          <button 
            onClick={goToPrev} 
            disabled={currentIndex === 0}
            className="nav-button"
          >
            ← Назад
          </button>
          
          <span className="card-counter">
            Карточка **{currentIndex + 1}** из **{filteredCards.length}**
          </span>
          
          <button 
            onClick={goToNext} 
            disabled={currentIndex === filteredCards.length - 1}
            className="nav-button next"
          >
            Далее →
          </button>
        </div>
      )}
    </div>
  );
}

export default App;