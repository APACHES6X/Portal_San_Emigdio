import React, { useState } from 'react';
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
  const [fileList, setFileList] = useState<any[]>([]); // 👈 estado para el Upload

  const handleSubmit = async (values: any) => {
    try {
      const formData: ArticleFormData = {
        titulo: values.titulo,
        resumen: values.resumen,
        palabrasclave: values.palabrasclave,
        revista: values.revista,
        tipoarchivo: 'PDF',
        estado: 'Pendiente',
        urlarchivo: values.urlarchivo,
        file: fileList[0]?.originFileObj // 👈 aquí usamos el estado
      };
      console.log('submit', formData);

      await onSubmit(formData);
      form.resetFields();
      setFileList([]); // 👈 limpiamos después del submit
      message.success('Artículo guardado exitosamente');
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
      initialValues={initialValues}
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

      <Form.Item
        name="revista"
        label="Revista"
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Archivo PDF"
        required
      >
        <Upload
          accept=".pdf"
          maxCount={1}
          beforeUpload={() => false} // 👈 evita subida automática
          fileList={fileList} // 👈 aquí usamos fileList, no "value"
          onChange={({ fileList }) => setFileList(fileList)} // 👈 manejamos cambios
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
