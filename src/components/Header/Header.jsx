import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <nav className="flex justify-end space-x-6 text-sm text-orange-500 font-medium py-4 pr-6 md:pr-16">
      <NavLink to="/" className="hover:underline">
        HOME
      </NavLink>
      <NavLink to="/resume" className="hover:underline">
        RESUME
      </NavLink>
      {/* <NavLink to="/portfolio" className="hover:underline">
        PORTFOLIO
      </NavLink> */}
      <a
        href="https://medium.com/@dsrprasant"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:underline"
      >
        BLOG
      </a>
      <NavLink to="/contact" className="hover:underline">
        CONTACT
      </NavLink>
    </nav>
  );
}
