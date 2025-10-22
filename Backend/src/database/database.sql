--
-- PostgreSQL database dump
--

\restrict bEtiOkiHQ3Giz8JBzWSPVoWcPHOe745p6yeVJSE1BVJunLB4kC9WMTtWtYaLZca

-- Dumped from database version 17.6
-- Dumped by pg_dump version 17.6

-- Started on 2025-10-22 13:23:39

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
-- TOC entry 250 (class 1259 OID 16685)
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
    CONSTRAINT actividad_cupomaximo_check CHECK ((cupomaximo > 0))
);


ALTER TABLE public.actividad OWNER TO postgres;

--
-- TOC entry 249 (class 1259 OID 16684)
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
-- TOC entry 5118 (class 0 OID 0)
-- Dependencies: 249
-- Name: actividad_actividadid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.actividad_actividadid_seq OWNED BY public.actividad.actividadid;


--
-- TOC entry 252 (class 1259 OID 16696)
-- Name: actividadmultimedia; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.actividadmultimedia (
    id integer NOT NULL,
    actividadid integer NOT NULL,
    multimediaid integer NOT NULL
);


ALTER TABLE public.actividadmultimedia OWNER TO postgres;

--
-- TOC entry 251 (class 1259 OID 16695)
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
-- TOC entry 5119 (class 0 OID 0)
-- Dependencies: 251
-- Name: actividadmultimedia_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.actividadmultimedia_id_seq OWNED BY public.actividadmultimedia.id;


--
-- TOC entry 238 (class 1259 OID 16597)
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
    estado character varying(50) DEFAULT 'Pendiente'::character varying
);


ALTER TABLE public.articulo_cientifico OWNER TO postgres;

--
-- TOC entry 237 (class 1259 OID 16596)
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
-- TOC entry 5120 (class 0 OID 0)
-- Dependencies: 237
-- Name: articulo_cientifico_articuloid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.articulo_cientifico_articuloid_seq OWNED BY public.articulo_cientifico.articuloid;


--
-- TOC entry 228 (class 1259 OID 16490)
-- Name: ciudad; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ciudad (
    ciudadid integer NOT NULL,
    nombreciudad character varying(100) NOT NULL,
    paisid integer NOT NULL
);


ALTER TABLE public.ciudad OWNER TO postgres;

--
-- TOC entry 227 (class 1259 OID 16489)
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
-- TOC entry 5121 (class 0 OID 0)
-- Dependencies: 227
-- Name: ciudad_ciudadid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.ciudad_ciudadid_seq OWNED BY public.ciudad.ciudadid;


--
-- TOC entry 230 (class 1259 OID 16497)
-- Name: empresa; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.empresa (
    empresaid integer NOT NULL,
    nombreempresa character varying(100) NOT NULL
);


ALTER TABLE public.empresa OWNER TO postgres;

--
-- TOC entry 229 (class 1259 OID 16496)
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
-- TOC entry 5122 (class 0 OID 0)
-- Dependencies: 229
-- Name: empresa_empresaid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.empresa_empresaid_seq OWNED BY public.empresa.empresaid;


--
-- TOC entry 222 (class 1259 OID 16469)
-- Name: eps; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.eps (
    epsid integer NOT NULL,
    nombreeps character varying(100) NOT NULL
);


ALTER TABLE public.eps OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 16468)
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
-- TOC entry 5123 (class 0 OID 0)
-- Dependencies: 221
-- Name: eps_epsid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.eps_epsid_seq OWNED BY public.eps.epsid;


--
-- TOC entry 224 (class 1259 OID 16476)
-- Name: genero; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.genero (
    generoid integer NOT NULL,
    nombregenero character varying(50) NOT NULL
);


ALTER TABLE public.genero OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 16475)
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
-- TOC entry 5124 (class 0 OID 0)
-- Dependencies: 223
-- Name: genero_generoid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.genero_generoid_seq OWNED BY public.genero.generoid;


--
-- TOC entry 246 (class 1259 OID 16655)
-- Name: material_educativo; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.material_educativo (
    materialid integer NOT NULL,
    usuarioid integer,
    titulo character varying(255) NOT NULL,
    descripcion text,
    tipo character varying(50),
    urlarchivo character varying(500)
);


ALTER TABLE public.material_educativo OWNER TO postgres;

--
-- TOC entry 245 (class 1259 OID 16654)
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
-- TOC entry 5125 (class 0 OID 0)
-- Dependencies: 245
-- Name: material_educativo_materialid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.material_educativo_materialid_seq OWNED BY public.material_educativo.materialid;


