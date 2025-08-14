// src/components/Footer.jsx
import React from "react";
import "./Footer.css";

export const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Tienda de Cámaras de Seguridad</p>
      <p>📍 Dirección: Calle 123, Cúcuta - Colombia</p>
      <p>📞 Tel: +57 300 123 4567 | ✉ contacto@tienda.com</p>

      {/* Botón de WhatsApp */}
      <a
        href="https://wa.me/573001234567?text=Hola%20quiero%20más%20información"
        className="whatsapp-button"
        target="_blank"
        rel="noopener noreferrer"
      >
        💬 Chatea por WhatsApp
      </a>
    </footer>
  );
};

