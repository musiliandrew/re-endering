import React from 'react';
import TitlePage from './TitlePage';
import StorySection from './StorySection';
import Epilogue from './Epilogue';

const StoryScroll = () => {
  return (
    <div className="story-scroll" style={styles.storyScroll}>
      <TitlePage />
      <StorySection
        chapter="I"
        title="The Land Remembers"
        content={
          <>
            <div className="map-illustration" style={styles.mapIllustration}>
              <div className="story-text" style={styles.storyText}>
                <p>
                  <span className="illuminated-letter">I</span>n the ancient
                  cartographies of this continent, long before colonial ink stained
                  the parchment of official records, the land itself held memory.
                  Each ridge, each waterway, each sacred site carried stories
                  passed down through countless generations.
                </p>
                <p>
                  Here, in what colonizers would later name New South Wales, lies
                  Dharawal Country—a place where the footsteps of ancestors still
                  echo through time, where the very earth bears witness to both
                  beauty and tragedy.
                </p>
              </div>
              <div className="ancient-map" style={styles.ancientMap}>
                <div className="compass-rose" style={styles.compassRose}>
                  ⊕
                </div>
                <div className="nsw-landmass" style={styles.nswLandmass}>
                  <div className="sacred-site" style={styles.sacredSite}>
                    <svg
                      viewBox="0 0 24 24"
                      fill="#f4f1e8"
                      width="30"
                      height="30"
                    >
                      <path d="M12.5 2C11.7 2 11 2.7 11 3.5S11.7 5 12.5 5 14 4.3 14 3.5 13.3 2 12.5 2M14.5 6C13.7 6 13 6.7 13 7.5S13.7 9 14.5 9 16 8.3 16 7.5 15.3 6 14.5 6M10.5 6C9.7 6 9 6.7 9 7.5S9.7 9 10.5 9 12 8.3 12 7.5 11.3 6 10.5 6M12.5 10C11.1 10 10 11.1 10 12.5C10 13.9 11.1 15 12.5 15S15 13.9 15 12.5C15 11.1 13.9 10 12.5 10" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="detail-box" style={styles.detailBox}>
              <h4>The Dharawal Massacre at Appin</h4>
              <ul className="detail-list" style={styles.detailList}>
                <li>
                  <strong>When the seasons turned:</strong> 17th day of April, in
                  the year 1816
                </li>
                <li>
                  <strong>Lives lost to violence:</strong> Approximately 16
                  Aboriginal souls
                </li>
                <li>
                  <strong>The colonial marking:</strong> Appin, New South Wales
                </li>
                <li>
                  <strong>The true name:</strong> Dharawal Country, eternal and
                  enduring
                </li>
              </ul>
            </div>
          </>
        }
      />
      <StorySection
        chapter="II"
        title="Ships and Shadows"
        content={
          <>
            <div className="ship-voyage" style={styles.shipVoyage}>
              <div className="ship-vessel" style={styles.shipVessel}>
                ⛵
              </div>
              <div className="wave-pattern" style={styles.wavePattern}></div>
            </div>
            <div className="story-text" style={styles.storyText}>
              <p>
                <span className="illuminated-letter">A</span>cross distant oceans
                came vessels bearing not just settlers, but systems of
                documentation that would attempt to erase Indigenous presence from
                the very maps they drew. The archives they created, the place names
                they imposed, the stories they chose to tell—all became tools of a
                particular kind of cartographic conquest.
              </p>
              <p>
                But why must we re-render these tales? The colonial chronicles
                speak through "The Killing Times," marking violence with red dots
                on digital maps, reducing sacred Country to mere coordinates,
                flattening the rich cultural context into abstract data points that
                float divorced from the living landscapes they claim to represent.
              </p>
              <p>
                Indigenous oral histories, the true names of places, the
                continuing relationship between Country and community—these remain
                largely absent from such mappings, creating dangerous gaps in our
                understanding of both past and present.
              </p>
            </div>
          </>
        }
      />
      <StorySection
        chapter="III"
        title="Country Holds Memory"
        content={
          <div className="memory-keeper" style={styles.memoryKeeper}>
            <div className="story-text" style={styles.storyText}>
              <p>
                <span className="illuminated-letter">L</span>ong before Governor
                Macquarie's orders sent soldiers into the Hawkesbury-Nepean
                region, Dharawal Country existed as a complete world—a landscape of
                law, ceremony, family, and deep ecological knowledge.
              </p>
              <p>
                The massacre that occurred in April 1816 was not an isolated
                incident but part of the broader frontier wars, where Indigenous
                camps became targets under colonial military strategy. Yet Country
                remembers not just the violence, but the thousands of years of
                care, knowledge, and connection that preceded it.
              </p>
              <p>
                This is why the work of re-rendering matters: it refuses to let
                violence be the only story, while simultaneously refusing to let
                violence be forgotten or minimized through sanitized colonial
                terminology.
              </p>
            </div>
            <div className="sacred-fire" style={styles.sacredFire}>
              <div className="fire-icon" style={styles.fireIcon}>
                🔥
              </div>
            </div>
          </div>
        }
      />
      <StorySection
        chapter="IV"
        title="The Truth of Numbers"
        content={
          <>
            <div className="story-text" style={styles.storyText}>
              <p>
                <span className="illuminated-letter">T</span>o speak of data as
                neutral is to perpetuate a dangerous fiction. Every dataset carries
                within it the worldview of its creators, the biases of its
                collection methods, the silences of its omissions.
              </p>
              <p>
                This re-rendering resists the reduction of violence to mere
                numbers. By centering Dharawal Country and weaving narrative
                context throughout, it responds directly to the limitations of
                projects like "The Killing Times" and calls for Indigenous-led data
                practices that honor both the complexity of historical trauma and
                the ongoing vitality of Indigenous knowledge systems.
              </p>
              <p>
                The red dots on colonial maps cannot capture the songs that still
                carry the names of places, the ceremonies that maintain connection
                to Country, or the ways that Indigenous communities continue to
                hold memory across generations of attempted erasure.
              </p>
            </div>
            <div
              className="detail-box"
              style={{ ...styles.detailBox, ...styles.detailBoxAlt }}
            >
              <h4>Toward Indigenous Cartographies</h4>
              <ul className="detail-list" style={styles.detailList}>
                <li>Honor Indigenous place names and their meanings</li>
                <li>Include oral histories alongside archival sources</li>
                <li>Recognize ongoing Indigenous presence and sovereignty</li>
                <li>Challenge colonial frameworks of data collection</li>
                <li>Support Indigenous-led research and storytelling</li>
              </ul>
            </div>
          </>
        }
      />
      <Epilogue />
    </div>
  );
};

