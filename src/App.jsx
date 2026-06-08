import React from "react";
import "./App.css";

import {
  LuLeaf,
  LuArrowLeft,
  LuSun,
  LuDroplets,
  LuThermometer,
  LuWind,
  LuSprout,
} from "react-icons/lu";

function App() {
  return (
    <div className="plantify-page">
      <nav className="main-navbar">
        <div className="nav-left">
          <a href="#" className="brand">
            <span className="brand-icon">
              <LuLeaf />
            </span>
            <span>Plantify</span>
          </a>
        </div>

        <div className="nav-center">
          <a href="#">Trang chủ</a>
          <a href="#">Khám phá</a>
          <a href="#">Gian hàng</a>
          <a href="#">Bác sĩ AI</a>
          <a href="#">Đồ thị tri thức</a>
          <a href="#">Blog</a>
        </div>

        <div className="nav-right">
          <button className="theme-btn">
            <LuSun />
          </button>
          <button className="ai-btn">Hỏi AI</button>
          <button className="login-btn">Đăng nhập</button>
          <button className="register-btn">Đăng ký</button>
        </div>
      </nav>

      <main className="plant-detail">
        <button className="back-btn">
          <LuArrowLeft />
          <span>Quay lại</span>
        </button>

        <section className="detail-content">
          <div className="image-box">
            <img
              src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTAFCf3nvitNqzOzJfnIaUDTm1S4IyFzy-401BMXiNzz3wKGdyJ"
              alt="Monstera Deliciosa"
              className="plant-img"
            />
          </div>

          <div className="info-box">
            <span className="level-badge">Dễ</span>

            <h1>Monstera Deliciosa</h1>

            <h3>Monstera deliciosa</h3>

            <div className="tags">
              <span>Cây Monstera</span>
              <span>Trầu Bà Lá Xẻ</span>
            </div>

            <p className="description">
              Monstera Deliciosa là loại cây cảnh nội thất phổ biến với lá xẻ
              độc đáo. Cây dễ trồng, thích hợp cho người mới bắt đầu và có khả
              năng thanh lọc không khí tốt.
            </p>

            <div className="care-grid">
              <div className="care-card">
                <div className="care-icon water">
                  <LuDroplets />
                </div>
                <div>
                  <p>Tưới nước</p>
                  <strong>7-10 ngày/lần</strong>
                </div>
              </div>

              <div className="care-card">
                <div className="care-icon light">
                  <LuSun />
                </div>
                <div>
                  <p>Ánh sáng</p>
                  <strong>Ánh sáng gián tiếp</strong>
                </div>
              </div>

              <div className="care-card">
                <div className="care-icon temp">
                  <LuThermometer />
                </div>
                <div>
                  <p>Nhiệt độ</p>
                  <strong>21-25°C</strong>
                </div>
              </div>

              <div className="care-card">
                <div className="care-icon humidity">
                  <LuWind />
                </div>
                <div>
                  <p>Độ ẩm</p>
                  <strong>60-80%</strong>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <button className="floating-btn">
        <LuSprout />
      </button>
    </div>
  );
}

export default App;