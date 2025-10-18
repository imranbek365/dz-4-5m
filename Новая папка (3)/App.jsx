import React, { useState, useEffect } from 'react';

function TimerApp() {
  const [count, setCount] = useState(0); // Состояние для счетчика
  const [inputVal, setInputVal] = useState('0'); // Состояние для введенного значения
  const [isEditing, setIsEditing] = useState(false); // Состояние для редактирования

  // Таймер: обновляется каждые 10 секунд
  useEffect(() => {
    const timer = setTimeout(() => {
      // Добавляем к счетчику значение из инпута (после обработки)
      setCount(prevCount => prevCount + parseInt(inputVal, 10));
      setInputVal('0'); // Сбрасываем инпут
    }, 10000); // 10 секунд

    return () => clearTimeout(timer); // Очищаем таймер при размонтировании компонента
  }, [inputVal]);

  // Обработчик клика на кнопку
  const handleButtonClick = () => {
    setCount(prevCount => prevCount + 1);
  };

  // Обработчик изменения в инпуте
  const handleInputChange = (event) => {
    setInputVal(event.target.value);
  };

  return (
    <div>
      <h1>Таймер на 10 секунд</h1>
      <div>
        <p>Текущее значение: {count}</p>
        <p>Осталось времени до сброса: {10} сек</p>
        <button onClick={handleButtonClick}>+1</button>
      </div>

      <div>
        <label htmlFor="edit">Редактировать:</label>
        <input
          id="edit"
          type="number"
          value={inputVal}
          onChange={handleInputChange}
        />
        <p>
          Вы изменили на: {inputVal}
        </p>
      </div>
    </div>
  );
}

export default TimerApp;
