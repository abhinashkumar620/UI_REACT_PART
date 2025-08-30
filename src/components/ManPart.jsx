import React from "react";
import "./ManPart.css";
import { IoHome } from "react-icons/io5";
import { IoMdNotifications } from "react-icons/io";
import { FaBagShopping } from "react-icons/fa6";
import { BiConversation } from "react-icons/bi";
import { FaWallet } from "react-icons/fa";
import { MdOutlineContactEmergency } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { IoIosLogIn } from "react-icons/io";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaRegHeart, FaComment } from "react-icons/fa";
import { IoArrowRedoOutline } from "react-icons/io5";

const ManPart = () => {
  return (
    <div className="main-container">
      {/* Sidebar */}
      <div className="menu-content">
        <div className="side-container">
          <div className="flex"><IoHome /> <p>Home</p></div>
          <div className="flex"><IoMdNotifications /> <p>Notifications</p></div>
          <div className="flex"><FaBagShopping /> <p>Shop</p></div>
          <div className="flex"><BiConversation /> <p>Conversation</p></div>
          <div className="flex"><FaWallet /> <p>Wallet</p></div>
          <div className="flex"><MdOutlineContactEmergency /> <p>Contact</p></div>
          <div className="flex"><CgProfile /> <p>Profile</p></div>
        </div>
        <div className="login-container">
          <div className="flex"><IoIosLogIn /> <p>Log in</p></div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="hero-container">
        <div className="hero-section-container">
          <div className="hero-top-section">
            <div className="logo-part">
              <div className="section-first">
                <img
                  src="https://cdn.pixabay.com/photo/2023/07/24/22/07/european-herring-gull-8147941_1280.jpg"
                  alt="logo"
                />
              </div>
              <div className="section-second">
                <h3>City</h3>
                <p>Amazing City</p>
              </div>
            </div>
            <div className="setting-section"><BsThreeDotsVertical /></div>
          </div>

          <div className="pera-title">
            <p>
              City is everything that provides everything that we need, city is our first love.
            </p>
          </div>

          <div className="image-section">
            <div className="image-part">
              <img
                src="https://cdn.pixabay.com/photo/2019/07/19/16/20/seagull-4349143_1280.jpg"
                alt="main"
              />
            </div>
          </div>

          <div className="like-section">
            <div className="like">
              <p><FaRegHeart /> 10.3k</p>
              <p><FaComment /> 4.3k</p>
              <p><IoArrowRedoOutline /> 8.1k</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Scroll Section */}
      <div className="scroll-section-right">
        <div className="scroll-container">
          <img src="https://images.unsplash.com/photo-1756142754765-663403d56be0?w=600" alt="" />
          <p>Alon</p>
        </div>
        <div className="scroll-container">
          <img src="https://plus.unsplash.com/premium_photo-1661962388409-eb7a041606fb?w=600" alt="" />
          <p>Tour</p>
        </div>
        <div className="scroll-container">
          <img src="https://images.unsplash.com/photo-1633867179970-c54688bcfa33?w=600" alt="" />
          <p>Thar</p>
        </div>
        <div className="scroll-container">
          <img src="https://plus.unsplash.com/premium_photo-1697730296129-eb26df35b40b?w=600" alt="" />
          <p>Imag</p>
        </div>
      </div>
    </div>
  );
};

export default ManPart;
