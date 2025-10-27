import { useEffect } from 'react';

/**
 * Aplica clases de tema/estilo al elemento <body> mientras el componente esté montado.
 * Remueve las clases al desmontar para evitar fugas de estilo entre páginas.
 */
export function usePageTheme(...classNames: string[]) {
  useEffect(() => {
    const target = document.body;

    classNames.forEach((cls) => {
      if (cls) target.classList.add(cls);
    });

    return () => {
      classNames.forEach((cls) => {
        if (cls) target.classList.remove(cls);
      });
    };
    // Dependencia estable: concatenamos para no recrear el efecto innecesariamente
  }, [classNames.join(' ')]);
}
