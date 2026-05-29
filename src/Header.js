import React from 'react';
import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className="tilda-header">
      <NavLink to="/" className="logo">
        <span className="logo-name">Елена Иванова</span>
        <span className="logo-desc">Преподаватель химии</span>
      </NavLink>
      <nav className="site-nav">
        <ul>
          <li><NavLink to="/" end>Главная</NavLink></li>
          <li><NavLink to="/about">Обо мне</NavLink></li>
          <li><NavLink to="/services">Услуги</NavLink></li>
          <li><NavLink to="/news">Новости</NavLink></li>
          <li><NavLink to="/contacts">Контакты</NavLink></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;