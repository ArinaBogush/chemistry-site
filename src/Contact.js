import React from 'react';

function Contact() {
  return (
    <div className="page-content">
      <h2>Свяжитесь с нами</h2>
      <p>Вы можете написать любому из наших администраторов напрямую по электронной почте для уточнения расписания и форматов занятий.</p>
      <div className="contacts-grid">
        <div className="contact-card">
          <h3>Богушевская Арина Олеговна</h3>
          <a href="mailto:bogushe@sfedu.ru">bogushe@sfedu.ru</a>
        </div>
        <div className="contact-card">
          <h3>Бибик Велимира Богдановна</h3>
          <a href="mailto:vbibik@sfedu.ru">vbibik@sfedu.ru</a>
        </div>
        <div className="contact-card">
          <h3>Колядинцева Елизавета Петровна</h3>
          <a href="mailto:koliadin@sfedu.ru">koliadin@sfedu.ru</a>
        </div>
        <div className="contact-card">
          <h3>Тищенко Никита Александрович</h3>
          <a href="mailto:nitishchenko@sfedu.ru">nitishchenko@sfedu.ru</a>
        </div>
      </div>
    </div>
  );
}

export default Contact;