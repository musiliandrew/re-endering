import React from 'react';
import StoryScroll from './StoryScroll';

const AtlasContainer = () => {
  return (
    <div className="atlas-container" style={styles.atlasContainer}>
      <StoryScroll />
    </div>
  );
};

const styles = {
  atlasContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    position: 'relative',
    zIndex: 2,
    padding: 'clamp(15px, 4vw, 40px) clamp(10px, 3vw, 20px)',
    width: '100%',
  },
};

export default AtlasContainer;