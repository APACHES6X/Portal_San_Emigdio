import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { User, ChevronDown } from 'lucide-react';
import Logo from '../../assets/images/Logo_San_Emigdio.png';

/* ---------- Types ---------- */
type NavLinkDef = { 
  name: string; 
  to?: string;
  submenu?: { name: string; to: string }[];
};

const LINKS: NavLinkDef[] = [
  { name: 'Inicio', to: '/' },
  { 
    name: 'Educación',
    submenu: [
      { name: 'Actividades', to: '/educacion/actividades' },
      { name: 'Material Académico', to: '/educacion/material-academico' },
      { name: 'Artículos Científicos', to: '/educacion/articulos-cientificos' },
      { name: 'Capacitaciones', to: '/educacion/capacitaciones' },
    ]
  },
  
  { 
    name: 'Multimedia',
    submenu: [
      { name: 'Home', to: '/multimedia' },
      { name: 'Videos', to: '/multimedia/videos' },
      { name: 'Fotos', to: '/multimedia/fotos' },
      { name: 'Audios', to: '/multimedia/audios' },
    ]
  },
  
  { name: 'Noticias', to: '/noticias' },
  { name: 'Contacto', to: '/contacto' },
];

type Props = {
  isAuthenticated?: boolean;
  onLogin?: () => void;
};

