import React from 'react';

function Services() {
  const handleBooking = (serviceName) => {
    alert(`Вы успешно записались на программу: "${serviceName}". Наш преподаватель свяжется с вами по электронной почте для уточнения расписания.`);
  };

  return (
    <div className="page-content">
      <h2>Наши образовательные программы</h2>
      <div className="services-grid">
        <div className="service-card">
          <h3>Индивидуальные занятия</h3>
          <p>Персональный подход и работа один на один. Подробный разбор теории, решение сложных задач и устранение пробелов в знаниях.</p>
          <div className="service-price">1 500 ₽ / 60 мин</div>
          <button className="book-btn" onClick={() => handleBooking('Индивидуальные занятия')}>Записаться</button>
        </div>
        <div className="service-card">
          <h3>Подготовка к ЕГЭ и ОГЭ</h3>
          <p>Структурированный курс для школьников. Изучение формата экзамена, отработка типовых и усложненных вариантов.</p>
          <div className="service-price">1 000 ₽ / 90 мин</div>
          <button className="book-btn" onClick={() => handleBooking('Подготовка к ЕГЭ и ОГЭ')}>Записаться</button>
        </div>
        <div className="service-card">
          <h3>Консультации для студентов</h3>
          <p>Помощь с вузовской программой, подготовка к зачетам и экзаменам, разбор механизмов органических реакций.</p>
          <div className="service-price">1 800 ₽ / 60 мин</div>
          <button className="book-btn" onClick={() => handleBooking('Консультации для студентов')}>Записаться</button>
        </div>
        <div className="service-card">
          <h3>Экспресс-курс перед сессией</h3>
          <p>Интенсивный разбор материала за 3 дня до экзамена. Разбор ключевых билетов, сложных механизмов и подготовка шпаргалок.</p>
          <div className="service-price">2 500 ₽ / курс</div>
          <button className="book-btn" onClick={() => handleBooking('Экспресс-курс перед сессией')}>Записаться</button>
        </div>
        <div className="service-card">
          <h3>Помощь с лабораторными</h3>
          <p>Полное объяснение теоретической части вашей лабораторной или контрольной работы и подготовка к ее успешной защите.</p>
          <div className="service-price">1 200 ₽ / работа</div>
          <button className="book-btn" onClick={() => handleBooking('Помощь с лабораторными')}>Записаться</button>
        </div>
        <div className="service-card">
          <h3>Вебинары по механизмам</h3>
          <p>Групповые онлайн-разборы самых трудных тем органики: нуклеофильное замещение, электрофильное присоединение и др.</p>
          <div className="service-price">700 ₽ / вебинар</div>
          <button className="book-btn" onClick={() => handleBooking('Вебинары по механизмам')}>Записаться</button>
        </div>
      </div>
    </div>
  );
}

export default Services;