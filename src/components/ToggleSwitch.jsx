import React from 'react';

const ToggleSwitch = ({ type, checked, onChange }) => {
  const iconClass = type === 'veg' ? 'veg-icon' : 'non-veg-icon';

  return (
    <label className="toggle-switch-wrapper">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="toggle-slider">
        <span className={`toggle-icon ${iconClass}`}></span>
      </span>
    </label>
  );
};

export default ToggleSwitch;
