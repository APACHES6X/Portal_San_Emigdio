import React, { useEffect, useState } from 'react';
import { Activity } from '../../types/activity';
import { ActivityService } from '../../services/activityService';
import Navbar from '../../components/layout/Navbar';
import { usePageTheme } from '../../hooks/usePageTheme';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import Button from '../../components/Button/Button';

// 🔹 Función auxiliar para mapear el estado del backend a algo consistente
const mapStatus = (status: string) => {
  const s = status.toLowerCase();
  if (s === 'pendiente') return 'upcoming';
  if (s === 'en curso') return 'ongoing';
  return 'completed';
};

// 🔹 Combina la fecha (ISO) y la hora (HH:mm:ss) en una sola fecha válida
const combineFechaHora = (fechaISO: string, hora: string) => {
  const fecha = new Date(fechaISO);
  const [hours, minutes, seconds] = hora.split(':').map(Number);
  fecha.setHours(hours, minutes, seconds);
  return fecha.toISOString();
};


const Activities: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  usePageTheme('main-pages', 'pages-educacion');

  useEffect(() => {
    loadActivities();
  }, []);

  const loadActivities = async () => {
    try {
      const data: any[] = await ActivityService.getAllActivities();
      console.log('Datos recibidos del backend:', JSON.stringify(data, null, 2));

      const mappedActivities: Activity[] = data.map((act) => ({
        id: act.actividadid,
        title: act.nombre,
        description: act.descripcion,
        startDate: combineFechaHora(act.fecha, act.hora),
        endDate: combineFechaHora(act.fecha, act.hora),
        location: 'Lugar no especificado',
        image: '',
        capacity: act.cupomaximo,
        registeredCount: 0,
        status: mapStatus(act.estado),
      }));

      setActivities(mappedActivities);
      setError(null);
    } catch (err) {
      setError('Error al cargar las actividades');
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="main-content flex justify-center items-center">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="main-content">
          <div className="text-center text-red-600">
            <p>{error}</p>
            <Button 
              onClick={loadActivities}
              className="mt-4"
            >
              Reintentar
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="main-content">
        <h1 className="secciones-main-title">Actividades Educativas</h1>
        <p className="secciones-main-subtitle">
          Explora nuestras actividades y únete a experiencias enriquecedoras en la naturaleza.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {activities.map((activity) => (
            <div 
              key={activity.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              {activity.image && (
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {activity.title}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    activity.status === 'upcoming' ? 'bg-green-100 text-green-800' :
                    activity.status === 'ongoing' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {activity.status === 'upcoming' ? 'Próximamente' :
                     activity.status === 'ongoing' ? 'En curso' :
                     'Completado'}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4">
                  {activity.description}
                </p>
                
                <div className="border-t pt-4">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <i className="far fa-calendar mr-2"></i>
                    <span>
                      {new Date(activity.startDate).toLocaleDateString('es-ES', {
                        weekday: 'long',
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                        })} – {new Date(activity.startDate).toLocaleTimeString('es-ES', {
                        hour: '2-digit',
                        minute: '2-digit'
                        })}

                    </span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <i className="fas fa-map-marker-alt mr-2"></i>
                    <span>{activity.location}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-500">
                    <i className="fas fa-users mr-2"></i>
                    <span>{activity.registeredCount} / {activity.capacity} participantes</span>
                  </div>
                </div>

                <Button 
                  onClick={() => {/* TODO: Implementar inscripción/detalles */}}
                  className="mt-4 w-full"
                >
                  {activity.status === 'upcoming' ? 'Inscribirse' : 'Ver detalles'}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {activities.length === 0 && (
          <div className="text-center text-gray-500 mt-8">
            <p>No hay actividades disponibles en este momento.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Activities;
