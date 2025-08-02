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
    padding: '40px 20px',
  },
};

export default AtlasContainer;