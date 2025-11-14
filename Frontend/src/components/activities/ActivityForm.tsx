import React, { useEffect } from 'react';
import { Form, Input, Button, message, Select } from 'antd';

const { TextArea } = Input;

interface ActivityFormProps {
  initialValues?: any;
  onSubmit: (formData: any) => Promise<void>;
  loading: boolean;
}

export const ActivityForm: React.FC<ActivityFormProps> = ({
  initialValues,
  onSubmit,
  loading,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue({
        titulo: initialValues.titulo,
        descripcion: initialValues.descripcion,
        tipoActividad: initialValues.tipoActividad,
        archivo: initialValues.archivo,
      });
    } else {
      form.resetFields();
    }
  }, [initialValues, form]);

  const handleSubmit = async (values: any) => {
    try {
      const formData = {
        titulo: values.titulo,
        descripcion: values.descripcion || '',
        tipoActividad: values.tipoActividad || '',
        archivo: values.archivo || '',
      };

      await onSubmit(formData);
      form.resetFields();
    } catch (error) {
      console.error(error);
      message.error('Error al guardar la actividad');
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      initialValues={initialValues}
      className="activity-form"
    >
      <Form.Item
        name="titulo"
        label="Título de la Actividad"
        rules={[{ required: true, message: 'Por favor ingresa el título' }]}
      >
        <Input placeholder="Ej: Taller de Conservación" />
      </Form.Item>

      <Form.Item
        name="descripcion"
        label="Descripción"
        rules={[{ required: true, message: 'Por favor ingresa una descripción' }]}
      >
        <TextArea rows={4} placeholder="Describe la actividad" />
      </Form.Item>

      <Form.Item
        name="tipoActividad"
        label="Tipo de Actividad"
        rules={[{ required: true, message: 'Por favor selecciona el tipo' }]}
      >
        <Select placeholder="Selecciona el tipo de actividad">
          <Select.Option value="Taller">Taller</Select.Option>
          <Select.Option value="Conferencia">Conferencia</Select.Option>
          <Select.Option value="Excursión">Excursión</Select.Option>
          <Select.Option value="Seminario">Seminario</Select.Option>
          <Select.Option value="Práctica">Práctica</Select.Option>
        </Select>
      </Form.Item>

      <Form.Item
        name="archivo"
        label="Recurso / Enlace"
        rules={[{ required: true, message: 'Por favor ingresa un recurso o enlace' }]}
      >
        <Input placeholder="https://ejemplo.com/recurso" />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading}>
          {initialValues ? 'Actualizar' : 'Crear'} Actividad
        </Button>
      </Form.Item>
    </Form>
  );
};
