--
-- PostgreSQL database dump
--

\restrict tdHwz2bmgeaSIHG06Fs8e9ESgALAprRO5jS4gMRWi2udqcy2kGNonLRQ1XfSWVA

-- Dumped from database version 17.6
-- Dumped by pg_dump version 17.6

-- Started on 2025-11-15 13:23:58

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 217 (class 1259 OID 17995)
-- Name: actividad; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.actividad (
    actividadid integer NOT NULL,
    nombre character varying(255) NOT NULL,
    descripcion text,
    fecha date NOT NULL,
    hora time without time zone NOT NULL,
    cupomaximo integer NOT NULL,
    estado character varying(50) DEFAULT 'Pendiente'::character varying,
    destacada boolean DEFAULT false NOT NULL,
    CONSTRAINT actividad_cupomaximo_check CHECK ((cupomaximo > 0))
);


ALTER TABLE public.actividad OWNER TO postgres;

--
-- TOC entry 218 (class 1259 OID 18002)
-- Name: actividad_actividadid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.actividad_actividadid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.actividad_actividadid_seq OWNER TO postgres;

--
-- TOC entry 5198 (class 0 OID 0)
-- Dependencies: 218
-- Name: actividad_actividadid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.actividad_actividadid_seq OWNED BY public.actividad.actividadid;


--
-- TOC entry 219 (class 1259 OID 18003)
-- Name: actividadmultimedia; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.actividadmultimedia (
    id integer NOT NULL,
    actividadid integer NOT NULL,
    multimediaid integer NOT NULL
);


ALTER TABLE public.actividadmultimedia OWNER TO postgres;

--
-- TOC entry 220 (class 1259 OID 18006)
-- Name: actividadmultimedia_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.actividadmultimedia_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.actividadmultimedia_id_seq OWNER TO postgres;

--
-- TOC entry 5199 (class 0 OID 0)
-- Dependencies: 220
-- Name: actividadmultimedia_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.actividadmultimedia_id_seq OWNED BY public.actividadmultimedia.id;


--
-- TOC entry 221 (class 1259 OID 18007)
-- Name: articulo_cientifico; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.articulo_cientifico (
    articuloid integer NOT NULL,
    titulo character varying(255) NOT NULL,
    resumen text,
    palabrasclave text,
    revista character varying(150),
    fechasubida timestamp without time zone DEFAULT now(),
    urlarchivo character varying(500),
    tipoarchivo character varying(50),
    estado character varying(50) DEFAULT 'Pendiente'::character varying,
    destacada boolean DEFAULT false NOT NULL
);


ALTER TABLE public.articulo_cientifico OWNER TO postgres;

--
-- TOC entry 222 (class 1259 OID 18014)
-- Name: articulo_cientifico_articuloid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.articulo_cientifico_articuloid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.articulo_cientifico_articuloid_seq OWNER TO postgres;

--
-- TOC entry 5200 (class 0 OID 0)
-- Dependencies: 222
-- Name: articulo_cientifico_articuloid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.articulo_cientifico_articuloid_seq OWNED BY public.articulo_cientifico.articuloid;


--
-- TOC entry 223 (class 1259 OID 18015)
-- Name: ciudad; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ciudad (
    ciudadid integer NOT NULL,
    nombreciudad character varying(100) NOT NULL,
    departamentoid integer
);


ALTER TABLE public.ciudad OWNER TO postgres;

--
-- TOC entry 224 (class 1259 OID 18018)
-- Name: ciudad_ciudadid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.ciudad_ciudadid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.ciudad_ciudadid_seq OWNER TO postgres;

--
-- TOC entry 5201 (class 0 OID 0)
-- Dependencies: 224
-- Name: ciudad_ciudadid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.ciudad_ciudadid_seq OWNED BY public.ciudad.ciudadid;


--
-- TOC entry 225 (class 1259 OID 18019)
-- Name: departamento; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.departamento (
    departamentoid integer NOT NULL,
    nombre character varying(100) NOT NULL,
    paisid integer NOT NULL
);


ALTER TABLE public.departamento OWNER TO postgres;

--
-- TOC entry 226 (class 1259 OID 18022)
-- Name: departamento_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.departamento_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.departamento_id_seq OWNER TO postgres;

--
-- TOC entry 5202 (class 0 OID 0)
-- Dependencies: 226
-- Name: departamento_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.departamento_id_seq OWNED BY public.departamento.departamentoid;


--
-- TOC entry 227 (class 1259 OID 18023)
-- Name: empresa; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.empresa (
    empresaid integer NOT NULL,
    nombreempresa character varying(100) NOT NULL
);


ALTER TABLE public.empresa OWNER TO postgres;

--
-- TOC entry 228 (class 1259 OID 18026)
-- Name: empresa_empresaid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.empresa_empresaid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.empresa_empresaid_seq OWNER TO postgres;

--
-- TOC entry 5203 (class 0 OID 0)
-- Dependencies: 228
-- Name: empresa_empresaid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.empresa_empresaid_seq OWNED BY public.empresa.empresaid;


--
-- TOC entry 229 (class 1259 OID 18027)
-- Name: eps; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.eps (
    epsid integer NOT NULL,
    nombreeps character varying(100) NOT NULL,
    estado boolean DEFAULT true NOT NULL
);


ALTER TABLE public.eps OWNER TO postgres;

--
-- TOC entry 230 (class 1259 OID 18031)
-- Name: eps_epsid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.eps_epsid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.eps_epsid_seq OWNER TO postgres;

--
-- TOC entry 5204 (class 0 OID 0)
-- Dependencies: 230
-- Name: eps_epsid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.eps_epsid_seq OWNED BY public.eps.epsid;


