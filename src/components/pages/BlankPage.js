import React from 'react';
import gatoImage from '../../assets/gatos/celeste.png';
import './BlankPage.css';

const BlankPage = () => {
  return (
    <div className="dashboard">
      <section className="dashboard-hero">
        <div>
          <p className="welcome">Bienvenida, Laura</p>
          <h1>Panel veterinario de Celeste</h1>
          <p>
            Consulta la información médica, vacunas, alimentación y próximas recomendaciones
            de tu paciente felina.
          </p>
        </div>

        <img src={gatoImage} alt="Gata Celeste" className="cat-photo" />
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <span>Edad</span>
          <h2>4 meses</h2>
        </div>

        <div className="stat-card">
          <span>Peso</span>
          <h2>2.5 kg</h2>
        </div>

        <div className="stat-card">
          <span>Salud general</span>
          <h2>Excelente</h2>
        </div>

        <div className="stat-card">
          <span>Próxima revisión</span>
          <h2>15 días</h2>
        </div>
      </section>

      <section className="info-grid">
        <div className="info-card">
          <h3>Vacunación</h3>
          <p>
            Triple Felina aplicada el 01/03/2024. Rabia aplicada el 15/03/2024.
          </p>
        </div>

        <div className="info-card">
          <h3>Desparasitación</h3>
          <p>
            Interna con Milbemax y externa con pipeta Frontline, ambas aplicadas el 20/03/2024.
          </p>
        </div>

        <div className="info-card">
          <h3>Alimentación</h3>
          <p>
            Royal Canin Kitten, 50-70 gramos al día divididos en 3 comidas.
          </p>
        </div>

        <div className="info-card">
          <h3>Observaciones</h3>
          <p>
            Celeste se muestra activa, curiosa y con comportamiento adecuado para su edad.
          </p>
        </div>
      </section>
    </div>
  );
};

export default BlankPage;