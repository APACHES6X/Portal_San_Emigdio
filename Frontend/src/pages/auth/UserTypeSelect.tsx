/**
 * ============================================
 * USER TYPE SELECT COMPONENT
 * Portal CEA San Emigdio
 * ============================================
 * 
 * @version 2.0.0 - Production-Ready con Optimizaciones
 * @date 13 de octubre de 2025
 * @author Excalibur AI - Full Stack Developer Elite
 * 
 * @description
 * Componente independiente para selección de tipo de usuario.
 * Implementa mejores prácticas de React 18, TypeScript strict,
 * optimizaciones de performance y accesibilidad WCAG 2.1 AA.
 * 
 * @features
 * - ✅ React.memo para prevenir re-renders innecesarios
 * - ✅ useCallback para memorizar handlers
 * - ✅ useMemo para memorizar elementos renderizados
 * - ✅ Tipos estrictos de TypeScript
 * - ✅ Accesibilidad completa (ARIA labels, keyboard navigation)
 * - ✅ Nomenclatura camelCase consistente
 * - ✅ Componente completamente independiente
 */

import React, { useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, GraduationCap, School, Briefcase, LucideIcon } from 'lucide-react';
import '../../styles/auth/userType.css';

/* ============================================
 * TYPE DEFINITIONS / DEFINICIONES DE TIPOS
 * ============================================ */

/**
 * User type interface with all required properties
 * Interfaz de tipo de usuario con todas las propiedades requeridas
 */
interface UserType {
  /** Unique identifier / Identificador único */
  key: 'visitante' | 'estudiante' | 'docente' | 'promotor';
  /** Display label / Etiqueta de visualización */
  label: string;
  /** Descriptive text / Texto descriptivo */
  description: string;
  /** Lucide icon component / Componente de icono de Lucide */
  icon: LucideIcon;
  /** Navigation route / Ruta de navegación */
  route: string;
}

/* ============================================
 * CONSTANTS / CONSTANTES
 * ============================================ */

/**
 * Available user types configuration
 * Configuración de tipos de usuario disponibles
 * 
 * @constant
 * @readonly
 * Movido fuera del componente para evitar recreación en cada render
 */
const USER_TYPES: Readonly<UserType[]> = Object.freeze([
  {
    key: 'visitante' as const,
    label: 'Visitante',
    description: 'Acceso para visitantes y público general',
    icon: Users,
    route: '/register/visitante',
  },
  {
    key: 'estudiante' as const,
    label: 'Estudiante',
    description: 'Registro exclusivo para estudiantes',
    icon: GraduationCap,
    route: '/register',
  },
  {
    key: 'docente' as const,
    label: 'Docente',
    description: 'Acceso para personal académico',
    icon: School,
    route: '/register',
  },
  {
    key: 'promotor' as const,
    label: 'Promotor',
    description: 'Registro para aliados estratégicos',
    icon: Briefcase,
    route: '/register',
  },
]);

/* ============================================
 * MAIN COMPONENT / COMPONENTE PRINCIPAL
 * ============================================ */

/**
 * UserTypeSelect Component
 * 
 * Displays a selection interface for different user types.
 * Muestra una interfaz de selección para diferentes tipos de usuario.
 * 
 * @component
 * @example
 * ```tsx
 * <UserTypeSelect />
 * ```
 * 
 * @returns {JSX.Element} User type selection interface
 */
const UserTypeSelect: React.FC = React.memo(() => {
  const navigate = useNavigate();

  /**
   * Handles user type selection and navigation
   * Maneja la selección de tipo de usuario y la navegación
   * 
   * @param {UserType['key']} type - Selected user type key
   * @returns {void}
   * 
   * Memorizado con useCallback para evitar recreación en cada render
   */
  const handleSelect = useCallback((type: UserType['key']): void => {
    const userType = USER_TYPES.find((ut) => ut.key === type);
    if (!userType) {
      console.warn(`User type "${type}" not found in USER_TYPES`);
      return;
    }

    // Construir URL según el tipo de usuario
    const url = userType.route === '/register/visitante' 
      ? userType.route 
      : `${userType.route}?type=${type}`;

    navigate(url);
  }, [navigate]);

  /**
   * Handles keyboard navigation for user type cards
   * Maneja la navegación por teclado para tarjetas de tipo de usuario
   * 
   * @param {React.KeyboardEvent} e - Keyboard event
   * @param {UserType['key']} type - User type key
   * @returns {void}
   * 
   * Memorizado con useCallback para optimización
   */
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, type: UserType['key']): void => {
      // Solo actuar en Enter o Space
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault(); // Prevenir scroll con Space
        handleSelect(type);
      }
    },
    [handleSelect]
  );

  /**
   * Handles back button navigation
   * Maneja la navegación del botón de retroceso
   * 
   * @returns {void}
   */
  const handleBack = useCallback((): void => {
    navigate('/login');
  }, [navigate]);

  /**
   * Memoized user type cards rendering
   * Renderizado memorizado de tarjetas de tipo de usuario
   * 
   * Memorizado con useMemo para evitar recreación en cada render
   */
  const userTypeCards = useMemo(
    () =>
      USER_TYPES.map((type) => {
        const Icon = type.icon;
        const cardId = `userType-${type.key}`;
        const labelId = `${cardId}-label`;
        const descId = `${cardId}-desc`;

        return (
          <div
            key={type.key}
            className="userTypeCard"
            onClick={() => handleSelect(type.key)}
            onKeyDown={(e) => handleKeyDown(e, type.key)}
            role="button"
            tabIndex={0}
            aria-labelledby={labelId}
            aria-describedby={descId}
          >
            <div className="userTypeIcon" aria-hidden="true">
              <Icon size={24} />
            </div>
            <h2 id={labelId} className="userTypeLabel">
              {type.label}
            </h2>
            <p id={descId} className="userTypeDescription">
              {type.description}
            </p>
          </div>
        );
      }),
    [handleSelect, handleKeyDown]
  );

  /* ============================================
   * RENDER / RENDERIZADO
   * ============================================ */

  return (
    <div className="userTypeContainer">
      <div className="userTypeBox">
        {/* Back Button / Botón de Retroceso */}
        <button
          onClick={handleBack}
          className="userTypeBackButton backButton"
          type="button"
          aria-label="Volver a la página de inicio de sesión"
        >
          <ArrowLeft size={20} className="userTypeArrowIcon" aria-hidden="true" />
          <span>Volver</span>
        </button>

        {/* Page Title / Título de Página */}
        <h1 className="userTypeTitle">Selecciona tu tipo de usuario</h1>

        {/* Page Subtitle / Subtítulo de Página */}
        <p className="userTypeSubtitle">
          Elige el tipo de usuario que mejor se adapte a tu rol para acceder al portal
        </p>

        {/* User Type Grid / Cuadrícula de Tipos de Usuario */}
        <div className="userTypeGrid" role="group" aria-label="Opciones de tipo de usuario">
          {userTypeCards}
        </div>
      </div>
    </div>
  );
});

// Display name for React DevTools
UserTypeSelect.displayName = 'UserTypeSelect';

export default UserTypeSelect;
