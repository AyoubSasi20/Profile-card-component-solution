import React from "react";
import avatar from "./assets/images/image-victor.jpg";
import bgPC from "./assets/images/bg-pattern-card.svg";
import "./App.css";

const App = () => {
  return (
    <main className="main-container">
      <article className="profile-card">
        <div className="card-header">
          <img src={bgPC} alt="Card Cover" className="cover-img" />
        </div>

        <div className="card-body">
          <img src={avatar} alt="Victor Crest" className="avatar" />

          <h1 className="name">
            Victor Crest <span className="age">26</span>
          </h1>
          <p className="city">London</p>
        </div>

        <section className="card-footer">
          <div className="stat">
            <h2>80K</h2>
            <p>Followers</p>
          </div>
          <div className="stat">
            <h2>803K</h2>
            <p>Likes</p>
          </div>
          <div className="stat">
            <h2>1.4K</h2>
            <p>Photos</p>
          </div>
        </section>
      </article>
      <footer>
        <p className="attribution">
          Challenge by{" "}
          <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">
            Frontend Mentor
          </a>
          . Coded by{" "}
          <a href="https://www.frontendmentor.io/profile/AyoubSasi20">Ayoub</a>.
        </p>
      </footer>
    </main>
  );
};

export default App;
