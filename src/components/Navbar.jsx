import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import logo from "../images/CC LOGO 1_033945.png";

const Navbar = () => {
  const [scrollPoint, setScrollPoint] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const location = useLocation();
  const { pathname } = location;

  /* Detect screen size */
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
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
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  const handleToggle = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  /* -------- Navbar Style Logic -------- */

  const isScrolled = scrollPoint > 50;

  // List of paths that have dark hero backgrounds and need white text at the top
  const darkHeroPaths = ["/missionstrip", "/about", "/chayil-daughters"];
  const isDarkHeroPage = darkHeroPaths.includes(pathname);

  // Show transparent with white text only if it's desktop, not scrolled, AND on a dark hero page
  const showWhiteText = !isMobile && !isScrolled && isDarkHeroPage;

  const navbarClasses = `
    fixed top-0 left-0 w-full z-50 transition-all duration-300
    ${
      isMobile
        ? "bg-white text-black shadow-sm"
        : isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm text-black py-2"
          : isDarkHeroPage
            ? "bg-transparent text-white pt-5"
            : "  text-black pt-5"
    }
  `;

  return (
    <nav className={navbarClasses}>
      <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>
        {/* Logo */}
        <div className='flex items-center'>
          <img
            src={logo}
            alt='Logo'
            className='w-50 relative z-10 max-md:w-35 transition-transform duration-300'
            style={{
              // White logo at the top of dark hero pages, dark/inverted otherwise
              filter: showWhiteText ? "brightness(0) invert(1)" : "invert(1)",
            }}
          />
        </div>

        {/* Desktop Menu */}
        <ul className='hidden lg:flex items-center gap-5 text-sm xl:text-base'>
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

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 bg-white transform transition-transform duration-500 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}>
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
    <NavItem to='/missionstrip' label='Mission Trip' closeMenu={closeMenu} />
    <NavItem to='/shop' label='Shop' closeMenu={closeMenu} />
    <NavItem to='/testimonials' label='Testimonials' closeMenu={closeMenu} />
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