const styles = {
  storyScroll: {
    background: 'linear-gradient(135deg, #f4f1e8 0%, #f0ead6 50%, #ede4d0 100%)',
    borderRadius: '20px',
    boxShadow:
      '0 20px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.5), inset 0 -1px 0 rgba(0,0,0,0.1)',
    position: 'relative',
    overflow: 'hidden',
  },
  mapIllustration: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: 'clamp(20px, 5vw, 40px)',
    margin: 'clamp(20px, 5vw, 40px) 0',
    alignItems: 'center',
  },
  storyText: {
    fontSize: 'clamp(1.1em, 2.5vw, 1.3em)',
    lineHeight: 1.7,
    color: '#3e2723',
    textAlign: 'left',
    columnCount: 'auto',
    columnGap: '20px',
    columnRule: '1px solid rgba(139, 69, 19, 0.2)',
  },
  ancientMap: {
    position: 'relative',
    background: 'radial-gradient(ellipse at center, #87ceeb 0%, #4682b4 100%)',
    borderRadius: '50px',
    padding: '40px',
    boxShadow:
      'inset 0 5px 20px rgba(0,0,0,0.2), 0 10px 30px rgba(0,0,0,0.3)',
    border: '5px solid #8b4513',
  },
  compassRose: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    width: '60px',
    height: '60px',
    background: 'radial-gradient(circle, #daa520 0%, #b8860b 100%)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.5em',
    color: '#654321',
    boxShadow: '0 3px 10px rgba(0,0,0,0.3)',
  },
  nswLandmass: {
    width: 'clamp(120px, 25vw, 200px)',
    height: 'clamp(140px, 30vw, 240px)',
    background:
      'linear-gradient(135deg, #228b22 0%, #32cd32 50%, #9acd32 100%)',
    borderRadius: '30px 70px 20px 40px',
    position: 'relative',
    margin: '0 auto',
    boxShadow: 'inset 0 3px 10px rgba(0,0,0,0.2)',
  },
  sacredSite: {
    position: 'absolute',
    top: '60%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '60px',
    height: '60px',
    background: 'radial-gradient(circle, #cd853f 0%, #8b4513 100%)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 3px 10px rgba(0,0,0,0.3)',
    animation: 'pulse 3s infinite',
  },
  detailBox: {
    background: 'linear-gradient(135deg, #daa520 0%, #b8860b 100%)',
    padding: 'clamp(15px, 4vw, 30px)',
    borderRadius: '15px',
    margin: 'clamp(15px, 4vw, 30px) 0',
    boxShadow:
      '0 10px 25px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.3)',
    border: '2px solid rgba(139, 69, 19, 0.3)',
  },
  detailBoxAlt: {
    background: 'linear-gradient(135deg, #cd853f 0%, #daa520 100%)',
  },
  detailList: {
    listStyle: 'none',
    fontSize: 'clamp(1em, 2.2vw, 1.2em)',
    lineHeight: 1.6,
  },
  shipVoyage: {
    textAlign: 'center',
    margin: '40px 0',
    padding: '40px',
    background: 'linear-gradient(180deg, #87ceeb 0%, #b0e0e6 100%)',
    borderRadius: '20px',
    position: 'relative',
    border: '3px solid rgba(139, 69, 19, 0.3)',
  },
  shipVessel: {
    fontSize: '8em',
    marginBottom: '20px',
    filter: 'sepia(50%) hue-rotate(20deg)',
    animation: 'float 4s ease-in-out infinite',
  },
  wavePattern: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '30px',
    background:
      'radial-gradient(ellipse 100px 20px at 0px 15px, transparent 40%, rgba(70, 130, 180, 0.3) 41%, rgba(70, 130, 180, 0.3) 59%, transparent 60%), radial-gradient(ellipse 100px 20px at 50px 15px, transparent 40%, rgba(70, 130, 180, 0.2) 41%, rgba(70, 130, 180, 0.2) 59%, transparent 60%)',
    animation: 'waves 3s linear infinite',
  },
  memoryKeeper: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: 'clamp(20px, 5vw, 40px)',
    background:
      'linear-gradient(135deg, rgba(139, 69, 19, 0.1) 0%, rgba(160, 82, 45, 0.1) 100%)',
    padding: 'clamp(20px, 5vw, 40px)',
    borderRadius: '20px',
    margin: 'clamp(20px, 5vw, 40px) 0',
    border: '2px solid rgba(139, 69, 19, 0.2)',
  },
  sacredFire: {
    position: 'relative',
    background:
      'radial-gradient(ellipse at bottom, #cd853f 0%, rgba(205, 133, 63, 0.3) 100%)',
    borderRadius: '50%',
    width: '150px',
    height: '150px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 30px rgba(205, 133, 63, 0.5)',
  },
  fireIcon: {
    fontSize: '4em',
    animation: 'flicker 2s ease-in-out infinite alternate',
  },
};

export default StoryScroll;