// src/components/common/SelectField.jsx
import React from "react";
import "./select-field.css";

const SelectField = ({ name, label, value, onChange, options = [], required = false }) => {
  return (
    <div className="input-group">
      <label htmlFor={name}>
        {label} {required && "*"}
      </label>
      <select name={name} value={value} onChange={onChange} required={required}>
        <option value="">-- Seçiniz --</option>
        {options.map((opt, i) => {
          const optionValue = typeof opt === "object" ? opt.value : opt;
          const optionLabel = typeof opt === "object" ? opt.label : opt;
          return (
            <option key={optionValue || i} value={optionValue}>
              {optionLabel}
            </option>
          );
        })}
      </select>
    </div>
  );
};

export default SelectField;
