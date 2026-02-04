import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    if (!user.email) navigate("/login");
  }, [user, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const [activeSection, setActiveSection] = useState("home");
  const [isDarkMode, setIsDarkMode] = useState(false);

  // States for each category
  const [articles, setArticles] = useState<any[]>([]);
  const [sportsArticles, setSportsArticles] = useState<any[]>([]);
  const [healthArticles, setHealthArticles] = useState<any[]>([]);
  const [businessArticles, setBusinessArticles] = useState<any[]>([]);
  const [scienceArticles, setScienceArticles] = useState<any[]>([]);
  const [entertainmentArticles, setEntertainmentArticles] = useState<any[]>([]);

  // Loading states
  const [loadingNews, setLoadingNews] = useState(false);
  const [loadingSports, setLoadingSports] = useState(false);
  const [loadingHealth, setLoadingHealth] = useState(false);
  const [loadingBusiness, setLoadingBusiness] = useState(false);
  const [loadingScience, setLoadingScience] = useState(false);
  const [loadingEntertainment, setLoadingEntertainment] = useState(false);

  // Fetch News
  useEffect(() => {
    if (activeSection === "news") {
      setLoadingNews(true);
      fetch(
        `https://newsapi.org/v2/top-headlines?country=us&apiKey=${
          import.meta.env.VITE_NEWS_API_KEY
        }`
      )
        .then((res) => res.json())
        .then((data) => {
          setArticles(data.articles || []);
          setLoadingNews(false);
        })
        .catch(() => setLoadingNews(false));
    }
  }, [activeSection]);

  // Fetch Sports
  useEffect(() => {
    if (activeSection === "sports") {
      setLoadingSports(true);
      fetch(
        `https://newsapi.org/v2/top-headlines?country=us&category=sports&apiKey=${
          import.meta.env.VITE_NEWS_API_KEY
        }`
      )
        .then((res) => res.json())
        .then((data) => {
          setSportsArticles(data.articles || []);
          setLoadingSports(false);
        })
        .catch(() => setLoadingSports(false));
    }
  }, [activeSection]);

  // Fetch Health
  useEffect(() => {
    if (activeSection === "health") {
      setLoadingHealth(true);
      fetch(
        `https://newsapi.org/v2/top-headlines?country=us&category=health&apiKey=${
          import.meta.env.VITE_NEWS_API_KEY
        }`
      )
        .then((res) => res.json())
        .then((data) => {
          setHealthArticles(data.articles || []);
          setLoadingHealth(false);
        })
        .catch(() => setLoadingHealth(false));
    }
  }, [activeSection]);

  // Fetch Business
  useEffect(() => {
    if (activeSection === "business") {
      setLoadingBusiness(true);
      fetch(
        `https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=${
          import.meta.env.VITE_NEWS_API_KEY
        }`
      )
        .then((res) => res.json())
        .then((data) => {
          setBusinessArticles(data.articles || []);
          setLoadingBusiness(false);
        })
        .catch(() => setLoadingBusiness(false));
    }
  }, [activeSection]);

  // Fetch Science
  useEffect(() => {
    if (activeSection === "science") {
      setLoadingScience(true);
      fetch(
        `https://newsapi.org/v2/top-headlines?country=us&category=science&apiKey=${
          import.meta.env.VITE_NEWS_API_KEY
        }`
      )
        .then((res) => res.json())
        .then((data) => {
          setScienceArticles(data.articles || []);
          setLoadingScience(false);
        })
        .catch(() => setLoadingScience(false));
    }
  }, [activeSection]);

  // Fetch Entertainment (your API key)
  useEffect(() => {
    if (activeSection === "entertainment") {
      setLoadingEntertainment(true);
      fetch(
        "https://newsapi.org/v2/top-headlines?country=us&category=entertainment&apiKey=d3c125ec71b140cf897a88a1f1b2f622"
      )
        .then((res) => res.json())
        .then((data) => {
          setEntertainmentArticles(data.articles || []);
          setLoadingEntertainment(false);
        })
        .catch(() => setLoadingEntertainment(false));
    }
  }, [activeSection]);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "news", label: "News" },
    { id: "sports", label: "Sports" },
    { id: "weather", label: "Weather" },
    { id: "business", label: "Business" },
    { id: "entertainment", label: "Entertainment" },
    { id: "health", label: "Health" },
    { id: "science", label: "Science" },
  ];

  // Helper to render articles
  const renderArticles = (articles: any[], loading: boolean, category: string) => {
    if (loading) return <p>Loading {category} news...</p>;
    if (articles.length === 0) return <p>No {category} news available.</p>;
    return articles.map((article, i) => (
      <div
        key={i}
        style={{
          marginBottom: "10px",
          padding: "10px",
          borderBottom: "1px solid #ccc",
        }}
      >
        <h3>{article.title}</h3>
        <p>{article.description}</p>
        {article.urlToImage && (
          <img
            src={article.urlToImage}
            alt={category}
            style={{
              maxWidth: "90%",
              maxHeight: "500px",
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />
        )}
        <br />
        <a href={article.url} target="_blank" rel="noopener noreferrer">
          Read more →
        </a>
      </div>
    ));
  };

  return (
    <div className={`dashboard-container ${isDarkMode ? "dark-mode" : ""}`}>
      {/* Header */}
      <header className="dashboard-header">
        <h1>PulseHub ⚡</h1>
        <div className="header-controls">
          <button
            className="dark-mode-toggle"
            onClick={() => setIsDarkMode(!isDarkMode)}
          >
            {isDarkMode ? "🌙" : "☀️"}
            <span>{isDarkMode ? "Dark" : "Light"}</span>
          </button>
        </div>
      </header>

      {/* Navigation */}
      <div className="dashboard-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-button ${activeSection === item.id ? "active" : ""}`}
            onClick={() => setActiveSection(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <main className="dashboard-main">
        <div style={{ marginTop: "20px" }}>
          <h2>{activeSection.toUpperCase()}</h2>

          {/* Sections */}
          {activeSection === "news" && renderArticles(articles, loadingNews, "news")}
          {activeSection === "sports" && renderArticles(sportsArticles, loadingSports, "sports")}
          {activeSection === "health" && renderArticles(healthArticles, loadingHealth, "health")}
          {activeSection === "business" && renderArticles(businessArticles, loadingBusiness, "business")}
          {activeSection === "science" && renderArticles(scienceArticles, loadingScience, "science")}
          {activeSection === "entertainment" &&
            renderArticles(entertainmentArticles, loadingEntertainment, "entertainment")}

          {/* Weather Placeholder */}
          {activeSection === "weather" && <p>Weather updates coming soon 🌤️</p>}

          {/* Home & Discover */}
          {activeSection === "home" && <p>Welcome to PulseHub! 🚀</p>}
          {activeSection === "discover" && <p>Discover new trends 🔍</p>}
        </div>
      </main>

      {/* Footer */}
      <footer className="dashboard-footer">
        <button className="logout-button" onClick={handleLogout}>
          <span className="logout-icon">🚪</span>
          Logout
        </button>
      </footer>
    </div>
  );
};

export default Dashboard;
