import { Request, Response } from 'express';
import { UserModel, UpdateUsuarioData } from '../models/User';
import bcrypt from 'bcryptjs';

// ========================================
// 🔹 CONTROLADORES DE USUARIOS
// ========================================

/**
 * Obtener todos los usuarios
 * GET /api/users
 */
export const getAllUsers = async (_req: Request, res: Response): Promise<void> => {
  try {
    console.log('📋 Obteniendo todos los usuarios...');
    
    const usuarios = await UserModel.findAll();
    
    console.log(`✅ ${usuarios.length} usuarios encontrados`);
    
    res.status(200).json({
      status: 'success',
      data: usuarios,
      count: usuarios.length
    });
  } catch (error) {
    console.error('❌ Error al obtener usuarios:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener usuarios',
      error: error instanceof Error ? error.message : 'Error desconocido'
    });
  }
};

/**
 * Obtener usuario por ID
 * GET /api/users/:id
 */
export const getUserById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const usuarioid = parseInt(id, 10);

    if (isNaN(usuarioid)) {
      res.status(400).json({
        status: 'error',
        message: 'ID de usuario inválido'
      });
      return;
    }

    console.log(`🔍 Buscando usuario con ID: ${usuarioid}`);
    
    const usuario = await UserModel.findById(usuarioid);
    
    if (!usuario) {
      console.log(`⚠️ Usuario con ID ${usuarioid} no encontrado`);
      res.status(404).json({
        status: 'error',
        message: 'Usuario no encontrado'
      });
      return;
    }

    console.log(`✅ Usuario encontrado: ${usuario.nombres} ${usuario.apellidos}`);
    
    res.status(200).json({
      status: 'success',
      data: usuario
    });
  } catch (error) {
    console.error('❌ Error al obtener usuario:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener usuario',
      error: error instanceof Error ? error.message : 'Error desconocido'
    });
  }
};

/**
 * Actualizar usuario
 * PUT /api/users/:id
 */
export const updateUserById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const usuarioid = parseInt(id, 10);

    if (isNaN(usuarioid)) {
      res.status(400).json({
        status: 'error',
        message: 'ID de usuario inválido'
      });
      return;
    }

    const { email, password, tipousuarioid } = req.body;

    // Validar que al menos un campo esté presente
    if (!email && !password && !tipousuarioid) {
      res.status(400).json({
        status: 'error',
        message: 'Debe proporcionar al menos un campo para actualizar'
      });
      return;
    }

    console.log(`🔄 Actualizando usuario con ID: ${usuarioid}`);

    // Verificar que el usuario existe
    const usuarioExistente = await UserModel.findById(usuarioid);
    if (!usuarioExistente) {
      res.status(404).json({
        status: 'error',
        message: 'Usuario no encontrado'
      });
      return;
    }

    // Validar email único si se está actualizando
    if (email && email !== usuarioExistente.email) {
      const emailExiste = await UserModel.emailExists(email, usuarioid);
      if (emailExiste) {
        res.status(400).json({
          status: 'error',
          message: 'El email ya está registrado'
        });
        return;
      }
    }

    // Preparar datos de actualización
    const updateData: UpdateUsuarioData = {};
    
    if (email) updateData.email = email;
    if (tipousuarioid) updateData.tipousuarioid = parseInt(tipousuarioid, 10);
    
    // Hash de la nueva contraseña si se proporciona
    if (password) {
      const saltRounds = 10;
      updateData.password = await bcrypt.hash(password, saltRounds);
    }

    // Actualizar usuario
    const usuarioActualizado = await UserModel.update(usuarioid, updateData);

    if (!usuarioActualizado) {
      res.status(500).json({
        status: 'error',
        message: 'Error al actualizar usuario'
      });
      return;
    }

    console.log(`✅ Usuario actualizado: ${usuarioActualizado.email}`);

    res.status(200).json({
      status: 'success',
      message: 'Usuario actualizado correctamente',
      data: usuarioActualizado
    });
  } catch (error) {
    console.error('❌ Error al actualizar usuario:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error al actualizar usuario',
      error: error instanceof Error ? error.message : 'Error desconocido'
    });
  }
};

