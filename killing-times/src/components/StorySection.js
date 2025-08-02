import React from 'react';

const StorySection = ({ chapter, title, content }) => {
  return (
    <div className="story-section" style={styles.storySection}>
      <div className="chapter-marker" style={styles.chapterMarker}>
        {chapter}
      </div>
      <h2 className="section-title" style={styles.sectionTitle}>
        {title}
      </h2>
      {content}
    </div>
  );
};

const styles = {
  storySection: {
    padding: '60px',
    position: 'relative',
    marginBottom: '40px',
    borderBottom: '2px solid rgba(139, 69, 19, 0.2)',
  },
  chapterMarker: {
    position: 'absolute',
    left: '-20px',
    width: '60px',
    height: '60px',
    background: 'radial-gradient(circle, #8b4513 0%, #654321 100%)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#f4f1e8',
    fontSize: '1.5em',
    fontWeight: 'bold',
    boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
    zIndex: 10,
  },
  sectionTitle: {
    fontFamily: 'Cinzel, serif',
    fontSize: '2.5em',
    color: '#654321',
    textAlign: 'center',
    marginBottom: '40px',
    position: 'relative',
    textShadow: '1px 1px 2px rgba(0,0,0,0.1)',
  },
};

export default StorySection;