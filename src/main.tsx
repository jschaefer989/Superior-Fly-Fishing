import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import "./index.css";
import { HeaderContactInfo } from "./Header/HeaderContactInfo";
import { FooterContactInfo } from "./Footer/FooterContactInfo";
import { FooterLinks } from "./Footer/FooterLinks";
import Tabstrip from "./Header/Tabstrip";
import About from "./Pages/About";
import RiverInfo from "./Pages/RiverInfo";
import ContactUs from "./Pages/ContactUs";
import GuideServices from "./Pages/GuideServices";
import News from "./Pages/News";
import { Links } from "./Pages/Links";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element #root not found");
}

const Header = () => {
  return (
    <header className="site-header">
      <HeaderContactInfo />
      <Tabstrip />
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="footer">
      <FooterContactInfo />
      <FooterLinks />
    </footer>
  );
};

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <div className="site">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path={`/${Links.Home}`} element={<Home />} />
          <Route path={`/${Links.About}`} element={<About />} />
          <Route path={`/${Links.WaterInfo}`} element={<RiverInfo />} />
          <Route path={`/${Links.News}`} element={<News />} />
          <Route path={`/${Links.GuideServices}`} element={<GuideServices />} />
          <Route path={`/${Links.ContactUs}`} element={<ContactUs />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  </React.StrictMode>,
);
