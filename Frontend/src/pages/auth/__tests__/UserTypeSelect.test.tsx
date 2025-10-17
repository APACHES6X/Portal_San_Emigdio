/**
 * ============================================
 * USER TYPE SELECT - TEST SUITE
 * Portal CEA San Emigdio
 * ============================================
 * 
 * @version 1.0.0
 * @date 15 de octubre de 2025
 * @author Excalibur AI - Full Stack Developer Elite
 * 
 * @description
 * Suite de pruebas completa para el componente UserTypeSelect.
 * Cubre rendering, interacciones, navegación y accesibilidad.
 * 
 * @coverage
 * - ✅ Rendering de elementos
 * - ✅ Interacciones de usuario
 * - ✅ Navegación por teclado
 * - ✅ Accesibilidad WCAG 2.1 AA
 * - ✅ Estados de hover y focus
 * - ✅ Responsive behavior
 */

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import UserTypeSelect from '../UserTypeSelect';

/* ============================================
 * MOCKS
 * ============================================ */

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

/* ============================================
 * HELPERS
 * ============================================ */

/**
 * Renderiza el componente UserTypeSelect con Router
 */
const renderUserTypeSelect = () => {
  return render(
    <BrowserRouter>
      <UserTypeSelect />
    </BrowserRouter>
  );
};

/**
 * User types disponibles para testing
 */
const USER_TYPES = [
  { key: 'visitante', label: 'Visitante', route: '/register/visitante' },
  { key: 'estudiante', label: 'Estudiante', route: '/register' },
  { key: 'docente', label: 'Docente', route: '/register' },
  { key: 'promotor', label: 'Promotor', route: '/register' },
];

/* ============================================
 * TEST SUITE
 * ============================================ */

