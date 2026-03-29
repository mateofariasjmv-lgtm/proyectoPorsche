import "./app.css";
import { useEffect } from "react";

// 1. IMPORTACIÓN DE IMÁGENES LOCALES
import porsche1964 from "./assets/porsche 1964.JPEG";
import panamera from "./assets/PANAMERA.JPEG";
import spyder from "./assets/SPYDER.JPEG";
import taycan from "./assets/Taycan.JPEG";
import cayman from "./assets/Porsche 718 Cayman.JPEG";
import rojo from "./assets/rojo.JPEG";
import amarillo from "./assets/Amarillo.JPEG";
import verde from "./assets/verde.JPEG";


function App() {

  useEffect(() => {
    // CORRECCIÓN FONDO BLANCO: Forzamos el fondo oscuro al montar el componente
    document.body.style.background = "#000000";
    document.body.style.color = "white";

    // SCROLL SUAVE
    const btn = document.querySelector(".explore-btn");
    btn?.addEventListener("click", () => {
      document.querySelector("#Evolucion").scrollIntoView({
        behavior: "smooth"
      });
    });

    // NAV SCROLL
    const nav = document.querySelector("nav");
    const handleScroll = () => {
      if (window.scrollY > 50) {
        nav.style.background = "black";
      } else {
        nav.style.background = "rgba(0, 0, 0, 0.9)";
      }
    };
    window.addEventListener("scroll", handleScroll);

    // ANIMACIONES (Intersection Observer)
    const elements = document.querySelectorAll(".card, .model, .gallery-grid img");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    }, { threshold: 0.1 });

    elements.forEach(el => {
      el.style.opacity = "0";
      el.style.transform = "translateY(40px)";
      el.style.transition = "0.6s ease-out";
      observer.observe(el);
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAV */}
      <nav>
        <h1>PORSCHE</h1>
        <ul>
          <li><a href="#Hogar">Hogar</a></li>
          <li><a href="#Evolucion">911 Evolution</a></li>
          <li><a href="#Modelos">Modelos</a></li>
          <li><a href="#Galeria">Galeria</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <div className="hero" id="Hogar">
        <div>
          <h1>PORSCHE</h1>
          <p>Evolución del 911</p>
          <button className="explore-btn">Explorar</button>
        </div>
      </div>

      {/* INTRO */}
      <section className="intro">
        <h2>Acerca de Porsche</h2>
        <p>
          Fundada en 1931 por Ferdinand Porsche en Alemania, es una marca
          icónica de automóviles deportivos, SUVs y sedanes de lujo de alto rendimiento,
          propiedad del Grupo Volkswagen. Famosa por el legendario 911 (1964).
        </p>
      </section>

      {/* EVOLUCION */}
      <section className="evolution" id="Evolucion">
        <h2>Porsche 911 Evolution</h2>
        <div className="timeline">
          <div className="card">
            <img src={porsche1964} alt="Porsche 1964" />
            <div className="card-content">
              <h3>1964</h3>
              <p>Original 911</p>
            </div>
          </div>

          <div className="card">
            <img src={panamera} alt="Porsche Panamera" />
            <div className="card-content">
              <h3>Elegancia</h3>
              <p>Panamera Series</p>
            </div>
          </div>

          <div className="card">
            <img src={spyder} alt="Porsche Spyder" />
            <div className="card-content">
              <h3>Velocidad</h3>
              <p>718 Spyder</p>
            </div>
          </div>
        </div>
      </section>

      {/* MODELOS */}
      <section className="models" id="Modelos">
        <h2>Otros Modelos</h2>
        <div className="model-grid">
          <div className="model">
            <img src={taycan} alt="Porsche Taycan" />
            <div className="model-title">Taycan</div>
          </div>

          <div className="model">
            <img src={cayman} alt="Porsche Cayman" />
            <div className="model-title">Cayman</div>
          </div>
        </div>
      </section>

      {/* GALERIA */}
      <section className="gallery" id="Galeria">
        <h2>Galería</h2>
        <div className="gallery-grid">
          <img src={rojo} alt="Porsche Rojo" />
          <img src={amarillo} alt="Porsche Amarillo" />
          <img src={verde} alt="Porsche Verde" />
        </div>
      </section>

      <footer>
        <p>© 2026 Porsche Evolution Website - Mateo Javier</p>
      </footer>
    </>
  );
}

export default App;