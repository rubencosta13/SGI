import React, { useState } from "react";
import PropTypes from "prop-types";
import { Menu as MenuIcon } from "lucide-react";
import NavLinks from "../nav-link";
import SearchInput from "../inputs/search-input";

const SecondaryMenu = ({ items }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="w-full flex flex-col lg:flex-row lg:items-center lg:gap-6">
      {/* Desktop menu */}
      <div className="hidden lg:flex gap-6">
        {items.map((item) => (
          <span
            key={item}
            className="text-sm font-medium cursor-pointer hover:text-gray-700 transition-colors"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Mobile burger + search */}
      <div className="flex lg:hidden items-center gap-2 w-full">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-200 transition"
        >
          <MenuIcon className="text-gray-800" />
        </button>
        <SearchInput className="flex-1" />
      </div>

      {/* Collapsible links for mobile */}
      {menuOpen && (
        <div className="flex flex-col gap-2 mt-2 bg-gray-50 p-2 rounded shadow-md lg:hidden">
          <NavLinks
            links={[
              { href: "/", label: "Casa" },
              { href: "/moda", label: "Moda" },
              ...items.map((item) => ({
                href: `#${item.toLowerCase()}`,
                label: item,
              })),
            ]}
          />
        </div>
      )}
    </div>
  );
};

SecondaryMenu.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default SecondaryMenu;
