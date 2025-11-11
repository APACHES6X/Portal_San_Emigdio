import React, { useRef, useState, useCallback, useEffect } from "react";
import styles from './Card.module.css';

interface CardData {
  id: number;
  image: string;
  category: string;
  title: string;
  description: string;
  participants?: string;
  people?: string;
}

interface DestacadaData {
  id: number;
  image: string;
  category: string;
  title: string;
  description: string;
  date: string;
}

interface CardProps extends CardData {
  onClick?: () => void;
}

interface CarruselProps {
  cards: CardData[];
}

interface DestacadasProps {
  destacadas: DestacadaData[];
}

// ===== COMPONENTE MODAL PARA DETALLES DE CARD =====
interface ModalProps {
  card: CardData | null;
  onClose: () => void;
}

const CardModal: React.FC<ModalProps> = ({ card, onClose }) => {
  // Bloquear scroll del body cuando el modal está abierto
  useEffect(() => {
    if (card) {
      // Guardar el valor actual del overflow y padding-right del body
      const originalOverflow = document.body.style.overflow;
      const originalPaddingRight = document.body.style.paddingRight;
      
      // Calcular el ancho de la barra de scroll para evitar el desplazamiento del contenido
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      
      // Bloquear el scroll del body y mantener el espacio de la barra de scroll
      document.body.style.overflow = 'hidden';
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
      
      // Cerrar modal con tecla ESC
      const handleEscKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };

      document.addEventListener('keydown', handleEscKey);
      
      return () => {
        // Restaurar el scroll del body cuando el modal se cierra
        document.body.style.overflow = originalOverflow;
        document.body.style.paddingRight = originalPaddingRight;
        document.removeEventListener('keydown', handleEscKey);
      };
    }
  }, [card, onClose]);

  if (!card) return null;

  return (
    <div className={styles['modal-overlay']} onClick={onClose}>
      <div 
        className={styles['modal-content']} 
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          className={styles['modal-close']}
          onClick={onClose}
          aria-label="Cerrar modal"
        >
          ×
        </button>

        <div className={styles['modal-body']}>
          <div className={styles['modal-image-section']}>
            <img 
              src={card.image} 
              alt={card.title}
              className={styles['modal-image']}
              onError={(e) => {
                e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDYwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI2MDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik0xODAgMTUwSDI3MFYxODBIMTQwVjI3MEgyNzBWMzAwSDI0MFYyNDBIMTgwVjMwMEgyMTBWMzQwSDI3MFYzMDBIMzMwVjI3MEgyNDBWMTgwSDMzMFYxNTBIMjcwVjE4MEgxODBWMTUwWiIgZmlsbD0iI0RERERERCIvPgo8L3N2Zz4K';
                e.currentTarget.alt = 'Imagen no disponible';
              }}
            />
          </div>

          <div className={styles['modal-info-section']}>
            <span className={styles['modal-badge']}>
              {card.category}
            </span>

            <h1 className={styles['modal-title']}>
              {card.title}
            </h1>

            <div className={styles['modal-description-container']}>
              <p className={styles['modal-description']}>
                {card.description}
              </p>
            </div>

            <div className={styles['modal-additional-info']}>
              {card.participants && (
                <div className={styles['modal-info-item']}>
                  <strong>Participantes:</strong> {card.participants}
                </div>
              )}
              
              {card.people && (
                <div className={styles['modal-info-item']}>
                  <strong>Personas involucradas:</strong> {card.people}
                </div>
              )}
            </div>

            <div className={styles['modal-actions']}>
              <button className={styles['modal-action-btn']}>
                Compartir
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ===== COMPONENTE DESTACADAS =====
export const Destacadas: React.FC<DestacadasProps> = ({ destacadas }) => {
  const [noticiaActiva, setNoticiaActiva] = useState(0);

  // Cambio automático cada 5 segundos
  React.useEffect(() => {
    const interval = setInterval(() => {
      setNoticiaActiva((prev) => (prev + 1) % destacadas.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [destacadas.length]);

  const noticia = destacadas[noticiaActiva];

  if (!noticia) return null;

  return (
    <div className={styles['destacadas-container']}>
      {/* Sección de Imagen */}
      <div className={styles['destacadas-imagen']}>
        <img 
          src={noticia.image} 
          alt={noticia.title}
          className={styles['destacadas-img']}
          onError={(e) => {
            e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik0xMjAgMTAwSDE4MFYxMjBINjBWMjAwSDE4MFYyMjBIMTQwVjE2MEgxMDBWMjIwSDEyMFYyNjBIMTgwVjIyMEgyMjBWMjAwSDE2MFYxMjBIMjIwVjcwSDE4MFYxMjBIMTIwVjEwMFoiIGZpbGw9IiNEREREREQiLz4KPC9zdmc+Cg==';
            e.currentTarget.alt = 'Imagen no disponible';
          }}
        />
      </div>

      {/* Sección de Texto */}
      <div className={styles['destacadas-texto']}>
        <div className={styles['destacadas-contenido-superior']}>
          <span className={styles['destacadas-badge']}>
            {noticia.category}
          </span>
          
          <h1 className={styles['destacadas-titulo']}>
            {noticia.title}
          </h1>
          
          <div className={styles['destacadas-descripcion-contenedor']}>
            <p className={styles['destacadas-descripcion']}>
              {noticia.description}
            </p>
          </div>
        </div>

        {/* Sección Inferior */}
        <div className={styles['destacadas-inferior']}>
          <div className={styles['destacadas-fecha']}>
            <svg 
              className={styles['destacadas-icono-calendario']} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {noticia.date}
          </div>

          {/* Indicadores de Navegación */}
          <div className={styles['destacadas-indicadores']}>
            {destacadas.map((_, index) => (
              <button
                key={index}
                className={`${styles['destacadas-indicador']} ${
                  index === noticiaActiva ? styles['activo'] : ''
                }`}
                onClick={() => setNoticiaActiva(index)}
                aria-label={`Ver noticia ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ===== COMPONENTE CARD =====
export const Card: React.FC<CardProps> = ({ 
  image, 
  category, 
  title, 
  description, 
  participants, 
  people,
  onClick
}) => {
  return (
    <div 
      className={styles['card-item']}
      onClick={onClick}
      style={{ cursor: 'pointer' }}
    >
      <div className={styles['card-image']}>
        <img 
          src={image} 
          alt={title} 
          className={styles['card-img']}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik04MCA2MEgxMjBWODBIMzBWMTIwSDEyMFYxNDBINzBWMTAwSDUwVjE0MEg4MFYxNjBIMTIwVjE0MEgxNDBWMTIwSDEwMFY4MEgxNDBWNTBIMTIwVjcwSDgwVjYwWiIgZmlsbD0iI0RERERERCIvPgo8L3N2Zz4K';
            e.currentTarget.alt = 'Imagen no disponible';
          }}
        />
      </div>
      <div className={styles['card-content']}>
        <span className={styles['card-badge']}>{category}</span>
        <h2 className={styles['card-title']}>{title}</h2>
        <p className={styles['card-description']}>{description}</p>
        
        <div className={styles['card-info']}>
          {participants && (
            <p className={styles['card-participants']}>{participants}</p>
          )}
          {people && (
            <p className={styles['card-people']}>{people}</p>
          )}
        </div>
      </div>
    </div>
  );
};

// ===== COMPONENTE CARRUSEL CON MODAL =====
export const Carrusel: React.FC<CarruselProps> = ({ cards }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [selectedCard, setSelectedCard] = useState<CardData | null>(null);

  // Función para verificar el estado del scroll y actualizar botones
  const checkScrollButtons = useCallback(() => {
    if (!containerRef.current) return;
    
    const container = containerRef.current;
    const currentScroll = container.scrollLeft;
    const containerWidth = container.clientWidth;
    const totalScrollWidth = container.scrollWidth;
    
    const canScrollLeft = currentScroll > 10;
    setCanScrollLeft(canScrollLeft);
    
    const canScrollRight = currentScroll + containerWidth < totalScrollWidth - 10;
    setCanScrollRight(canScrollRight);
  }, []);

  // Efecto para verificar los botones cuando cambia el tamaño, las cards o se hace scroll
  useEffect(() => {
    checkScrollButtons();
    
    const handleResize = () => {
      setTimeout(checkScrollButtons, 100);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [cards, checkScrollButtons]);

  // Función para manejar click en una card
  const handleCardClick = useCallback((card: CardData) => {
    setSelectedCard(card);
  }, []);

  // Función para cerrar el modal
  const handleCloseModal = useCallback(() => {
    setSelectedCard(null);
  }, []);

  // Función de scroll con verificación de límites
  const scroll = (direction: "left" | "right") => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const cardElements = container.children;
    
    if (cardElements.length === 0) return;

    const firstCard = cardElements[0] as HTMLElement;
    const cardWidth = firstCard.offsetWidth;
    const gap = 20;
    const scrollAmount = cardWidth + gap;
    
    const currentScroll = container.scrollLeft;
    const containerWidth = container.clientWidth;
    const totalScrollWidth = container.scrollWidth;
    const maxScroll = totalScrollWidth - containerWidth;
    
    let targetScroll;

    if (direction === "left") {
      targetScroll = Math.max(0, currentScroll - scrollAmount);
      if (targetScroll < 10) {
        targetScroll = 0;
      }
    } else {
      targetScroll = Math.min(maxScroll, currentScroll + scrollAmount);
      if (targetScroll > maxScroll - 10) {
        targetScroll = maxScroll;
      }
    }
    
    container.scrollTo({
      left: targetScroll,
      behavior: "smooth"
    });

    setTimeout(() => {
      checkScrollButtons();
    }, 300);
  };

  // Event handlers para drag & drop
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return;
    
    setIsDragging(true);
    setStartX(e.pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
    containerRef.current.style.cursor = 'grabbing';
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsDragging(false);
    if (containerRef.current) {
      containerRef.current.style.cursor = 'grab';
    }
  }, []);

  const handleMouseUp = useCallback(() => {
    if (!containerRef.current) return;
    
    setIsDragging(false);
    containerRef.current.style.cursor = 'grab';
    snapToNearestCard();
  }, []);

  // Snap to nearest card después de arrastrar
  const snapToNearestCard = useCallback(() => {
    if (!containerRef.current) return;
    
    const container = containerRef.current;
    const cardElements = container.children;
    
    if (cardElements.length > 0) {
      const firstCard = cardElements[0] as HTMLElement;
      const cardWidth = firstCard.offsetWidth;
      const gap = 20;
      const scrollAmount = cardWidth + gap;
      
      const currentScroll = container.scrollLeft;
      const containerWidth = container.clientWidth;
      const totalCards = cardElements.length;
      
      const cardsPerView = Math.floor(containerWidth / scrollAmount);
      const closestIndex = Math.round(currentScroll / scrollAmount);
      const maxIndex = Math.max(0, totalCards - cardsPerView);
      const targetIndex = Math.min(closestIndex, maxIndex);
      const targetScroll = targetIndex * scrollAmount;
      
      container.scrollTo({
        left: targetScroll,
        behavior: "smooth"
      });

      setTimeout(() => {
        checkScrollButtons();
      }, 300);
    }
  }, [checkScrollButtons]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    containerRef.current.scrollLeft = scrollLeft - walk;
  }, [isDragging, startX, scrollLeft]);

  // Event handlers para touch
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (!containerRef.current) return;
    
    setIsDragging(true);
    setStartX(e.touches[0].pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging || !containerRef.current) return;
    
    const x = e.touches[0].pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    containerRef.current.scrollLeft = scrollLeft - walk;
  }, [isDragging, startX, scrollLeft]);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
    snapToNearestCard();
  }, [snapToNearestCard]);

  // Verificar scroll cuando el usuario hace scroll manualmente
  const handleScroll = useCallback(() => {
    checkScrollButtons();
  }, [checkScrollButtons]);

  return (
    <>
      <div className={styles['carrusel-wrapper']} role="region" aria-label="Carrusel de tarjetas">
        {/* Botón izquierdo */}
        <button 
          className={`${styles['carrusel-nav-btn']} ${styles['carrusel-nav-prev']} ${
            !canScrollLeft ? styles['carrusel-nav-disabled'] : ''
          }`}
          onClick={() => scroll("left")}
          aria-label="Card anterior"
          disabled={!canScrollLeft}
        >
          ‹
        </button>
        
        {/* Contenedor del carrusel */}
        <div 
          className={styles['carrusel-container']}
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onScroll={handleScroll}
          tabIndex={0}
        >
          {cards.map((card) => (
            <Card 
              key={card.id} 
              {...card} 
              onClick={() => handleCardClick(card)}
            />
          ))}
        </div>
        
        {/* Botón derecho */}
        <button 
          className={`${styles['carrusel-nav-btn']} ${styles['carrusel-nav-next']} ${
            !canScrollRight ? styles['carrusel-nav-disabled'] : ''
          }`}
          onClick={() => scroll("right")}
          aria-label="Card siguiente"
          disabled={!canScrollRight}
        >
          ›
        </button>
      </div>

      {/* Modal para mostrar detalles de la card */}
      <CardModal 
        card={selectedCard} 
        onClose={handleCloseModal} 
      />
    </>
  );
};