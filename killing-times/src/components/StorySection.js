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
    padding: 'clamp(20px, 6vw, 60px)',
    position: 'relative',
    marginBottom: 'clamp(20px, 5vw, 40px)',
    borderBottom: '2px solid rgba(139, 69, 19, 0.2)',
  },
  chapterMarker: {
    position: 'absolute',
    left: 'clamp(-15px, -2vw, -20px)',
    width: 'clamp(40px, 8vw, 60px)',
    height: 'clamp(40px, 8vw, 60px)',
    background: 'radial-gradient(circle, #8b4513 0%, #654321 100%)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#f4f1e8',
    fontSize: 'clamp(1em, 2.5vw, 1.5em)',
    fontWeight: 'bold',
    boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
    zIndex: 10,
  },
  sectionTitle: {
    fontFamily: 'Georgia, serif',
    fontSize: 'clamp(1.8em, 4vw, 2.5em)',
    color: '#654321',
    textAlign: 'center',
    marginBottom: 'clamp(20px, 5vw, 40px)',
    position: 'relative',
    textShadow: '1px 1px 2px rgba(0,0,0,0.1)',
    fontWeight: 'bold',
  },
};

export default StorySection;