import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import logo from "../images/CC LOGO 1_033945.png";

const Navbar = () => {
  const [scrollPoint, setScrollPoint] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1200);
  const location = useLocation();
  const { pathname } = location;

  /* Detect screen size */
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1200);
      if (window.innerWidth >= 1200) setMenuOpen(false);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* Track scroll and reset scroll point on route change */
  useEffect(() => {
    setTimeout(() => {
      setScrollPoint(window.scrollY);
    }, 1);

    const handleScroll = () => setScrollPoint(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  /* Prevent body scroll when menu open */
  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const handleEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.classList.remove("menu-open");
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleToggle = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  /* -------- Navbar Style Logic -------- */

  const isScrolled = scrollPoint > 50;

  // List of paths that have dark hero backgrounds and need white text at the top
  const darkHeroPaths = ["/missions", "/feeds"];
  const isDarkHeroPage = darkHeroPaths.includes(pathname);

  // Show transparent with white text only if it's desktop, not scrolled, AND on a dark hero page
  const showWhiteText = !isMobile && !isScrolled && isDarkHeroPage;

  const navbarClasses = `
    fixed top-0 left-0 w-full z-50 transition-all duration-300
    ${
      isMobile
        ? isDarkHeroPage
          ? "nav-shell-mobile nav-shell-dark"
          : "nav-shell-mobile"
        : isScrolled
          ? "nav-shell-scrolled"
          : isDarkHeroPage
            ? "nav-shell-dark"
            : "nav-shell-light"
    }
  `;

  return (
    <nav className={navbarClasses}>
      <div className='nav-inner max-w-7xl mx-auto px-5 lg:px-8 py-3 lg:py-4 flex items-center justify-between'>
        {/* Logo */}
        <div className='flex items-center'>
          <img
            src={logo}
            alt='Logo'
            className='nav-logo w-44 relative z-10 max-md:w-36 transition-transform duration-300'
          />
        </div>

        {/* Desktop Menu */}
        <ul className='desktop-nav-links hidden items-center gap-5 text-sm xl:text-base'>
          {navLinks(closeMenu)}
        </ul>

        {/* Mobile Toggle */}
        <button
          onClick={handleToggle}
          className='lg:hidden z-50 text-black'
          aria-label='Toggle menu'>
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {menuOpen && (
        <button
          type='button'
          className='mobile-menu-backdrop'
          aria-label='Close menu'
          onClick={closeMenu}
        />
      )}

      {/* Mobile Menu */}
      <div
        className={`mobile-menu-panel fixed inset-0 bg-white transform transition-transform duration-500 ${
          menuOpen ? "menu-open" : ""
        }`}>
        <div className='mobile-menu-intro'>
          <span>Channelle Chayil</span>
          <p>Faith · Purpose · Kingdom</p>
        </div>
        <ul className='flex flex-col items-start mt-20 ml-8 gap-6 text-lg text-black'>
          {navLinks(closeMenu)}
        </ul>
      </div>
    </nav>
  );
};

/* -------- NAV LINKS -------- */

const navLinks = (closeMenu) => (
  <>
    <NavItem to='/' label='Home' closeMenu={closeMenu} />
    <NavItem to='/about' label='About' closeMenu={closeMenu} />
    <NavItem
      to='/chayil-daughters'
      label='Chayil Daughters'
      closeMenu={closeMenu}
    />
    <NavItem to='/courses' label='Courses' closeMenu={closeMenu} />
    <NavItem
      to='/kingdom-ventures'
      label='Kingdom Ventures'
      closeMenu={closeMenu}
    />
    <NavItem to='/missions' label='Missions' closeMenu={closeMenu} />
    <NavItem to='/shop' label='Shop' closeMenu={closeMenu} />
    <NavItem to='/testimonials' label='Testimonials' closeMenu={closeMenu} />
    <NavItem to='/feeds' label='Feeds' closeMenu={closeMenu} />
  </>
);

const NavItem = ({ to, label, closeMenu }) => (
  <li>
    <NavLink
      to={to}
      onClick={closeMenu}
      className={({ isActive }) =>
        isActive
          ? "font-semibold border-b-2 border-current pb-1"
          : "hover:opacity-70 transition-all duration-150"
      }>
      {label}
    </NavLink>
  </li>
);

/* -------- Icons -------- */

const MenuIcon = () => (
  <svg width='28' height='28' fill='none' stroke='currentColor' strokeWidth='2'>
    <line x1='4' y1='7' x2='24' y2='7' />
    <line x1='4' y1='14' x2='24' y2='14' />
    <line x1='4' y1='21' x2='24' y2='21' />
  </svg>
);

const CloseIcon = () => (
  <svg width='28' height='28' fill='none' stroke='currentColor' strokeWidth='2'>
    <line x1='6' y1='6' x2='22' y2='22' />
    <line x1='22' y1='6' x2='6' y2='22' />
  </svg>
);

export default Navbar;
