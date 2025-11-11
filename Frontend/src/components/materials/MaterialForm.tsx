import React, { useEffect, useState } from 'react';
import { Form, Input, Upload, Button, message, Select } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { MaterialEducativo } from '../../types/material';

const { TextArea } = Input;

interface MaterialFormProps {
  initialValues?: MaterialEducativo;
  onSubmit: (formData: FormData) => Promise<void>;
  loading: boolean;
}

export const MaterialForm: React.FC<MaterialFormProps> = ({
  initialValues,
  onSubmit,
  loading,
}) => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<any[]>([]);

  useEffect(() => {
  if (initialValues) {
    form.setFieldsValue({
      titulo: initialValues.titulo,
      descripcion: initialValues.descripcion,
      tipo: initialValues.tipo,
    });

    // archivo
    if (initialValues.urlarchivo) {
      setFileList([
        {
          uid: '-1',
          name: initialValues.tipo || 'Archivo',
          status: 'done',
          url: initialValues.urlarchivo,
        },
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
      // Tomamos el archivo subido o el que ya estaba
      const file = values.file?.fileList?.[0]?.originFileObj || fileList[0]?.originFileObj;

      const formData = new FormData();
      formData.append('titulo', values.titulo);
      formData.append('descripcion', values.descripcion || ''); // nunca undefined
      formData.append('tipo', values.tipo || '');               // nunca undefined
      if (file) formData.append('file', file);

      await onSubmit(formData);

      form.resetFields();
      setFileList([]);
    } catch (error) {
      console.error(error);
      message.error('Error al guardar el material');
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      initialValues={initialValues}
      className="material-form"
    >
      <Form.Item
        name="titulo"
        label="Título del Material"
        rules={[{ required: true, message: 'Por favor ingresa el título' }]}
      >
        <Input placeholder="Ej: Guía de Conservación de Ecosistemas" />
      </Form.Item>

      <Form.Item
        name="descripcion"
        label="Descripción"
        rules={[{ required: true, message: 'Por favor ingresa una descripción' }]}
      >
        <TextArea rows={4} placeholder="Describe el contenido del material académico" />
      </Form.Item>

      <Form.Item
        name="tipo"
        label="Tipo de Material"
        rules={[{ required: true, message: 'Por favor selecciona el tipo' }]}
      >
        <Select placeholder="Selecciona el tipo de material">
          <Select.Option value="PDF">PDF</Select.Option>
          <Select.Option value="Video">Video</Select.Option>
          <Select.Option value="Imagen">Imagen</Select.Option>
          <Select.Option value="Documento">Documento</Select.Option>
          <Select.Option value="Presentación">Presentación</Select.Option>
        </Select>
      </Form.Item>

      <Form.Item
        name="file"
        label="Archivo"
        rules={[{ required: !initialValues, message: 'Por favor sube un archivo' }]}
      >
        <Upload
          fileList={fileList}
          onRemove={() => setFileList([])}
          beforeUpload={(file) => {
            setFileList([file]);
            return false; // evita upload automático
          }}
          maxCount={1}
        >
          <Button icon={<UploadOutlined />}>Seleccionar archivo</Button>
        </Upload>
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading}>
          {initialValues ? 'Actualizar' : 'Crear'} Material
        </Button>
      </Form.Item>
    </Form>
  );
};
