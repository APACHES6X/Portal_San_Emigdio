import React from 'react';
import { Modal } from 'antd';
import { MaterialEducativo } from '../../types/material';
import { MaterialForm } from './MaterialForm';

interface MaterialModalProps {
    visible: boolean;
    material?: MaterialEducativo;
    onClose: () => void;
    onSubmit: (values: any) => Promise<void>;
    loading: boolean;
}

export const MaterialModal: React.FC<MaterialModalProps> = ({
    visible,
    material,
    onClose,
    onSubmit,
    loading
}) => {
    return (
        <Modal
            title={material ? 'Editar Material Académico' : 'Nuevo Material Académico'}
            open={visible}
            onCancel={onClose}
            footer={null}
            width={700}
        >
            <MaterialForm
                initialValues={material}
                onSubmit={onSubmit}
                loading={loading}
            />
        </Modal>
    );
};
