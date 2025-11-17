import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Eye, ArrowLeft, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { message, Spin, Popconfirm } from 'antd';
import { usePageTheme } from '../../hooks/usePageTheme';
import { ActivityService } from '../../services/activityService';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

interface Actividad {
  actividadid: number;
  nombre: string;
  descripcion: string;
  fecha?: string;
  hora?: string;
  cupomaximo?: number;
  estado?: string;
  destacada?: boolean;
}

const Activities: React.FC = () => {
  const [actividades, setActividades] = useState<Actividad[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalLoading, setModalLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('create');
  const [selectedActividad, setSelectedActividad] = useState<Actividad | null>(null);
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    fecha: '',
    hora: '',
    cupomaximo: 0,
    estado: 'Pendiente'
  });

  const navigate = useNavigate();
  usePageTheme('activities-page');

  useEffect(() => {
    loadActividades();
  }, []);

  const loadActividades = async () => {
    try {
      setLoading(true);
      const data = await ActivityService.getAllActivities();
      
      // Debug solo en desarrollo
      if (import.meta.env.DEV) {
        console.log('✅ Activities loaded:', data);
      }
      
      setActividades(data as Actividad[]);
    } catch (err) {
      console.error('❌ Error loading activities:', err);
      message.error('Error al cargar actividades');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (mode: 'create' | 'edit' | 'view', actividad?: Actividad) => {
    setModalMode(mode);
    if (actividad) {
      setSelectedActividad(actividad);
      setFormData({
        nombre: actividad.nombre,
        descripcion: actividad.descripcion,
        fecha: actividad.fecha || '',
        hora: actividad.hora || '',
        cupomaximo: actividad.cupomaximo || 0,
        estado: actividad.estado || 'Pendiente'
      });
    } else {
      setFormData({ nombre: '', descripcion: '', fecha: '', hora: '', cupomaximo: 0, estado: 'Pendiente' });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedActividad(null);
    setFormData({ nombre: '', descripcion: '', fecha: '', hora: '', cupomaximo: 0, estado: 'Pendiente' });
  };

  const handleSubmit = async () => {
    if (!formData.nombre || !formData.descripcion) {
      message.error('Por favor complete los campos obligatorios (Nombre y Descripción)');
      return;
    }

    setModalLoading(true);
    try {
      if (modalMode === 'create') {
        await ActivityService.createActivity(formData);
        await loadActividades();
        message.success('Actividad creada exitosamente');
      } else if (modalMode === 'edit' && selectedActividad) {
        await ActivityService.updateActivity(selectedActividad.actividadid, formData);
        await loadActividades();
        message.success('Actividad actualizada exitosamente');
      }
      handleCloseModal();
    } catch (error) {
      console.error('Error:', error);
      message.error(modalMode === 'create' ? 'Error al crear la actividad' : 'Error al actualizar la actividad');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await ActivityService.deleteActivity(id);
      await loadActividades();
      message.success('Actividad eliminada exitosamente');
    } catch (error) {
      console.error('Error:', error);
      message.error('Error al eliminar la actividad');
    }
  };

  if (loading && actividades.length === 0) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <button 
              onClick={() => navigate('/dashboard')}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors">
              <ArrowLeft className="w-5 h-5 mr-2" />
              <span className="text-sm font-medium">Volver al dashboard</span>
            </button>
            
            <h1 className="text-3xl font-bold text-gray-900">Actividades</h1>
            
            <button
              onClick={() => handleOpenModal('create')}
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
            >
              <Plus className="w-5 h-5 mr-2" />
              Nueva actividad
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {loading ? (
          <div className="flex justify-center py-12">
            <Spin size="large" />
          </div>
        ) : actividades.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No hay actividades disponibles.</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {actividades.map((actividad) => (
              <div
                key={actividad.actividadid}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200"
              >
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">{actividad.nombre}</h2>
                  
                  <div className="space-y-3 mb-8">
                    <div className="flex items-start">
                      <span className="text-sm font-medium text-gray-500 w-32">Descripción:</span>
                      <span className="text-sm text-gray-700 flex-1">{actividad.descripcion}</span>
                    </div>
                    {actividad.fecha && (
                      <div className="flex items-center">
                        <span className="text-sm font-medium text-gray-500 w-32">Fecha:</span>
                        <span className="text-sm text-gray-700">
                          {new Date(actividad.fecha).toLocaleDateString('es-ES')}
                        </span>
                      </div>
                    )}
                    {actividad.hora && (
                      <div className="flex items-center">
                        <span className="text-sm font-medium text-gray-500 w-32">Hora:</span>
                        <span className="text-sm text-gray-700">{actividad.hora}</span>
                      </div>
                    )}
                    {actividad.cupomaximo && (
                      <div className="flex items-center">
                        <span className="text-sm font-medium text-gray-500 w-32">Cupo máximo:</span>
                        <span className="text-sm text-gray-700">{actividad.cupomaximo}</span>
                      </div>
                    )}
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-500 w-32">Estado:</span>
                      <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
                        {actividad.estado || 'Pendiente'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenModal('view', actividad)}
                      className="flex-1 flex items-center justify-center px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Ver
                    </button>
                    <button
                      onClick={() => handleOpenModal('edit', actividad)}
                      className="p-2.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <Popconfirm
                      title="¿Estás seguro de eliminar esta actividad?"
                      description="Esta acción no se puede deshacer."
                      onConfirm={() => handleDelete(actividad.actividadid)}
                      okText="Sí"
                      cancelText="No"
                    >
                      <button
                        className="p-2.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </Popconfirm>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center rounded-t-2xl">
              <h2 className="text-2xl font-bold text-gray-900">
                {modalMode === 'create' && 'Nueva Actividad'}
                {modalMode === 'edit' && 'Editar Actividad'}
                {modalMode === 'view' && 'Detalles de la Actividad'}
              </h2>
              <button
                onClick={handleCloseModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6">
              {modalMode === 'view' ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Nombre</label>
                    <p className="text-gray-900 text-lg">{selectedActividad?.nombre}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Descripción</label>
                    <p className="text-gray-700">{selectedActividad?.descripcion}</p>
                  </div>
                  {selectedActividad?.fecha && (
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Fecha</label>
                      <p className="text-gray-700">
                        {new Date(selectedActividad.fecha).toLocaleDateString('es-ES')}
                      </p>
                    </div>
                  )}
                  {selectedActividad?.hora && (
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Hora</label>
                      <p className="text-gray-700">{selectedActividad.hora}</p>
                    </div>
                  )}
                  {selectedActividad?.cupomaximo && (
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Cupo Máximo</label>
                      <p className="text-gray-700">{selectedActividad.cupomaximo}</p>
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Estado</label>
                    <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-medium">
                      {selectedActividad?.estado || 'Pendiente'}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      placeholder="Ingrese el nombre de la actividad"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Descripción *
                    </label>
                    <textarea
                      value={formData.descripcion}
                      onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Descripción de la actividad"
                      rows={4}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Fecha
                    </label>
                    <input
                      type="date"
                      value={formData.fecha}
                      onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Hora
                    </label>
                    <input
                      type="time"
                      value={formData.hora}
                      onChange={(e) => setFormData({ ...formData, hora: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Cupo Máximo
                    </label>
                    <input
                      type="number"
                      value={formData.cupomaximo}
                      onChange={(e) => setFormData({ ...formData, cupomaximo: parseInt(e.target.value) || 0 })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      placeholder="Ej: 30"
                      min="0"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Estado
                    </label>
                    <select
                      value={formData.estado}
                      onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    >
                      <option value="Pendiente">Pendiente</option>
                      <option value="En Curso">En Curso</option>
                      <option value="Finalizada">Finalizada</option>
                      <option value="Cancelada">Cancelada</option>
                    </select>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={handleCloseModal}
                      className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={handleSubmit}
                      disabled={modalLoading}
                      className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {modalLoading ? 'Guardando...' : (modalMode === 'create' ? 'Crear' : 'Guardar Cambios')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Activities;