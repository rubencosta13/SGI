import React from "react";
import PropTypes from "prop-types";

const NavLinks = ({ links, className, linksClassName }) => {
  return (
    <div className={className ?? "flex items-center gap-2 flex-shrink-0"}>
      {links.map(({ href, label, right }) => (
        <a
          key={href}
          href={href}
          className={
            (linksClassName ??
              "text-lg font-semibold px-4 py-2 rounded-full hover:bg-gray-200 transition-colors") +
            (right ? " ml-auto" : "")
          }
        >
          {label}
        </a>
      ))}
    </div>
  );
};

NavLinks.propTypes = {
  links: PropTypes.array,
  className: PropTypes.string,
  linksClassName: PropTypes.string,
};

export default NavLinks;
