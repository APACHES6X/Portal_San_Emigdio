import React, { useEffect, useState } from 'react';
import Navbar from '../../components/layout/Navbar';
import { usePageTheme } from '../../hooks/usePageTheme';
import { MaterialEducativo } from '../../types/material';
import { MaterialService } from '../../services/materialService';
import styles from './Materials.module.css';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import Button from '../../components/Button/Button';

const MaterialsPage: React.FC = () => {
  const [materials, setMaterials] = useState<MaterialEducativo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Aplica el tema visual de la página
  usePageTheme('main-pages', 'pages-educacion');

  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        const data = await MaterialService.getAllMaterials();
        setMaterials(data);
      } catch (err) {
        console.error(err);
        setError('No se pudieron cargar los materiales educativos.');
      } finally {
        setLoading(false);
      }
    };

    fetchMaterials();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-3xl font-bold text-center mb-6 text-white">
          Materiales Educativos
        </h1>

        {loading ? (
          <div className={styles.spinner}></div>
        ) : materials.length === 0 ? (
          <p className="text-center text-gray-600">
            No hay materiales disponibles en este momento.
          </p>
        ) : (
          <div className={styles.materialsContainer}>
            {materials.map((material) => (
              <div
                key={material.materialid}
                className={`${styles.materialCard} ${styles.fadeIn}`}
              >
                <div className={styles.content}>
                  <h2 className={styles.title}>{material.titulo}</h2>
                  <p className={styles.description}>{material.descripcion}</p>
                  <p className={styles.type}>Tipo: {material.tipo}</p>

                  <div className={styles.footer}>
                    <Button
                      label="Ver Material"
                      className="mt-4 w-full"
                      onClick={() =>
                        window.open(material.urlarchivo, "_blank")
                      }
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MaterialsPage;