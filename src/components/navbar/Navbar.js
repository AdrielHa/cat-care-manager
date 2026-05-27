import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCat, FaRegTimesCircle } from 'react-icons/fa';
import { HiOutlineMenuAlt4 } from 'react-icons/hi';

import LoginModal from '../loginmodal/LoginModal';

import './Navbar.css';

const Navbar = () => {
  const [click, setClick] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Abre y cierra menú hamburguesa
  const handleClick = () => setClick(!click);

  // Abre modal de login
  const handleOpenModal = () => setIsModalOpen(true);

  // Cierra modal
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <div className='navbar'>
      <div className='container'>

        {/* Logo */}
        <h1>
          <span>
            <FaCat /> Cat CareManager
          </span>
        </h1>

        {/* Menú */}
        <ul className={click ? 'nav-menu active' : 'nav-menu'}>

          <li>
            <Link to="/">Inicio</Link>
          </li>

          <li>
            <Link to="/search">Buscar</Link>
          </li>

          <li>
            <Link to="/about">Acerca</Link>
          </li>

          <li>
            <Link to="/contact">Contacto</Link>
          </li>

        </ul>

        {/* Botón login */}
        <button onClick={handleOpenModal} className='btn'>
          Iniciar Sesión
        </button>

        {/* Menú móvil */}
        <div className='hamburger' onClick={handleClick}>
          {
            click
              ? <FaRegTimesCircle className='icon' />
              : <HiOutlineMenuAlt4 className='icon' />
          }
        </div>

      </div>

      {/* Modal de login */}
      <LoginModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default Navbar;