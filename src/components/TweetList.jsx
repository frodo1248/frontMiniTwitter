import React, { useEffect, useState } from 'react';
import { getAllTweets, getUserTweets } from '../services/api';
import TweetItem from './TweetItem';
import './TweetList.css';

const TweetList = ({ selectedUserName, usersLoaded }) => {
  const [tweets, setTweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [displayedCount, setDisplayedCount] = useState(10);
  const [isUserView, setIsUserView] = useState(false);

  useEffect(() => {
    // Esperar a que los usuarios se carguen primero para evitar peticiones simultáneas
    if (!usersLoaded) return;
    
    let isMounted = true;
    
    const fetchTweets = async () => {
      try {
        setLoading(true);
        setError(null);

        // Pequeño delay para evitar race condition
        await new Promise(resolve => setTimeout(resolve, 200));

        if (selectedUserName) {
          // Vista de tweets de usuario específico (GET /tweets/usuario/{userName})
          setIsUserView(true);
          const data = await getUserTweets(selectedUserName);
          
          if (isMounted) {
            const tweetList = Array.isArray(data) ? data : [];
            // Ordenar por fecha de más nuevo a más viejo
            const sortedTweets = tweetList.sort((a, b) => {
              const dateA = new Date(a.fecha || a.fechaCreacion || a.createdAt || 0);
              const dateB = new Date(b.fecha || b.fechaCreacion || b.createdAt || 0);
              return dateB - dateA; // Descendente (más nuevo primero)
            });
            setTweets(sortedTweets);
            setDisplayedCount(15); // Mostrar primeros 15
          }
        } else {
          // Vista de todos los tweets (GET /tweets)
          setIsUserView(false);
          const data = await getAllTweets();
          
          if (isMounted) {
            // Filtrar solo tweets normales (no retweets) según requerimiento
            const tweetList = Array.isArray(data) ? data.filter(t => !t.esRetweet) : [];
            // Ordenar por fecha de más nuevo a más viejo
            const sortedTweets = tweetList.sort((a, b) => {
              const dateA = new Date(a.fecha || a.fechaCreacion || a.createdAt || 0);
              const dateB = new Date(b.fecha || b.fechaCreacion || b.createdAt || 0);
              return dateB - dateA; // Descendente (más nuevo primero)
            });
            setTweets(sortedTweets);
            setDisplayedCount(10); // Mostrar primeros 10
          }
        }
      } catch (err) {
        if (isMounted) {
          console.error('Error cargando tweets:', err);
          setError(err.message);
          // Reintentar después de 2 segundos
          setTimeout(() => {
            if (isMounted) {
              fetchTweets();
            }
          }, 2000);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchTweets();
    
    return () => {
      isMounted = false;
    };
  }, [selectedUserName, usersLoaded]);

  // Reiniciar contador cuando cambia el usuario seleccionado
  useEffect(() => {
    setDisplayedCount(selectedUserName ? 15 : 10);
  }, [selectedUserName]);

  const handlePrevPage = () => {
    const decrement = isUserView ? 15 : 10;
    if (displayedCount > decrement) {
      setDisplayedCount(displayedCount - decrement);
      window.scrollTo(0, 0);
    }
  };

  const handleNextPage = () => {
    const increment = isUserView ? 15 : 10;
    if (displayedCount < tweets.length) {
      setDisplayedCount(displayedCount + increment);
      window.scrollTo(0, 0);
    }
  };

  const handleLoadMore = () => {
    setDisplayedCount(displayedCount + 15);
  };

  if (loading) {
    return <div className="tweet-list loading">Cargando tweets...</div>;
  }

  if (error) {
    return <div className="tweet-list error">Error: {error}</div>;
  }

  const itemsPerPage = isUserView ? 15 : 10;
  const startIndex = isUserView ? 0 : displayedCount - itemsPerPage;
  const endIndex = displayedCount;
  const visibleTweets = tweets.slice(startIndex, endIndex);
  const hasMore = endIndex < tweets.length;
  const hasPrev = displayedCount > itemsPerPage;
  const currentPage = Math.ceil(displayedCount / itemsPerPage);

  return (
    <div className="tweet-list">
      <h2>{selectedUserName ? `Tweets de @${selectedUserName}` : 'Todos los Tweets'}</h2>
      
      <div className="tweets-container">
        {tweets.length === 0 ? (
          <p className="no-tweets">No hay tweets para mostrar</p>
        ) : (
          visibleTweets.map((tweet, index) => (
            <TweetItem key={tweet.id || index} tweet={tweet} />
          ))
        )}
      </div>

      {/* Paginación para vista de home */}
      {!isUserView && tweets.length > 0 && (
        <div className="pagination">
          <button 
            onClick={handlePrevPage} 
            disabled={!hasPrev}
            className="pagination-btn"
          >
            ← Anterior
          </button>
          <span className="page-info">Página {currentPage}</span>
          <button 
            onClick={handleNextPage} 
            disabled={!hasMore}
            className="pagination-btn"
          >
            Siguiente →
          </button>
        </div>
      )}

      {/* Botón "Mostrar más" para vista de usuario */}
      {isUserView && tweets.length > 0 && (
        <div className="load-more-container">
          <button 
            onClick={handleLoadMore} 
            disabled={!hasMore}
            className="load-more-btn"
          >
            {hasMore ? 'Mostrar más' : 'No hay más...'}
          </button>
        </div>
      )}
    </div>
  );
};

export default TweetList;
