import Wishlist from './images/wishlist.gif'
import React from "react";
import "./Banner.css";

const Banner = () => (
    <div className="banner">
        <a className="bannerText" href="https://store.steampowered.com/app/5157770/Dont_Bug_Me/">
            <img
                className="bannerImage"
                src={Wishlist}
                alt="Wishlist Don't Bug Me on Steam Now!"
            ></img></a>
    </div>);

export default Banner;