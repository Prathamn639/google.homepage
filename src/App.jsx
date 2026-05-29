import "./App.css";

function App() {
  return (
    <div className="google-page">
      <header className="header">
        <div className="header-left">
          <a href="#">About</a>
          <a href="#">Store</a>
        </div>

        <div className="header-right">
          <a href="#">Gmail</a>
          <a href="#">Images</a>

          <span className="icon">🧪</span>
          <span className="icon">⋮⋮</span>

          <div className="profile">P</div>
        </div>
      </header>

      <main className="main">
        <img
          className="logo"
          src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png"
          alt="Google"
        />

        <div className="search-wrapper">
          <span className="search-left">+</span>

          <input type="text" />

          <div className="search-icons">
            <span>🎤</span>
            <span>📷</span>

            <button className="ai-btn">
              ✨ AI Mode
            </button>
          </div>
        </div>

        <div className="buttons">
          <button>Google Search</button>
          <button>I'm Feeling Lucky</button>
        </div>

        <div className="languages">
          Google offered in:
          <a href="#"> हिन्दी </a>
          <a href="#"> বাংলা </a>
          <a href="#"> తెలుగు </a>
          <a href="#"> मराठी </a>
          <a href="#"> தமிழ் </a>
          <a href="#"> ગુજરાતી </a>
          <a href="#"> ಕನ್ನಡ </a>
          <a href="#"> മലയാളം </a>
          <a href="#"> ਪੰਜਾਬੀ </a>
        </div>
      </main>

      <footer>
        <div className="country">India</div>

        <div className="footer-links">
          <div className="left-links">
            <a href="#">Advertising</a>
            <a href="#">Business</a>
            <a href="#">How Search works</a>
          </div>

          <div className="right-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Settings</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;