--
-- TOC entry 267 (class 1259 OID 18437)
-- Name: faq; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.faq (
    id integer NOT NULL,
    pregunta text NOT NULL,
    respuesta text NOT NULL,
    fecha_creacion timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.faq OWNER TO postgres;

--
-- TOC entry 231 (class 1259 OID 18032)
-- Name: genero; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.genero (
    generoid integer NOT NULL,
    nombregenero character varying(50) NOT NULL
);


ALTER TABLE public.genero OWNER TO postgres;

--
-- TOC entry 232 (class 1259 OID 18035)
-- Name: genero_generoid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.genero_generoid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.genero_generoid_seq OWNER TO postgres;

--
-- TOC entry 5205 (class 0 OID 0)
-- Dependencies: 232
-- Name: genero_generoid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.genero_generoid_seq OWNED BY public.genero.generoid;


--
-- TOC entry 233 (class 1259 OID 18036)
-- Name: material_educativo; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.material_educativo (
    materialid integer NOT NULL,
    usuarioid integer,
    titulo character varying(255) NOT NULL,
    descripcion text,
    tipo character varying(50),
    urlarchivo character varying(500),
    destacada boolean DEFAULT false NOT NULL
);


ALTER TABLE public.material_educativo OWNER TO postgres;

--
-- TOC entry 234 (class 1259 OID 18041)
-- Name: material_educativo_materialid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.material_educativo_materialid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.material_educativo_materialid_seq OWNER TO postgres;

--
-- TOC entry 5206 (class 0 OID 0)
-- Dependencies: 234
-- Name: material_educativo_materialid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.material_educativo_materialid_seq OWNED BY public.material_educativo.materialid;


--
-- TOC entry 235 (class 1259 OID 18042)
-- Name: multimedia; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.multimedia (
    multimediaid integer NOT NULL,
    usuarioid integer,
    titulo character varying(255) NOT NULL,
    descripcion text,
    tipoarchivo character varying(50),
    urlarchivo character varying(500),
    fechasubida timestamp without time zone DEFAULT now(),
    destacada boolean DEFAULT false NOT NULL
);


ALTER TABLE public.multimedia OWNER TO postgres;

--
-- TOC entry 236 (class 1259 OID 18048)
-- Name: multimedia_multimediaid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.multimedia_multimediaid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.multimedia_multimediaid_seq OWNER TO postgres;

--
-- TOC entry 5207 (class 0 OID 0)
-- Dependencies: 236
-- Name: multimedia_multimediaid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.multimedia_multimediaid_seq OWNED BY public.multimedia.multimediaid;


--
-- TOC entry 237 (class 1259 OID 18049)
-- Name: noticia; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.noticia (
    noticiaid integer NOT NULL,
    titulo character varying(255) NOT NULL,
    descripcion text NOT NULL,
    fechapublicacion timestamp without time zone DEFAULT now(),
    usuarioid integer,
    estado boolean DEFAULT true,
    destacada boolean DEFAULT false NOT NULL
);


ALTER TABLE public.noticia OWNER TO postgres;

--
-- TOC entry 238 (class 1259 OID 18057)
-- Name: noticia_noticiaid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.noticia_noticiaid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.noticia_noticiaid_seq OWNER TO postgres;

--
-- TOC entry 5208 (class 0 OID 0)
-- Dependencies: 238
-- Name: noticia_noticiaid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.noticia_noticiaid_seq OWNED BY public.noticia.noticiaid;


--
-- TOC entry 239 (class 1259 OID 18058)
-- Name: noticiamultimedia; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.noticiamultimedia (
    id integer NOT NULL,
    noticiaid integer NOT NULL,
    multimediaid integer NOT NULL
);


ALTER TABLE public.noticiamultimedia OWNER TO postgres;

--
-- TOC entry 240 (class 1259 OID 18061)
-- Name: noticiamultimedia_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.noticiamultimedia_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.noticiamultimedia_id_seq OWNER TO postgres;

--
-- TOC entry 5209 (class 0 OID 0)
-- Dependencies: 240
-- Name: noticiamultimedia_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.noticiamultimedia_id_seq OWNED BY public.noticiamultimedia.id;


--
-- TOC entry 241 (class 1259 OID 18062)
-- Name: pais; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.pais (
    paisid integer NOT NULL,
    nombrepais character varying(100) NOT NULL,
    prefijo_telefono character varying(6)
);


ALTER TABLE public.pais OWNER TO postgres;

--
-- TOC entry 242 (class 1259 OID 18065)
-- Name: pais_paisid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.pais_paisid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.pais_paisid_seq OWNER TO postgres;

--
-- TOC entry 5210 (class 0 OID 0)
-- Dependencies: 242
-- Name: pais_paisid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.pais_paisid_seq OWNED BY public.pais.paisid;


--
-- TOC entry 243 (class 1259 OID 18066)
-- Name: persona; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.persona (
    personaid integer NOT NULL,
    nombres character varying(50) NOT NULL,
    apellidos character varying(50) NOT NULL,
    fechanacimiento date NOT NULL,
    tiposangre integer,
    eps integer,
    generoid integer NOT NULL,
    tipodocumentoid integer NOT NULL,
    numerodocumento character varying(20) NOT NULL,
    ciudadid integer NOT NULL,
    empresaid integer,
    telefono character varying(11),
    direccion character varying(100)
);


ALTER TABLE public.persona OWNER TO postgres;

--
-- TOC entry 244 (class 1259 OID 18069)
-- Name: persona_personaid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.persona_personaid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.persona_personaid_seq OWNER TO postgres;

--
-- TOC entry 5211 (class 0 OID 0)
-- Dependencies: 244
-- Name: persona_personaid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.persona_personaid_seq OWNED BY public.persona.personaid;


--
-- TOC entry 266 (class 1259 OID 18436)
-- Name: preguntas_frecuentes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.preguntas_frecuentes_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.preguntas_frecuentes_id_seq OWNER TO postgres;

--
-- TOC entry 5212 (class 0 OID 0)
-- Dependencies: 266
-- Name: preguntas_frecuentes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.preguntas_frecuentes_id_seq OWNED BY public.faq.id;


--
-- TOC entry 245 (class 1259 OID 18070)
-- Name: reserva; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.reserva (
    reservaid integer NOT NULL,
    usuarioid integer NOT NULL,
    fechavisita date NOT NULL,
    horavisita time without time zone NOT NULL,
    cantidadpersonas integer NOT NULL,
    estado character varying(50) DEFAULT 'Pendiente'::character varying,
    CONSTRAINT reserva_cantidadpersonas_check CHECK ((cantidadpersonas > 0))
);


ALTER TABLE public.reserva OWNER TO postgres;

--
-- TOC entry 246 (class 1259 OID 18075)
-- Name: reserva_detalle; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.reserva_detalle (
    reservadetalleid integer NOT NULL,
    reservaid integer NOT NULL,
    personaid integer NOT NULL,
    estado character varying(50) DEFAULT 'Pendiente'::character varying
);


ALTER TABLE public.reserva_detalle OWNER TO postgres;

--
-- TOC entry 247 (class 1259 OID 18079)
-- Name: reserva_detalle_reservadetalleid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.reserva_detalle_reservadetalleid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.reserva_detalle_reservadetalleid_seq OWNER TO postgres;

--
-- TOC entry 5213 (class 0 OID 0)
-- Dependencies: 247
-- Name: reserva_detalle_reservadetalleid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.reserva_detalle_reservadetalleid_seq OWNED BY public.reserva_detalle.reservadetalleid;


--
-- TOC entry 248 (class 1259 OID 18080)
-- Name: reserva_reservaid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.reserva_reservaid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.reserva_reservaid_seq OWNER TO postgres;

--
-- TOC entry 5214 (class 0 OID 0)
-- Dependencies: 248
-- Name: reserva_reservaid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.reserva_reservaid_seq OWNED BY public.reserva.reservaid;


--
-- TOC entry 265 (class 1259 OID 18426)
-- Name: testimonios; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.testimonios (
    id integer NOT NULL,
    nombre_usuario character varying(100) NOT NULL,
    correo character varying(150),
    mensaje text NOT NULL,
    fecha timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    aprobado boolean DEFAULT false
);


ALTER TABLE public.testimonios OWNER TO postgres;

--
-- TOC entry 264 (class 1259 OID 18425)
-- Name: testimonios_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.testimonios_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.testimonios_id_seq OWNER TO postgres;

--
-- TOC entry 5215 (class 0 OID 0)
-- Dependencies: 264
-- Name: testimonios_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.testimonios_id_seq OWNED BY public.testimonios.id;


--
-- TOC entry 249 (class 1259 OID 18085)
-- Name: tipos_documento; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tipos_documento (
    id integer NOT NULL,
    nombre character varying(128) NOT NULL,
    codigo character varying(16) NOT NULL
);


ALTER TABLE public.tipos_documento OWNER TO postgres;

--
-- TOC entry 250 (class 1259 OID 18088)
-- Name: tipos_documento_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.tipos_documento_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.tipos_documento_id_seq OWNER TO postgres;

--
-- TOC entry 5216 (class 0 OID 0)
-- Dependencies: 250
-- Name: tipos_documento_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.tipos_documento_id_seq OWNED BY public.tipos_documento.id;


--
-- TOC entry 251 (class 1259 OID 18089)
-- Name: tipos_sangre; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tipos_sangre (
    id integer NOT NULL,
    tipo character varying(16) NOT NULL
);


ALTER TABLE public.tipos_sangre OWNER TO postgres;

--
-- TOC entry 252 (class 1259 OID 18092)
-- Name: tipos_sangre_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.tipos_sangre_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.tipos_sangre_id_seq OWNER TO postgres;

--
-- TOC entry 5217 (class 0 OID 0)
-- Dependencies: 252
-- Name: tipos_sangre_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.tipos_sangre_id_seq OWNED BY public.tipos_sangre.id;


--
-- TOC entry 253 (class 1259 OID 18093)
-- Name: tipousuario; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tipousuario (
    tipousuarioid integer NOT NULL,
    nombretipo character varying(100) NOT NULL
);


ALTER TABLE public.tipousuario OWNER TO postgres;

--
-- TOC entry 254 (class 1259 OID 18096)
-- Name: tipousuario_tipousuarioid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.tipousuario_tipousuarioid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.tipousuario_tipousuarioid_seq OWNER TO postgres;

--
-- TOC entry 5218 (class 0 OID 0)
-- Dependencies: 254
-- Name: tipousuario_tipousuarioid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.tipousuario_tipousuarioid_seq OWNED BY public.tipousuario.tipousuarioid;


--
-- TOC entry 255 (class 1259 OID 18097)
-- Name: token_recuperacion; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.token_recuperacion (
    tokenid integer NOT NULL,
    usuario_id integer NOT NULL,
    codigo_verificacion character varying(255) NOT NULL,
    fecha_creacion timestamp without time zone DEFAULT now(),
    fecha_expiracion timestamp without time zone,
    usado boolean DEFAULT false
);


ALTER TABLE public.token_recuperacion OWNER TO postgres;

--
-- TOC entry 256 (class 1259 OID 18102)
-- Name: token_recuperacion_tokenid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.token_recuperacion_tokenid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.token_recuperacion_tokenid_seq OWNER TO postgres;

--
-- TOC entry 5219 (class 0 OID 0)
-- Dependencies: 256
-- Name: token_recuperacion_tokenid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.token_recuperacion_tokenid_seq OWNED BY public.token_recuperacion.tokenid;


--
-- TOC entry 262 (class 1259 OID 18366)
-- Name: usuario; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.usuario (
    usuarioid integer NOT NULL,
    personaid integer NOT NULL,
    tipousuarioid integer NOT NULL,
    email character varying(100) NOT NULL,
    password character varying(100) NOT NULL,
    fecharegistro timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.usuario OWNER TO postgres;

--
-- TOC entry 263 (class 1259 OID 18370)
-- Name: usuario_usuarioid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.usuario_usuarioid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.usuario_usuarioid_seq OWNER TO postgres;

--
-- TOC entry 5220 (class 0 OID 0)
-- Dependencies: 263
-- Name: usuario_usuarioid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.usuario_usuarioid_seq OWNED BY public.usuario.usuarioid;


--
-- TOC entry 259 (class 1259 OID 18324)
-- Name: v_ciudades; Type: VIEW; Schema: public; Owner: postgres
--

CREATE VIEW public.v_ciudades AS
 SELECT ciudadid AS id,
    (nombreciudad)::text AS nombre,
    departamentoid AS departamento_id
   FROM public.ciudad
  ORDER BY nombreciudad;


ALTER VIEW public.v_ciudades OWNER TO postgres;

--
-- TOC entry 258 (class 1259 OID 18320)
-- Name: v_departamentos; Type: VIEW; Schema: public; Owner: postgres
--

CREATE VIEW public.v_departamentos AS
 SELECT departamentoid AS id,
    (nombre)::text AS nombre,
    paisid AS pais_id
   FROM public.departamento
  ORDER BY (nombre)::text;


ALTER VIEW public.v_departamentos OWNER TO postgres;

--
-- TOC entry 260 (class 1259 OID 18328)
-- Name: v_eps; Type: VIEW; Schema: public; Owner: postgres
--

CREATE VIEW public.v_eps AS
 SELECT epsid AS id,
    (nombreeps)::text AS nombre,
    true AS estado
   FROM public.eps
  ORDER BY nombreeps;


ALTER VIEW public.v_eps OWNER TO postgres;

--
-- TOC entry 261 (class 1259 OID 18332)
-- Name: v_generos; Type: VIEW; Schema: public; Owner: postgres
--

CREATE VIEW public.v_generos AS
 SELECT generoid AS id,
    (nombregenero)::text AS nombre
   FROM public.genero
  ORDER BY nombregenero;


ALTER VIEW public.v_generos OWNER TO postgres;

--
-- TOC entry 257 (class 1259 OID 18316)
-- Name: v_paises; Type: VIEW; Schema: public; Owner: postgres
--

CREATE VIEW public.v_paises AS
 SELECT paisid AS id,
    (nombrepais)::text AS nombre,
    NULL::text AS codigo_iso,
    NULL::text AS codigo_telefono,
    NULL::text AS bandera_url,
    NULL::text AS formato_telefono,
    NULL::integer AS longitud_telefono
   FROM public.pais
  ORDER BY nombrepais;


ALTER VIEW public.v_paises OWNER TO postgres;

--
-- TOC entry 4872 (class 2604 OID 18108)
-- Name: actividad actividadid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actividad ALTER COLUMN actividadid SET DEFAULT nextval('public.actividad_actividadid_seq'::regclass);


--
-- TOC entry 4875 (class 2604 OID 18109)
-- Name: actividadmultimedia id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actividadmultimedia ALTER COLUMN id SET DEFAULT nextval('public.actividadmultimedia_id_seq'::regclass);


--
-- TOC entry 4876 (class 2604 OID 18110)
-- Name: articulo_cientifico articuloid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.articulo_cientifico ALTER COLUMN articuloid SET DEFAULT nextval('public.articulo_cientifico_articuloid_seq'::regclass);


--
-- TOC entry 4880 (class 2604 OID 18111)
-- Name: ciudad ciudadid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ciudad ALTER COLUMN ciudadid SET DEFAULT nextval('public.ciudad_ciudadid_seq'::regclass);


--
-- TOC entry 4881 (class 2604 OID 18112)
-- Name: departamento departamentoid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.departamento ALTER COLUMN departamentoid SET DEFAULT nextval('public.departamento_id_seq'::regclass);


--
-- TOC entry 4882 (class 2604 OID 18113)
-- Name: empresa empresaid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.empresa ALTER COLUMN empresaid SET DEFAULT nextval('public.empresa_empresaid_seq'::regclass);


--
-- TOC entry 4883 (class 2604 OID 18114)
-- Name: eps epsid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.eps ALTER COLUMN epsid SET DEFAULT nextval('public.eps_epsid_seq'::regclass);


--
-- TOC entry 4913 (class 2604 OID 18440)
-- Name: faq id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.faq ALTER COLUMN id SET DEFAULT nextval('public.preguntas_frecuentes_id_seq'::regclass);


--
-- TOC entry 4885 (class 2604 OID 18115)
-- Name: genero generoid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.genero ALTER COLUMN generoid SET DEFAULT nextval('public.genero_generoid_seq'::regclass);


--
-- TOC entry 4886 (class 2604 OID 18116)
-- Name: material_educativo materialid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.material_educativo ALTER COLUMN materialid SET DEFAULT nextval('public.material_educativo_materialid_seq'::regclass);


--
-- TOC entry 4888 (class 2604 OID 18117)
-- Name: multimedia multimediaid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.multimedia ALTER COLUMN multimediaid SET DEFAULT nextval('public.multimedia_multimediaid_seq'::regclass);


--
-- TOC entry 4891 (class 2604 OID 18118)
-- Name: noticia noticiaid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.noticia ALTER COLUMN noticiaid SET DEFAULT nextval('public.noticia_noticiaid_seq'::regclass);


--
-- TOC entry 4895 (class 2604 OID 18119)
-- Name: noticiamultimedia id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.noticiamultimedia ALTER COLUMN id SET DEFAULT nextval('public.noticiamultimedia_id_seq'::regclass);


--
-- TOC entry 4896 (class 2604 OID 18120)
-- Name: pais paisid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pais ALTER COLUMN paisid SET DEFAULT nextval('public.pais_paisid_seq'::regclass);


--
-- TOC entry 4897 (class 2604 OID 18121)
-- Name: persona personaid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.persona ALTER COLUMN personaid SET DEFAULT nextval('public.persona_personaid_seq'::regclass);


--
-- TOC entry 4898 (class 2604 OID 18122)
-- Name: reserva reservaid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reserva ALTER COLUMN reservaid SET DEFAULT nextval('public.reserva_reservaid_seq'::regclass);


--
-- TOC entry 4900 (class 2604 OID 18123)
-- Name: reserva_detalle reservadetalleid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reserva_detalle ALTER COLUMN reservadetalleid SET DEFAULT nextval('public.reserva_detalle_reservadetalleid_seq'::regclass);


--
-- TOC entry 4910 (class 2604 OID 18429)
-- Name: testimonios id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.testimonios ALTER COLUMN id SET DEFAULT nextval('public.testimonios_id_seq'::regclass);


--
-- TOC entry 4902 (class 2604 OID 18125)
-- Name: tipos_documento id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tipos_documento ALTER COLUMN id SET DEFAULT nextval('public.tipos_documento_id_seq'::regclass);


--
-- TOC entry 4903 (class 2604 OID 18126)
-- Name: tipos_sangre id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tipos_sangre ALTER COLUMN id SET DEFAULT nextval('public.tipos_sangre_id_seq'::regclass);


--
-- TOC entry 4904 (class 2604 OID 18127)
-- Name: tipousuario tipousuarioid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tipousuario ALTER COLUMN tipousuarioid SET DEFAULT nextval('public.tipousuario_tipousuarioid_seq'::regclass);


--
-- TOC entry 4905 (class 2604 OID 18128)
-- Name: token_recuperacion tokenid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.token_recuperacion ALTER COLUMN tokenid SET DEFAULT nextval('public.token_recuperacion_tokenid_seq'::regclass);


--
-- TOC entry 4908 (class 2604 OID 18371)
-- Name: usuario usuarioid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario ALTER COLUMN usuarioid SET DEFAULT nextval('public.usuario_usuarioid_seq'::regclass);


--
-- TOC entry 5147 (class 0 OID 17995)
-- Dependencies: 217
-- Data for Name: actividad; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.actividad (actividadid, nombre, descripcion, fecha, hora, cupomaximo, estado, destacada) FROM stdin;
2	Ruta de observación de aves	Recorrido guiado para identificar aves locales y su comportamiento	2025-11-02	08:30:00	15	Pendiente	f
1	Taller de compota	Aprender a transformar residuos orgánicos en compost para jardines y huertos	2025-11-25	10:00:00	5	Cancelada	f
\.


--
-- TOC entry 5149 (class 0 OID 18003)
-- Dependencies: 219
-- Data for Name: actividadmultimedia; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.actividadmultimedia (id, actividadid, multimediaid) FROM stdin;
\.


--
-- TOC entry 5151 (class 0 OID 18007)
-- Dependencies: 221
-- Data for Name: articulo_cientifico; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.articulo_cientifico (articuloid, titulo, resumen, palabrasclave, revista, fechasubida, urlarchivo, tipoarchivo, estado, destacada) FROM stdin;
1	Impacto de la contaminación plástica en ríos locales	Estudio sobre cómo los desechos plásticos afectan la fauna y flora de ríos de la región.	plásticos, contaminación, ríos, biodiversidad	Revista de Ciencias Ambientales	2025-10-23 09:00:00	https://ejemplo.org/articulos/plasticos_rio.pdf	PDF	Pendiente	f
2	Reforestación urbana: efectos en la biodiversidad y calidad del aire	Análisis de los beneficios de plantar árboles en zonas urbanas para la fauna local y reducción de CO2.	reforestación, biodiversidad, aire, urbanismo	Revista de Ecología Urbana	2025-10-23 11:00:00	https://ejemplo.org/articulos/reforestacion_urbana.pdf	PDF	Pendiente	f
\.


--
-- TOC entry 5153 (class 0 OID 18015)
-- Dependencies: 223
-- Data for Name: ciudad; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.ciudad (ciudadid, nombreciudad, departamentoid) FROM stdin;
1	Leticia	1
2	Puerto Nariño	1
3	Medellín	2
4	Bello	2
5	Itagüí	2
6	Envigado	2
7	Apartadó	2
8	Rionegro	2
9	Turbo	2
10	Caucasia	2
11	Sabaneta	2
12	La Estrella	2
13	Caldas	2
14	Copacabana	2
15	Girardota	2
16	Chigorodó	2
17	La Ceja	2
18	Marinilla	2
19	El Carmen de Viboral	2
20	El Santuario	2
21	Guarne	2
22	San Vicente	2
23	Arauca	3
24	Saravena	3
25	Tame	3
26	Arauquita	3
27	Fortul	3
28	Cravo Norte	3
29	Puerto Rondón	3
30	Barranquilla	4
31	Soledad	4
32	Malambo	4
33	Sabanalarga	4
34	Galapa	4
35	Baranoa	4
36	Puerto Colombia	4
37	Santo Tomás	4
38	Palmar de Varela	4
39	Sabanagrande	4
40	Polonuevo	4
41	Juan de Acosta	4
42	Tubará	4
43	Usiacurí	4
44	Piojó	4
45	Santa Lucía	4
46	Campo de la Cruz	4
47	Repelón	4
48	Luruaco	4
49	Candelaria	4
50	Cartagena	5
51	Magangué	5
52	El Carmen de Bolívar	5
53	Turbaco	5
54	Arjona	5
55	María la Baja	5
56	San Juan Nepomuceno	5
57	Santa Rosa del Sur	5
58	San Pablo	5
59	Mompós	5
60	Turbana	5
61	Clemencia	5
62	Santa Catalina	5
63	San Estanislao	5
64	Villanueva	5
65	Santa Rosa	5
66	Soplaviento	5
67	Calamar	5
68	Mahates	5
69	San Cristóbal	5
70	Tunja	6
71	Duitama	6
72	Sogamoso	6
73	Chiquinquirá	6
74	Paipa	6
75	Puerto Boyacá	6
76	Moniquirá	6
77	Samacá	6
78	Villa de Leyva	6
79	Nobsa	6
80	Tibasosa	6
81	Santa Rosa de Viterbo	6
82	Garagoa	6
83	Ramiriquí	6
84	Miraflores	6
85	Guateque	6
86	Soatá	6
87	Tuta	6
88	Ventaquemada	6
89	Paz de Río	6
90	Manizales	7
91	La Dorada	7
92	Chinchiná	7
93	Villamaría	7
94	Anserma	7
95	Aguadas	7
96	Riosucio	7
97	Supía	7
98	Manzanares	7
99	Neira	7
100	Pensilvania	7
101	Salamina	7
102	Palestina	7
103	Aranzazu	7
104	Marquetalia	7
105	Pácora	7
106	Viterbo	7
107	Filadelfia	7
108	Belalcázar	7
109	Samaná	7
110	Florencia	8
111	San Vicente del Caguán	8
112	Puerto Rico	8
113	El Doncello	8
114	El Paujil	8
115	Cartagena del Chairá	8
116	La Montañita	8
117	Solano	8
118	Curillo	8
119	Valparaíso	8
120	San José del Fragua	8
121	Belén de los Andaquíes	8
122	Albania	8
123	Morelia	8
124	Solita	8
125	Milán	8
129	Yopal	9
130	Aguazul	9
131	Villanueva	9
132	Tauramena	9
133	Paz de Ariporo	9
134	Monterrey	9
135	Maní	9
136	Trinidad	9
137	Orocué	9
138	San Luis de Palenque	9
139	Pore	9
140	Nunchía	9
141	Hato Corozal	9
142	Sabanalarga	9
143	Támara	9
144	Sácama	9
145	Chámeza	9
146	La Salina	9
147	Recetor	9
148	Popayán	10
149	Santander de Quilichao	10
150	Puerto Tejada	10
151	Patía	10
152	Miranda	10
153	Piendamó	10
154	Caloto	10
155	Timbío	10
156	Villa Rica	10
157	Guapi	10
158	López de Micay	10
159	Timbiquí	10
160	Corinto	10
161	Cajibío	10
162	El Tambo	10
163	Buenos Aires	10
164	Suárez	10
165	Morales	10
166	Caldono	10
167	Jambaló	10
168	Valledupar	11
169	Aguachica	11
170	Agustín Codazzi	11
171	Bosconia	11
172	El Copey	11
173	La Paz	11
174	San Alberto	11
175	Curumaní	11
176	Chiriguaná	11
177	La Jagua de Ibirico	11
178	Pelaya	11
179	Astrea	11
180	Becerril	11
181	Chimichagua	11
182	El Paso	11
183	Gamarra	11
184	González	11
185	La Gloria	11
186	Manaure Balcón del Cesar	11
187	Pailitas	11
188	Quibdó	12
189	Istmina	12
190	Tadó	12
191	Acandí	12
192	Condoto	12
193	Medio Atrato	12
194	Bojayá	12
195	Riosucio	12
196	Bahía Solano	12
197	Medio San Juan	12
198	Alto Baudó	12
199	Bajo Baudó	12
200	Carmen del Darién	12
201	Litoral del San Juan	12
202	Medio Baudó	12
203	Nóvita	12
204	Nuquí	12
205	Río Iró	12
206	Río Quito	12
207	Unguía	12
208	Montería	13
209	Lorica	13
210	Sahagún	13
211	Cereté	13
212	Montelíbano	13
213	Planeta Rica	13
214	Tierralta	13
215	Puerto Libertador	13
216	Ciénaga de Oro	13
217	San Pelayo	13
218	San Andrés de Sotavento	13
219	San Antero	13
220	San Bernardo del Viento	13
221	San Carlos	13
222	Valencia	13
223	Chinú	13
224	Ayapel	13
225	Buenavista	13
226	La Apartada	13
227	Los Córdobas	13
228	Bogotá	14
229	Soacha	14
230	Facatativá	14
231	Zipaquirá	14
232	Chía	14
233	Mosquera	14
234	Madrid	14
235	Funza	14
236	Cajicá	14
237	Girardot	14
238	Fusagasugá	14
239	Tocancipá	14
240	Cota	14
241	La Calera	14
242	Sopó	14
243	Tabio	14
244	Tenjo	14
245	Sibaté	14
246	Gachancipá	14
247	Nemocón	14
248	Inírida	15
249	Barranco Minas	15
250	Mapiripana	15
251	San Felipe	15
252	Puerto Colombia	15
253	La Guadalupe	15
254	Cacahual	15
255	Pana Pana	15
256	Morichal	15
257	San José del Guaviare	16
258	El Retorno	16
259	Calamar	16
260	Miraflores	16
261	Neiva	17
262	Pitalito	17
263	Garzón	17
264	La Plata	17
265	Campoalegre	17
266	Gigante	17
267	Palermo	17
268	Aipe	17
269	Rivera	17
270	San Agustín	17
271	Algeciras	17
272	Hobo	17
273	Isnos	17
274	Acevedo	17
275	Tarqui	17
276	Tello	17
277	Timaná	17
278	Villavieja	17
279	Yaguará	17
280	Colombia	17
281	Riohacha	18
282	Maicao	18
283	Uribia	18
284	San Juan del Cesar	18
285	Fonseca	18
286	Villanueva	18
287	Barrancas	18
288	Dibulla	18
289	Hatonuevo	18
290	Albania	18
291	Distracción	18
292	El Molino	18
293	La Jagua del Pilar	18
294	Urumita	18
295	Manaure	18
296	Santa Marta	19
297	Ciénaga	19
298	Fundación	19
299	Aracataca	19
300	Zona Bananera	19
301	El Banco	19
302	Plato	19
303	Pivijay	19
304	Ariguaní	19
305	Sitio Nuevo	19
306	El Retén	19
307	Guamal	19
308	Nueva Granada	19
309	Puebloviejo	19
310	Remolino	19
311	Salamina	19
312	San Sebastián de Buenavista	19
313	San Zenón	19
314	Santa Ana	19
315	Tenerife	19
316	Villavicencio	20
317	Acacías	20
318	Granada	20
319	Puerto López	20
320	La Macarena	20
321	San Martín	20
322	Vista Hermosa	20
323	Puerto Gaitán	20
324	Cumaral	20
325	Puerto Concordia	20
326	Restrepo	20
327	Guamal	20
328	San Juan de Arama	20
329	Fuente de Oro	20
330	El Castillo	20
331	Lejanías	20
332	Puerto Rico	20
333	Mesetas	20
334	Uribe	20
335	El Dorado	20
336	Pasto	21
337	Tumaco	21
338	Ipiales	21
339	La Unión	21
340	Túquerres	21
341	Samaniego	21
342	Sandoná	21
343	Barbacoas	21
344	Policarpa	21
345	Cumbal	21
346	La Cruz	21
347	Buesaco	21
348	Guaitarilla	21
349	Consacá	21
350	Linares	21
351	Pupiales	21
352	Ricaurte	21
353	San Pablo	21
354	Taminango	21
355	Tangua	21
356	Cúcuta	22
357	Ocaña	22
358	Villa del Rosario	22
359	Los Patios	22
360	Pamplona	22
361	Tibú	22
362	El Zulia	22
363	Sardinata	22
364	Abrego	22
365	San Calixto	22
366	Convención	22
367	Chinácota	22
368	La Esperanza	22
369	Toledo	22
370	Teorama	22
371	Puerto Santander	22
372	Bochalema	22
373	Chitagá	22
374	Durania	22
375	El Carmen	22
376	Mocoa	23
377	Puerto Asís	23
378	Orito	23
379	Valle del Guamuez	23
380	San Miguel	23
381	Puerto Guzmán	23
382	Villagarzón	23
383	Puerto Caicedo	23
384	Sibundoy	23
385	San Francisco	23
386	Colón	23
387	Santiago	23
388	Puerto Leguízamo	23
389	Armenia	24
390	Calarcá	24
391	Montenegro	24
392	La Tebaida	24
393	Quimbaya	24
394	Circasia	24
395	Filandia	24
396	Génova	24
397	Pijao	24
398	Salento	24
399	Córdoba	24
400	Buenavista	24
401	Pereira	25
402	Dosquebradas	25
403	Santa Rosa de Cabal	25
404	La Virginia	25
405	Belén de Umbría	25
406	Quinchía	25
407	Marsella	25
408	Apía	25
409	Santuario	25
410	Balboa	25
411	La Celia	25
412	Guática	25
413	Mistrató	25
414	Pueblo Rico	25
415	San Andrés	26
416	Providencia	26
417	Bucaramanga	27
418	Floridablanca	27
419	Girón	27
420	Piedecuesta	27
421	Barrancabermeja	27
422	San Gil	27
423	Socorro	27
424	Barbosa	27
425	Málaga	27
426	Lebríja	27
427	Sabana de Torres	27
428	Charalá	27
429	Vélez	27
430	San Vicente de Chucurí	27
431	Cimitarra	27
432	Puerto Wilches	27
433	Landázuri	27
434	Mogotes	27
435	Rionegro	27
436	Zapatoca	27
437	Sincelejo	28
438	Corozal	28
439	Santiago de Tolú	28
440	San Marcos	28
441	San Onofre	28
442	Sampués	28
443	San Luis de Sincé	28
444	San Pedro	28
445	San Juan de Betulia	28
446	Los Palmitos	28
447	Morroa	28
448	Ovejas	28
449	Tolú Viejo	28
450	Coveñas	28
451	Galeras	28
452	Buenavista	28
453	El Roble	28
454	Guaranda	28
455	La Unión	28
456	Majagual	28
457	Ibagué	29
458	Espinal	29
459	Melgar	29
460	Chaparral	29
461	Mariquita	29
462	Honda	29
463	Flandes	29
464	Líbano	29
465	Guamo	29
466	Purificación	29
467	Fresno	29
468	Cajamarca	29
469	Saldaña	29
470	Rovira	29
471	Lérida	29
472	Planadas	29
473	Rioblanco	29
474	Armero Guayabal	29
475	Ataco	29
476	Carmen de Apicalá	29
477	Cali	30
478	Buenaventura	30
479	Palmira	30
480	Tuluá	30
481	Cartago	30
482	Buga	30
483	Jamundí	30
484	Yumbo	30
485	Zarzal	30
486	Candelaria	30
487	Florida	30
488	Pradera	30
489	Sevilla	30
490	Caicedonia	30
491	La Unión	30
492	Roldanillo	30
493	El Cerrito	30
494	Dagua	30
495	Guacarí	30
496	Andalucía	30
497	Bugalagrande	30
498	San Pedro	30
499	Ginebra	30
500	La Victoria	30
501	Vijes	30
502	Restrepo	30
503	La Cumbre	30
504	Yotoco	30
505	Bolívar	30
506	Trujillo	30
507	Río Frío	30
508	Calima	30
509	Alcalá	30
510	Ansermanuevo	30
511	Argelia	30
512	El Águila	30
513	El Cairo	30
514	El Dovio	30
515	Obando	30
516	Toro	30
517	Ulloa	30
518	Versalles	30
519	Mitú	31
520	Carurú	31
521	Taraira	31
522	Pacoa	31
523	Yavaraté	31
524	Papunaua	31
525	Puerto Carreño	32
526	La Primavera	32
527	Santa Rosalía	32
528	Cumaribo	32
\.


--
-- TOC entry 5155 (class 0 OID 18019)
-- Dependencies: 225
-- Data for Name: departamento; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.departamento (departamentoid, nombre, paisid) FROM stdin;
1	Amazonas	5
2	Antioquia	5
3	Arauca	5
4	Atlántico	5
5	Bolívar	5
6	Boyacá	5
7	Caldas	5
8	Caquetá	5
9	Casanare	5
10	Cauca	5
11	Cesar	5
12	Chocó	5
13	Córdoba	5
14	Cundinamarca	5
15	Guainía	5
16	Guaviare	5
17	Huila	5
18	La Guajira	5
19	Magdalena	5
20	Meta	5
21	Nariño	5
22	Norte de Santander	5
23	Putumayo	5
24	Quindío	5
25	Risaralda	5
26	San Andrés y Providencia	5
27	Santander	5
28	Sucre	5
29	Tolima	5
30	Valle del Cauca	5
31	Vaupés	5
32	Vichada	5
\.


--
-- TOC entry 5157 (class 0 OID 18023)
-- Dependencies: 227
-- Data for Name: empresa; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.empresa (empresaid, nombreempresa) FROM stdin;
1	Universidad del Valle
2	Fundación Valle Verde
3	Colegio Santa Librada
4	Corporación Autónoma Regional del Valle del Cauca (CVC)
5	Jardín Botánico de Cali
6	Fundación Natura
7	Instituto de Investigación Ambiental del Valle
8	EcoParques S.A.
9	Centro de Educación Ambiental La Flora
10	ONG Amigos del Río Cauca
\.


--
-- TOC entry 5159 (class 0 OID 18027)
-- Dependencies: 229
-- Data for Name: eps; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.eps (epsid, nombreeps, estado) FROM stdin;
1	Sura	t
2	Sanitas	t
3	Compensar	t
4	Coomeva	t
5	Cafesalud	t
6	Colsanitas	t
7	Nueva EPS	t
9	Fomag	t
8	Salud Total	t
10	Emssanar	t
11	SOS	t
12	Comfenalco	t
13	Aliansalud	t
14	Famisanar	t
\.


--
-- TOC entry 5192 (class 0 OID 18437)
-- Dependencies: 267
-- Data for Name: faq; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.faq (id, pregunta, respuesta, fecha_creacion) FROM stdin;
1	¿Cómo puedo recuperar mi contraseña?	Puedes recuperar tu contraseña haciendo clic en el enlace "¿Olvidaste tu contraseña?" en la página de inicio de sesión.	2025-11-15 09:44:47.731472
2	¿Dónde puedo ver el estado de mi solicitud?	Puedes ver el estado desde tu panel de usuario, en la sección "Mis solicitudes".	2025-11-15 09:44:47.731472
3	¿Cómo contacto con soporte técnico?	Puedes enviar un mensaje al correo soporte@example.com o usar el chat en vivo disponible en la plataforma.	2025-11-15 09:44:47.731472
4	¿Puedo actualizar mis datos personales?	Sí, puedes actualizar tu información desde el menú "Perfil", en la sección de configuración.	2025-11-15 09:44:47.731472
\.


--
-- TOC entry 5161 (class 0 OID 18032)
-- Dependencies: 231
-- Data for Name: genero; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.genero (generoid, nombregenero) FROM stdin;
1	Masculino
2	Femenino
3	Otro
\.


--
-- TOC entry 5163 (class 0 OID 18036)
-- Dependencies: 233
-- Data for Name: material_educativo; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.material_educativo (materialid, usuarioid, titulo, descripcion, tipo, urlarchivo, destacada) FROM stdin;
2	\N	Fichas de biodiversidad local	Conjunto de fichas ilustrativas sobre la flora y fauna del Valle del Cauca.	Imagen/PDF	https://ejemplo.org/materiales/biodiversidad_local.pdf	f
3	\N	Taller virtual sobre compostaje	Video educativo que enseña cómo convertir restos orgánicos en compost de manera sencilla.	Video	https://ejemplo.org/materiales/compostaje_taller.mp4	f
4	\N	Cartilla de ahorro de agua	Material didáctico para escuelas sobre la importancia del uso responsable del agua y estrategias para conservarla.	PDF	https://ejemplo.org/materiales/ahorro_agua.pdf	f
1	\N	Guía de aguapanela	Manual práctico para enseñar a niños y adultos a separar y reciclar residuos en casa.	PDF	https://ejemplo.org/materiales/reciclaje_domestico.pdf	f
\.


--
-- TOC entry 5165 (class 0 OID 18042)
-- Dependencies: 235
-- Data for Name: multimedia; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.multimedia (multimediaid, usuarioid, titulo, descripcion, tipoarchivo, urlarchivo, fechasubida, destacada) FROM stdin;
2	\N	Reforestación urbana paso a paso	Documental sobre el proceso de reforestación en parques de la ciudad.	Video	https://ejemplo.org/multimedia/reforestacion_urbana.mp4	2025-10-23 18:07:11.440123	f
3	\N	Compostaje doméstico	Tutorial para aprender a convertir restos orgánicos en abono casero.	Video	https://ejemplo.org/multimedia/compostaje.mp4	2025-10-23 18:07:11.440123	f
4	\N	Ruta ecológica por el río Cauca	Video recorrido mostrando la biodiversidad y conservación del río.	Video	https://ejemplo.org/multimedia/ruta_ecologica_cauca.mp4	2025-10-23 18:07:11.440123	f
5	\N	Flora del Valle del Cauca	Colección de fotos de plantas nativas y endémicas.	Imagen	https://ejemplo.org/multimedia/flora_valle_1.jpg	2025-10-23 18:07:11.440123	f
6	\N	Fauna en reservas naturales	Fotografías de animales en sus hábitats naturales.	Imagen	https://ejemplo.org/multimedia/fauna_reservas_1.jpg	2025-10-23 18:07:11.440123	f
7	\N	Actividades educativas	Fotos de talleres y actividades con estudiantes.	Imagen	https://ejemplo.org/multimedia/talleres_1.jpg	2025-10-23 18:07:11.440123	f
8	\N	Ríos y humedales	Imágenes de ecosistemas acuáticos en la región.	Imagen	https://ejemplo.org/multimedia/rios_humedales_1.jpg	2025-10-23 18:07:11.440123	f
9	\N	Parques urbanos	Fotografías de parques y zonas verdes de la ciudad.	Imagen	https://ejemplo.org/multimedia/parques_urbanos_1.jpg	2025-10-23 18:07:11.440123	f
10	\N	Eventos ambientales	Fotos de campañas de limpieza y concienciación.	Imagen	https://ejemplo.org/multimedia/eventos_ambientales_1.jpg	2025-10-23 18:07:11.440123	f
11	\N	Podcast sobre biodiversidad	Audio educativo sobre especies del Valle del Cauca.	Audio	https://ejemplo.org/multimedia/podcast_biodiversidad.mp3	2025-10-23 18:07:11.440123	f
12	\N	Entrevista con expertos ambientales	Audio con recomendaciones y consejos de expertos en ecología.	Audio	https://ejemplo.org/multimedia/entrevista_expertos.mp3	2025-10-23 18:07:11.440123	f
13	\N	Cuentos ecológicos para niños	Historias en audio para enseñar sobre conservación y medio ambiente.	Audio	https://ejemplo.org/multimedia/cuentos_ecologicos.mp3	2025-10-23 18:07:11.440123	f
\.


--
-- TOC entry 5167 (class 0 OID 18049)
-- Dependencies: 237
-- Data for Name: noticia; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.noticia (noticiaid, titulo, descripcion, fechapublicacion, usuarioid, estado, destacada) FROM stdin;
1	Nueva campaña de reciclaje en instituciones educativas	El Centro Ambiental lanzó una campaña que busca promover la separación de residuos en colegios locales. Se invita a docentes y estudiantes a participar en talleres de reciclaje y reutilización creativa.	2025-10-23 18:11:10.471204	\N	t	f
2	Jornada de reforestación en el Parque La Esperanza	Más de 200 voluntarios participaron en la siembra de árboles nativos. El evento contó con el apoyo de promotores ambientales y la comunidad educativa.	2025-10-23 18:11:10.471204	\N	t	f
3	Capacitación docente sobre educación ambiental	Docentes de diferentes instituciones asistieron a un curso sobre metodologías sostenibles para aplicar en el aula. La formación busca fortalecer la conciencia ecológica en los estudiantes.	2025-10-23 18:11:10.471204	\N	t	f
4	Semana del Agua: actividades y concursos para estudiantes	Durante la Semana del Agua se realizarán concursos de dibujo, ferias científicas y charlas sobre el cuidado de los recursos hídricos. Todos los colegios del municipio están invitados.	2025-10-23 18:11:10.471204	\N	t	f
5	Se inaugura el nuevo aula ecológica interactiva	El Centro Ambiental inauguró un aula equipada con materiales reciclados y herramientas digitales para promover la educación ambiental. El espacio estará abierto a estudiantes y promotores.	2025-10-23 18:11:10.471204	\N	t	f
\.


--
-- TOC entry 5169 (class 0 OID 18058)
-- Dependencies: 239
-- Data for Name: noticiamultimedia; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.noticiamultimedia (id, noticiaid, multimediaid) FROM stdin;
\.


--
-- TOC entry 5171 (class 0 OID 18062)
-- Dependencies: 241
-- Data for Name: pais; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.pais (paisid, nombrepais, prefijo_telefono) FROM stdin;
1	Argentina	+54
2	Bolivia	+591
3	Brasil	+55
4	Chile	+56
5	Colombia	+57
6	Costa Rica	+506
7	Cuba	+53
8	Ecuador	+593
9	El Salvador	+503
10	Guatemala	+502
11	Honduras	+504
12	México	+52
13	Nicaragua	+505
14	Panamá	+507
15	Paraguay	+595
16	Perú	+51
17	República Dominicana	+1-809
18	Uruguay	+598
19	Venezuela	+58
20	Canadá	+1
21	Estados Unidos	+1
22	Alemania	+49
23	Austria	+43
24	Bélgica	+32
25	España	+34
26	Francia	+33
27	Italia	+39
28	Portugal	+351
29	Reino Unido	+44
30	Suiza	+41
31	Armenia	+374
32	Azerbaiyán	+994
33	Bielorrusia	+375
34	Bulgaria	+359
35	Croacia	+385
36	Eslovaquia	+421
37	Eslovenia	+386
38	Estonia	+372
39	Georgia	+995
40	Hungría	+36
41	Letonia	+371
42	Lituania	+370
43	Moldavia	+373
44	República Checa	+420
45	Rumanía	+40
46	Rusia	+7
47	Dinamarca	+45
48	Finlandia	+358
49	Islandia	+354
50	Noruega	+47
51	Suecia	+46
52	China	+86
53	Corea del Sur	+82
54	Japón	+81
55	Mongolia	+976
56	Taiwán	+886
57	Kazajistán	+7
58	Kirguistán	+996
59	Tayikistán	+992
60	Uzbekistán	+998
61	India	+91
62	Brunéi	+673
63	Camboya	+855
64	Laos	+856
65	Myanmar	+95
66	Australia	+61
67	Islas Salomón	+677
68	Nueva Caledonia	+687
69	Nueva Zelanda	+64
70	Polinesia Francesa	+689
71	Samoa	+685
72	Tonga	+676
73	Vanuatu	+678
\.


--
-- TOC entry 5173 (class 0 OID 18066)
-- Dependencies: 243
-- Data for Name: persona; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.persona (personaid, nombres, apellidos, fechanacimiento, tiposangre, eps, generoid, tipodocumentoid, numerodocumento, ciudadid, empresaid, telefono, direccion) FROM stdin;
\.


--
-- TOC entry 5175 (class 0 OID 18070)
-- Dependencies: 245
-- Data for Name: reserva; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.reserva (reservaid, usuarioid, fechavisita, horavisita, cantidadpersonas, estado) FROM stdin;
\.


--
-- TOC entry 5176 (class 0 OID 18075)
-- Dependencies: 246
-- Data for Name: reserva_detalle; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.reserva_detalle (reservadetalleid, reservaid, personaid, estado) FROM stdin;
\.


--
-- TOC entry 5190 (class 0 OID 18426)
-- Dependencies: 265
-- Data for Name: testimonios; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.testimonios (id, nombre_usuario, correo, mensaje, fecha, aprobado) FROM stdin;
1	Carlos Gómez	carlosg@example.com	Excelente servicio, quedé muy satisfecho.	2025-11-15 09:43:24.287046	t
2	María Rodríguez	marodri@example.com	La atención fue buena pero podría mejorar en tiempos de respuesta.	2025-11-15 09:43:24.287046	f
3	Juan Pérez	juanp@example.com	Muy recomendado, rápido y confiable.	2025-11-15 09:43:24.287046	t
\.


--
-- TOC entry 5179 (class 0 OID 18085)
-- Dependencies: 249
-- Data for Name: tipos_documento; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.tipos_documento (id, nombre, codigo) FROM stdin;
1	CÉDULA DE CIUDADANÍA	CC
2	TARJETA DE IDENTIDAD	TI
3	OTRO	OT
4	PASAPORTE	PP
5	NIT	NIT
6	CÉDULA DE EXTRANJERÍA	CE
\.


--
-- TOC entry 5181 (class 0 OID 18089)
-- Dependencies: 251
-- Data for Name: tipos_sangre; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.tipos_sangre (id, tipo) FROM stdin;
1	A+
2	A-
3	B-
4	B+
5	O+
6	O-
7	AB+
8	AB-
\.


--
-- TOC entry 5183 (class 0 OID 18093)
-- Dependencies: 253
-- Data for Name: tipousuario; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.tipousuario (tipousuarioid, nombretipo) FROM stdin;
1	Visitante
2	Estudiante
3	Docente
4	Promotor
\.


--
-- TOC entry 5185 (class 0 OID 18097)
-- Dependencies: 255
-- Data for Name: token_recuperacion; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.token_recuperacion (tokenid, usuario_id, codigo_verificacion, fecha_creacion, fecha_expiracion, usado) FROM stdin;
\.


--
-- TOC entry 5187 (class 0 OID 18366)
-- Dependencies: 262
-- Data for Name: usuario; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.usuario (usuarioid, personaid, tipousuarioid, email, password, fecharegistro) FROM stdin;
\.


--
-- TOC entry 5221 (class 0 OID 0)
-- Dependencies: 218
-- Name: actividad_actividadid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.actividad_actividadid_seq', 4, true);


--
-- TOC entry 5222 (class 0 OID 0)
-- Dependencies: 220
-- Name: actividadmultimedia_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.actividadmultimedia_id_seq', 1, false);


--
-- TOC entry 5223 (class 0 OID 0)
-- Dependencies: 222
-- Name: articulo_cientifico_articuloid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.articulo_cientifico_articuloid_seq', 3, true);


--
-- TOC entry 5224 (class 0 OID 0)
-- Dependencies: 224
-- Name: ciudad_ciudadid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.ciudad_ciudadid_seq', 528, true);


--
-- TOC entry 5225 (class 0 OID 0)
-- Dependencies: 226
-- Name: departamento_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.departamento_id_seq', 32, true);


--
-- TOC entry 5226 (class 0 OID 0)
-- Dependencies: 228
-- Name: empresa_empresaid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.empresa_empresaid_seq', 10, true);


--
-- TOC entry 5227 (class 0 OID 0)
-- Dependencies: 230
-- Name: eps_epsid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.eps_epsid_seq', 14, true);


--
-- TOC entry 5228 (class 0 OID 0)
-- Dependencies: 232
-- Name: genero_generoid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.genero_generoid_seq', 3, true);


--
-- TOC entry 5229 (class 0 OID 0)
-- Dependencies: 234
-- Name: material_educativo_materialid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.material_educativo_materialid_seq', 4, true);


--
-- TOC entry 5230 (class 0 OID 0)
-- Dependencies: 236
-- Name: multimedia_multimediaid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.multimedia_multimediaid_seq', 13, true);


--
-- TOC entry 5231 (class 0 OID 0)
-- Dependencies: 238
-- Name: noticia_noticiaid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.noticia_noticiaid_seq', 5, true);


--
-- TOC entry 5232 (class 0 OID 0)
-- Dependencies: 240
-- Name: noticiamultimedia_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.noticiamultimedia_id_seq', 1, false);


--
-- TOC entry 5233 (class 0 OID 0)
-- Dependencies: 242
-- Name: pais_paisid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.pais_paisid_seq', 73, true);


--
-- TOC entry 5234 (class 0 OID 0)
-- Dependencies: 244
-- Name: persona_personaid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.persona_personaid_seq', 3, true);


--
-- TOC entry 5235 (class 0 OID 0)
-- Dependencies: 266
-- Name: preguntas_frecuentes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.preguntas_frecuentes_id_seq', 4, true);


--
-- TOC entry 5236 (class 0 OID 0)
-- Dependencies: 247
-- Name: reserva_detalle_reservadetalleid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.reserva_detalle_reservadetalleid_seq', 1, false);


--
-- TOC entry 5237 (class 0 OID 0)
-- Dependencies: 248
-- Name: reserva_reservaid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.reserva_reservaid_seq', 1, false);


--
-- TOC entry 5238 (class 0 OID 0)
-- Dependencies: 264
-- Name: testimonios_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.testimonios_id_seq', 3, true);


--
-- TOC entry 5239 (class 0 OID 0)
-- Dependencies: 250
-- Name: tipos_documento_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.tipos_documento_id_seq', 6, true);


--
-- TOC entry 5240 (class 0 OID 0)
-- Dependencies: 252
-- Name: tipos_sangre_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.tipos_sangre_id_seq', 8, true);


--
-- TOC entry 5241 (class 0 OID 0)
-- Dependencies: 254
-- Name: tipousuario_tipousuarioid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.tipousuario_tipousuarioid_seq', 4, true);


--
-- TOC entry 5242 (class 0 OID 0)
-- Dependencies: 256
-- Name: token_recuperacion_tokenid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.token_recuperacion_tokenid_seq', 1, false);


--
-- TOC entry 5243 (class 0 OID 0)
-- Dependencies: 263
-- Name: usuario_usuarioid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.usuario_usuarioid_seq', 1, false);


--
-- TOC entry 4918 (class 2606 OID 18131)
-- Name: actividad actividad_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actividad
    ADD CONSTRAINT actividad_pkey PRIMARY KEY (actividadid);


--
-- TOC entry 4920 (class 2606 OID 18133)
-- Name: actividadmultimedia actividadmultimedia_actividadid_multimediaid_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actividadmultimedia
    ADD CONSTRAINT actividadmultimedia_actividadid_multimediaid_key UNIQUE (actividadid, multimediaid);


--
-- TOC entry 4922 (class 2606 OID 18135)
-- Name: actividadmultimedia actividadmultimedia_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actividadmultimedia
    ADD CONSTRAINT actividadmultimedia_pkey PRIMARY KEY (id);


--
-- TOC entry 4924 (class 2606 OID 18137)
-- Name: articulo_cientifico articulo_cientifico_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.articulo_cientifico
    ADD CONSTRAINT articulo_cientifico_pkey PRIMARY KEY (articuloid);


--
-- TOC entry 4926 (class 2606 OID 18139)
-- Name: ciudad ciudad_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ciudad
    ADD CONSTRAINT ciudad_pkey PRIMARY KEY (ciudadid);


--
-- TOC entry 4928 (class 2606 OID 18141)
-- Name: departamento departamento_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.departamento
    ADD CONSTRAINT departamento_pkey PRIMARY KEY (departamentoid);


--
-- TOC entry 4930 (class 2606 OID 18143)
-- Name: empresa empresa_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.empresa
    ADD CONSTRAINT empresa_pkey PRIMARY KEY (empresaid);


--
-- TOC entry 4932 (class 2606 OID 18145)
-- Name: eps eps_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.eps
    ADD CONSTRAINT eps_pkey PRIMARY KEY (epsid);


--
-- TOC entry 4934 (class 2606 OID 18147)
-- Name: genero genero_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.genero
    ADD CONSTRAINT genero_pkey PRIMARY KEY (generoid);


--
-- TOC entry 4936 (class 2606 OID 18149)
-- Name: material_educativo material_educativo_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.material_educativo
    ADD CONSTRAINT material_educativo_pkey PRIMARY KEY (materialid);


--
-- TOC entry 4938 (class 2606 OID 18151)
-- Name: multimedia multimedia_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.multimedia
    ADD CONSTRAINT multimedia_pkey PRIMARY KEY (multimediaid);


--
-- TOC entry 4940 (class 2606 OID 18153)
-- Name: noticia noticia_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.noticia
    ADD CONSTRAINT noticia_pkey PRIMARY KEY (noticiaid);


--
-- TOC entry 4942 (class 2606 OID 18155)
-- Name: noticiamultimedia noticiamultimedia_noticiaid_multimediaid_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.noticiamultimedia
    ADD CONSTRAINT noticiamultimedia_noticiaid_multimediaid_key UNIQUE (noticiaid, multimediaid);


--
-- TOC entry 4944 (class 2606 OID 18157)
-- Name: noticiamultimedia noticiamultimedia_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.noticiamultimedia
    ADD CONSTRAINT noticiamultimedia_pkey PRIMARY KEY (id);


--
-- TOC entry 4946 (class 2606 OID 18159)
-- Name: pais pais_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pais
    ADD CONSTRAINT pais_pkey PRIMARY KEY (paisid);


--
-- TOC entry 4948 (class 2606 OID 18161)
-- Name: persona persona_numerodocumento_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.persona
    ADD CONSTRAINT persona_numerodocumento_key UNIQUE (numerodocumento);


--
-- TOC entry 4950 (class 2606 OID 18163)
-- Name: persona persona_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.persona
    ADD CONSTRAINT persona_pkey PRIMARY KEY (personaid);


--
-- TOC entry 4976 (class 2606 OID 18445)
-- Name: faq preguntas_frecuentes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.faq
    ADD CONSTRAINT preguntas_frecuentes_pkey PRIMARY KEY (id);


--
-- TOC entry 4954 (class 2606 OID 18165)
-- Name: reserva_detalle reserva_detalle_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reserva_detalle
    ADD CONSTRAINT reserva_detalle_pkey PRIMARY KEY (reservadetalleid);


--
-- TOC entry 4952 (class 2606 OID 18167)
-- Name: reserva reserva_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reserva
    ADD CONSTRAINT reserva_pkey PRIMARY KEY (reservaid);


--
-- TOC entry 4974 (class 2606 OID 18435)
-- Name: testimonios testimonios_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.testimonios
    ADD CONSTRAINT testimonios_pkey PRIMARY KEY (id);


--
-- TOC entry 4956 (class 2606 OID 18171)
-- Name: tipos_documento tipos_documento_codigo_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tipos_documento
    ADD CONSTRAINT tipos_documento_codigo_key UNIQUE (codigo);


--
-- TOC entry 4958 (class 2606 OID 18173)
-- Name: tipos_documento tipos_documento_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tipos_documento
    ADD CONSTRAINT tipos_documento_pkey PRIMARY KEY (id);


--
-- TOC entry 4960 (class 2606 OID 18175)
-- Name: tipos_sangre tipos_sangre_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tipos_sangre
    ADD CONSTRAINT tipos_sangre_pkey PRIMARY KEY (id);


--
-- TOC entry 4962 (class 2606 OID 18177)
-- Name: tipos_sangre tipos_sangre_tipo_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tipos_sangre
    ADD CONSTRAINT tipos_sangre_tipo_key UNIQUE (tipo);


--
-- TOC entry 4964 (class 2606 OID 18179)
-- Name: tipousuario tipousuario_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tipousuario
    ADD CONSTRAINT tipousuario_pkey PRIMARY KEY (tipousuarioid);


--
-- TOC entry 4966 (class 2606 OID 18181)
-- Name: token_recuperacion token_recuperacion_codigo_verificacion_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.token_recuperacion
    ADD CONSTRAINT token_recuperacion_codigo_verificacion_key UNIQUE (codigo_verificacion);


--
-- TOC entry 4968 (class 2606 OID 18183)
-- Name: token_recuperacion token_recuperacion_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.token_recuperacion
    ADD CONSTRAINT token_recuperacion_pkey PRIMARY KEY (tokenid);


--
-- TOC entry 4970 (class 2606 OID 18373)
-- Name: usuario usuario_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario
    ADD CONSTRAINT usuario_email_key UNIQUE (email);


--
-- TOC entry 4972 (class 2606 OID 18375)
-- Name: usuario usuario_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario
    ADD CONSTRAINT usuario_pkey PRIMARY KEY (usuarioid);


--
-- TOC entry 4977 (class 2606 OID 18188)
-- Name: actividadmultimedia actividadmultimedia_actividadid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actividadmultimedia
    ADD CONSTRAINT actividadmultimedia_actividadid_fkey FOREIGN KEY (actividadid) REFERENCES public.actividad(actividadid) ON DELETE CASCADE;


--
-- TOC entry 4978 (class 2606 OID 18193)
-- Name: actividadmultimedia actividadmultimedia_multimediaid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actividadmultimedia
    ADD CONSTRAINT actividadmultimedia_multimediaid_fkey FOREIGN KEY (multimediaid) REFERENCES public.multimedia(multimediaid) ON DELETE CASCADE;


--
-- TOC entry 4980 (class 2606 OID 18198)
-- Name: departamento departamento_paisid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.departamento
    ADD CONSTRAINT departamento_paisid_fkey FOREIGN KEY (paisid) REFERENCES public.pais(paisid);


--
-- TOC entry 4979 (class 2606 OID 18203)
-- Name: ciudad fk_ciudad_departamento; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ciudad
    ADD CONSTRAINT fk_ciudad_departamento FOREIGN KEY (departamentoid) REFERENCES public.departamento(departamentoid);


--
-- TOC entry 4986 (class 2606 OID 18208)
-- Name: persona fk_persona_ciudad; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.persona
    ADD CONSTRAINT fk_persona_ciudad FOREIGN KEY (ciudadid) REFERENCES public.ciudad(ciudadid);


--
-- TOC entry 4987 (class 2606 OID 18401)
-- Name: persona fk_persona_documento; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.persona
    ADD CONSTRAINT fk_persona_documento FOREIGN KEY (tipodocumentoid) REFERENCES public.tipos_documento(id);


--
-- TOC entry 4988 (class 2606 OID 18213)
-- Name: persona fk_persona_empresa; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.persona
    ADD CONSTRAINT fk_persona_empresa FOREIGN KEY (empresaid) REFERENCES public.empresa(empresaid);


--
-- TOC entry 4989 (class 2606 OID 18218)
-- Name: persona fk_persona_eps; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.persona
    ADD CONSTRAINT fk_persona_eps FOREIGN KEY (eps) REFERENCES public.eps(epsid);


--
-- TOC entry 4990 (class 2606 OID 18223)
-- Name: persona fk_persona_genero; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.persona
    ADD CONSTRAINT fk_persona_genero FOREIGN KEY (generoid) REFERENCES public.genero(generoid);


--
-- TOC entry 4991 (class 2606 OID 18416)
-- Name: persona fk_persona_sangre; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.persona
    ADD CONSTRAINT fk_persona_sangre FOREIGN KEY (tiposangre) REFERENCES public.tipos_sangre(id);


--
-- TOC entry 4995 (class 2606 OID 18376)
-- Name: usuario fk_usuario_persona; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario
    ADD CONSTRAINT fk_usuario_persona FOREIGN KEY (personaid) REFERENCES public.persona(personaid);


--
-- TOC entry 4996 (class 2606 OID 18381)
-- Name: usuario fk_usuario_tipousuario; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario
    ADD CONSTRAINT fk_usuario_tipousuario FOREIGN KEY (tipousuarioid) REFERENCES public.tipousuario(tipousuarioid);


--
-- TOC entry 4981 (class 2606 OID 18386)
-- Name: material_educativo material_usuario_fk; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.material_educativo
    ADD CONSTRAINT material_usuario_fk FOREIGN KEY (usuarioid) REFERENCES public.usuario(usuarioid);


--
-- TOC entry 4982 (class 2606 OID 18391)
-- Name: multimedia multimedia_usuario_fk; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.multimedia
    ADD CONSTRAINT multimedia_usuario_fk FOREIGN KEY (usuarioid) REFERENCES public.usuario(usuarioid);


--
-- TOC entry 4983 (class 2606 OID 18396)
-- Name: noticia noticia_usuario_fk; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.noticia
    ADD CONSTRAINT noticia_usuario_fk FOREIGN KEY (usuarioid) REFERENCES public.usuario(usuarioid);


--
-- TOC entry 4984 (class 2606 OID 18263)
-- Name: noticiamultimedia noticiamultimedia_multimediaid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.noticiamultimedia
    ADD CONSTRAINT noticiamultimedia_multimediaid_fkey FOREIGN KEY (multimediaid) REFERENCES public.multimedia(multimediaid) ON DELETE CASCADE;


--
-- TOC entry 4985 (class 2606 OID 18268)
-- Name: noticiamultimedia noticiamultimedia_noticiaid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.noticiamultimedia
    ADD CONSTRAINT noticiamultimedia_noticiaid_fkey FOREIGN KEY (noticiaid) REFERENCES public.noticia(noticiaid) ON DELETE CASCADE;


--
-- TOC entry 4993 (class 2606 OID 18273)
-- Name: reserva_detalle reserva_detalle_personaid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reserva_detalle
    ADD CONSTRAINT reserva_detalle_personaid_fkey FOREIGN KEY (personaid) REFERENCES public.persona(personaid) ON DELETE CASCADE;


--
-- TOC entry 4994 (class 2606 OID 18278)
-- Name: reserva_detalle reserva_detalle_reservaid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reserva_detalle
    ADD CONSTRAINT reserva_detalle_reservaid_fkey FOREIGN KEY (reservaid) REFERENCES public.reserva(reservaid) ON DELETE CASCADE;


--
-- TOC entry 4992 (class 2606 OID 18406)
-- Name: reserva reserva_usuario_fk; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reserva
    ADD CONSTRAINT reserva_usuario_fk FOREIGN KEY (usuarioid) REFERENCES public.usuario(usuarioid);


-- Completed on 2025-11-15 13:23:59

--
-- PostgreSQL database dump complete
--

\unrestrict tdHwz2bmgeaSIHG06Fs8e9ESgALAprRO5jS4gMRWi2udqcy2kGNonLRQ1XfSWVA

