import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/navbar/Navbar';
import Hero from './components/hero/Hero';
import Best from './components/best/Best';
import Featured from './components/featured/Featured';
import Footer from './components/footer/Footer';
import BlankPage from './components/pages/BlankPage';

import gatoImage from './assets/gatos/celeste.png';

const SearchPage = () => {
  return (
    <div style={{ padding: '50px 8%', textAlign: 'center' }}>
      <h1>Búsqueda de Mascotas</h1>
      <p>Busca razas, consejos de salud y registros veterinarios.</p>

      <input
        type="text"
        placeholder="Buscar raza o paciente..."
        style={{
          marginTop: '25px',
          padding: '14px',
          width: '100%',
          maxWidth: '500px',
          borderRadius: '12px',
          border: '1px solid #ccc',
          fontSize: '16px'
        }}
      />
    </div>
  );
};

const AboutPage = () => {
  return (
    <div style={{ padding: '50px 8%', background: '#f5f7fb', minHeight: '80vh' }}>
      <div
        style={{
          background: 'white',
          borderRadius: '24px',
          padding: '40px',
          display: 'flex',
          alignItems: 'center',
          gap: '40px',
          boxShadow: '0 15px 35px rgba(0,0,0,0.08)',
          flexWrap: 'wrap'
        }}
      >
        <img
          src={gatoImage}
          alt="Gata Celeste"
          style={{
            width: '260px',
            height: '260px',
            objectFit: 'cover',
            borderRadius: '24px'
          }}
        />

        <div style={{ maxWidth: '700px' }}>
          <h1>Acerca de Cat CareManager</h1>

          <p style={{ lineHeight: '1.7', color: '#555', fontSize: '17px' }}>
            Cat CareManager es una plataforma pensada para ayudar a dueños de gatos
            y clínicas veterinarias a organizar información importante sobre sus mascotas,
            como vacunación, desparasitación, alimentación, peso, edad y observaciones médicas.
          </p>

          <p style={{ lineHeight: '1.7', color: '#555', fontSize: '17px' }}>
            En este ejemplo se muestra el expediente de Celeste, una paciente gatuna de
            4 meses con buen estado de salud. La idea del sistema es que cada mascota pueda
            tener su propio panel con datos claros, ordenados y fáciles de consultar.
          </p>
        </div>
      </div>
    </div>
  );
};

const ContactPage = () => {
  return (
    <div style={{ padding: '50px 8%', textAlign: 'center' }}>
      <h1>Contacto</h1>
      <p>Email: contacto@catcaremanager.com</p>
      <p>Teléfono: +52 555 555 5555</p>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Best />
              <Featured />
              <Footer />
            </>
          }
        />

        <Route path="/blank" element={<BlankPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Router>
  );
}

export default App;