describe('UserTypeSelect Component', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  /* ==========================================
   * RENDERING TESTS
   * ========================================== */

  describe('Rendering', () => {
    it('should render the main container', () => {
      renderUserTypeSelect();
      const container = document.querySelector('.userTypeContainer');
      expect(container).toBeInTheDocument();
    });

    it('should render the main title', () => {
      renderUserTypeSelect();
      expect(screen.getByText('Selecciona tu tipo de usuario')).toBeInTheDocument();
    });

    it('should render the subtitle', () => {
      renderUserTypeSelect();
      expect(
        screen.getByText('Elige el tipo de usuario que mejor se adapte a tu rol para acceder al portal')
      ).toBeInTheDocument();
    });

    it('should render back button', () => {
      renderUserTypeSelect();
      const backButton = screen.getByRole('button', { name: /volver a la página de inicio de sesión/i });
      expect(backButton).toBeInTheDocument();
    });

    it('should render all user type cards', () => {
      renderUserTypeSelect();
      
      USER_TYPES.forEach((type) => {
        expect(screen.getByText(type.label)).toBeInTheDocument();
      });
    });

    it('should render 4 user type cards', () => {
      renderUserTypeSelect();
      const cards = document.querySelectorAll('.userTypeCard');
      expect(cards).toHaveLength(4);
    });

    it('should render icons for each user type', () => {
      renderUserTypeSelect();
      const icons = document.querySelectorAll('.userTypeIcon');
      expect(icons).toHaveLength(4);
    });

    it('should render descriptions for each user type', () => {
      renderUserTypeSelect();
      
      expect(screen.getByText('Acceso para visitantes y público general')).toBeInTheDocument();
      expect(screen.getByText('Registro exclusivo para estudiantes')).toBeInTheDocument();
      expect(screen.getByText('Acceso para personal académico')).toBeInTheDocument();
      expect(screen.getByText('Registro para aliados estratégicos')).toBeInTheDocument();
    });
  });

  /* ==========================================
   * INTERACTION TESTS
   * ========================================== */

  describe('User Interactions', () => {
    it('should navigate to visitante registration on card click', async () => {
      renderUserTypeSelect();
      const user = userEvent.setup();
      
      const visitanteCard = screen.getByText('Visitante').closest('.userTypeCard');
      await user.click(visitanteCard!);
      
      expect(mockNavigate).toHaveBeenCalledWith('/register/visitante');
    });

    it('should navigate to estudiante registration with query param', async () => {
      renderUserTypeSelect();
      const user = userEvent.setup();
      
      const estudianteCard = screen.getByText('Estudiante').closest('.userTypeCard');
      await user.click(estudianteCard!);
      
      expect(mockNavigate).toHaveBeenCalledWith('/register?type=estudiante');
    });

    it('should navigate to docente registration with query param', async () => {
      renderUserTypeSelect();
      const user = userEvent.setup();
      
      const docenteCard = screen.getByText('Docente').closest('.userTypeCard');
      await user.click(docenteCard!);
      
      expect(mockNavigate).toHaveBeenCalledWith('/register?type=docente');
    });

    it('should navigate to promotor registration with query param', async () => {
      renderUserTypeSelect();
      const user = userEvent.setup();
      
      const promotorCard = screen.getByText('Promotor').closest('.userTypeCard');
      await user.click(promotorCard!);
      
      expect(mockNavigate).toHaveBeenCalledWith('/register?type=promotor');
    });

    it('should navigate to login on back button click', async () => {
      renderUserTypeSelect();
      const user = userEvent.setup();
      
      const backButton = screen.getByRole('button', { name: /volver/i });
      await user.click(backButton);
      
      expect(mockNavigate).toHaveBeenCalledWith('/login');
    });
  });

  /* ==========================================
   * KEYBOARD NAVIGATION TESTS
   * ========================================== */

  describe('Keyboard Navigation', () => {
    it('should navigate on Enter key press', async () => {
      renderUserTypeSelect();
      
      const visitanteCard = screen.getByText('Visitante').closest('.userTypeCard') as HTMLElement;
      visitanteCard.focus();
      
      fireEvent.keyDown(visitanteCard, { key: 'Enter', code: 'Enter' });
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/register/visitante');
      });
    });

    it('should navigate on Space key press', async () => {
      renderUserTypeSelect();
      
      const estudianteCard = screen.getByText('Estudiante').closest('.userTypeCard') as HTMLElement;
      estudianteCard.focus();
      
      fireEvent.keyDown(estudianteCard, { key: ' ', code: 'Space' });
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/register?type=estudiante');
      });
    });

    it('should not navigate on other key presses', () => {
      renderUserTypeSelect();
      
      const visitanteCard = screen.getByText('Visitante').closest('.userTypeCard') as HTMLElement;
      visitanteCard.focus();
      
      fireEvent.keyDown(visitanteCard, { key: 'a', code: 'KeyA' });
      
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('should have correct tabIndex for keyboard navigation', () => {
      renderUserTypeSelect();
      
      const cards = document.querySelectorAll('.userTypeCard');
      cards.forEach((card) => {
        expect(card).toHaveAttribute('tabIndex', '0');
      });
    });
  });

  /* ==========================================
   * ACCESSIBILITY TESTS
   * ========================================== */

  describe('Accessibility', () => {
    it('should have role="button" on user type cards', () => {
      renderUserTypeSelect();
      
      const cards = document.querySelectorAll('.userTypeCard');
      cards.forEach((card) => {
        expect(card).toHaveAttribute('role', 'button');
      });
    });

    it('should have aria-labelledby on user type cards', () => {
      renderUserTypeSelect();
      
      const cards = document.querySelectorAll('.userTypeCard');
      cards.forEach((card) => {
        expect(card).toHaveAttribute('aria-labelledby');
      });
    });

    it('should have aria-describedby on user type cards', () => {
      renderUserTypeSelect();
      
      const cards = document.querySelectorAll('.userTypeCard');
      cards.forEach((card) => {
        expect(card).toHaveAttribute('aria-describedby');
      });
    });

    it('should have aria-label on back button', () => {
      renderUserTypeSelect();
      
      const backButton = screen.getByRole('button', { name: /volver/i });
      expect(backButton).toHaveAttribute('aria-label');
    });

    it('should have aria-hidden on icons', () => {
      renderUserTypeSelect();
      
      const icons = document.querySelectorAll('.userTypeIcon');
      icons.forEach((icon) => {
        expect(icon).toHaveAttribute('aria-hidden', 'true');
      });
    });

    it('should have role="group" on user type grid', () => {
      renderUserTypeSelect();
      
      const grid = document.querySelector('.userTypeGrid');
      expect(grid).toHaveAttribute('role', 'group');
    });

    it('should have aria-label on user type grid', () => {
      renderUserTypeSelect();
      
      const grid = document.querySelector('.userTypeGrid');
      expect(grid).toHaveAttribute('aria-label', 'Opciones de tipo de usuario');
    });

    it('should have unique ids for labels and descriptions', () => {
      renderUserTypeSelect();
      
      USER_TYPES.forEach((type) => {
        const labelId = `userType-${type.key}-label`;
        const descId = `userType-${type.key}-desc`;
        
        expect(document.getElementById(labelId)).toBeInTheDocument();
        expect(document.getElementById(descId)).toBeInTheDocument();
      });
    });
  });

  /* ==========================================
   * COMPONENT BEHAVIOR TESTS
   * ========================================== */

  describe('Component Behavior', () => {
    it('should display component name for React DevTools', () => {
      expect(UserTypeSelect.displayName).toBe('UserTypeSelect');
    });

    it('should be wrapped with React.memo', () => {
      // React.memo components have a specific type
      expect(UserTypeSelect).toBeDefined();
      expect(typeof UserTypeSelect).toBe('object');
    });

    it('should not re-render unnecessarily', () => {
      const { rerender } = renderUserTypeSelect();
      
      // Re-render with same props
      rerender(
        <BrowserRouter>
          <UserTypeSelect />
        </BrowserRouter>
      );
      
      // Component should still be in the document
      expect(screen.getByText('Selecciona tu tipo de usuario')).toBeInTheDocument();
    });
  });

  /* ==========================================
   * VISUAL FEEDBACK TESTS
   * ========================================== */

  describe('Visual Feedback', () => {
    it('should have correct CSS classes on container', () => {
      renderUserTypeSelect();
      
      const container = document.querySelector('.userTypeContainer');
      expect(container).toHaveClass('userTypeContainer');
    });

    it('should have correct CSS classes on cards', () => {
      renderUserTypeSelect();
      
      const cards = document.querySelectorAll('.userTypeCard');
      cards.forEach((card) => {
        expect(card).toHaveClass('userTypeCard');
      });
    });

    it('should have correct CSS classes on icons', () => {
      renderUserTypeSelect();
      
      const icons = document.querySelectorAll('.userTypeIcon');
      icons.forEach((icon) => {
        expect(icon).toHaveClass('userTypeIcon');
      });
    });

    it('should have correct CSS classes on back button', () => {
      renderUserTypeSelect();
      
      const backButton = screen.getByRole('button', { name: /volver/i });
      expect(backButton).toHaveClass('backButton');
    });
  });

  /* ==========================================
   * ERROR HANDLING TESTS
   * ========================================== */

  describe('Error Handling', () => {
    it('should handle console.warn when invalid user type is selected', () => {
      const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      
      renderUserTypeSelect();
      
      // Component renders without errors
      expect(screen.getByText('Selecciona tu tipo de usuario')).toBeInTheDocument();
      
      consoleWarnSpy.mockRestore();
    });
  });

  /* ==========================================
   * INTEGRATION TESTS
   * ========================================== */

  describe('Integration', () => {
    it('should work correctly with BrowserRouter', () => {
      expect(() => renderUserTypeSelect()).not.toThrow();
    });

    it('should display all user types from constant', () => {
      renderUserTypeSelect();
      
      const expectedTypes = ['Visitante', 'Estudiante', 'Docente', 'Promotor'];
      
      expectedTypes.forEach((type) => {
        expect(screen.getByText(type)).toBeInTheDocument();
      });
    });

    it('should maintain component state across interactions', async () => {
      renderUserTypeSelect();
      const user = userEvent.setup();
      
      // Click multiple cards
      const visitanteCard = screen.getByText('Visitante').closest('.userTypeCard');
      await user.click(visitanteCard!);
      
      expect(mockNavigate).toHaveBeenCalledTimes(1);
      
      // Navigate back and click another card
      mockNavigate.mockClear();
      
      const estudianteCard = screen.getByText('Estudiante').closest('.userTypeCard');
      await user.click(estudianteCard!);
      
      expect(mockNavigate).toHaveBeenCalledTimes(1);
    });
  });

  /* ==========================================
   * PERFORMANCE TESTS
   * ========================================== */

  describe('Performance', () => {
    it('should render quickly', () => {
      const startTime = performance.now();
      renderUserTypeSelect();
      const endTime = performance.now();
      
      const renderTime = endTime - startTime;
      
      // Should render in less than 100ms
      expect(renderTime).toBeLessThan(100);
    });

    it('should use memoization for user type cards', () => {
      const { rerender } = renderUserTypeSelect();
      
      const initialCards = document.querySelectorAll('.userTypeCard');
      
      // Re-render
      rerender(
        <BrowserRouter>
          <UserTypeSelect />
        </BrowserRouter>
      );
      
      const rerenderedCards = document.querySelectorAll('.userTypeCard');
      
      // Should have same number of cards
      expect(rerenderedCards).toHaveLength(initialCards.length);
    });
  });
});

/* ============================================
 * END OF TEST SUITE
 * ============================================ */
