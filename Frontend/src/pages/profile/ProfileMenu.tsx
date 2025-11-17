import React, { useState, useRef, useEffect } from 'react';
import { User, ChevronDown, LogOut, Settings } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './styles/profileMenu.css';

/**
 * ProfileMenu Component
 * 
 * Menú de perfil profesional y moderno con:
 * - Diseño consistente con el sistema de autenticación
 * - Animaciones suaves y transiciones
 * - Accesibilidad WCAG 2.1 AA
 * - Responsive design
 * - Estados hover y focus optimizados
 */
const ProfileMenu: React.FC = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Cerrar menú al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };

    if (isProfileOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [isProfileOpen]);

  // Cerrar menú con tecla ESC
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isProfileOpen) {
        setIsProfileOpen(false);
      }
    };

    if (isProfileOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isProfileOpen]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleProfileClick = () => {
    setIsProfileOpen(false);
    navigate('/profile');
  };

  if (!user) return null;

  // Obtener nombres y apellidos
  const nombresCompletos = user.nombres || user.name?.split(' ')[0] || '';
  const apellidosCompletos = user.apellidos || user.name?.split(' ').slice(1).join(' ') || '';
  
  // Obtener primer nombre y primer apellido
  const primerNombre = nombresCompletos.split(' ')[0] || '';
  const primerApellido = apellidosCompletos.split(' ')[0] || '';
  const nombreCompleto = `${primerNombre} ${primerApellido}`.trim();
  
  // Obtener iniciales del primer nombre y primer apellido
  const inicialNombre = primerNombre.charAt(0).toUpperCase() || 'U';
  const inicialApellido = primerApellido.charAt(0).toUpperCase() || '';
  const iniciales = `${inicialNombre}${inicialApellido}`;
  
  const userName = primerNombre || 'Perfil';

  return (
    <div className="profileMenuContainer" ref={profileRef}>
      {/* Botón disparador del menú */}
      <button
        aria-label="Menú de perfil"
        aria-expanded={isProfileOpen}
        aria-haspopup="true"
        onClick={() => setIsProfileOpen((v) => !v)}
        className="profileMenuTrigger"
      >
        <div className="profileAvatar">
          <span className="profileAvatarInitial">{iniciales}</span>
        </div>
        <span className="profileMenuLabel">{userName}</span>
        <ChevronDown 
          size={16} 
          className={`profileChevron ${isProfileOpen ? 'open' : ''}`}
          aria-hidden="true"
        />
      </button>

      {/* Dropdown del menú */}
      {isProfileOpen && (
        <div 
          className="profileDropdown"
          role="menu"
          aria-orientation="vertical"
        >
          {/* Encabezado del menú */}
          <div className="profileDropdownHeader">
            <div className="profileDropdownAvatar">
              <span className="profileDropdownAvatarInitial">{iniciales}</span>
            </div>
            <div className="profileDropdownInfo">
              <p className="profileDropdownName">{nombreCompleto || 'Usuario'}</p>
              <p className="profileDropdownEmail">{user?.email || ''}</p>
            </div>
          </div>

          {/* Separador */}
          <div className="profileDropdownDivider" />

          {/* Opciones del menú */}
          <button
            role="menuitem"
            onClick={handleProfileClick}
            className="profileDropdownItem"
          >
            <User size={18} className="profileDropdownIcon" aria-hidden="true" />
            <div className="profileDropdownItemContent">
              <span className="profileDropdownItemLabel">Mi perfil</span>
              <span className="profileDropdownItemDesc">Ver y editar información</span>
            </div>
          </button>

          <button
            role="menuitem"
            className="profileDropdownItem"
            disabled
          >
            <Settings size={18} className="profileDropdownIcon" aria-hidden="true" />
            <div className="profileDropdownItemContent">
              <span className="profileDropdownItemLabel">Configuración</span>
              <span className="profileDropdownItemDesc">Próximamente</span>
            </div>
          </button>

          {/* Separador */}
          <div className="profileDropdownDivider" />

          {/* Botón de cerrar sesión */}
          <button
            role="menuitem"
            onClick={handleLogout}
            className="profileDropdownItem logout"
          >
            <LogOut size={18} className="profileDropdownIcon" aria-hidden="true" />
            <div className="profileDropdownItemContent">
              <span className="profileDropdownItemLabel">Cerrar sesión</span>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileMenu;
