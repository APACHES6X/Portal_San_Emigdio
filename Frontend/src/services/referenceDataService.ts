import api from './api';

export interface Pais {
    id: number;
    nombre: string;
    codigo_iso: string;
    codigo_telefono: string;
    bandera_url: string | null;
    formato_telefono: string | null;
    longitud_telefono: number | null;
}

export interface Departamento {
    id: number;
    nombre: string;
    codigo: string | null;
}

export interface Ciudad {
    id: number;
    nombre: string;
    departamento_id: number;
    codigo: string | null;
}

export interface EPS {
    id: number;
    nombre: string;
    codigo: string | null;
    estado: boolean;
}

export interface TipoSangre {
    id: number;
    tipo: string;
}

export interface Genero {
    id: number;
    nombre: string;
}

export interface TipoDocumento {
    id: number;
    nombre: string;
    codigo: string;
}

class ReferenceDataService {
    public async getAll(): Promise<any> {
        const response = await api.get('/reference/all');
        return response.data;
    }
    public async getPaises(): Promise<Pais[]> {
        const response = await api.get('/reference/paises');
        const d = response.data;
        if (Array.isArray(d)) return d as Pais[];
        if (d && Array.isArray(d.rows)) return d.rows as Pais[];
        if (d && Array.isArray(d.data)) return d.data as Pais[];
        return [];
    }

    public async getDepartamentos(): Promise<Departamento[]> {
        const response = await api.get('/reference/departamentos');
        const d = response.data;
        if (Array.isArray(d)) return d as Departamento[];
        if (d && Array.isArray(d.rows)) return d.rows as Departamento[];
        if (d && Array.isArray(d.data)) return d.data as Departamento[];
        return [];
    }

    public async getCiudadesPorDepartamento(departamentoId: number): Promise<Ciudad[]> {
        const response = await api.get(`/reference/ciudades/${departamentoId}`);
        const d = response.data;
        if (Array.isArray(d)) return d as Ciudad[];
        if (d && Array.isArray(d.rows)) return d.rows as Ciudad[];
        if (d && Array.isArray(d.data)) return d.data as Ciudad[];
        return [];
    }

    public async getEPS(): Promise<EPS[]> {
        const response = await api.get('/reference/eps');
        const d = response.data;
        if (Array.isArray(d)) return d as EPS[];
        if (d && Array.isArray(d.rows)) return d.rows as EPS[];
        if (d && Array.isArray(d.data)) return d.data as EPS[];
        return [];
    }

    public async createEPS(nombre: string): Promise<EPS | null> {
        try {
            const response = await api.post('/reference/eps', { nombre });
            const d = response.data;
            if (!d) return null;
            // Normalizar forma
            return {
                id: d.id ?? d.epsid ?? null,
                nombre: d.nombre ?? d.nombreeps ?? String(nombre),
                codigo: d.codigo ?? null,
                estado: d.estado ?? true
            } as EPS;
        } catch (error) {
            console.error('Error creando EPS:', error);
            return null;
        }
    }

    public async getTiposSangre(): Promise<TipoSangre[]> {
        const response = await api.get('/reference/tipos-sangre');
        const d = response.data;
        if (Array.isArray(d)) return d as TipoSangre[];
        if (d && Array.isArray(d.rows)) return d.rows as TipoSangre[];
        if (d && Array.isArray(d.data)) return d.data as TipoSangre[];
        return [];
    }

    public async getGeneros(): Promise<Genero[]> {
        const response = await api.get('/reference/generos');
        const d = response.data;
        if (Array.isArray(d)) return d as Genero[];
        if (d && Array.isArray(d.rows)) return d.rows as Genero[];
        if (d && Array.isArray(d.data)) return d.data as Genero[];
        return [];
    }

    public async getTiposDocumento(): Promise<TipoDocumento[]> {
        const response = await api.get('/reference/tipos-documento');
        const d = response.data;
        if (Array.isArray(d)) return d as TipoDocumento[];
        if (d && Array.isArray(d.rows)) return d.rows as TipoDocumento[];
        if (d && Array.isArray(d.data)) return d.data as TipoDocumento[];
        return [];
    }

    // Método de utilidad para formatear números telefónicos
    public formatPhoneNumber(
        phoneNumber: string,
        formato: string | null,
        longitud: number | null
    ): string {
        if (!formato || !longitud) return phoneNumber;
        
        // Remover todos los caracteres no numéricos
        const cleaned = phoneNumber.replace(/\D/g, '');
        
        // Si el número no tiene la longitud correcta, devolver sin formato
        if (cleaned.length !== longitud) return phoneNumber;
        
        // Aplicar el formato
        return formato.replace(/9/g, (_, i) => cleaned[i] || '');
    }
}

export const referenceDataService = new ReferenceDataService();