--
-- TOC entry 248 (class 1259 OID 16670)
-- Name: multimedia; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.multimedia (
    multimediaid integer NOT NULL,
    usuarioid integer,
    titulo character varying(255) NOT NULL,
    descripcion text,
    tipoarchivo character varying(50),
    urlarchivo character varying(500),
    fechasubida timestamp without time zone DEFAULT now()
);


ALTER TABLE public.multimedia OWNER TO postgres;

--
-- TOC entry 247 (class 1259 OID 16669)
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
-- TOC entry 5126 (class 0 OID 0)
-- Dependencies: 247
-- Name: multimedia_multimediaid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.multimedia_multimediaid_seq OWNED BY public.multimedia.multimediaid;


--
-- TOC entry 244 (class 1259 OID 16640)
-- Name: noticia; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.noticia (
    noticiaid integer NOT NULL,
    titulo character varying(255) NOT NULL,
    descripcion text NOT NULL,
    fechapublicacion timestamp without time zone DEFAULT now(),
    usuarioid integer
);


ALTER TABLE public.noticia OWNER TO postgres;

--
-- TOC entry 243 (class 1259 OID 16639)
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
-- TOC entry 5127 (class 0 OID 0)
-- Dependencies: 243
-- Name: noticia_noticiaid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.noticia_noticiaid_seq OWNED BY public.noticia.noticiaid;


--
-- TOC entry 254 (class 1259 OID 16724)
-- Name: noticiamultimedia; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.noticiamultimedia (
    id integer NOT NULL,
    noticiaid integer NOT NULL,
    multimediaid integer NOT NULL
);


ALTER TABLE public.noticiamultimedia OWNER TO postgres;

--
-- TOC entry 253 (class 1259 OID 16723)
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
-- TOC entry 5128 (class 0 OID 0)
-- Dependencies: 253
-- Name: noticiamultimedia_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.noticiamultimedia_id_seq OWNED BY public.noticiamultimedia.id;


--
-- TOC entry 232 (class 1259 OID 16504)
-- Name: pais; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.pais (
    paisid integer NOT NULL,
    nombrepais character varying(100) NOT NULL
);


ALTER TABLE public.pais OWNER TO postgres;

--
-- TOC entry 231 (class 1259 OID 16503)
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
-- TOC entry 5129 (class 0 OID 0)
-- Dependencies: 231
-- Name: pais_paisid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.pais_paisid_seq OWNED BY public.pais.paisid;


--
-- TOC entry 220 (class 1259 OID 16458)
-- Name: persona; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.persona (
    personaid integer NOT NULL,
    primernombre character varying(50) NOT NULL,
    segundonombre character varying(50),
    primerapellido character varying(50) NOT NULL,
    segundoapellido character varying(50),
    fechanacimiento date NOT NULL,
    tiposangre character varying(5),
    eps integer,
    generoid integer NOT NULL,
    tipodocumentoid integer NOT NULL,
    numerodocumento character varying(20) NOT NULL,
    ciudadid integer NOT NULL,
    empresaid integer
);


ALTER TABLE public.persona OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 16457)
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
-- TOC entry 5130 (class 0 OID 0)
-- Dependencies: 219
-- Name: persona_personaid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.persona_personaid_seq OWNED BY public.persona.personaid;


--
-- TOC entry 240 (class 1259 OID 16608)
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
-- TOC entry 242 (class 1259 OID 16617)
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
-- TOC entry 241 (class 1259 OID 16616)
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
-- TOC entry 5131 (class 0 OID 0)
-- Dependencies: 241
-- Name: reserva_detalle_reservadetalleid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.reserva_detalle_reservadetalleid_seq OWNED BY public.reserva_detalle.reservadetalleid;


--
-- TOC entry 239 (class 1259 OID 16607)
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
-- TOC entry 5132 (class 0 OID 0)
-- Dependencies: 239
-- Name: reserva_reservaid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.reserva_reservaid_seq OWNED BY public.reserva.reservaid;


--
-- TOC entry 226 (class 1259 OID 16483)
-- Name: tipodocumento; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tipodocumento (
    tipodocumentoid integer NOT NULL,
    nombredocumento character varying(50) NOT NULL
);


ALTER TABLE public.tipodocumento OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 16482)
-- Name: tipodocumento_tipodocumentoid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.tipodocumento_tipodocumentoid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.tipodocumento_tipodocumentoid_seq OWNER TO postgres;

--
-- TOC entry 5133 (class 0 OID 0)
-- Dependencies: 225
-- Name: tipodocumento_tipodocumentoid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.tipodocumento_tipodocumentoid_seq OWNED BY public.tipodocumento.tipodocumentoid;


