import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./toastStyles.css";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

import { Routes, Route } from "react-router-dom";
import Home from "./components/Main/Main";
import About from "./pages/AboutPage";
import Skills from "./pages/SkillsPage";
import Projects from "./pages/ProjectsPage";
import Contacts from "./pages/ContactsPage";
import ReviewPage from "./pages/ReviewPage";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import ScrollPadding from "./components/ScrollPadding/ScrollPadding";
import Snowfall from "./components/Snowfall/Snowfall";

function App() {
  return (
    <div className="app">
      <ScrollPadding />      
      <Header />

      <main className="page">
        <Snowfall />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />        
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path ="/reviews" element={<ReviewPage />} />
        </Routes>
      </main>

      <Footer />

      <ToastContainer position="bottom-right" autoClose={3000} theme="light" />
    </div>
  );
}

export default App;


