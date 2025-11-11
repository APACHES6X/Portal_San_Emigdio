import React, { useRef, useState, useCallback } from "react";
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

interface CardProps extends CardData {}

interface CarruselProps {
  cards: CardData[];
}

interface DestacadasProps {
  destacadas: DestacadaData[];
}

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

// ===== COMPONENTE CARD (MANTENIDO) =====
export const Card: React.FC<CardProps> = ({ 
  image, 
  category, 
  title, 
  description, 
  participants, 
  people 
}) => {
  return (
    <div className={styles['card-item']}>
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

// ===== COMPONENTE CARRUSEL (MANTENIDO) =====
export const Carrusel: React.FC<CarruselProps> = ({ cards }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const scroll = (direction: "left" | "right") => {
    if (containerRef.current) {
      const container = containerRef.current;
      const cardElements = container.children;
      
      if (cardElements.length > 0) {
        const firstCard = cardElements[0] as HTMLElement;
        const cardWidth = firstCard.offsetWidth;
        const gap = 20;
        const scrollAmount = cardWidth + gap;
        
        const currentScroll = container.scrollLeft;
        const containerWidth = container.clientWidth;
        const totalScrollWidth = container.scrollWidth;
        const maxScroll = totalScrollWidth - containerWidth;
        
        const cardsPerView = Math.floor(containerWidth / scrollAmount);
        
        let targetScroll;

        if (direction === "left") {
          targetScroll = Math.max(0, currentScroll - scrollAmount);
        } else {
          const currentCardIndex = Math.round(currentScroll / scrollAmount);
          const totalCards = cardElements.length;
          const maxCardIndex = totalCards - cardsPerView;
          
          if (currentCardIndex >= maxCardIndex) {
            return;
          }
          
          targetScroll = (currentCardIndex + 1) * scrollAmount;
          targetScroll = Math.min(targetScroll, maxScroll);
        }
        
        container.scrollTo({
          left: targetScroll,
          behavior: "smooth"
        });
      }
    }
  };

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
    }
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    containerRef.current.scrollLeft = scrollLeft - walk;
  }, [isDragging, startX, scrollLeft]);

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

  return (
    <div className={styles['carrusel-wrapper']} role="region" aria-label="Carrusel de tarjetas">
      <button 
        className={`${styles['carrusel-nav-btn']} ${styles['carrusel-nav-prev']}`}
        onClick={() => scroll("left")}
        aria-label="Card anterior"
      >
        ‹
      </button>
      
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
        tabIndex={0}
      >
        {cards.map((card) => (
          <Card key={card.id} {...card} />
        ))}
      </div>
      
      <button 
        className={`${styles['carrusel-nav-btn']} ${styles['carrusel-nav-next']}`}
        onClick={() => scroll("right")}
        aria-label="Card siguiente"
      >
        ›
      </button>
    </div>
  );
};