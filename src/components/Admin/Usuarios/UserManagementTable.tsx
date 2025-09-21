// components/admin/users/UserManagementTable.tsx
import { useState, useEffect } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo } from '../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../stores/responsividad/inicializarResponsividad';

import stylesMovil from '../../../styles/Admin/Usuarios/User/movil.module.css';
import stylesTablet from '../../../styles/Admin/Usuarios/User/tablet.module.css';
import stylesEscritorio from '../../../styles/Admin/Usuarios/User/desktop.module.css';

// Interfaces
interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  lastLogin: string;
  registrationDate: string;
}

interface FilterOptions {
  roles: string[];
  statuses: string[];
}

interface Props {
  initialUsers: User[];
  filterOptions: FilterOptions;
  path: string;
}

interface Filters {
  search: string;
  role: string;
  status: string;
}

export default function UserManagementTable({ initialUsers, filterOptions, path }: Props) {
  // Estados principales
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [filteredUsers, setFilteredUsers] = useState<User[]>(initialUsers);
  const [filters, setFilters] = useState<Filters>({
    search: '',
    role: 'Todos los roles',
    status: 'Todos los estados'
  });
  
  // Estados de modales
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  
  // Estados de formularios
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    role: filterOptions.roles[0],
    status: filterOptions.statuses[0]
  });
  
  const [editUser, setEditUser] = useState({
    name: '',
    email: '',
    role: '',
    status: '',
    resetPassword: false,
    newPassword: ''
  });

  // Estado de responsividad
  const [isClient, setIsClient] = useState(false);
  const dispositivo = useStore(tipoDispositivo);

  // Inicialización del cliente
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Selección de estilos según dispositivo
  const styles = 
    dispositivo === TIPOS_DISPOSITIVO.MOVIL ? stylesMovil :
    dispositivo === TIPOS_DISPOSITIVO.TABLET ? stylesTablet :
    stylesEscritorio;

  // Inicializar responsividad
  useEffect(() => {
    if (isClient) {
      const cleanup = inicializarResponsividad();
      return () => cleanup?.();
    }
  }, [isClient]);

  // Aplicar filtros
  useEffect(() => {
    let filtered = [...users];

    // Filtro de búsqueda
    if (filters.search) {
      filtered = filtered.filter(user =>
        user.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        user.email.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Filtro de rol
    if (filters.role && filters.role !== 'Todos los roles') {
      filtered = filtered.filter(user => user.role === filters.role);
    }

    // Filtro de estado
    if (filters.status && filters.status !== 'Todos los estados') {
      filtered = filtered.filter(user => user.status === filters.status);
    }

    setFilteredUsers(filtered);
  }, [filters, users]);

  // Manejadores de filtros
  const handleFilterChange = (key: keyof Filters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleSearch = () => {
    // Los filtros ya se aplican automáticamente con useEffect
  };

  // Manejadores de CRUD
  const handleCreateUser = () => {
    if (!newUser.name || !newUser.email) {
      showNotification('Por favor complete todos los campos obligatorios', 'danger');
      return;
    }

    const user: User = {
      id: Math.max(...users.map(u => u.id)) + 1,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      status: newUser.status,
      lastLogin: 'Nunca',
      registrationDate: new Date().toISOString().split('T')[0]
    };

    setUsers(prev => [...prev, user]);
    setShowCreateModal(false);
    setNewUser({
      name: '',
      email: '',
      password: '',
      role: filterOptions.roles[0],
      status: filterOptions.statuses[0]
    });
    showNotification('Usuario creado correctamente', 'success');
  };

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setEditUser({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      resetPassword: false,
      newPassword: ''
    });
    setShowEditModal(true);
  };

  const handleUpdateUser = () => {
    if (!editUser.name || !editUser.email || !selectedUser) {
      showNotification('Por favor complete todos los campos obligatorios', 'danger');
      return;
    }

    setUsers(prev => prev.map(user => 
      user.id === selectedUser.id 
        ? { ...user, name: editUser.name, email: editUser.email, role: editUser.role, status: editUser.status }
        : user
    ));

    setShowEditModal(false);
    setSelectedUser(null);
    showNotification('Usuario actualizado correctamente', 'success');
  };

  const handleDeleteUser = (user: User) => {
    setSelectedUser(user);
    setShowDeleteModal(true);
  };

  const confirmDeleteUser = () => {
    if (selectedUser) {
      setUsers(prev => prev.filter(user => user.id !== selectedUser.id));
      setShowDeleteModal(false);
      setSelectedUser(null);
      showNotification('Usuario eliminado correctamente', 'success');
    }
  };

  // Función para mostrar notificaciones (simplificada para este ejemplo)
  const showNotification = (message: string, type: 'success' | 'danger' | 'warning' | 'info') => {
    // En una implementación real, usarías una librería de toasts
    console.log(`${type.toUpperCase()}: ${message}`);
  };

  // Función para obtener clase de badge según rol
  const getRoleBadgeClass = (role: string) => {
    switch (role) {
      case 'Admin': return 'text-bg-danger';
      case 'Editor': return 'text-bg-warning';
      default: return 'text-bg-info';
    }
  };

  // Función para obtener clase de badge según estado
  const getStatusBadgeClass = (status: string) => {
    return status === 'Activo' ? 'text-bg-success' : 'text-bg-secondary';
  };

  return (
    <div className={styles.container}>
      {/* Filtros */}
      <div className={`card mb-4 ${styles.filtersCard}`}>
        <div className="card-header">
          <h3 className="card-title">Filtros</h3>
        </div>
        <div className="card-body">
          <div className={`row ${styles.filtersRow}`}>
            {/* Búsqueda */}
            <div className={`col-md-4 mb-3 ${styles.searchCol}`}>
              <div className="input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Buscar usuario..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
                <button 
                  className="btn btn-primary" 
                  type="button"
                  onClick={handleSearch}
                >
                  <i className="bi bi-search"></i>
                </button>
              </div>
            </div>

            {/* Filtro Rol */}
            <div className={`col-md-3 mb-3 ${styles.filterCol}`}>
              <select
                className="form-select"
                value={filters.role}
                onChange={(e) => handleFilterChange('role', e.target.value)}
              >
                <option value="Todos los roles">Todos los roles</option>
                {filterOptions.roles.map(role => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>

            {/* Filtro Estado */}
            <div className={`col-md-3 mb-3 ${styles.filterCol}`}>
              <select
                className="form-select"
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
              >
                <option value="Todos los estados">Todos los estados</option>
                {filterOptions.statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            {/* Botón Aplicar */}
            <div className={`col-md-2 mb-3 ${styles.applyCol}`}>
              <button
                type="button"
                className="btn btn-outline-primary w-100"
                onClick={handleSearch}
              >
                Aplicar Filtros
              </button>
            </div>
          </div>
        </div>
        <div className="card-footer text-end">
          <button
            type="button"
            className="btn btn-success"
            onClick={() => setShowCreateModal(true)}
          >
            <i className="bi bi-person-plus-fill me-1"></i> Crear Usuario
          </button>
        </div>
      </div>

      {/* Tabla de Usuarios */}
      <div className={`card ${styles.tableCard}`}>
        <div className="card-header">
          <h3 className="card-title">Lista de Usuarios</h3>
        </div>
        <div className={`card-body table-responsive p-0 ${styles.tableContainer}`}>
          <table className={`table table-hover text-nowrap ${styles.table}`}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Último acceso</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center">No se encontraron usuarios</td>
                </tr>
              ) : (
                filteredUsers.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`badge ${getRoleBadgeClass(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${getStatusBadgeClass(user.status)}`}>
                        {user.status}
                      </span>
                    </td>
                    <td>{user.lastLogin}</td>
                    <td>
                      <div className="btn-group" role="group">
                        <button
                          type="button"
                          className="btn btn-sm btn-info"
                          onClick={() => {
                            setSelectedUser(user);
                            setShowViewModal(true);
                          }}
                        >
                          <i className="bi bi-eye"></i>
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-warning"
                          onClick={() => handleEditUser(user)}
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDeleteUser(user)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="card-footer clearfix">
          <ul className="pagination pagination-sm m-0 float-end">
            <li className="page-item"><a className="page-link" href="#">&laquo;</a></li>
            <li className="page-item active"><a className="page-link" href="#">1</a></li>
            <li className="page-item"><a className="page-link" href="#">2</a></li>
            <li className="page-item"><a className="page-link" href="#">3</a></li>
            <li className="page-item"><a className="page-link" href="#">&raquo;</a></li>
          </ul>
        </div>
      </div>

      {/* Modales - Los crearemos como componentes separados */}
      {showCreateModal && (
        <CreateUserModal
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          onSave={handleCreateUser}
          userData={newUser}
          onUserDataChange={setNewUser}
          filterOptions={filterOptions}
        />
      )}

      {showViewModal && selectedUser && (
        <ViewUserModal
          isOpen={showViewModal}
          onClose={() => setShowViewModal(false)}
          user={selectedUser}
          path={path}
        />
      )}

      {showEditModal && selectedUser && (
        <EditUserModal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          onSave={handleUpdateUser}
          userData={editUser}
          onUserDataChange={setEditUser}
          filterOptions={filterOptions}
        />
      )}

      {showDeleteModal && selectedUser && (
        <DeleteUserModal
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={confirmDeleteUser}
          userName={selectedUser.name}
        />
      )}
    </div>
  );
}

// Componentes de Modales simplificados (deberían estar en archivos separados)
interface CreateUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  userData: any;
  onUserDataChange: (data: any) => void;
  filterOptions: FilterOptions;
}

function CreateUserModal({ isOpen, onClose, onSave, userData, onUserDataChange, filterOptions }: CreateUserModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Crear Nuevo Usuario</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <form>
              <div className="mb-3">
                <label className="form-label">Nombre</label>
                <input
                  type="text"
                  className="form-control"
                  value={userData.name}
                  onChange={(e) => onUserDataChange({ ...userData, name: e.target.value })}
                  placeholder="Ingrese nombre completo"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={userData.email}
                  onChange={(e) => onUserDataChange({ ...userData, email: e.target.value })}
                  placeholder="Ingrese email"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Contraseña</label>
                <input
                  type="password"
                  className="form-control"
                  value={userData.password}
                  onChange={(e) => onUserDataChange({ ...userData, password: e.target.value })}
                  placeholder="Ingrese contraseña"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Rol</label>
                <select
                  className="form-select"
                  value={userData.role}
                  onChange={(e) => onUserDataChange({ ...userData, role: e.target.value })}
                >
                  {filterOptions.roles.map(role => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Estado</label>
                <select
                  className="form-select"
                  value={userData.status}
                  onChange={(e) => onUserDataChange({ ...userData, status: e.target.value })}
                >
                  {filterOptions.statuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
            </form>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="button" className="btn btn-success" onClick={onSave}>
              Guardar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Otros componentes de modal seguirían el mismo patrón...
function ViewUserModal({ isOpen, onClose, user, path }: any) {
  if (!isOpen) return null;
  // Implementación del modal de vista...
  return <div>Modal Ver Usuario - {user.name}</div>;
}

function EditUserModal({ isOpen, onClose, onSave, userData, onUserDataChange, filterOptions }: any) {
  if (!isOpen) return null;
  // Implementación del modal de edición...
  return <div>Modal Editar Usuario</div>;
}

function DeleteUserModal({ isOpen, onClose, onConfirm, userName }: any) {
  if (!isOpen) return null;
  // Implementación del modal de eliminación...
  return <div>Modal Eliminar Usuario - {userName}</div>;
}