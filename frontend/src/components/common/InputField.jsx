import React from 'react';
import PropTypes from 'prop-types';
import './InputField.css'; // styling ayrıysa bu dosyayı da açacağız

const InputField = ({ label, name, value, onChange, type = "text", required = false, placeholder = "" }) => {
  return (
    <div className="input-field">
      <label htmlFor={name} className="input-label">
        {label}{required && <span className="required">*</span>}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="input-box"
      />
    </div>
  );
};

InputField.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  value: PropTypes.any.isRequired,
  onChange: PropTypes.func.isRequired,
  type: PropTypes.string,
  required: PropTypes.bool,
  placeholder: PropTypes.string
};

export default InputField;