--
-- TOC entry 234 (class 1259 OID 16511)
-- Name: tipousuario; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tipousuario (
    tipousuarioid integer NOT NULL,
    nombretipo character varying(100) NOT NULL
);


ALTER TABLE public.tipousuario OWNER TO postgres;

--
-- TOC entry 233 (class 1259 OID 16510)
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
-- TOC entry 5134 (class 0 OID 0)
-- Dependencies: 233
-- Name: tipousuario_tipousuarioid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.tipousuario_tipousuarioid_seq OWNED BY public.tipousuario.tipousuarioid;


--
-- TOC entry 236 (class 1259 OID 16576)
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
-- TOC entry 235 (class 1259 OID 16575)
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
-- TOC entry 5135 (class 0 OID 0)
-- Dependencies: 235
-- Name: token_recuperacion_tokenid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.token_recuperacion_tokenid_seq OWNED BY public.token_recuperacion.tokenid;


--
-- TOC entry 218 (class 1259 OID 16439)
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
-- TOC entry 217 (class 1259 OID 16438)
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
-- TOC entry 5136 (class 0 OID 0)
-- Dependencies: 217
-- Name: usuario_usuarioid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.usuario_usuarioid_seq OWNED BY public.usuario.usuarioid;


--
-- TOC entry 4857 (class 2604 OID 16688)
-- Name: actividad actividadid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actividad ALTER COLUMN actividadid SET DEFAULT nextval('public.actividad_actividadid_seq'::regclass);


--
-- TOC entry 4859 (class 2604 OID 16699)
-- Name: actividadmultimedia id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actividadmultimedia ALTER COLUMN id SET DEFAULT nextval('public.actividadmultimedia_id_seq'::regclass);


--
-- TOC entry 4845 (class 2604 OID 16600)
-- Name: articulo_cientifico articuloid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.articulo_cientifico ALTER COLUMN articuloid SET DEFAULT nextval('public.articulo_cientifico_articuloid_seq'::regclass);


--
-- TOC entry 4838 (class 2604 OID 16493)
-- Name: ciudad ciudadid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ciudad ALTER COLUMN ciudadid SET DEFAULT nextval('public.ciudad_ciudadid_seq'::regclass);


--
-- TOC entry 4839 (class 2604 OID 16500)
-- Name: empresa empresaid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.empresa ALTER COLUMN empresaid SET DEFAULT nextval('public.empresa_empresaid_seq'::regclass);


--
-- TOC entry 4835 (class 2604 OID 16472)
-- Name: eps epsid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.eps ALTER COLUMN epsid SET DEFAULT nextval('public.eps_epsid_seq'::regclass);


--
-- TOC entry 4836 (class 2604 OID 16479)
-- Name: genero generoid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.genero ALTER COLUMN generoid SET DEFAULT nextval('public.genero_generoid_seq'::regclass);


--
-- TOC entry 4854 (class 2604 OID 16658)
-- Name: material_educativo materialid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.material_educativo ALTER COLUMN materialid SET DEFAULT nextval('public.material_educativo_materialid_seq'::regclass);


--
-- TOC entry 4855 (class 2604 OID 16673)
-- Name: multimedia multimediaid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.multimedia ALTER COLUMN multimediaid SET DEFAULT nextval('public.multimedia_multimediaid_seq'::regclass);


--
-- TOC entry 4852 (class 2604 OID 16643)
-- Name: noticia noticiaid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.noticia ALTER COLUMN noticiaid SET DEFAULT nextval('public.noticia_noticiaid_seq'::regclass);


--
-- TOC entry 4860 (class 2604 OID 16727)
-- Name: noticiamultimedia id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.noticiamultimedia ALTER COLUMN id SET DEFAULT nextval('public.noticiamultimedia_id_seq'::regclass);


--
-- TOC entry 4840 (class 2604 OID 16507)
-- Name: pais paisid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pais ALTER COLUMN paisid SET DEFAULT nextval('public.pais_paisid_seq'::regclass);


--
-- TOC entry 4834 (class 2604 OID 16461)
-- Name: persona personaid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.persona ALTER COLUMN personaid SET DEFAULT nextval('public.persona_personaid_seq'::regclass);


--
-- TOC entry 4848 (class 2604 OID 16611)
-- Name: reserva reservaid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reserva ALTER COLUMN reservaid SET DEFAULT nextval('public.reserva_reservaid_seq'::regclass);


