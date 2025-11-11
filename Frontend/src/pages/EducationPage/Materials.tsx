import React, { useEffect, useState } from 'react';
import { Button, Popconfirm, message, Row, Col, Empty, Spin } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import Navbar from '../../components/layout/Navbar';
import { usePageTheme } from '../../hooks/usePageTheme';
import { MaterialEducativo } from '../../types/material';
import { MaterialService } from '../../services/materialService';
import { MaterialModal } from '../../components/materials/MaterialModal';
import styles from './Materials.module.css';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const MaterialsPage: React.FC = () => {
  const [materials, setMaterials] = useState<MaterialEducativo[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalLoading, setModalLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialEducativo | undefined>();

  // Aplica el tema visual de la página
  usePageTheme('main-pages', 'pages-educacion');

  useEffect(() => {
    loadMaterials();
  }, []);

  const loadMaterials = async () => {
    try {
      setLoading(true);
      const data = await MaterialService.getAllMaterials();
      setMaterials(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('No se pudieron cargar los materiales educativos.');
      message.error('Error al cargar materiales');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (values: any) => {
    setModalLoading(true);
    try {
      await MaterialService.createMaterial(values);
      await loadMaterials();
      setModalVisible(false);
      message.success('Material creado exitosamente');
    } catch (error) {
      console.error('Error creating material:', error);
      message.error('Error al crear el material');
    } finally {
      setModalLoading(false);
    }
  };

  const handleUpdate = async (values: any) => {
    if (!selectedMaterial) return;
    
    setModalLoading(true);
    try {
      await MaterialService.updateMaterial(selectedMaterial.materialid, values);
      await loadMaterials();
      setModalVisible(false);
      setSelectedMaterial(undefined);
      message.success('Material actualizado exitosamente');
    } catch (error) {
      console.error('Error updating material:', error);
      message.error('Error al actualizar el material');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await MaterialService.deleteMaterial(id);
      await loadMaterials();
      message.success('Material eliminado exitosamente');
    } catch (error) {
      console.error('Error deleting material:', error);
      message.error('Error al eliminar el material');
    }
  };

  const openEditModal = (material: MaterialEducativo) => {
    setSelectedMaterial(material);
    setModalVisible(true);
  };

  if (loading && materials.length === 0) return <LoadingSpinner />;

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-center flex-1 text-white">
            Materiales Educativos
          </h1>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setSelectedMaterial(undefined);
              setModalVisible(true);
            }}
          >
            Nuevo Material
          </Button>
        </div>

        {error && <p className="text-center text-red-500 mb-4">{error}</p>}

        {loading ? (
          <div className="flex justify-center py-8">
            <Spin size="large" />
          </div>
        ) : materials.length === 0 ? (
          <Empty description="No hay materiales disponibles en este momento." />
        ) : (
          <div className={styles.materialsContainer}>
            {materials.map((material) => (
              <div
                key={material.materialid}
                className={`${styles.materialCard} ${styles.fadeIn}`}
              >
                <div className={styles.content}>
                  <h2 className={styles.title}>{material.titulo}</h2>
                  <p className={styles.description}>{material.descripcion}</p>
                  <p className={styles.type}>Tipo: {material.tipo}</p>

                  <div className={styles.footer}>
                    <div className="flex gap-2">
                      {material.urlarchivo && (
                        <Button
                          type="primary"
                          icon={<EyeOutlined />}
                          onClick={() => window.open(material.urlarchivo, "_blank")}
                          className="flex-1"
                        >
                          Ver
                        </Button>
                      )}
                      <Button
                        type="primary"
                        icon={<EditOutlined />}
                        onClick={() => openEditModal(material)}
                      />
                      <Popconfirm
                        title="¿Estás seguro de eliminar este material?"
                        onConfirm={() => handleDelete(material.materialid)}
                        okText="Sí"
                        cancelText="No"
                      >
                        <Button
                          type="primary"
                          danger
                          icon={<DeleteOutlined />}
                        />
                      </Popconfirm>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <MaterialModal
        visible={modalVisible}
        material={selectedMaterial}
        onClose={() => {
          setModalVisible(false);
          setSelectedMaterial(undefined);
        }}
        onSubmit={selectedMaterial ? handleUpdate : handleCreate}
        loading={modalLoading}
      />
    </div>
  );
};

export default MaterialsPage;