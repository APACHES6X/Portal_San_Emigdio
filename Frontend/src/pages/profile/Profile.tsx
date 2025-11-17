import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { User, Mail, UserCheck } from 'lucide-react';
import './styles/profile.css';

/**
 * Profile Page Component
 * 
 * Página de perfil del usuario con:
 * - Información personal
 * - Datos de autenticación
 * - Diseño profesional y moderno
 * - Accesibilidad WCAG 2.1 AA
 */
const Profile: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Si no hay usuario, redirigir a login
  if (!user) {
    return (
      <div className="profile-page-container">
        <div className="profile-card">
          <h1 className="profile-title">Acceso Requerido</h1>
          <p className="profile-info">Por favor inicia sesión para ver tu perfil.</p>
          <button
            onClick={() => navigate('/login')}
            className="profile-button-primary"
          >
            Ir a Login
          </button>
        </div>
      </div>
    );
  }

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

  return (
    <div className="profile-page-container">
      <div className="profile-card">
        {/* Encabezado del perfil */}
        <div className="profile-header">
          <div className="profile-avatar-large">
            <span className="profile-avatar-initial">
              {iniciales}
            </span>
          </div>
          <div className="profile-header-info">
            <h1 className="profile-title">{nombreCompleto || 'Usuario'}</h1>
            <p className="profile-subtitle">Perfil de Usuario</p>
          </div>
        </div>

        {/* Separador */}
        <div className="profile-divider" />

        {/* Información del perfil */}
        <div className="profile-info-section">
          {/* Nombre */}
          <div className="profile-info-item">
            <div className="profile-info-icon">
              <User size={20} />
            </div>
            <div className="profile-info-content">
              <label className="profile-info-label">Nombre Completo</label>
              <p className="profile-info-value">{user.name || 'No disponible'}</p>
            </div>
          </div>

          {/* Email */}
          <div className="profile-info-item">
            <div className="profile-info-icon">
              <Mail size={20} />
            </div>
            <div className="profile-info-content">
              <label className="profile-info-label">Correo Electrónico</label>
              <p className="profile-info-value">{user.email || 'No disponible'}</p>
            </div>
          </div>

          {/* Tipo de Usuario */}
          <div className="profile-info-item">
            <div className="profile-info-icon">
              <UserCheck size={20} />
            </div>
            <div className="profile-info-content">
              <label className="profile-info-label">Tipo de Usuario</label>
              <p className="profile-info-value">
                {user.userType ? user.userType.charAt(0).toUpperCase() + user.userType.slice(1) : 'No disponible'}
              </p>
            </div>
          </div>
        </div>

        {/* Separador */}
        <div className="profile-divider" />

        {/* Botones de acción */}
        <div className="profile-actions">
          <button
            onClick={() => navigate('/')}
            className="profile-button-secondary"
          >
            Volver al Inicio
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;