--
-- TOC entry 4850 (class 2604 OID 16620)
-- Name: reserva_detalle reservadetalleid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reserva_detalle ALTER COLUMN reservadetalleid SET DEFAULT nextval('public.reserva_detalle_reservadetalleid_seq'::regclass);


--
-- TOC entry 4837 (class 2604 OID 16486)
-- Name: tipodocumento tipodocumentoid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tipodocumento ALTER COLUMN tipodocumentoid SET DEFAULT nextval('public.tipodocumento_tipodocumentoid_seq'::regclass);


--
-- TOC entry 4841 (class 2604 OID 16514)
-- Name: tipousuario tipousuarioid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tipousuario ALTER COLUMN tipousuarioid SET DEFAULT nextval('public.tipousuario_tipousuarioid_seq'::regclass);


--
-- TOC entry 4842 (class 2604 OID 16579)
-- Name: token_recuperacion tokenid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.token_recuperacion ALTER COLUMN tokenid SET DEFAULT nextval('public.token_recuperacion_tokenid_seq'::regclass);


--
-- TOC entry 4832 (class 2604 OID 16442)
-- Name: usuario usuarioid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario ALTER COLUMN usuarioid SET DEFAULT nextval('public.usuario_usuarioid_seq'::regclass);


--
-- TOC entry 5108 (class 0 OID 16685)
-- Dependencies: 250
-- Data for Name: actividad; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.actividad (actividadid, nombre, descripcion, fecha, hora, cupomaximo, estado) FROM stdin;
1	Caminata ecológica	Breve paseo de cinco minutos por nuestro sendero principal.	2003-03-15	16:00:00	10	Pendiente
2	Caminata de iceberg	Breve paseo de cinco minutos por nuestro sendero principal.	2003-03-15	04:00:00	10	Pendiente
\.


--
-- TOC entry 5110 (class 0 OID 16696)
-- Dependencies: 252
-- Data for Name: actividadmultimedia; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.actividadmultimedia (id, actividadid, multimediaid) FROM stdin;
\.


--
-- TOC entry 5096 (class 0 OID 16597)
-- Dependencies: 238
-- Data for Name: articulo_cientifico; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.articulo_cientifico (articuloid, titulo, resumen, palabrasclave, revista, fechasubida, urlarchivo, tipoarchivo, estado) FROM stdin;
1	LLuvia de Hamburguesas	Pelicula que nos habla sobre como no desperdiciar comida	lluvia,hamburguesas	revista de comidad rapida	2003-03-15 00:00:00	http://google.com	Mp4	Pendiente
2	El kraken	Bestia de las profundidades abisales que arrasa con todo incauto que se adentre a mar abierto	oceano,terror	deepweb	2005-10-02 00:00:00	http://facebok.com	Mp3	Pendiente
7	LLuvia de animaeles	Pelicula que nos habla sobre como no desperdiciar comida	lluvia,hamburguesas	revista de comidad rapida	2025-10-21 15:45:11.016371	http://google.com	Mp4	Pendiente
\.


--
-- TOC entry 5086 (class 0 OID 16490)
-- Dependencies: 228
-- Data for Name: ciudad; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.ciudad (ciudadid, nombreciudad, paisid) FROM stdin;
1	Bogotá	1
2	Medellín	1
3	Cali	1
4	Ciudad de México	2
5	Guadalajara	2
6	Buenos Aires	3
7	Córdoba	3
8	Santiago	4
9	Lima	5
10	Caracas	6
11	Quito	7
12	São Paulo	8
13	Río de Janeiro	8
14	New York	9
15	Toronto	10
\.


--
-- TOC entry 5088 (class 0 OID 16497)
-- Dependencies: 230
-- Data for Name: empresa; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.empresa (empresaid, nombreempresa) FROM stdin;
\.


--
-- TOC entry 5080 (class 0 OID 16469)
-- Dependencies: 222
-- Data for Name: eps; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.eps (epsid, nombreeps) FROM stdin;
1	Sura
2	Sanitas
3	Compensar
4	Coomeva
5	Cafesalud
6	Colsanitas
7	Nueva EPS
8	EPS Salud Total
9	Fomag
\.


--
-- TOC entry 5082 (class 0 OID 16476)
-- Dependencies: 224
-- Data for Name: genero; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.genero (generoid, nombregenero) FROM stdin;
1	Masculino
2	Femenino
3	Otro
\.


--
-- TOC entry 5104 (class 0 OID 16655)
-- Dependencies: 246
-- Data for Name: material_educativo; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.material_educativo (materialid, usuarioid, titulo, descripcion, tipo, urlarchivo) FROM stdin;
3	1	Tipos de Hojas	Descripción breve y general sobre distintos tipos de hojas principales	AudioLibro	http://material_educativo.com
\.


