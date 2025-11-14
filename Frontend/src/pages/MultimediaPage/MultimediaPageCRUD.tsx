import React, { useEffect, useState } from 'react';
import { Button, Popconfirm, message, Empty, Spin } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined, PlayCircleOutlined, FileImageOutlined, SoundOutlined } from '@ant-design/icons';
import Navbar from '../../components/layout/Navbar';
import { usePageTheme } from '../../hooks/usePageTheme';
import { MultimediaItem } from '../../types/multimedia';
import { MultimediaService } from '../../services/multimediaService';
import { MultimediaModal } from '../../components/multimedia/MultimediaModal';
import styles from './MultimediaPage.module.css';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const MultimediaPageCRUD: React.FC = () => {
  const [multimedia, setMultimedia] = useState<MultimediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalLoading, setModalLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MultimediaItem | undefined>();

  // Aplica el tema visual de la página
  usePageTheme('main-pages', 'page-multimedia');

  useEffect(() => {
    loadMultimedia();
  }, []);

  const loadMultimedia = async () => {
    try {
      setLoading(true);
      const data = await MultimediaService.getAllMultimedia();
      console.log('Multimedia data received:', data);
      setMultimedia(data);
      setError(null);
    } catch (err) {
      console.error('Error loading multimedia:', err);
      setError('No se pudieron cargar los archivos multimedia.');
      message.error('Error al cargar multimedia');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (formData: FormData) => {
    setModalLoading(true);
    try {
      await MultimediaService.createMultimedia(formData);
      await loadMultimedia();
      setModalVisible(false);
      message.success('Archivo multimedia creado exitosamente');
    } catch (error) {
      console.error('Error creating multimedia:', error);
      message.error('Error al crear el archivo multimedia');
    } finally {
      setModalLoading(false);
    }
  };

  const handleUpdate = async (formData: FormData) => {
    if (!selectedItem) return;
    
    setModalLoading(true);
    try {
      await MultimediaService.updateMultimedia(selectedItem.id, formData);
      await loadMultimedia();
      setModalVisible(false);
      setSelectedItem(undefined);
      message.success('Archivo multimedia actualizado exitosamente');
    } catch (error) {
      console.error('Error updating multimedia:', error);
      message.error('Error al actualizar el archivo multimedia');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await MultimediaService.deleteMultimedia(id);
      await loadMultimedia();
      message.success('Archivo multimedia eliminado exitosamente');
    } catch (error) {
      console.error('Error deleting multimedia:', error);
      message.error('Error al eliminar el archivo multimedia');
    }
  };

  const openEditModal = (item: MultimediaItem) => {
    setSelectedItem(item);
    setModalVisible(true);
  };

  const getTypeClass = (tipo: string) => {
    switch (tipo.toLowerCase()) {
      case 'video':
        return styles.typeVideo;
      case 'imagen':
      case 'image':
        return styles.typeImagen;
      case 'audio':
        return styles.typeAudio;
      default:
        return '';
    }
  };

  const getTypeIcon = (tipo: string) => {
    switch (tipo.toLowerCase()) {
      case 'video':
        return <PlayCircleOutlined style={{ fontSize: 48 }} />;
      case 'imagen':
      case 'image':
        return <FileImageOutlined style={{ fontSize: 48 }} />;
      case 'audio':
        return <SoundOutlined style={{ fontSize: 48 }} />;
      default:
        return <FileImageOutlined style={{ fontSize: 48 }} />;
    }
  };

  const renderMediaPreview = (item: MultimediaItem) => {
    const fileType = item.fileType.toLowerCase();
    if ((fileType === 'imagen' || fileType === 'image') && item.fileUrl) {
      return (
        <img 
          src={item.fileUrl} 
          alt={item.title}
          className={styles.mediaPreview}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      );
    }
    
    return (
      <div className={styles.mediaPreview}>
        {getTypeIcon(item.fileType)}
      </div>
    );
  };

  if (loading && multimedia.length === 0) return <LoadingSpinner />;

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-center flex-1 text-white">
            Gestión de Multimedia
          </h1>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setSelectedItem(undefined);
              setModalVisible(true);
            }}
            size="large"
          >
            Nuevo Multimedia
          </Button>
        </div>

        {error && <p className="text-center text-red-500 mb-4">{error}</p>}

        {loading ? (
          <div className="flex justify-center py-8">
            <Spin size="large" />
          </div>
        ) : multimedia.length === 0 ? (
          <Empty description="No hay archivos multimedia disponibles en este momento." />
        ) : (
          <div className={styles.multimediaContainer}>
            {multimedia.map((item) => (
              <div
                key={item.id}
                className={`${styles.multimediaCard} ${styles.fadeIn}`}
              >
                {renderMediaPreview(item)}

                <div className={styles.content}>
                  <h2 className={styles.title}>{item.title}</h2>
                  <p className={styles.description}>
                    {item.description || 'Sin descripción'}
                  </p>
                  <span className={`${styles.type} ${getTypeClass(item.fileType)}`}>
                    {item.fileType}
                  </span>

                  <div className={styles.footer}>
                    <div className="flex gap-2 w-full">
                      {item.fileUrl && (
                        <Button
                          type="primary"
                          icon={<EyeOutlined />}
                          onClick={() => window.open(item.fileUrl, "_blank")}
                          className="flex-1"
                        >
                          Ver
                        </Button>
                      )}
                      <Button
                        type="default"
                        icon={<EditOutlined />}
                        onClick={() => openEditModal(item)}
                      />
                      <Popconfirm
                        title="¿Estás seguro de eliminar este archivo?"
                        onConfirm={() => handleDelete(item.id)}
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

      <MultimediaModal
        visible={modalVisible}
        multimedia={selectedItem}
        onClose={() => {
          setModalVisible(false);
          setSelectedItem(undefined);
        }}
        onSubmit={selectedItem ? handleUpdate : handleCreate}
        loading={modalLoading}
      />
    </div>
  );
};

export default MultimediaPageCRUD;
