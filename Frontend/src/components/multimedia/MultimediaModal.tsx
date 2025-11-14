
import React from 'react';
import { Modal } from 'antd';
import { MultimediaForm } from './MultimediaForm';
import { MultimediaItem } from '../../types/multimedia';

interface MultimediaModalProps {
  visible: boolean;
  multimedia?: MultimediaItem;
  onClose: () => void;
  onSubmit: (formData: FormData) => Promise<void>;
  loading: boolean;
}

export const MultimediaModal: React.FC<MultimediaModalProps> = ({
  visible,
  multimedia,
  onClose,
  onSubmit,
  loading,
}) => {
  return (
    <Modal
      title={multimedia ? 'Editar Multimedia' : 'Nuevo Archivo Multimedia'}
      open={visible}
      onCancel={onClose}
      footer={null}
      width={600}
      destroyOnHidden={true}
    >
      <MultimediaForm
        initialValues={multimedia}
        onSubmit={onSubmit}
        loading={loading}
      />
    </Modal>
  );
};
