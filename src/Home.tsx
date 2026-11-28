import React from "react";
import { Link } from "react-router-dom";

import Controller from './images/controller.png'
import Donut from './images/donut.png'
import Banner from "./Banner";

const Home = () => (
  <div className="App">
    <Banner />
    <div className="main-header flex-container">
      <div className="logo flex-item" />
    </div>
    <div className="flex-container game-images">
      <Link to="/games" className="fade-in" title="Games">
        <img
          className="game-image flex-item"
          src={Controller}
          alt="Games"
        ></img>
      </Link>
      <Link to="/team" className="fade-in" title="Team">
        <img
          className="game-image flex-item"
          src={Donut}
          alt="team"
        ></img>
      </Link>
    </div>
    <div className="links flex-container">
      <a href="https://octobass.itch.io/" title="itch.io">
        <i className="fas fa-gamepad link flex-item"></i>
      </a>
      <a
        href="https://www.youtube.com/channel/UCnn7NagMQ0LmW89RH-Dya3Q"
        title="youtube"
      >
        <i className="fab fa-youtube link flex-item"></i>
      </a>
      <a href="https://octobassgames.tumblr.com" title="tumblr">
        <i className="fab fa-tumblr link flex-item"></i>
      </a>
      <a href="https://bsky.app/profile/octobass-games.bsky.social" title="bluesky">
        <i className="far fa-sticky-note link flex-item"></i>
      </a>
      <a href="https://github.com/octobass-games" title="github">
        <i className="fab fa-github link flex-item"></i>
      </a>
    </div>
  </div>
);

export default Home;