--
-- TOC entry 5106 (class 0 OID 16670)
-- Dependencies: 248
-- Data for Name: multimedia; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.multimedia (multimediaid, usuarioid, titulo, descripcion, tipoarchivo, urlarchivo, fechasubida) FROM stdin;
\.


--
-- TOC entry 5102 (class 0 OID 16640)
-- Dependencies: 244
-- Data for Name: noticia; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.noticia (noticiaid, titulo, descripcion, fechapublicacion, usuarioid) FROM stdin;
\.


--
-- TOC entry 5112 (class 0 OID 16724)
-- Dependencies: 254
-- Data for Name: noticiamultimedia; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.noticiamultimedia (id, noticiaid, multimediaid) FROM stdin;
\.


--
-- TOC entry 5090 (class 0 OID 16504)
-- Dependencies: 232
-- Data for Name: pais; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.pais (paisid, nombrepais) FROM stdin;
1	Colombia
2	México
3	Argentina
4	Chile
5	Perú
6	Venezuela
7	Ecuador
8	Brasil
9	Estados Unidos
10	Canadá
\.


--
-- TOC entry 5078 (class 0 OID 16458)
-- Dependencies: 220
-- Data for Name: persona; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.persona (personaid, primernombre, segundonombre, primerapellido, segundoapellido, fechanacimiento, tiposangre, eps, generoid, tipodocumentoid, numerodocumento, ciudadid, empresaid) FROM stdin;
1	Frank	Esteban	Berrío	Forero	2003-03-15	O+	4	1	1	1004961489	1	\N
\.


--
-- TOC entry 5098 (class 0 OID 16608)
-- Dependencies: 240
-- Data for Name: reserva; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.reserva (reservaid, usuarioid, fechavisita, horavisita, cantidadpersonas, estado) FROM stdin;
\.


--
-- TOC entry 5100 (class 0 OID 16617)
-- Dependencies: 242
-- Data for Name: reserva_detalle; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.reserva_detalle (reservadetalleid, reservaid, personaid, estado) FROM stdin;
\.


--
-- TOC entry 5084 (class 0 OID 16483)
-- Dependencies: 226
-- Data for Name: tipodocumento; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.tipodocumento (tipodocumentoid, nombredocumento) FROM stdin;
1	Cédula de Ciudadanía
2	Tarjeta de Identidad
3	Cédula de Extranjería
4	Pasaporte
5	NIT
6	Registro Civil
7	Permiso Especial de Permanencia
8	Documento Nacional de Identidad
\.


--
-- TOC entry 5092 (class 0 OID 16511)
-- Dependencies: 234
-- Data for Name: tipousuario; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.tipousuario (tipousuarioid, nombretipo) FROM stdin;
1	Visitante
2	Estudiante
3	Docente
4	Promotor
\.


--
-- TOC entry 5094 (class 0 OID 16576)
-- Dependencies: 236
-- Data for Name: token_recuperacion; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.token_recuperacion (tokenid, usuario_id, codigo_verificacion, fecha_creacion, fecha_expiracion, usado) FROM stdin;
\.


--
-- TOC entry 5076 (class 0 OID 16439)
-- Dependencies: 218
-- Data for Name: usuario; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.usuario (usuarioid, personaid, tipousuarioid, email, password, fecharegistro) FROM stdin;
1	1	2	frankbf2003@gmail.com	tetranutra2025	2025-10-20 17:57:55.810401
\.


--
-- TOC entry 5137 (class 0 OID 0)
-- Dependencies: 249
-- Name: actividad_actividadid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.actividad_actividadid_seq', 3, true);


--
-- TOC entry 5138 (class 0 OID 0)
-- Dependencies: 251
-- Name: actividadmultimedia_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.actividadmultimedia_id_seq', 1, false);


--
-- TOC entry 5139 (class 0 OID 0)
-- Dependencies: 237
-- Name: articulo_cientifico_articuloid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.articulo_cientifico_articuloid_seq', 9, true);


--
-- TOC entry 5140 (class 0 OID 0)
-- Dependencies: 227
-- Name: ciudad_ciudadid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.ciudad_ciudadid_seq', 15, true);


--
-- TOC entry 5141 (class 0 OID 0)
-- Dependencies: 229
-- Name: empresa_empresaid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.empresa_empresaid_seq', 1, false);


