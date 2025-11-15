import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Eye, ArrowLeft, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { message, Spin, Popconfirm } from 'antd';
import { usePageTheme } from '../../hooks/usePageTheme';
import { eventosService } from '../../services/eventosService';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

interface Evento {
  id: string;
  titulo: string;
  descripcion: string;
  fecha: string;
  ubicacion: string;
}

function EventosDashboard() {
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalLoading, setModalLoading] = useState(false);

  const navigate = useNavigate();
  usePageTheme('main-pages', 'pages-noticias');

  useEffect(() => {
    loadEventos();
  }, []);

  const loadEventos = async () => {
    try {
      setLoading(true);
      const data = await eventosService.getAll();
      const transformed = (data || []).map((e: any) => ({
        id: e.eventoid?.toString() || e.id?.toString() || '',
        titulo: e.titulo || e.title || '',
        descripcion: e.descripcion || e.description || '',
        fecha: e.fecha || e.date || '',
        ubicacion: e.ubicacion || e.location || ''
      }));
      setEventos(transformed);
    } catch (err) {
      console.error(err);
      message.error('Error al cargar eventos');
    } finally {
      setLoading(false);
    }
  };

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('create');
  const [selectedEvento, setSelectedEvento] = useState<Evento | null>(null);
  const [formData, setFormData] = useState({ titulo: '', descripcion: '', fecha: '', ubicacion: '' });

  const handleOpenModal = (mode: 'create' | 'edit' | 'view', evento?: Evento) => {
    setModalMode(mode);
    if (evento) {
      setSelectedEvento(evento);
      setFormData({ titulo: evento.titulo, descripcion: evento.descripcion, fecha: evento.fecha, ubicacion: evento.ubicacion });
    } else {
      setFormData({ titulo: '', descripcion: '', fecha: '', ubicacion: '' });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedEvento(null);
    setFormData({ titulo: '', descripcion: '', fecha: '', ubicacion: '' });
  };

  const handleSubmit = async () => {
    if (!formData.titulo || !formData.descripcion || !formData.fecha) {
      message.error('Por favor complete los campos requeridos');
      return;
    }

    setModalLoading(true);
    try {
      const payload: any = { titulo: formData.titulo, descripcion: formData.descripcion, fecha: formData.fecha, ubicacion: formData.ubicacion };

      if (modalMode === 'create') {
        await eventosService.create(payload);
        message.success('Evento creado exitosamente');
      } else if (modalMode === 'edit' && selectedEvento) {
        const id = parseInt(selectedEvento.id);
        await eventosService.update(id, payload);
        message.success('Evento actualizado exitosamente');
      }

      await loadEventos();
      handleCloseModal();
    } catch (error) {
      console.error('Error:', error);
      message.error(modalMode === 'create' ? 'Error al crear el evento' : 'Error al actualizar el evento');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const numId = parseInt(id);
      await eventosService.delete(numId);
      await loadEventos();
      message.success('Evento eliminado exitosamente');
    } catch (error) {
      console.error('Error:', error);
      message.error('Error al eliminar el evento');
    }
  };

  if (loading) return <LoadingSpinner />;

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

            <h1 className="text-3xl font-bold text-gray-900">Eventos</h1>

            <button
              onClick={() => handleOpenModal('create')}
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
            >
              <Plus className="w-5 h-5 mr-2" />
              Nuevo evento
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {eventos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No hay eventos disponibles.</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {eventos.map((e) => (
              <div
                key={e.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200"
              >
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">{e.titulo}</h2>
                  
                  <div className="space-y-3 mb-8">
                    <div className="flex items-start">
                      <span className="text-sm font-medium text-gray-500 w-32">Descripción:</span>
                      <span className="text-sm text-gray-700 flex-1 line-clamp-2">{e.descripcion}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-500 w-32">Fecha:</span>
                      <span className="text-sm text-gray-700 flex-1">{e.fecha}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-500 w-32">Ubicación:</span>
                      <span className="text-sm text-gray-700 flex-1">{e.ubicacion}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenModal('view', e)}
                      className="flex-1 flex items-center justify-center px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Ver
                    </button>
                    <button
                      onClick={() => handleOpenModal('edit', e)}
                      className="p-2.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <Popconfirm
                      title="¿Estás seguro de eliminar este evento?"
                      description="Esta acción no se puede deshacer."
                      onConfirm={() => handleDelete(e.id)}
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
                {modalMode === 'create' && 'Nuevo Evento'}
                {modalMode === 'edit' && 'Editar Evento'}
                {modalMode === 'view' && 'Detalles del Evento'}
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
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Título</label>
                    <p className="text-gray-900 text-lg">{selectedEvento?.titulo}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Descripción</label>
                    <p className="text-gray-700">{selectedEvento?.descripcion}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Fecha</label>
                    <p className="text-gray-700">{selectedEvento?.fecha}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Ubicación</label>
                    <p className="text-gray-700">{selectedEvento?.ubicacion}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Título *</label>
                    <input
                      type="text"
                      value={formData.titulo}
                      onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      placeholder="Ingrese el título del evento"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Descripción *</label>
                    <textarea
                      value={formData.descripcion}
                      onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Descripción del evento"
                      rows={4}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Fecha *</label>
                    <input
                      type="date"
                      value={formData.fecha}
                      onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Ubicación</label>
                    <input
                      type="text"
                      value={formData.ubicacion}
                      onChange={(e) => setFormData({ ...formData, ubicacion: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      placeholder="Ubicación del evento"
                    />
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
}

export default EventosDashboard;