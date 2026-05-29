import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-text">
          <h1>Преподаватель<br />по органической<br />химии</h1>
          <p>Индивидуальные занятия и подготовка к экзаменам. Понятно объясняю сложный материал, учу логике предмета, а не бездумной зубрежке.</p>
          <Link to="/contacts" className="primary-btn">
            Связаться с нами
          </Link>
        </div>
        <div className="hero-image">
          <img src="https://i.pinimg.com/736x/08/3c/60/083c6030bf86a6c82fcf800f505b7069.jpg" alt="Химия" />
        </div>
      </div>
    </div>
  );
}

export default Home;