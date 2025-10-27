import React from "react";
import PropTypes from "prop-types";

const Banner = ({ children }) => {
  return (
    <div className="flex justify-center bg-[#E8ECFF] px-4 py-2 lg:py-3">
      {children}
    </div>
  );
};

Banner.propTypes = {
  children: PropTypes.element,
};

export default Banner;