--
-- TOC entry 5142 (class 0 OID 0)
-- Dependencies: 221
-- Name: eps_epsid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.eps_epsid_seq', 8, true);


--
-- TOC entry 5143 (class 0 OID 0)
-- Dependencies: 223
-- Name: genero_generoid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.genero_generoid_seq', 3, true);


--
-- TOC entry 5144 (class 0 OID 0)
-- Dependencies: 245
-- Name: material_educativo_materialid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.material_educativo_materialid_seq', 4, true);


--
-- TOC entry 5145 (class 0 OID 0)
-- Dependencies: 247
-- Name: multimedia_multimediaid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.multimedia_multimediaid_seq', 1, false);


--
-- TOC entry 5146 (class 0 OID 0)
-- Dependencies: 243
-- Name: noticia_noticiaid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.noticia_noticiaid_seq', 1, false);


--
-- TOC entry 5147 (class 0 OID 0)
-- Dependencies: 253
-- Name: noticiamultimedia_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.noticiamultimedia_id_seq', 1, false);


--
-- TOC entry 5148 (class 0 OID 0)
-- Dependencies: 231
-- Name: pais_paisid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.pais_paisid_seq', 20, true);


--
-- TOC entry 5149 (class 0 OID 0)
-- Dependencies: 219
-- Name: persona_personaid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.persona_personaid_seq', 1, false);


--
-- TOC entry 5150 (class 0 OID 0)
-- Dependencies: 241
-- Name: reserva_detalle_reservadetalleid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.reserva_detalle_reservadetalleid_seq', 1, false);


--
-- TOC entry 5151 (class 0 OID 0)
-- Dependencies: 239
-- Name: reserva_reservaid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.reserva_reservaid_seq', 1, false);


--
-- TOC entry 5152 (class 0 OID 0)
-- Dependencies: 225
-- Name: tipodocumento_tipodocumentoid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.tipodocumento_tipodocumentoid_seq', 8, true);


--
-- TOC entry 5153 (class 0 OID 0)
-- Dependencies: 233
-- Name: tipousuario_tipousuarioid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.tipousuario_tipousuarioid_seq', 4, true);


--
-- TOC entry 5154 (class 0 OID 0)
-- Dependencies: 235
-- Name: token_recuperacion_tokenid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.token_recuperacion_tokenid_seq', 1, false);


--
-- TOC entry 5155 (class 0 OID 0)
-- Dependencies: 217
-- Name: usuario_usuarioid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.usuario_usuarioid_seq', 1, false);


--
-- TOC entry 4902 (class 2606 OID 16694)
-- Name: actividad actividad_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actividad
    ADD CONSTRAINT actividad_pkey PRIMARY KEY (actividadid);


--
-- TOC entry 4904 (class 2606 OID 16703)
-- Name: actividadmultimedia actividadmultimedia_actividadid_multimediaid_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actividadmultimedia
    ADD CONSTRAINT actividadmultimedia_actividadid_multimediaid_key UNIQUE (actividadid, multimediaid);


--
-- TOC entry 4906 (class 2606 OID 16701)
-- Name: actividadmultimedia actividadmultimedia_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actividadmultimedia
    ADD CONSTRAINT actividadmultimedia_pkey PRIMARY KEY (id);


--
-- TOC entry 4890 (class 2606 OID 16606)
-- Name: articulo_cientifico articulo_cientifico_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.articulo_cientifico
    ADD CONSTRAINT articulo_cientifico_pkey PRIMARY KEY (articuloid);


--
-- TOC entry 4878 (class 2606 OID 16495)
-- Name: ciudad ciudad_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ciudad
    ADD CONSTRAINT ciudad_pkey PRIMARY KEY (ciudadid);


--
-- TOC entry 4880 (class 2606 OID 16502)
-- Name: empresa empresa_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.empresa
    ADD CONSTRAINT empresa_pkey PRIMARY KEY (empresaid);


--
-- TOC entry 4872 (class 2606 OID 16474)
-- Name: eps eps_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.eps
    ADD CONSTRAINT eps_pkey PRIMARY KEY (epsid);


--
-- TOC entry 4874 (class 2606 OID 16481)
-- Name: genero genero_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.genero
    ADD CONSTRAINT genero_pkey PRIMARY KEY (generoid);


--
-- TOC entry 4898 (class 2606 OID 16662)
-- Name: material_educativo material_educativo_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.material_educativo
    ADD CONSTRAINT material_educativo_pkey PRIMARY KEY (materialid);


--
-- TOC entry 4900 (class 2606 OID 16678)
-- Name: multimedia multimedia_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.multimedia
    ADD CONSTRAINT multimedia_pkey PRIMARY KEY (multimediaid);


