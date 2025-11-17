import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Activities from './EducationPage/Activities';
import { 
  Search, 
  Bell, 
  User, 
  LogOut,
  Settings, 
  Leaf, 
  BookOpen, 
  Video, 
  Image, 
  Mic, 
  Newspaper, 
  Calendar, 
  Users,
  GraduationCap,
  FileText,
  Microscope,
  BookMarked,
  PlayCircle,
  Camera,
  Headphones,
  Globe,
  Megaphone,
  UsersRound,
  ChartColumn,
  Database
} from 'lucide-react';

// Interfaces
interface MenuItem {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

interface Card {
  icon: React.ReactNode;
  title: string;
  color: string;
  onClick?: () => void;
  isEmpty?: boolean;
  path?: string;
}

// Hook para navegación y backend (usa React Router)
const useNavigation = () => {
  const [activeMenu, setActiveMenu] = useState<string>('crud');
  const navigate = (typeof window !== 'undefined' && (window as any).__REACT_ROUTER_USE_NAVIGATE ? (window as any).__REACT_ROUTER_USE_NAVIGATE : undefined) as any;

  // Nota: cuando este hook se usa dentro de un componente con React Router, es preferible
  // llamar a useNavigate(); aquí hacemos una comprobación segura para evitar errores
  // en entornos sin Router (por ejemplo en tests). Si React Router está disponible,
  // replace this with `const navigate = useNavigate();` at the top import.

  const logCardClick = async (cardTitle: string, path?: string) => {
    try {
      await fetch('/api/log/card-click', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'card_click',
          cardTitle,
          path,
          section: 'dashboard',
          timestamp: new Date().toISOString()
        })
      });
    } catch (err) {
      console.warn('No se pudo registrar click en backend:', err);
    }
  };

  const handleCardClick = async (cardTitle: string, path?: string) => {
    try {
      await logCardClick(cardTitle, path);

      if (path) {
        // Normalizar y navegar
        const normalized = path.startsWith('/') ? path : `/${path}`;
        if (navigate) {
          navigate(normalized);
        } else {
          // Fallback: cambiar location si no hay Router (únicamente en navegador)
          if (typeof window !== 'undefined') window.location.href = normalized;
        }
      } else {
        console.log(`No route provided for ${cardTitle}`);
      }
    } catch (error) {
      console.error('Error en la navegación:', error);
    }
  };

  return {
    activeMenu,
    setActiveMenu,
    handleCardClick
  };
};

// Datos de las cards
const useCardsData = (handleCardClick: (title: string, path?: string) => void) => {
  const educacionCards: Card[] = [
    { 
      icon: <Calendar className="w-6 h-6 text-gray-700" />, 
      title: 'Actividades', 
      color: 'from-gray-100 to-gray-200 border border-gray-300',
      onClick: () => handleCardClick('Actividades', 'education/activities'),
      path: 'education/activities'
    },
    { 
      icon: <BookMarked className="w-6 h-6 text-gray-700" />, 
      title: 'Material Académico', 
      color: 'from-gray-100 to-gray-200 border border-gray-300',
      onClick: () => handleCardClick('Material Académico', 'education/materials'),
      path: 'education/materials'
    },
    { 
      icon: <Microscope className="w-6 h-6 text-gray-700" />, 
      title: 'Artículos Científicos', 
      color: 'from-gray-100 to-gray-200 border border-gray-300',
      onClick: () => handleCardClick('Artículos Científicos', 'education/articuloscientificos'),
      path: 'education/articuloscientificos'
    },
    { 
      icon: <GraduationCap className="w-6 h-6 text-gray-700" />, 
      title: 'Capacitaciones', 
      color: 'from-gray-100 to-gray-200 border border-gray-300',
      onClick: () => handleCardClick('Capacitaciones', 'education/capacitaciones'),
      path: 'education/capacitaciones'
    },
  ];

  const multimediaCards: Card[] = [
    { 
      icon: <PlayCircle className="w-6 h-6 text-gray-700" />, 
      title: 'Videos', 
      color: 'from-gray-100 to-gray-200 border border-gray-300',
      onClick: () => handleCardClick('Videos', 'multimedia/videos-dashboard'),
      path: 'multimedia/videos-dashboard'
    },
    { 
      icon: <Camera className="w-6 h-6 text-gray-700" />, 
      title: 'Fotos', 
      color: 'from-gray-100 to-gray-200 border border-gray-300',
      onClick: () => handleCardClick('Fotos', 'multimedia/fotos-dashboard'),
      path: 'multimedia/fotos-dashboard'
    },
    { 
      icon: <Headphones className="w-6 h-6 text-gray-700" />, 
      title: 'Audios', 
      color: 'from-gray-100 to-gray-200 border border-gray-300',
      onClick: () => handleCardClick('Audios', '/multimedia/audios-dashboard'),
      path: '/multimedia/audios-dashboard'
    },
  ];

  const noticiasCards: Card[] = [
    { 
      icon: <Globe className="w-6 h-6 text-gray-700" />, 
      title: 'Ambientales', 
      color: 'from-gray-100 to-gray-200 border border-gray-300',
      onClick: () => handleCardClick('Ambientales', '/noticias/ambiental-dashboard'),
      path: '/noticias/ambiental-dashboard'
    },
    { 
      icon: <Calendar className="w-6 h-6 text-gray-700" />, 
      title: 'Eventos', 
      color: 'from-gray-100 to-gray-200 border border-gray-300',
      onClick: () => handleCardClick('Eventos', '/noticias/eventos-dashboard'),
      path: '/noticias/eventos-dashboard'
    },
    { 
      icon: <UsersRound className="w-6 h-6 text-gray-700" />, 
      title: 'Comunidad', 
      color: 'from-gray-100 to-gray-200 border border-gray-300',
      onClick: () => handleCardClick('Comunidad', '/noticias/comunidad-dashboard'),
      path: '/noticias/comunidad-dashboard'
    },
  ];

  return {
    educacionCards,
    multimediaCards,
    noticiasCards
  };
};

