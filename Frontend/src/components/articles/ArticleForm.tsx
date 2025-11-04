import React, { useState, useEffect } from 'react';
import { Form, Input, Upload, Button, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { Article, ArticleFormData } from '../../types/article';

const { TextArea } = Input;

interface ArticleFormProps {
  initialValues?: Article;
  onSubmit: (values: ArticleFormData) => Promise<void>;
  loading: boolean;
}

export const ArticleForm: React.FC<ArticleFormProps> = ({
  initialValues,
  onSubmit,
  loading
}) => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<any[]>([]);

  // 👇 Actualizar los valores del formulario y archivo cuando cambie el artículo
  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue(initialValues);

      // Si tiene archivo, simula que está cargado
      if (initialValues.urlarchivo) {
        setFileList([
          {
            uid: '-1',
            name: initialValues.urlarchivo.split('/').pop() || 'archivo.pdf',
            status: 'done',
            url: initialValues.urlarchivo
          }
        ]);
      } else {
        setFileList([]);
      }
    } else {
      form.resetFields();
      setFileList([]);
    }
  }, [initialValues, form]);

  const handleSubmit = async (values: any) => {
    try {
      const formData: ArticleFormData = {
        ...values,
        tipoarchivo: 'PDF',
        estado: initialValues ? initialValues.estado : 'Pendiente',
        file: fileList[0]?.originFileObj || null,
        urlarchivo: initialValues?.urlarchivo || ''
      };

      await onSubmit(formData);
      message.success('Artículo guardado exitosamente');

      form.resetFields();
      setFileList([]);
    } catch (error) {
      console.error(error);
      message.error('Error al guardar el artículo');
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      className="article-form"
    >
      <Form.Item
        name="titulo"
        label="Título"
        rules={[{ required: true, message: 'Por favor ingresa el título' }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="resumen"
        label="Resumen"
        rules={[{ required: true, message: 'Por favor ingresa el resumen' }]}
      >
        <TextArea rows={4} />
      </Form.Item>

      <Form.Item
        name="palabrasclave"
        label="Palabras Clave"
        rules={[{ required: true, message: 'Por favor ingresa las palabras clave' }]}
      >
        <Input placeholder="Separadas por comas (ej: ambiente, sostenibilidad, conservación)" />
      </Form.Item>

      <Form.Item name="revista" label="Revista">
        <Input />
      </Form.Item>

      <Form.Item label="Archivo PDF" required>
        <Upload
          accept=".pdf"
          maxCount={1}
          beforeUpload={() => false}
          fileList={fileList}
          onChange={({ fileList }) => setFileList(fileList)}
        >
          <Button icon={<UploadOutlined />}>Seleccionar archivo</Button>
        </Upload>
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading}>
          {initialValues ? 'Actualizar' : 'Crear'} Artículo
        </Button>
      </Form.Item>
    </Form>
  );
};
