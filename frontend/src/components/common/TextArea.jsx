import React from "react";
import "./TextArea.css";
const TextArea = ({ label, name, value, onChange, required, rows = 4, placeholder }) => {
  return (
    <div className="textarea-group">
      {label && <label htmlFor={name}>{label}{required && "*"}</label>}
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        rows={rows}
        placeholder={placeholder}
      />
    </div>
  );
};

export default TextArea;
