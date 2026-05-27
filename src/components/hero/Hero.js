import React, { useState } from 'react';
import { AiOutlineSearch } from 'react-icons/ai';
import { useNavigate } from 'react-router-dom';

import './Hero.css';

const Hero = () => {
  const [searchText, setSearchText] = useState('');
  const [option, setOption] = useState('adopt');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();

    if (searchText.trim() === '') {
      setMessage('Escribe una raza, nombre de gato o consejo de salud para buscar.');
      return;
    }

    setMessage(`Buscando "${searchText}" en modo ${option === 'adopt' ? 'adopción' : 'cuidado temporal'}...`);

    setTimeout(() => {
      navigate(`/search?query=${encodeURIComponent(searchText)}&option=${option}`);
    }, 700);
  };

  return (
    <div className='hero'>
      <div className='content'>
        <h1>Cuida a tu gato</h1>
        <p className='search-text'>Asegúrese de que estén felices y saludables.</p>

        <form className='search' onSubmit={handleSubmit}>
          <div>
            <input
              type='text'
              placeholder='Busca razas, vacunas o consejos de salud...'
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>

          <div className='radio'>
            <input
              type='radio'
              id='adopt'
              name='option'
              value='adopt'
              checked={option === 'adopt'}
              onChange={(e) => setOption(e.target.value)}
            />
            <label htmlFor='adopt'>Adoptar</label>

            <input
              type='radio'
              id='foster'
              name='option'
              value='foster'
              checked={option === 'foster'}
              onChange={(e) => setOption(e.target.value)}
            />
            <label htmlFor='foster'>Cuidar</label>

            <button type='submit'>
              <AiOutlineSearch className='icon' />
            </button>
          </div>
        </form>

        {message && <p className='hero-message'>{message}</p>}
      </div>
    </div>
  );
};

export default Hero;