/**
 * Eliminar usuario
 * DELETE /api/users/:id
 */
export const deleteUserById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const usuarioid = parseInt(id, 10);

    if (isNaN(usuarioid)) {
      res.status(400).json({
        status: 'error',
        message: 'ID de usuario inválido'
      });
      return;
    }

    console.log(`🗑️ Eliminando usuario con ID: ${usuarioid}`);

    // Verificar que el usuario existe
    const usuario = await UserModel.findById(usuarioid);
    if (!usuario) {
      res.status(404).json({
        status: 'error',
        message: 'Usuario no encontrado'
      });
      return;
    }

    // Eliminar usuario
    const eliminado = await UserModel.delete(usuarioid);

    if (!eliminado) {
      res.status(500).json({
        status: 'error',
        message: 'Error al eliminar usuario'
      });
      return;
    }

    console.log(`✅ Usuario eliminado: ${usuario.nombres} ${usuario.apellidos}`);

    res.status(200).json({
      status: 'success',
      message: 'Usuario eliminado correctamente'
    });
  } catch (error) {
    console.error('❌ Error al eliminar usuario:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error al eliminar usuario',
      error: error instanceof Error ? error.message : 'Error desconocido'
    });
  }
};

/**
 * Obtener usuarios por tipo
 * GET /api/users/tipo/:tipoid
 */
export const getUsersByTipo = async (req: Request, res: Response): Promise<void> => {
  try {
    const { tipoid } = req.params;
    const tipousuarioid = parseInt(tipoid, 10);

    if (isNaN(tipousuarioid)) {
      res.status(400).json({
        status: 'error',
        message: 'ID de tipo de usuario inválido'
      });
      return;
    }

    console.log(`📋 Obteniendo usuarios del tipo: ${tipousuarioid}`);
    
    const usuarios = await UserModel.findByTipo(tipousuarioid);
    
    console.log(`✅ ${usuarios.length} usuarios encontrados del tipo ${tipousuarioid}`);
    
    res.status(200).json({
      status: 'success',
      data: usuarios,
      count: usuarios.length
    });
  } catch (error) {
    console.error('❌ Error al obtener usuarios por tipo:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener usuarios por tipo',
      error: error instanceof Error ? error.message : 'Error desconocido'
    });
  }
};

/**
 * Obtener usuarios paginados
 * GET /api/users/paginated?page=1&limit=10
 */
export const getUsersPaginated = async (req: Request, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string, 10) || 1;
    const limit = parseInt(req.query.limit as string, 10) || 10;
    const offset = (page - 1) * limit;

    console.log(`📄 Obteniendo usuarios paginados - Página: ${page}, Límite: ${limit}`);
    
    const [usuarios, total] = await Promise.all([
      UserModel.findPaginated(limit, offset),
      UserModel.count()
    ]);
    
    const totalPages = Math.ceil(total / limit);
    
    console.log(`✅ ${usuarios.length} usuarios obtenidos de ${total} totales`);
    
    res.status(200).json({
      status: 'success',
      data: usuarios,
      pagination: {
        currentPage: page,
        totalPages,
        pageSize: limit,
        totalItems: total,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1
      }
    });
  } catch (error) {
    console.error('❌ Error al obtener usuarios paginados:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener usuarios paginados',
      error: error instanceof Error ? error.message : 'Error desconocido'
    });
  }
};

/**
 * Obtener estadísticas de usuarios
 * GET /api/users/stats
 */
export const getUserStats = async (_req: Request, res: Response): Promise<void> => {
  try {
    console.log('📊 Obteniendo estadísticas de usuarios...');
    
    const total = await UserModel.count();
    
    res.status(200).json({
      status: 'success',
      data: {
        totalUsuarios: total
      }
    });
  } catch (error) {
    console.error('❌ Error al obtener estadísticas:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener estadísticas de usuarios',
      error: error instanceof Error ? error.message : 'Error desconocido'
    });
  }
};

// Exportar controladores con nombres alternativos para compatibilidad
export const getUsers = getAllUsers;
export const getUser = getUserById;
export const updateUser = updateUserById;
export const deleteUser = deleteUserById;
