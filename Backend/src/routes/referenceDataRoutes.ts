import { Router } from 'express';
import { ReferenceDataController } from '../controllers/referenceDataController';

class ReferenceDataRoutes {
    public router: Router = Router();
    private referenceDataController: ReferenceDataController = new ReferenceDataController();

    constructor() {
        this.config();
    }

    private config(): void {
        // Rutas para países
        this.router.get('/paises', this.referenceDataController.getPaises);

        // Rutas para departamentos y ciudades
        this.router.get('/departamentos', this.referenceDataController.getDepartamentos);
        this.router.get('/ciudades/:departamentoId', this.referenceDataController.getCiudadesPorDepartamento);

        // Rutas para EPS
        this.router.get('/eps', this.referenceDataController.getEPS);
        // Crear nueva EPS (por ejemplo cuando el usuario escribe "Otro" y agrega una nueva EPS)
        this.router.post('/eps', this.referenceDataController.createEPS);

        // Rutas para tipos de sangre
        this.router.get('/tipos-sangre', this.referenceDataController.getTiposSangre);

        // Rutas para géneros
        this.router.get('/generos', this.referenceDataController.getGeneros);

        // Rutas para tipos de documento
        this.router.get('/tipos-documento', this.referenceDataController.getTiposDocumento);

        // Ruta que devuelve todos los datos de referencia en una sola llamada
        this.router.get('/all', this.referenceDataController.getAll);
    }
}

export default new ReferenceDataRoutes().router;