import { useState } from 'react';
import { useReferenceData } from '../hooks/useReferenceData';
import type { Ciudad } from '../services/referenceDataService';

const TestComponent = () => {
    const {
        paises,
        departamentos,
        eps,
        tiposSangre,
        generos,
        tiposDocumento,
        loadCiudadesPorDepartamento,
        isLoading,
        error,
        formatPhoneNumber
    } = useReferenceData();

    const [selectedDepartamentoId, setSelectedDepartamentoId] = useState<number | null>(null);
    const [ciudades, setCiudades] = useState<Ciudad[]>([]);

    const handleDepartamentoChange = async (departamentoId: number) => {
        setSelectedDepartamentoId(departamentoId);
        const ciudadesList = await loadCiudadesPorDepartamento(departamentoId);
        setCiudades(ciudadesList);
    };

    if (isLoading) return <div>Cargando datos...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            <h2>Test de Datos de Referencia</h2>
            
            <h3>Países ({paises.length})</h3>
            <ul>
                {paises.map(pais => (
                    <li key={pais.id}>
                        {pais.nombre} ({pais.codigo_iso}) - {pais.codigo_telefono}
                        <br />
                        Ejemplo teléfono: {formatPhoneNumber('1234567890', pais.codigo_iso)}
                    </li>
                ))}
            </ul>

            <h3>Departamentos ({departamentos.length})</h3>
            <select onChange={(e) => handleDepartamentoChange(Number(e.target.value))}>
                <option value="">Seleccione un departamento</option>
                {departamentos.map(depto => (
                    <option key={depto.id} value={depto.id}>
                        {depto.nombre}
                    </option>
                ))}
            </select>

            {selectedDepartamentoId && (
                <div>
                    <h4>Ciudades del departamento seleccionado ({ciudades.length})</h4>
                    <ul>
                        {ciudades.map(ciudad => (
                            <li key={ciudad.id}>{ciudad.nombre}</li>
                        ))}
                    </ul>
                </div>
            )}

            <h3>EPS ({eps.length})</h3>
            <ul>
                {eps.map(eps => (
                    <li key={eps.id}>{eps.nombre} ({eps.codigo})</li>
                ))}
            </ul>

            <h3>Tipos de Sangre ({tiposSangre.length})</h3>
            <ul>
                {tiposSangre.map(tipo => (
                    <li key={tipo.id}>{tipo.tipo}</li>
                ))}
            </ul>

            <h3>Géneros ({generos.length})</h3>
            <ul>
                {generos.map(genero => (
                    <li key={genero.id}>{genero.nombre}</li>
                ))}
            </ul>

            <h3>Tipos de Documento ({tiposDocumento.length})</h3>
            <ul>
                {tiposDocumento.map(tipo => (
                    <li key={tipo.id}>{tipo.nombre} ({tipo.codigo})</li>
                ))}
            </ul>
        </div>
    );
};

export default TestComponent;