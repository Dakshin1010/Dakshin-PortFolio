import React from 'react';

/**
 * SpiderWebDecorations
 * Renders the 4 symmetrical Gothic corner spider webs (derived from corner-web.png)
 * and the large detailed central spider web (derived from center-web.png) with its
 * children slot positioned directly INSIDE the middle of the web.
 */
function SpiderWebDecorations({ centerWebRef, cornersRef, children }) {
  return (
    <>
      {/* Four symmetrical corner spider-web decorations */}
      <div
        ref={cornersRef}
        className="corner-webs-layer"
        aria-hidden="true"
      >
        <div className="corner-web corner-web--top-left">
          <img
            src="/images/corner-web.png"
            alt=""
            className="corner-web__img"
            draggable="false"
          />
        </div>

        <div className="corner-web corner-web--top-right">
          <img
            src="/images/corner-web.png"
            alt=""
            className="corner-web__img"
            draggable="false"
          />
        </div>

        <div className="corner-web corner-web--bottom-left">
          <img
            src="/images/corner-web.png"
            alt=""
            className="corner-web__img"
            draggable="false"
          />
        </div>

        <div className="corner-web corner-web--bottom-right">
          <img
            src="/images/corner-web.png"
            alt=""
            className="corner-web__img"
            draggable="false"
          />
        </div>
      </div>

      {/* Large detailed central spider web with START button strictly INSIDE it */}
      <div ref={centerWebRef} className="center-web-stage">
        <div className="center-web-sway">
          <img
            src="/images/center-web.png"
            alt=""
            className="center-web__img"
            aria-hidden="true"
            draggable="false"
          />
          <img
            src="/images/center-web.png"
            alt=""
            className="center-web__shimmer"
            aria-hidden="true"
            draggable="false"
          />
        </div>

        {/* Positioned at the exact hub inside the central web */}
        <div className="center-web-core">{children}</div>
      </div>
    </>
  );
}

export default SpiderWebDecorations;
