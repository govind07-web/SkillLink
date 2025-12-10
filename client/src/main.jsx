import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import './index.css';
import "./assets/css/style.css";
import "./assets/css/swiper-bundle.min.css";
import "./assets/js/swiper-bundle.min.js";
// import "./assets/js/script.js";
import "./assets/css/font-Awesome.css";
import "./assets/js/font-Awesome.js";
import 'aos/dist/aos.css';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
