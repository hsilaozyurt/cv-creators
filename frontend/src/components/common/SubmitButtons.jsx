import React from "react";
import PropTypes from "prop-types";
import "./SubmitButtons.css";

const SubmitButtons = ({ onSave, onNext }) => {
  return (
    <div className="button-group">
      <button type="submit" className="submit-btn green" onClick={onSave}>
        Kaydet
      </button>
      <button type="button" className="submit-btn blue" onClick={onNext}>
        Sonraki
      </button>
    </div>
  );
};

SubmitButtons.propTypes = {
  onSave: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
};

export default SubmitButtons;
