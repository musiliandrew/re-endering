import React from 'react';

const TitlePage = () => {
  return (
    <div className="title-page" style={styles.titlePage}>
      <h1 style={styles.h1}>Re-rendering The Killing Times</h1>
      <div className="subtitle" style={styles.subtitle}>
        A Cartographic Tale of Memory & Truth
      </div>
      <p style={styles.quote}>
        "Centering Indigenous place names and cultural context"
      </p>
    </div>
  );
};

const styles = {
  titlePage: {
    padding: '80px 60px',
    textAlign: 'center',
    background:
      'linear-gradient(135deg, rgba(139, 69, 19, 0.1) 0%, rgba(205, 133, 63, 0.1) 100%)',
    position: 'relative',
    borderBottom: '5px double rgba(139, 69, 19, 0.3)',
  },
  h1: {
    fontFamily: 'UnifrakturMaguntia, cursive',
    fontSize: '4em',
    color: '#654321',
    marginBottom: '20px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
    lineHeight: 1.2,
  },
  subtitle: {
    fontFamily: 'Cinzel, serif',
    fontSize: '1.8em',
    color: '#8b4513',
    fontStyle: 'italic',
    marginBottom: '40px',
    position: 'relative',
  },
  quote: {
    fontSize: '1.2em',
    color: '#8b4513',
    marginTop: '40px',
    fontStyle: 'italic',
  },
};

export default TitlePage;