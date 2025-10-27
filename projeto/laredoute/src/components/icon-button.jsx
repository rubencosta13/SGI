import React from "react";
import PropTypes from "prop-types";
import clsx from "clsx";

const IconButton = ({
  icon: Icon,
  label,
  className = "",
  labelClassName = "",
  iconClassName = "",
  width = 32,
  height = 32,
}) => {
  return (
    <div
      className={`flex flex-row items-center gap-2 p-2 pl-2 rounded-full cursor-pointer hover:bg-gray-200 transition ${className}`}
    >
      {Icon && (
        <Icon
          className={clsx(iconClassName, `text-gray-800`)}
          width={width}
          height={height}
        />
      )}
      {label && (
        <span
          className={`hidden lg:inline text-base whitespace-nowrap ${labelClassName}`}
        >
          {label}
        </span>
      )}
    </div>
  );
};

IconButton.propTypes = {
  icon: PropTypes.elementType, // corrected: lucide-react icons are component types, not elements
  label: PropTypes.string,
  height: PropTypes.number,
  width: PropTypes.number,
  className: PropTypes.string,
  labelClassName: PropTypes.string,
  iconClassName: PropTypes.string,
};

export default IconButton;
