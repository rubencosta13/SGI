import React from "react";
import PropTypes from "prop-types";
import laredouteLogo from "/logo.svg";

const LogoDisplay = ({ width = 104, height = 104 }) => {
  return (
    <div className="flex flex-shrink-0 items-center px-4">
      <img src={laredouteLogo} alt="Logo" width={width} height={height} />
    </div>
  );
};

LogoDisplay.propTypes = {
  width: PropTypes.number,
  height: PropTypes.number,
};

export default LogoDisplay;
