import React from 'react';
import { Modal } from 'antd';
import { Article, ArticleFormData } from '../../types/article';
import { ArticleForm } from './ArticleForm';

interface ArticleModalProps {
    visible: boolean;
    article?: Article;
    onClose: () => void;
    onSubmit: (values: ArticleFormData) => Promise<void>;
    loading: boolean;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
    visible,
    article,
    onClose,
    onSubmit,
    loading
}) => {
    return (
        <Modal
            title={article ? 'Editar Artículo' : 'Nuevo Artículo'}
            open={visible}
            onCancel={onClose}
            footer={null}
            width={700}
        >
            <ArticleForm
                initialValues={article}
                onSubmit={onSubmit}
                loading={loading}
            />
        </Modal>
    );
};