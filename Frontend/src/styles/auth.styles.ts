// Estilos para los componentes de autenticación
export const authStyles = {
  // Contenedor principal (equivalente .login-container)
  container: "min-h-screen flex items-center justify-center p-8 relative bg-cover bg-center bg-no-repeat bg-fixed",

  // Overlay con efecto borroso/translúcido (equivalente .login-container::before)
  // z-10 para que quede encima de la imagen pero detrás de la tarjeta
  overlay: "absolute inset-0 z-10 bg-[linear-gradient(135deg,rgba(255,255,255,0.15),rgba(255,255,255,0.05))] backdrop-blur-[12px]",

  // Contenedor del wrapper (equivalente .login-wrapper)
  // z-20 para que la tarjeta esté encima del overlay
  wrapper: "w-full max-w-[480px] mx-auto relative z-20",

  // Tarjeta de login (equivalente .login-card)
  card: `relative z-30 bg-[linear-gradient(145deg,rgba(255,255,255,0.99),rgba(255,255,255,0.96))] 
    shadow-[0_16px_40px_rgba(0,0,0,0.12),0_8px_16px_rgba(0,0,0,0.06),inset_0_0_0_1px_rgba(255,255,255,0.95),0_0_0_1px_rgba(255,255,255,0.7)] 
    rounded-[24px] p-[35px_40px] translate-z-0 backface-hidden perspective-[1000px] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
    animate-[cardEntrance_0.6s_cubic-bezier(0.4,0,0.2,1)] text-[#202124] max-h-[90vh] backdrop-blur-[12px]
  `,

  // Contenedor del logo
  logoContainer: "flex justify-center mb-6",

  // Logo
  logo: "w-[130px] h-[130px] object-contain mx-auto filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)]",

  // Título
  title: "font-['Google_Sans','Poppins',sans-serif] text-[26px] font-[500] text-[#415dfc] mb-3 text-center tracking-[-0.3px]",

  // Subtítulo
  subtitle: "text-[16px] font-['Google_Sans','Poppins',sans-serif] font-[400] text-[#1a1f36] mb-3 text-center leading-[1.4]",

  // Formulario
  form: "mt-6",

  // Grupo de inputs (equivalente .input-group)
  inputGroup: "relative mb-6",

  // Input (equivalente .input-field)
  input: `w-full h-[54px] px-[15px] py-[13px] text-[16px] text-[#202124] bg-[#ffffff] border-[1.5px] border-[#e8eaed] rounded-[12px] outline-none transition-all duration-200 placeholder:text-transparent`,

  // Input focus (handled by Tailwind classes aplicadas al mismo elemento mediante focus:...)

  // Label del input (equivalente .input-label + estados cuando input tiene contenido o focus)
  // Label: por defecto en estado "flotado" (pequeño); si el input muestra placeholder (vacío) se mueve a su posición inicial
  label: `absolute left-[12px] top-[-9px] text-[12px] text-[#5f6368] pointer-events-none transition-all duration-200 bg-[rgba(255,255,255,0.98)] px-[6px] \
    peer-placeholder-shown:top-[17px] peer-placeholder-shown:left-[16px] peer-placeholder-shown:text-[16px] peer-placeholder-shown:font-normal \
    peer-focus:top-[-9px] peer-focus:left-[12px] peer-focus:text-[12px] peer-focus:font-[500] peer-focus:text-[#415dfc]`,

  // Botón de toggle password
  passwordToggle: `absolute right-[0.75rem] top-1/2 -translate-y-1/2 text-[#6b7280] cursor-pointer transition-colors duration-150 hover:text-[#4b5563]`,

  // Links container (equivalente .login-links)
  links: "mt-4 text-center",

  // Link individual
  link: `text-[#1a73e8] font-['Google_Sans','Poppins',sans-serif] text-[15px] font-[500] no-underline tracking-[0.25px] px-[4px] py-[8px] rounded-[8px] transition-all duration-200 hover:bg-[rgba(26,115,232,0.1)] hover:text-[#1557b0]`,

  // Span dentro de enlaces
  span: "font-['Google_Sans','Poppins',sans-serif] text-[15px] text-[#1a1f36]",

  // Botón de login (equivalente .login-button)
  button: `flex items-center justify-center gap-[0.375rem] w-full max-w-[250px] mx-auto mt-8 px-4 h-[48px] min-w-[120px] text-[#415dfc] bg-[rgba(65,93,252,0.08)] border-none font-['Google_Sans','Poppins',sans-serif] text-[16px] font-[501] rounded-[12px] cursor-pointer text-center transition-all duration-200 relative shadow-[0_4px_8px_rgba(65,93,252,0.08)] hover:translate-y-[-4px] hover:text-[#212529]`,
};