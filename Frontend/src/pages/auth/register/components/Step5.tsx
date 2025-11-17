/**
 * @module Step5
 * @description Paso 5 del registro: Términos y Condiciones del Parque CEA San Emigdio
 * @version 1.0.0
 * @author Portal CEA San Emigdio
 */

import React, { useState } from 'react';
import { StepComponentProps, RegisterFormFields } from '../../../../types/forms';
import { FileText, CheckCircle2, AlertCircle, Shield, Users, Camera, Clock } from 'lucide-react';
import '../../../../styles/auth/registerTerms.css';

// ============================================
// TYPES
// ============================================

/** Sección de términos y condiciones */
// NOTE: The full terms content has been removed from this step because
// the reusable `TermsModal` already provides the complete text. Keep a
// short summary here and allow users to open the modal to read the
// full terms.

// ============================================
// COMPONENT
// ============================================

const Step5: React.FC<StepComponentProps> = ({
  formState,
  onFieldChange,
  onOpenModal,
  onReadyChange
}) => {
  const { data, errors } = formState;

  // ============================================
  // EFFECTS - Readiness notification
  // ============================================
  React.useEffect(() => {
    // Forzar ciclo: primero notificar false, luego true en el siguiente tick
    onReadyChange?.(false);
    setTimeout(() => onReadyChange?.(true), 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ============================================
  // STATE
  // ============================================

  const [acceptTerms, setAcceptTerms] = useState(data.aceptaTerminos || false);
  const [acceptPrivacy, setAcceptPrivacy] = useState(data.aceptaPrivacidad || false);
  const [confirmInfo, setConfirmInfo] = useState(data.confirmaInformacion || false);

  // ============================================
  // EFFECTS
  // ============================================

  /**
   * Detectar cuando el usuario ha leído los términos (scroll al final)
   */
  // No scroll detection needed: the full terms modal contains the long text.

  // ============================================
  // HANDLERS
  // ============================================

  /**
   * Maneja el cambio del checkbox de aceptación
   */
  const handleAcceptChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setAcceptTerms(checked);
    onFieldChange('aceptaTerminos' as keyof RegisterFormFields, checked);
  };

  const handlePrivacyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setAcceptPrivacy(checked);
    onFieldChange('aceptaPrivacidad' as keyof RegisterFormFields, checked);
  };

  const handleConfirmChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setConfirmInfo(checked);
    onFieldChange('confirmaInformacion' as keyof RegisterFormFields, checked);
  };

  // ============================================
  // RENDER
  // ============================================

  return (
    <div className="registerTermsStep" role="region" aria-label="Términos y Condiciones">
      {/* Header: Términos y Condiciones (usa estilos de registerTerms.css) */}
      <h1 className="registerTermsTitle">
        Términos y Condiciones
      </h1>

      {/* Contenido con scrollable (sin tarjeta de bienvenida, ahora el mensaje es tooltip) */}
      <div className="registerTermsScrollable">

        {/* Grid de características destacadas */}
        <div className="termsFeatureGrid">
          <div className="termsFeatureCard">
            <div className="termsFeatureIcon termsIconShield">
              <Shield size={20} />
            </div>
            <div className="termsFeatureContent">
              <h3 className="termsFeatureTitle">Seguridad</h3>
              <p className="termsFeatureDesc">Protección de datos personales</p>
            </div>
          </div>

          <div className="termsFeatureCard">
            <div className="termsFeatureIcon termsIconUsers">
              <Users size={20} />
            </div>
            <div className="termsFeatureContent">
              <h3 className="termsFeatureTitle">Comunidad</h3>
              <p className="termsFeatureDesc">Respeto y convivencia</p>
            </div>
          </div>

          <div className="termsFeatureCard">
            <div className="termsFeatureIcon termsIconCamera">
              <Camera size={20} />
            </div>
            <div className="termsFeatureContent">
              <h3 className="termsFeatureTitle">Contenido</h3>
              <p className="termsFeatureDesc">Uso responsable de imágenes</p>
            </div>
          </div>

          <div className="termsFeatureCard">
            <div className="termsFeatureIcon termsIconClock">
              <Clock size={20} />
            </div>
            <div className="termsFeatureContent">
              <h3 className="termsFeatureTitle">Horarios</h3>
              <p className="termsFeatureDesc">Respeto a las normas del parque</p>
            </div>
          </div>
        </div>

        {/* Botón CTA para abrir términos completos */}
        <button
          type="button"
          onClick={onOpenModal}
          className="termsCtaButton"
          aria-label="Leer términos y condiciones completos"
        >
          <FileText size={18} />
          <span>Leer Términos Completos</span>
        </button>

        {/* Tres casillas de aceptación requeridas - Diseño moderno */}
        <div className="termsAcceptSection" role="group" aria-label="Aceptaciones de términos">
          <h3 className="termsAcceptTitle">Aceptar Términos</h3>
          {/* ...checkboxes y errores... */}
          <label 
            className={`termsCheckboxModern ${acceptTerms ? 'checked' : ''}`}
            htmlFor="acceptTerms"
          >
            <input
              type="checkbox"
              id="acceptTerms"
              name="acceptTerms"
              checked={acceptTerms}
              onChange={handleAcceptChange}
              className="termsCheckboxInput"
              aria-required="true"
              aria-invalid="false"
            />
            <span className="termsCheckboxBox">
              {acceptTerms && <CheckCircle2 className="termsCheckboxIcon" />}
            </span>
            <span className="termsCheckboxText">
              He leído y acepto los <strong>términos y condiciones</strong> del Parque CEA San Emigdio
            </span>
          </label>

          <label 
            className={`termsCheckboxModern ${acceptPrivacy ? 'checked' : ''}`}
            htmlFor="acceptPrivacy"
          >
            <input
              type="checkbox"
              id="acceptPrivacy"
              name="acceptPrivacy"
              checked={acceptPrivacy}
              onChange={handlePrivacyChange}
              className="termsCheckboxInput"
              aria-required="true"
              aria-invalid="false"
            />
            <span className="termsCheckboxBox">
              {acceptPrivacy && <CheckCircle2 className="termsCheckboxIcon" />}
            </span>
            <span className="termsCheckboxText">
              Autorizo el <strong>tratamiento de mis datos personales</strong> según la Política de Privacidad
            </span>
          </label>

          <label 
            className={`termsCheckboxModern ${confirmInfo ? 'checked' : ''}`}
            htmlFor="confirmInfo"
          >
            <input
              type="checkbox"
              id="confirmInfo"
              name="confirmInfo"
              checked={confirmInfo}
              onChange={handleConfirmChange}
              className="termsCheckboxInput"
              aria-required="true"
              aria-invalid="false"
            />
            <span className="termsCheckboxBox">
              {confirmInfo && <CheckCircle2 className="termsCheckboxIcon" />}
            </span>
            <span className="termsCheckboxText">
              Confirmo que la <strong>información proporcionada es veraz</strong> y completa
            </span>
          </label>
        </div>
      </div>
      {/* Información adicional eliminada: se gestiona en el modal y/o pie de página legal */}
    </div>
  );
};

export default Step5;
