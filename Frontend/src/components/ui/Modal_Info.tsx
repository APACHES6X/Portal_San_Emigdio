/**
 * @module TermsModal
 * @description Modal profesional para mostrar términos y condiciones completos
 * @version 1.0.0
 * @author Portal CEA San Emigdio
 */

import React, { useEffect, useRef, useState } from 'react';
import { X, FileText, Shield, Users, Camera, Clock, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import './modal_info.css';

// ============================================
// TYPES
// ============================================

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen?: () => void; // Optional callback to open the modal
}

interface TermsSection {
  id: string;
  icon: React.ReactNode;
  title: string;
  content: string[];
}

// ============================================
// CONSTANTS - TÉRMINOS Y CONDICIONES COMPLETOS
// ============================================

const FULL_TERMS_SECTIONS: TermsSection[] = [
  {
    id: 'general',
    icon: <FileText className="modalSectionIcon" />,
    title: '1. Términos Generales',
    content: [
      'Al registrarse como visitante del Parque CEA San Emigdio, usted acepta cumplir con todas las normas y regulaciones establecidas por la administración del parque.',
      'El acceso y uso de las instalaciones está sujeto a disponibilidad y puede estar restringido por razones de capacidad, mantenimiento o eventos especiales.',
      'Los datos personales proporcionados serán tratados conforme a nuestra Política de Privacidad y la legislación vigente en materia de protección de datos personales.',
      'La administración se reserva el derecho de modificar estos términos en cualquier momento, notificando a los usuarios registrados con antelación razonable.',
    ]
  },
  {
    id: 'safety',
    icon: <Shield className="modalSectionIcon" />,
    title: '2. Normas de Seguridad',
    content: [
      'Los visitantes deben seguir todas las indicaciones del personal de seguridad y guías del parque en todo momento.',
      'Está prohibido el ingreso de armas, sustancias psicoactivas, bebidas alcohólicas no autorizadas o cualquier elemento que pueda representar un riesgo para la seguridad.',
      'Los menores de edad deben estar acompañados por un adulto responsable en todo momento.',
      'El parque no se hace responsable por accidentes causados por el incumplimiento de las normas de seguridad.',
      'Se requiere el uso obligatorio de equipos de protección personal en las áreas designadas (casco, chaleco, etc.).',
      'En caso de emergencia, siga las instrucciones del personal y diríjase a las zonas de evacuación señalizadas.',
    ]
  },
  {
    id: 'conduct',
    icon: <Users className="modalSectionIcon" />,
    title: '3. Código de Conducta',
    content: [
      'Se espera un comportamiento respetuoso hacia otros visitantes, el personal del parque y el entorno natural.',
      'Está prohibido causar daños a la flora, fauna o infraestructura del parque. Los daños ocasionados deberán ser reparados por el responsable.',
      'No se permite el consumo de sustancias psicoactivas dentro de las instalaciones del parque.',
      'El ruido excesivo, la música alta y cualquier actividad que perturbe la tranquilidad de otros visitantes está prohibida.',
      'Está prohibido alimentar a los animales silvestres o alterar su comportamiento natural.',
      'Los residuos deben depositarse en los contenedores designados. El parque promueve prácticas de cero residuos.',
    ]
  },
  {
    id: 'photography',
    icon: <Camera className="modalSectionIcon" />,
    title: '4. Fotografía y Grabación',
    content: [
      'Se permite la fotografía y grabación para uso personal. Para uso comercial o profesional se requiere autorización previa de la administración.',
      'Al publicar contenido del parque en redes sociales, solicitamos etiquetar nuestras cuentas oficiales y usar los hashtags designados.',
      'El parque se reserva el derecho de usar fotografías y videos tomados en las instalaciones para fines promocionales, a menos que se indique lo contrario.',
      'Está prohibido el uso de drones sin autorización expresa de la administración del parque.',
      'Se prohíbe la fotografía o grabación de otros visitantes sin su consentimiento explícito.',
    ]
  },
  {
    id: 'schedules',
    icon: <Clock className="modalSectionIcon" />,
    title: '5. Horarios y Reservas',
    content: [
      'Los horarios de atención pueden variar según la temporada. Consulte nuestro sitio web oficial para información actualizada.',
      'Las reservas realizadas a través de nuestra plataforma están sujetas a confirmación y disponibilidad.',
      'Las cancelaciones deben realizarse con al menos 24 horas de anticipación para reembolsos o reprogramaciones.',
      'El parque se reserva el derecho de cerrar áreas específicas por mantenimiento o eventos privados sin previo aviso.',
      'El tiempo máximo de permanencia en ciertas atracciones puede estar limitado en días de alta afluencia.',
      'Los boletos adquiridos son válidos únicamente para la fecha y horario especificados, salvo indicación contraria.',
    ]
  },
  {
    id: 'responsibility',
    icon: <AlertCircle className="modalSectionIcon" />,
    title: '6. Responsabilidad y Limitaciones',
    content: [
      'Cada visitante es responsable de sus pertenencias personales. El parque no se hace responsable por pérdidas o robos.',
      'El acceso a ciertas áreas o actividades puede requerir condiciones físicas específicas. Es responsabilidad del visitante evaluar su capacidad.',
      'El parque cuenta con seguro de responsabilidad civil, sin embargo, se recomienda a los visitantes contar con su propio seguro personal.',
      'La administración se reserva el derecho de admisión y puede solicitar el retiro de visitantes que incumplan estas normas.',
      'El parque no se hace responsable por enfermedades o lesiones derivadas de condiciones médicas preexistentes no declaradas.',
      'Los visitantes deben informar inmediatamente al personal sobre cualquier incidente, accidente o situación de riesgo.',
    ]
  }
];

