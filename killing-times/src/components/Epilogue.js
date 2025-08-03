import React from 'react';

const Epilogue = () => {
  return (
    <div className="epilogue" style={styles.epilogue}>
      <h3 style={styles.h3}>A Living Atlas</h3>
      <p style={styles.text}>
        This re-rendering is not an ending but a beginning—an invitation to see
        mapping not as a neutral act of documentation, but as a powerful tool for
        either perpetuating harm or fostering understanding. May it serve as one
        thread in the larger tapestry of decolonizing knowledge and honoring the
        enduring presence of Indigenous peoples on their Country.
      </p>
      <div className="signature" style={styles.signature}>
        ✦ Rendered with respect for Country and Community ✦<br />
        <em>Data source: The Killing Times - The Guardian (2019)</em>
      </div>
    </div>
  );
};

const styles = {
  epilogue: {
    textAlign: 'center',
    padding: 'clamp(30px, 6vw, 60px)',
    background:
      'linear-gradient(135deg, rgba(218, 165, 32, 0.1) 0%, rgba(184, 134, 11, 0.1) 100%)',
    borderTop: '3px double rgba(139, 69, 19, 0.3)',
  },
  h3: {
    fontFamily: 'Georgia, serif',
    fontSize: 'clamp(1.5em, 3.5vw, 2em)',
    fontWeight: 'bold',
    color: '#654321',
    marginBottom: 'clamp(20px, 4vw, 30px)',
  },
  text: {
    fontSize: 'clamp(1em, 2.5vw, 1.2em)',
    lineHeight: 1.7,
    color: '#3e2723',
    maxWidth: '800px',
    margin: '0 auto',
    padding: '0 15px',
  },
  signature: {
    fontFamily: 'Georgia, serif',
    fontSize: 'clamp(1em, 2.2vw, 1.2em)',
    color: '#8b4513',
    marginTop: 'clamp(20px, 5vw, 40px)',
    fontStyle: 'italic',
  },
};

export default Epilogue;