import React from "react";
import PropTypes from "prop-types";
import { Search } from "lucide-react";

const SearchInput = ({
  placeholder = "O que procura?",
  className = "",

  ...props
}) => {
  return (
    <div className={`relative w-full ${className}`}>
      {/* Icon */}
      <div className="absolute inset-y-0 left-0 flex items-center ps-3.5 pointer-events-none">
        <Search
          className="text-gray-950"
          strokeWidth={2}
          width={props.iconWidth}
          height={props.iconHeight}
        />
      </div>

      {/* Input */}
      <input
        type="text"
        placeholder={placeholder}
        className="w-full pl-12 pr-4 py-2 text-base
                   bg-gray-200/60 rounded-full border-none
                   text-gray-950 placeholder:text-gray-500
                   focus:outline-none focus:ring-2 focus:ring-gray-400
                   transition-all text-wrap"
        {...props}
      />
    </div>
  );
};

SearchInput.propTypes = {
  placeholder: PropTypes.string,
  className: PropTypes.string,
  iconWidth: PropTypes.number,
  iconHeight: PropTypes.number,
};

export default SearchInput;
