import React from 'react';

/**
 * StartButton
 * Vintage beige/off-white translucent uppercase button positioned directly
 * inside the center of the central spider web.
 */
function StartButton({ onClick, disabled, isExiting }) {
  return (
    <button
      type="button"
      className={`vintage-start-btn${isExiting ? ' is-exiting' : ''}`}
      onClick={onClick}
      disabled={disabled || isExiting}
      aria-label="Start portfolio experience"
    >
      <span className="vintage-start-btn__label">START</span>
    </button>
  );
}

export default StartButton;