--
-- TOC entry 4896 (class 2606 OID 16648)
-- Name: noticia noticia_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.noticia
    ADD CONSTRAINT noticia_pkey PRIMARY KEY (noticiaid);


--
-- TOC entry 4908 (class 2606 OID 16731)
-- Name: noticiamultimedia noticiamultimedia_noticiaid_multimediaid_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.noticiamultimedia
    ADD CONSTRAINT noticiamultimedia_noticiaid_multimediaid_key UNIQUE (noticiaid, multimediaid);


--
-- TOC entry 4910 (class 2606 OID 16729)
-- Name: noticiamultimedia noticiamultimedia_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.noticiamultimedia
    ADD CONSTRAINT noticiamultimedia_pkey PRIMARY KEY (id);


--
-- TOC entry 4882 (class 2606 OID 16509)
-- Name: pais pais_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pais
    ADD CONSTRAINT pais_pkey PRIMARY KEY (paisid);


--
-- TOC entry 4868 (class 2606 OID 16465)
-- Name: persona persona_numerodocumento_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.persona
    ADD CONSTRAINT persona_numerodocumento_key UNIQUE (numerodocumento);


--
-- TOC entry 4870 (class 2606 OID 16463)
-- Name: persona persona_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.persona
    ADD CONSTRAINT persona_pkey PRIMARY KEY (personaid);


--
-- TOC entry 4894 (class 2606 OID 16623)
-- Name: reserva_detalle reserva_detalle_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reserva_detalle
    ADD CONSTRAINT reserva_detalle_pkey PRIMARY KEY (reservadetalleid);


--
-- TOC entry 4892 (class 2606 OID 16615)
-- Name: reserva reserva_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reserva
    ADD CONSTRAINT reserva_pkey PRIMARY KEY (reservaid);


--
-- TOC entry 4876 (class 2606 OID 16488)
-- Name: tipodocumento tipodocumento_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tipodocumento
    ADD CONSTRAINT tipodocumento_pkey PRIMARY KEY (tipodocumentoid);


--
-- TOC entry 4884 (class 2606 OID 16516)
-- Name: tipousuario tipousuario_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tipousuario
    ADD CONSTRAINT tipousuario_pkey PRIMARY KEY (tipousuarioid);


--
-- TOC entry 4886 (class 2606 OID 16585)
-- Name: token_recuperacion token_recuperacion_codigo_verificacion_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.token_recuperacion
    ADD CONSTRAINT token_recuperacion_codigo_verificacion_key UNIQUE (codigo_verificacion);


--
-- TOC entry 4888 (class 2606 OID 16583)
-- Name: token_recuperacion token_recuperacion_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.token_recuperacion
    ADD CONSTRAINT token_recuperacion_pkey PRIMARY KEY (tokenid);


--
-- TOC entry 4864 (class 2606 OID 16447)
-- Name: usuario usuario_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario
    ADD CONSTRAINT usuario_email_key UNIQUE (email);


--
-- TOC entry 4866 (class 2606 OID 16445)
-- Name: usuario usuario_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario
    ADD CONSTRAINT usuario_pkey PRIMARY KEY (usuarioid);


--
-- TOC entry 4926 (class 2606 OID 16704)
-- Name: actividadmultimedia actividadmultimedia_actividadid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actividadmultimedia
    ADD CONSTRAINT actividadmultimedia_actividadid_fkey FOREIGN KEY (actividadid) REFERENCES public.actividad(actividadid) ON DELETE CASCADE;


--
-- TOC entry 4927 (class 2606 OID 16709)
-- Name: actividadmultimedia actividadmultimedia_multimediaid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actividadmultimedia
    ADD CONSTRAINT actividadmultimedia_multimediaid_fkey FOREIGN KEY (multimediaid) REFERENCES public.multimedia(multimediaid) ON DELETE CASCADE;


--
-- TOC entry 4918 (class 2606 OID 16591)
-- Name: ciudad fk_ciudad_pais; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ciudad
    ADD CONSTRAINT fk_ciudad_pais FOREIGN KEY (paisid) REFERENCES public.pais(paisid);


--
-- TOC entry 4913 (class 2606 OID 16543)
-- Name: persona fk_persona_ciudad; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.persona
    ADD CONSTRAINT fk_persona_ciudad FOREIGN KEY (ciudadid) REFERENCES public.ciudad(ciudadid);


