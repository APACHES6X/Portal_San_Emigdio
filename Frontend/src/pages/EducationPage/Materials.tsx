import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Eye, ArrowLeft, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { message, Spin, Popconfirm } from 'antd';
import { usePageTheme } from '../../hooks/usePageTheme';
import { MaterialEducativo } from '../../types/material';
import { MaterialService } from '../../services/materialService';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

interface Material {
  id: string;
  titulo: string;
  descripcion: string;
  tipoMaterial: string;
  archivo: string;
}

export default function MaterialAcademico() {
  const [materiales, setMateriales] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalLoading, setModalLoading] = useState(false);

  const navigate = useNavigate();
  usePageTheme('main-pages', 'pages-educacion');

  useEffect(() => {
    loadMateriales();
  }, []);

  const loadMateriales = async () => {
    try {
      setLoading(true);
      const data = await MaterialService.getAllMaterials();
      const materialesTransformados = data.map((m: MaterialEducativo) => ({
        id: m.materialid.toString(),
        titulo: m.titulo,
        descripcion: m.descripcion || '',
        tipoMaterial: m.tipo || '',
        archivo: m.urlarchivo || ''
      }));
      setMateriales(materialesTransformados);
    } catch (err) {
      console.error(err);
      message.error('Error al cargar materiales');
    } finally {
      setLoading(false);
    }
  };

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('create');
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    tipoMaterial: '',
    archivo: ''
  });

  const handleOpenModal = (mode: 'create' | 'edit' | 'view', material?: Material) => {
    setModalMode(mode);
    if (material) {
      setSelectedMaterial(material);
      setFormData({
        titulo: material.titulo,
        descripcion: material.descripcion,
        tipoMaterial: material.tipoMaterial,
        archivo: material.archivo
      });
    } else {
      setFormData({ titulo: '', descripcion: '', tipoMaterial: '', archivo: '' });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedMaterial(null);
    setFormData({ titulo: '', descripcion: '', tipoMaterial: '', archivo: '' });
  };

  const handleSubmit = async () => {
    if (!formData.titulo || !formData.descripcion || !formData.tipoMaterial || !formData.archivo) {
      message.error('Por favor complete todos los campos');
      return;
    }

    setModalLoading(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('titulo', formData.titulo);
      formDataToSend.append('descripcion', formData.descripcion);
      formDataToSend.append('tipo', formData.tipoMaterial);
      formDataToSend.append('urlarchivo', formData.archivo);

      if (modalMode === 'create') {
        await MaterialService.createMaterial(formDataToSend);
        message.success('Material creado exitosamente');
      } else if (modalMode === 'edit' && selectedMaterial) {
        const id = parseInt(selectedMaterial.id);
        await MaterialService.updateMaterial(id, formDataToSend);
        message.success('Material actualizado exitosamente');
      }
      await loadMateriales();
      handleCloseModal();
    } catch (error) {
      console.error('Error:', error);
      message.error(modalMode === 'create' ? 'Error al crear el material' : 'Error al actualizar el material');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const numId = parseInt(id);
      await MaterialService.deleteMaterial(numId);
      await loadMateriales();
      message.success('Material eliminado exitosamente');
    } catch (error) {
      console.error('Error:', error);
      message.error('Error al eliminar el material');
    }
  };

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
            
            <h1 className="text-3xl font-bold text-gray-900">Material Académico</h1>
            
            <button
              onClick={() => handleOpenModal('create')}
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
            >
              <Plus className="w-5 h-5 mr-2" />
              Nuevo material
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
        ) : materiales.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No hay materiales disponibles.</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {materiales.map((material) => (
              <div
                key={material.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200"
              >
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">{material.titulo}</h2>
                  
                  <div className="space-y-3 mb-8">
                    <div className="flex items-start">
                      <span className="text-sm font-medium text-gray-500 w-32">Descripción:</span>
                      <span className="text-sm text-gray-700 flex-1">{material.descripcion}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-500 w-32">Tipo de material:</span>
                      <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
                        {material.tipoMaterial}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-500 w-32">Archivo:</span>
                      <span className="text-sm text-gray-700 truncate flex-1">{material.archivo}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenModal('view', material)}
                      className="flex-1 flex items-center justify-center px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Ver
                    </button>
                    <button
                      onClick={() => handleOpenModal('edit', material)}
                      className="p-2.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <Popconfirm
                      title="¿Estás seguro de eliminar este material?"
                      description="Esta acción no se puede deshacer."
                      onConfirm={() => handleDelete(material.id)}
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
                {modalMode === 'create' && 'Nuevo Material'}
                {modalMode === 'edit' && 'Editar Material'}
                {modalMode === 'view' && 'Detalles del Material'}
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
                    <p className="text-gray-900 text-lg">{selectedMaterial?.titulo}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Descripción</label>
                    <p className="text-gray-700">{selectedMaterial?.descripcion}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Tipo de Material</label>
                    <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-medium">
                      {selectedMaterial?.tipoMaterial}
                    </span>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Archivo</label>
                    <p className="text-gray-700">{selectedMaterial?.archivo}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Título *
                    </label>
                    <input
                      type="text"
                      value={formData.titulo}
                      onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      placeholder="Ingrese el título del material"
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
                      placeholder="Descripción del material"
                      rows={4}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Tipo de Material *
                    </label>
                    <select
                      value={formData.tipoMaterial}
                      onChange={(e) => setFormData({ ...formData, tipoMaterial: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    >
                      <option value="">Seleccione un tipo</option>
                      <option value="PDF">PDF</option>
                      <option value="Video">Video</option>
                      <option value="Documento">Documento</option>
                      <option value="Presentación">Presentación</option>
                      <option value="Audio">Audio</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nombre del Archivo *
                    </label>
                    <input
                      type="text"
                      value={formData.archivo}
                      onChange={(e) => setFormData({ ...formData, archivo: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      placeholder="ejemplo.pdf"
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