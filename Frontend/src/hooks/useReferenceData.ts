import { useState, useEffect } from 'react';
import { referenceDataService, Pais, Departamento, Ciudad, EPS, TipoSangre, Genero, TipoDocumento } from '../services/referenceDataService';
import logger from '../utils/logger';

export interface ReferenceDataState {
    paises: Pais[];
    departamentos: Departamento[];
    ciudades: Ciudad[];
    eps: EPS[];
    tiposSangre: TipoSangre[];
    generos: Genero[];
    tiposDocumento: TipoDocumento[];
    ciudadesPorDepartamento: Record<number, Ciudad[]>;
    isLoading: boolean;
    error: string | null;
}

export const useReferenceData = () => {
    const [state, setState] = useState<ReferenceDataState>({
        paises: [],
        departamentos: [],
        ciudades: [],
        eps: [],
        tiposSangre: [],
        generos: [],
        tiposDocumento: [],
        ciudadesPorDepartamento: {},
        isLoading: true,
        error: null
    });

    // Cargar datos iniciales
    useEffect(() => {
        const loadInitialData = async () => {
            try {
                // Intentamos primero una única llamada que devuelva todo
                const all = await referenceDataService.getAll().catch(() => null);

                if (all && typeof all === 'object') {
                    setState(prev => ({
                        ...prev,
                        paises: all.paises || [],
                        departamentos: all.departamentos || [],
                        eps: all.eps || [],
                        tiposSangre: all.tiposSangre || [],
                        generos: all.generos || [],
                        tiposDocumento: all.tiposDocumento || [],
                        ciudadesPorDepartamento: all.ciudadesPorDepartamento || {},
                        isLoading: false
                    }));
                    return;
                }

                // Si no existe /reference/all, hacemos llamadas individuales como antes
                const [
                    paises,
                    departamentos,
                    eps,
                    tiposSangre,
                    generos,
                    tiposDocumento
                ] = await Promise.all([
                    referenceDataService.getPaises(),
                    referenceDataService.getDepartamentos(),
                    referenceDataService.getEPS(),
                    referenceDataService.getTiposSangre(),
                    referenceDataService.getGeneros(),
                    referenceDataService.getTiposDocumento()
                ]);

                setState(prev => ({
                    ...prev,
                    paises,
                    departamentos,
                    eps,
                    tiposSangre,
                    generos,
                    tiposDocumento,
                    isLoading: false
                }));
            } catch (error) {
                setState(prev => ({
                    ...prev,
                    isLoading: false,
                    error: 'Error al cargar los datos de referencia'
                }));
                logger.error('Error loading reference data:', error);
            }
        };

        loadInitialData();
    }, []);

    // Cargar ciudades por departamento
    const loadCiudadesPorDepartamento = async (departamentoId: number) => {
        if (state.ciudadesPorDepartamento[departamentoId]) {
            return state.ciudadesPorDepartamento[departamentoId];
        }

        try {
            const ciudades = await referenceDataService.getCiudadesPorDepartamento(departamentoId);
            setState(prev => ({
                ...prev,
                ciudadesPorDepartamento: {
                    ...prev.ciudadesPorDepartamento,
                    [departamentoId]: ciudades
                }
            }));
            return ciudades;
        } catch (error) {
            logger.error(`Error loading cities for department ${departamentoId}:`, error);
            return [];
        }
    };

    // Crear una nueva EPS y actualizar el estado local
    const addEPS = async (nombre: string) => {
        try {
            const created = await referenceDataService.createEPS(nombre);
            if (created) {
                setState(prev => ({
                    ...prev,
                    eps: [...prev.eps, created]
                }));
            }
            return created;
        } catch (error) {
            logger.error('Error adding EPS:', error);
            return null;
        }
    };

    // Utilidad para formatear números telefónicos
    const formatPhoneNumber = (
        phoneNumber: string,
        countryIso: string
    ): string => {
        const country = state.paises.find(p => p.codigo_iso === countryIso);
        if (!country) return phoneNumber;
        return referenceDataService.formatPhoneNumber(
            phoneNumber,
            country.formato_telefono,
            country.longitud_telefono
        );
    };

    return {
        ...state,
        loadCiudadesPorDepartamento,
        addEPS,
        formatPhoneNumber
    };
};