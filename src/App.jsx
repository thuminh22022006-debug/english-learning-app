
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import "./App.css";

// TRANG CHỦ
function Home() {
  return (
    <div className="home-page">

      {/* Header */}
      <header className="home-header">
        <div className="home-logo">
          <span className="logo-symbol">4S</span>
          <span>4sTheCase</span>
          <small>COLLOCATIONS & PHRASAL VERBS</small>
        </div>

        <div className="home-buttons">
          <button className="btn-register">Đăng ký</button>
          <button className="btn-login">Đăng nhập</button>
        </div>
      </header>

      {/* Nội dung chính */}
      <main className="home-main">

        <div className="home-tagline">
          Ghi nhớ cụm từ tiếng Anh tự nhiên như người bản xứ
        </div>

        <h1>
          Làm chủ <span>Collocations & Phrasal Verbs</span>
          <br />
          mỗi ngày
        </h1>

        <p className="home-description">
          Thay vì học từng từ đơn lẻ khó khăn, hãy nắm vững các cụm từ
          thường gặp trong giao tiếp và kỳ thi IELTS/TOEIC thông qua
          phương pháp khoa học.
        </p>

        {/* Flashcard minh họa */}
        <section className="demo-card">

          <div className="demo-card-top">
            <div>
              <span className="word-category">Phrasal Verb</span>
              <span className="word-level">IELTS Speaking • Band 7.5+</span>
            </div>

            <button className="flip-button">
              ⇄ Lật thẻ nghĩa
            </button>
          </div>

          <h2>brush up on (something)</h2>

          <p className="pronunciation">
            /brʌʃ ʌp ɒn/
          </p>

          <p className="example">
            "I need to brush up on my English collocations before the interview."
          </p>

          <div className="demo-card-bottom">
            <span>
              Mức độ ghi nhớ: <strong>85% (Đã thuộc)</strong>
            </span>

            <div className="progress-bar">
              <div></div>
            </div>
          </div>

        </section>

        {/* Ba thẻ giới thiệu */}
        <section className="features">

          <div className="feature-card">
            <div className="feature-icon">◇</div>
            <h3>Flashcard thông minh</h3>
            <p>
              Học kèm ngữ cảnh thực tế, phát âm chuẩn và ví dụ dễ nhớ.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">◷</div>
            <h3>Lặp lại ngắt quãng</h3>
            <p>
              Thuật toán SRS nhắc ôn đúng thời điểm vàng trước khi quên.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">▥</div>
            <h3>Theo dõi tiến độ</h3>
            <p>
              Thống kê chuỗi ngày học (Streak) và tỷ lệ thuộc từng bộ từ.
            </p>
          </div>

        </section>
      </main>
    </div>
  );
}

// KHUNG GIAO DIỆN SAU ĐĂNG NHẬP
function Layout({ children }) {
  return (
    <div className="app-container">
      <Sidebar />
      {children}
    </div>
  );
}

// DASHBOARD
function Dashboard() {
  return (
    <Layout>
      <div className="main-content">
        <h1>Dashboard</h1>
      </div>
    </Layout>
  );
}

// VOCABULARY
function Vocabulary() {
  return (
    <Layout>
      <div className="main-content">
        <h1>Vocabulary</h1>
      </div>
    </Layout>
  );
}

// GAMES
function Games() {
  return (
    <Layout>
      <div className="main-content">
        <h1>Games</h1>
      </div>
    </Layout>
  );
}

// STREAK
function Streak() {
  return (
    <Layout>
      <div className="main-content">
        <h1>Streak</h1>
      </div>
    </Layout>
  );
}

// SHOP
function Shop() {
  return (
    <Layout>
      <div className="main-content">
        <h1>Shop</h1>
      </div>
    </Layout>
  );
}

// APP
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/vocabulary" element={<Vocabulary />} />
        <Route path="/games" element={<Games />} />
        <Route path="/streak" element={<Streak />} />
        <Route path="/shop" element={<Shop />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
