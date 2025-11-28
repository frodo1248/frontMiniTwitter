import React, { useState } from 'react';
import { createTweet } from '../services/api';
import './CreateTweetForm.css';

const CreateTweetForm = () => {
  const [userName, setUserName] = useState('');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validaciones
    if (!userName.trim()) {
      setMessage({ type: 'error', text: 'Por favor ingresa tu UserName' });
      return;
    }

    if (!text.trim()) {
      setMessage({ type: 'error', text: 'Por favor ingresa el texto del tweet' });
      return;
    }

    if (text.length > 280) {
      setMessage({ type: 'error', text: 'El tweet no puede superar los 280 caracteres' });
      return;
    }

    if (text.length < 1) {
      setMessage({ type: 'error', text: 'El tweet debe tener al menos 1 caracter' });
      return;
    }

    try {
      setLoading(true);
      setMessage({ type: '', text: '' });
      
      await createTweet(userName, text);
      
      setMessage({ type: 'success', text: '¡Tweet creado exitosamente!' });
      setUserName('');
      setText('');
      
      // Limpiar mensaje después de 3 segundos
      setTimeout(() => {
        setMessage({ type: '', text: '' });
      }, 3000);
    } catch (error) {
      setMessage({ type: 'error', text: `Error al crear el tweet: ${error.message}` });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-tweet-form">
      <h2>Crear Nuevo Tweet</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="userName">UserName:</label>
          <input
            type="text"
            id="userName"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Ingresa tu userName (ej: juanperez)"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="text">Texto del Tweet:</label>
          <textarea
            id="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="¿Qué está pasando?"
            rows="4"
            disabled={loading}
            maxLength="280"
          />
          <div className="char-count">
            {text.length}/280
          </div>
        </div>

        {message.text && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}

        <button 
          type="submit" 
          className="submit-btn"
          disabled={loading}
        >
          {loading ? 'Creando...' : 'Crear Tweet'}
        </button>
      </form>
    </div>
  );
};

export default CreateTweetForm;