--
-- TOC entry 4914 (class 2606 OID 16548)
-- Name: persona fk_persona_empresa; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.persona
    ADD CONSTRAINT fk_persona_empresa FOREIGN KEY (empresaid) REFERENCES public.empresa(empresaid);


--
-- TOC entry 4915 (class 2606 OID 16528)
-- Name: persona fk_persona_eps; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.persona
    ADD CONSTRAINT fk_persona_eps FOREIGN KEY (eps) REFERENCES public.eps(epsid);


--
-- TOC entry 4916 (class 2606 OID 16533)
-- Name: persona fk_persona_genero; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.persona
    ADD CONSTRAINT fk_persona_genero FOREIGN KEY (generoid) REFERENCES public.genero(generoid);


--
-- TOC entry 4917 (class 2606 OID 16538)
-- Name: persona fk_persona_tipodocumento; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.persona
    ADD CONSTRAINT fk_persona_tipodocumento FOREIGN KEY (tipodocumentoid) REFERENCES public.tipodocumento(tipodocumentoid);


--
-- TOC entry 4920 (class 2606 OID 16634)
-- Name: reserva fk_reserva_usuario; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reserva
    ADD CONSTRAINT fk_reserva_usuario FOREIGN KEY (usuarioid) REFERENCES public.usuario(usuarioid);


--
-- TOC entry 4911 (class 2606 OID 16518)
-- Name: usuario fk_usuario_persona; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario
    ADD CONSTRAINT fk_usuario_persona FOREIGN KEY (personaid) REFERENCES public.persona(personaid);


--
-- TOC entry 4912 (class 2606 OID 16523)
-- Name: usuario fk_usuario_tipousuario; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario
    ADD CONSTRAINT fk_usuario_tipousuario FOREIGN KEY (tipousuarioid) REFERENCES public.tipousuario(tipousuarioid);


--
-- TOC entry 4924 (class 2606 OID 16663)
-- Name: material_educativo material_educativo_usuarioid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.material_educativo
    ADD CONSTRAINT material_educativo_usuarioid_fkey FOREIGN KEY (usuarioid) REFERENCES public.usuario(usuarioid) ON DELETE SET NULL;


--
-- TOC entry 4925 (class 2606 OID 16679)
-- Name: multimedia multimedia_usuarioid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.multimedia
    ADD CONSTRAINT multimedia_usuarioid_fkey FOREIGN KEY (usuarioid) REFERENCES public.usuario(usuarioid) ON DELETE SET NULL;


--
-- TOC entry 4923 (class 2606 OID 16649)
-- Name: noticia noticia_usuarioid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.noticia
    ADD CONSTRAINT noticia_usuarioid_fkey FOREIGN KEY (usuarioid) REFERENCES public.usuario(usuarioid) ON DELETE SET NULL;


--
-- TOC entry 4928 (class 2606 OID 16737)
-- Name: noticiamultimedia noticiamultimedia_multimediaid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.noticiamultimedia
    ADD CONSTRAINT noticiamultimedia_multimediaid_fkey FOREIGN KEY (multimediaid) REFERENCES public.multimedia(multimediaid) ON DELETE CASCADE;


--
-- TOC entry 4929 (class 2606 OID 16732)
-- Name: noticiamultimedia noticiamultimedia_noticiaid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.noticiamultimedia
    ADD CONSTRAINT noticiamultimedia_noticiaid_fkey FOREIGN KEY (noticiaid) REFERENCES public.noticia(noticiaid) ON DELETE CASCADE;


--
-- TOC entry 4921 (class 2606 OID 16629)
-- Name: reserva_detalle reserva_detalle_personaid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reserva_detalle
    ADD CONSTRAINT reserva_detalle_personaid_fkey FOREIGN KEY (personaid) REFERENCES public.persona(personaid) ON DELETE CASCADE;


--
-- TOC entry 4922 (class 2606 OID 16624)
-- Name: reserva_detalle reserva_detalle_reservaid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reserva_detalle
    ADD CONSTRAINT reserva_detalle_reservaid_fkey FOREIGN KEY (reservaid) REFERENCES public.reserva(reservaid) ON DELETE CASCADE;


--
-- TOC entry 4919 (class 2606 OID 16586)
-- Name: token_recuperacion token_recuperacion_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.token_recuperacion
    ADD CONSTRAINT token_recuperacion_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuario(usuarioid);


-- Completed on 2025-10-22 13:23:39

--
-- PostgreSQL database dump complete
--

\unrestrict bEtiOkiHQ3Giz8JBzWSPVoWcPHOe745p6yeVJSE1BVJunLB4kC9WMTtWtYaLZca

