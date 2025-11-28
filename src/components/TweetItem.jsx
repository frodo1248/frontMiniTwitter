import React from 'react';
import './TweetItem.css';

const TweetItem = ({ tweet }) => {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleString('es-AR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Extraer fecha del tweet (puede venir como fechaCreacion, createdAt, fecha, etc.)
  const tweetDate = tweet.fechaCreacion || tweet.createdAt || tweet.fecha || tweet.timestamp;

  // Si es un retweet según formato del backend
  if (tweet.esRetweet) {
    return (
      <div className="tweet-item retweet">
        <div className="retweet-info">
          <span className="retweet-icon">🔄</span>
          <span className="retweet-by">@{tweet.autor} retuiteó</span>
          {tweetDate && <span className="retweet-date">{formatDate(tweetDate)}</span>}
        </div>
        <div className="original-tweet">
          <div className="tweet-header">
            <span className="tweet-username">@{tweet.autorOriginal}</span>
          </div>
          <p className="tweet-text">{tweet.texto}</p>
        </div>
      </div>
    );
  }

  // Tweet normal
  return (
    <div className="tweet-item">
      <div className="tweet-header">
        <span className="tweet-username">@{tweet.autor}</span>
        {tweetDate && <span className="tweet-date">{formatDate(tweetDate)}</span>}
      </div>
      <p className="tweet-text">{tweet.texto}</p>
    </div>
  );
};

export default TweetItem;