const Navbar = ({ isAuthenticated = false, onLogin }: Props) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Get current pathname for active link detection
  const pathname = location.pathname;

  // Handle login button click
  const handleLoginClick = () => {
    if (onLogin) {
      onLogin();
    } else {
      navigate('/login');
    }
  };

  // Close menu on resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768 && isMenuOpen) setIsMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [isMenuOpen]);

  // Click outside to close
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!isMenuOpen) return;
      const target = e.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        burgerRef.current &&
        !burgerRef.current.contains(target)
      ) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [isMenuOpen]);

  // Close on ESC key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        setOpenDropdown(null);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // Click outside to close dropdown
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!openDropdown) return;
      const target = e.target as Node;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [openDropdown]);

  return (
    <header
      role="navigation"
      aria-label="Main navigation"
      className="w-full h-[70px] bg-bg-white/95 backdrop-blur-app-base border-b border-border-primary shadow-app-sm flex items-center justify-center transition-all duration-app-base ease-app-ease-out sticky top-0 z-app-header"
    >
      <div className="w-full max-w-[1200px] px-5 flex items-center justify-between">
        {/* Left - Logo */}
        <div className="flex items-center gap-app-md">
          <img
            src={Logo}
            alt="Logo Parque San Emigdio"
            className="w-16 h-16 object-contain filter drop-shadow-sm transition-transform duration-app-base hover:scale-105"
            width={48}
            height={48}
          />
          <span className="text-app-xl font-app-semibold text-text-primary font-app">
            Parque San Emigdio
          </span>
        </div>

        {/* Center - Desktop Navigation */}
        <nav
          role="menubar"
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-app-lg"
        >
          {LINKS.map((link) => {
            const isActive = link.to ? pathname === link.to : link.submenu?.some(sub => pathname === sub.to);
            
            if (link.submenu) {
              return (
                <div
                  key={link.name}
                  className="relative"
                  ref={openDropdown === link.name ? dropdownRef : null}
                >
                  <button
                    role="menuitem"
                    aria-haspopup="true"
                    aria-expanded={openDropdown === link.name}
                    onClick={() => setOpenDropdown(openDropdown === link.name ? null : link.name)}
                    className={`
                      relative px-app-sm py-app-sm font-app-medium text-app-base tracking-app-wide
                      transition-all duration-app-base ease-app-ease-out flex items-center gap-app-xs
                      hover:text-primary hover:-translate-y-px
                      after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2
                      after:bottom-[-2px] after:w-[60%] after:h-0.5 after:bg-primary
                      after:transition-transform after:duration-app-base after:ease-app-ease-out
                      after:origin-center after:scale-x-0
                      hover:after:scale-x-100
                      ${isActive ? 'text-text-primary font-app-semibold' : 'text-text-primary'}
                    `}
                  >
                    {link.name}
                    <ChevronDown 
                      size={16} 
                      className={`transition-transform duration-app-base ${openDropdown === link.name ? 'rotate-180' : ''}`}
                    />
                  </button>
                  
                  {/* Dropdown Menu */}
                  {openDropdown === link.name && (
                    <div className="absolute top-full left-0 mt-app-sm w-56 bg-bg-white/95 backdrop-blur-app-base border border-border-primary rounded-app-lg shadow-app-lg py-app-sm z-app-dropdown">
                      {link.submenu.map((sublink) => (
                        <Link
                          key={sublink.to}
                          to={sublink.to}
                          onClick={() => setOpenDropdown(null)}
                          className={`
                            block px-app-md py-app-sm text-app-sm transition-colors duration-app-base
                            hover:bg-primary-light hover:text-primary
                            ${pathname === sublink.to ? 'bg-primary-light text-primary font-app-medium' : 'text-text-secondary'}
                          `}
                        >
                          {sublink.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.to}
                to={link.to!}
                role="menuitem"
                tabIndex={0}
                className={`
                  relative px-app-sm py-app-sm font-app-medium text-app-base tracking-app-wide
                  transition-all duration-app-base ease-app-ease-out
                  hover:text-primary hover:-translate-y-px
                  after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2
                  after:bottom-[-2px] after:w-[60%] after:h-0.5 after:bg-primary
                  after:transition-transform after:duration-app-base after:ease-app-ease-out
                  after:origin-center after:scale-x-0
                  hover:after:scale-x-100
                  ${isActive ? 'text-text-primary font-app-semibold' : 'text-text-primary'}
                `}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right - Login Button & Mobile Menu */}
        <div className="flex items-center gap-app-sm">
          {/* Login Button - Desktop */}
          <button
            aria-label="Iniciar Sesión"
            onClick={handleLoginClick}
            className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-6 py-3 rounded-xl font-semibold text-sm tracking-wide cursor-pointer transition-all duration-300 ease-out hover:from-blue-700 hover:to-indigo-800 hover:scale-105 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-600/40 active:scale-95 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-blue-500 focus-visible:outline-offset-2 group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
            <User size={18} className="relative z-10 w-4 h-4" />
            <span className="relative z-10">Iniciar Sesión</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            ref={burgerRef}
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((v) => !v)}
            className="md:hidden bg-transparent border-none cursor-pointer p-app-sm"
          >
            <div className="flex flex-col gap-app-xs">
              <span
                className={`block w-[22px] h-0.5 bg-text-primary transition-all duration-app-base ease-app-ease-out ${
                  isMenuOpen ? 'translate-y-[6px] rotate-45' : ''
                }`}
                aria-hidden="true"
              />
              <span
                className={`block w-[22px] h-0.5 bg-text-primary transition-all duration-app-base ease-app-ease-out ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}
                aria-hidden="true"
              />
              <span
                className={`block w-[22px] h-0.5 bg-text-primary transition-all duration-app-base ease-app-ease-out ${
                  isMenuOpen ? '-translate-y-[6px] -rotate-45' : ''
                }`}
                aria-hidden="true"
              />
            </div>
            <span className="absolute w-px h-px overflow-hidden whitespace-nowrap border-0 p-0 -m-px clip-[rect(1px,1px,1px,1px)]">
              {isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="menu"
        aria-hidden={!isMenuOpen}
        className={`${
          isMenuOpen ? 'block' : 'hidden'
        } md:hidden absolute top-[70px] left-0 right-0 bg-bg-white/95 backdrop-blur-app-base border-b border-border-primary shadow-app-md p-app-md z-app-dropdown`}
      >
        <div className="flex flex-col gap-app-sm">
          {LINKS.map((link) => {
            if (link.submenu) {
              return (
                <div key={link.name} className="flex flex-col">
                  <button
                    onClick={() => setOpenDropdown(openDropdown === link.name ? null : link.name)}
                    className="text-text-primary no-underline py-app-sm hover:text-primary transition-colors flex items-center justify-between font-app-medium"
                  >
                    {link.name}
                    <ChevronDown 
                      size={16} 
                      className={`transition-transform duration-app-base ${openDropdown === link.name ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openDropdown === link.name && (
                    <div className="pl-app-md flex flex-col gap-app-xs mt-app-xs">
                      {link.submenu.map((sublink) => (
                        <Link
                          key={sublink.to}
                          to={sublink.to}
                          role="menuitem"
                          tabIndex={0}
                          onClick={() => {
                            setIsMenuOpen(false);
                            setOpenDropdown(null);
                          }}
                          className={`text-app-sm py-app-sm transition-colors ${
                            pathname === sublink.to 
                              ? 'text-primary font-app-medium' 
                              : 'text-text-secondary hover:text-primary'
                          }`}
                        >
                          {sublink.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.to}
                to={link.to!}
                role="menuitem"
                tabIndex={0}
                onClick={() => setIsMenuOpen(false)}
                className="text-text-primary no-underline py-app-sm hover:text-primary transition-colors font-app-medium"
              >
                {link.name}
              </Link>
            );
          })}
          <button
            onClick={() => {
              setIsMenuOpen(false);
              handleLoginClick();
            }}
            aria-label="Iniciar Sesión"
            className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-4 py-3 rounded-xl font-semibold text-sm tracking-wide cursor-pointer transition-all duration-300 ease-out hover:from-blue-700 hover:to-indigo-800 hover:scale-105 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-600/40 active:scale-95 active:translate-y-0 group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
            <User size={22} className="relative z-10 w-7 h-7" />
            <span className="relative z-10">Iniciar Sesión</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;