// Componente Card mejorado
const CardComponent: React.FC<{ card: Card }> = ({ card }) => (
  <button
    onClick={card.onClick}
    disabled={card.isEmpty}
    className={`
      w-full group bg-white rounded-xl p-4 shadow-sm hover:shadow-lg transition-all duration-300 
      border border-gray-200 hover:border-gray-300 flex items-center gap-3 h-full
      ${card.isEmpty ? 'opacity-0 pointer-events-none' : 'cursor-pointer hover:scale-105'}
      focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-50
    `}
  >
    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center flex-shrink-0 group-hover:from-gray-200 group-hover:to-gray-300 transition-all`}>
      <div className="text-gray-700">{card.icon}</div>
    </div>
    <h3 className="text-gray-900 font-medium text-sm flex-1 text-left">{card.title}</h3>
  </button>
);

// Función para crear arrays con el mismo número de elementos
const createEqualHeightColumns = (cards: Card[], maxCount: number) => {
  const result = [...cards];
  while (result.length < maxCount) {
    result.push({ 
      icon: <div className="w-6 h-6" />, 
      title: '', 
      color: 'from-transparent to-transparent',
      isEmpty: true 
    } as Card);
  }
  return result;
};

const Dashboard: React.FC = () => {
  const { activeMenu, setActiveMenu, handleCardClick } = useNavigation();
  const { educacionCards, multimediaCards, noticiasCards } = useCardsData(handleCardClick);
  const navigate = useNavigate();

  const menuItems: MenuItem[] = [
    { icon: <Database className="w-5 h-5 text-gray-300" />, label: 'Crud', active: true },
    { icon: <ChartColumn className="w-5 h-5 text-gray-600" />, label: 'Impacto ambiental', active: false },

  ];

  // Encontrar el número máximo de cards en cualquier sección
  const maxCards = Math.max(
    educacionCards.length,
    multimediaCards.length,
    noticiasCards.length
  );

  const equalEducacionCards = createEqualHeightColumns(educacionCards, maxCards);
  const equalMultimediaCards = createEqualHeightColumns(multimediaCards, maxCards);
  const equalNoticiasCards = createEqualHeightColumns(noticiasCards, maxCards);

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-xl flex flex-col border-r border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center shadow-lg">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-900 bg-clip-text text-transparent">
              San Emigdio
            </span>
          </div>
        </div>

        <nav className="flex-1 p-4">
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                setActiveMenu(item.label.toLowerCase());
                if (item.label === 'Impacto ambiental') {
                  navigate('/estadistica-ambiental/metricas');
                }
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-all duration-200 ${
                item.active
                  ? 'bg-gradient-to-r from-gray-800 to-gray-900 text-white shadow-lg shadow-gray-800/30'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-2xl">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder=" Buscar..."
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-gray-800 focus:ring-2 focus:ring-gray-800/20 transition-all outline-none bg-gray-50"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-4 ml-8">
              <button className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                <User className="w-5 h-5 text-gray-600" />
              </button>

              <button className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
              </button>

              <button className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                <LogOut className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-full mx-auto">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">
              Dashboard
            </h1>

            <div className="grid grid-cols-3 gap-6">
              {/* Educación Section */}
              <div className="bg-gray-100 rounded-xl p-6 shadow-sm flex flex-col min-h-[550px]">
                <h2 className="text-lg font-bold text-gray-900 mb-6 text-center">
                  Educación
                </h2>
                <div className="space-y-4 flex-1 flex flex-col">
                  {equalEducacionCards.map((card, idx) => (
                    <div 
                      key={idx} 
                      className={`flex-1 ${card.isEmpty ? 'opacity-0 pointer-events-none' : ''}`}
                    >
                      <CardComponent card={card} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Multimedia Section */}
              <div className="bg-gray-100 rounded-xl p-6 shadow-sm flex flex-col min-h-[550px]">
                <h2 className="text-lg font-bold text-gray-900 mb-6 text-center">
                  Multimedia
                </h2>
                <div className="space-y-4 flex-1 flex flex-col">
                  {equalMultimediaCards.map((card, idx) => (
                    <div 
                      key={idx} 
                      className={`flex-1 ${card.isEmpty ? 'opacity-0 pointer-events-none' : ''}`}
                    >
                      <CardComponent card={card} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Noticias Section */}
              <div className="bg-gray-100 rounded-xl p-6 shadow-sm flex flex-col min-h-[550px]">
                <h2 className="text-lg font-bold text-gray-900 mb-6 text-center">
                  Noticias
                </h2>
                <div className="space-y-4 flex-1 flex flex-col">
                  {equalNoticiasCards.map((card, idx) => (
                    <div 
                      key={idx} 
                      className={`flex-1 ${card.isEmpty ? 'opacity-0 pointer-events-none' : ''}`}
                    >
                      <CardComponent card={card} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;