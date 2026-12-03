import { useState } from 'react';
import './App.css';

export default function App() {
  const name = 'Супов Артем Витальевич';
  const group = 'РВБ-21';

  // Состояние: показывать список навыков или нет
  const [showSkills, setShowSkills] = useState(false);

  function toggleSkills() {
    setShowSkills(!showSkills);
  }

  return (
    <main className="card">
      <h1>Карточка студента</h1>
      <p className="name">{name}</p>
      <p>Группа: {group}</p>
      <p>Изучаю React</p>

      <button onClick={toggleSkills}>
        {showSkills ? 'Скрыть навыки' : 'Показать навыки'}
      </button>

      {}
      {showSkills && (
        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>C#</li>
          <li>SQL</li>
        </ul>
      )}
    </main>
  );
}
