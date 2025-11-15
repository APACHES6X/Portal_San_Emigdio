export interface FAQ {
  id: number;
  pregunta: string;
  respuesta: string;
}

export interface FAQCreate {
  pregunta: string;
  respuesta: string;
}

export interface FAQUpdate {
  pregunta?: string;
  respuesta?: string;
}
