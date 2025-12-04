import React from "react";
import "./DatePicker.css"; // Opsiyonel: özel stil varsa buraya

const DatePicker = ({ label, name, value, onChange, required }) => {
  return (
    <div className="input-group">
      {label && <label htmlFor={name}>{label}{required && "*"}</label>}
      <input
        type="date"
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  );
};

export default DatePicker;
