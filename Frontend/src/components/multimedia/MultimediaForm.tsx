
import React, { useEffect, useState } from 'react';
import { Form, Input, Upload, Button, message, Select } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { MultimediaItem } from '../../types/multimedia';

const { TextArea } = Input;

interface MultimediaFormProps {
  initialValues?: MultimediaItem;
  onSubmit: (formData: FormData) => Promise<void>;
  loading: boolean;
}

export const MultimediaForm: React.FC<MultimediaFormProps> = ({
  initialValues,
  onSubmit,
  loading,
}) => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<any[]>([]);

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue({
        title: initialValues.title,
        description: initialValues.description,
      });

      // Si hay archivo previo, mostrarlo
      if (initialValues.fileUrl) {
        setFileList([
          {
            uid: '-1',
            name: initialValues.title || 'Archivo multimedia',
            status: 'done',
            url: initialValues.fileUrl,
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
      const file = values.file?.fileList?.[0]?.originFileObj || fileList[0]?.originFileObj;

      const formData = new FormData();
      formData.append('title', values.title);
      formData.append('description', values.description || '');
      
      // Obtener userId del localStorage si existe
      const userStr = localStorage.getItem('user');
      if (userStr) {
        try {
          const userData = JSON.parse(userStr);
          if (userData.user?.usuarioid) {
            formData.append('userId', userData.user.usuarioid.toString());
          }
        } catch (e) {
          console.warn('No se pudo parsear user data:', e);
        }
      }
      
      if (file) {
        formData.append('file', file);
      }

      await onSubmit(formData);

      form.resetFields();
      setFileList([]);
    } catch (error) {
      console.error(error);
      message.error('Error al guardar el archivo multimedia');
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      initialValues={initialValues}
      className="multimedia-form"
    >
      <Form.Item
        name="title"
        label="Título"
        rules={[{ required: true, message: 'Por favor ingresa el título' }]}
      >
        <Input placeholder="Ej: Video de capacitación ambiental" />
      </Form.Item>

      <Form.Item
        name="description"
        label="Descripción"
        rules={[{ required: true, message: 'Por favor ingresa una descripción' }]}
      >
        <TextArea rows={4} placeholder="Describe el contenido multimedia" />
      </Form.Item>

      <Form.Item
        name="file"
        label="Archivo"
        rules={[{ required: !initialValues, message: 'Por favor sube un archivo' }]}
        extra="El tipo de archivo se detectará automáticamente (video, imagen o audio)"
      >
        <Upload
          fileList={fileList}
          onRemove={() => setFileList([])}
          beforeUpload={(file) => {
            setFileList([file]);
            return false; // Evita upload automático
          }}
          maxCount={1}
          accept="video/*,image/*,audio/*"
        >
          <Button icon={<UploadOutlined />}>Seleccionar archivo</Button>
        </Upload>
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading} block>
          {initialValues ? 'Actualizar' : 'Crear'} Multimedia
        </Button>
      </Form.Item>
    </Form>
  );
};
