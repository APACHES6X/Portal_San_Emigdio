import React from 'react';
import { Modal } from 'antd';
import { ActivityForm } from './ActivityForm';

interface ActivityModalProps {
  visible: boolean;
  activity?: any;
  onClose: () => void;
  onSubmit: (values: any) => Promise<void>;
  loading: boolean;
}

export const ActivityModal: React.FC<ActivityModalProps> = ({
  visible,
  activity,
  onClose,
  onSubmit,
  loading
}) => {
  return (
    <Modal
      title={activity ? 'Editar Actividad' : 'Nueva Actividad'}
      open={visible}
      onCancel={onClose}
      footer={null}
      width={700}
    >
      <ActivityForm
        initialValues={activity}
        onSubmit={onSubmit}
        loading={loading}
      />
    </Modal>
  );
};
