import React from "react";
import PropTypes from "prop-types";
import "./ImageUpload.css";
import { getLocalizedText } from "../../services/LocalizationService";
const ImageUpload = ({ onChange }) => {
  return (
    <div className="photo-upload">
      <label htmlFor="photo-input">
        <div className="photo-placeholder">📷<br />{getLocalizedText("add_photo")}</div>
      </label>
      <input
        id="photo-input"
        name="photo"
        type="file"
        accept="image/*"
        onChange={onChange}
        hidden
      />
    </div>
  );
};

ImageUpload.propTypes = {
  onChange: PropTypes.func.isRequired,
};

export default ImageUpload;