// ============================================
// COMPONENT
// ============================================

const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose, onOpen }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [showInfoButton, setShowInfoButton] = useState(true);

  // ============================================
  // EFFECTS
  // ============================================

  /**
   * Handle ESC key to close modal
   */
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden'; // Prevent background scroll
      setShowInfoButton(false); // Hide info button when modal is open
      
      // Focus close button for accessibility
      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 100);
    } else {
      setShowInfoButton(true); // Show info button when modal is closed
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  /**
   * Prevent scroll propagation
   */
  useEffect(() => {
    const modal = modalRef.current;
    if (!modal) return;

    const preventScroll = (e: WheelEvent) => {
      e.stopPropagation();
    };

    modal.addEventListener('wheel', preventScroll, { passive: true });
    return () => modal.removeEventListener('wheel', preventScroll);
  }, []);

  // ============================================
  // HANDLERS
  // ============================================

  /**
   * Close modal when clicking backdrop
   */
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  /**
   * Open modal from info button
   */
  const handleInfoButtonClick = () => {
    if (onOpen) {
      onOpen();
    }
  };

  // ============================================
  // RENDER
  // ============================================

  return (
    <>
      {/* Info Button - Fixed position, always visible when modal is closed */}
      {showInfoButton && !isOpen && onOpen && (
        <button
          type="button"
          aria-label="Mostrar términos y condiciones completos"
          className="modalInfoButton"
          onClick={handleInfoButtonClick}
        >
          <Info className="modalInfoButtonIcon" />
        </button>
      )}

      {/* Modal - Only render if open */}
      {isOpen && (
        <div 
          className="modalOverlay"
          onClick={handleBackdropClick}
          role="dialog"
          aria-modal="true"
          aria-labelledby="terms-modal-title"
        >
      <div className="modalContainer" ref={modalRef}>
        {/* Header */}
        <div className="modalHeader">
          <div className="modalTitleGroup">
            <FileText className="modalMainIcon" />
            <h2 id="terms-modal-title" className="modalTitle">
              Términos y Condiciones Completos
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="modalCloseButton"
            aria-label="Cerrar modal de términos y condiciones"
            type="button"
          >
            <X className="modalCloseIcon" />
          </button>
        </div>

        {/* Content */}
        <div className="modalContent">
          {/* Introductory text */}
          <div className="modalIntro">
            <p>
              A continuación se presentan los términos y condiciones completos que rigen el uso 
              de las instalaciones del Parque CEA San Emigdio. Por favor, lea cuidadosamente 
              toda la información antes de proceder con su registro.
            </p>
          </div>

          {/* Terms sections */}
          {FULL_TERMS_SECTIONS.map((section) => (
            <section key={section.id} className="modalSection">
              <div className="modalSectionHeader">
                {section.icon}
                <h3>{section.title}</h3>
              </div>
              <ul className="modalList">
                {section.content.map((item, index) => (
                  <li key={`${section.id}-${index}`}>
                    <CheckCircle2 className="modalCheckIcon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {/* Footer */}
          <div className="modalFooter">
            <p className="modalDate">
              <strong>Última actualización:</strong> 14 de noviembre de 2025
            </p>
            <p className="modalContact">
              Para consultas o aclaraciones, contáctenos en:{' '}
              <a href="mailto:info@parquesanemigdio.com">info@parquesanemigdio.com</a>
            </p>
          </div>
        </div>

        {/* Close button at bottom */}
        <div className="modalActions">
          <button
            onClick={onClose}
            className="modalActionButton"
            type="button"
          >
            <CheckCircle2 className="modalActionIcon" />
            He leído los términos
          </button>
        </div>
      </div>
        </div>
      )}
    </>
  );
};

export default TermsModal;
