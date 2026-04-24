import { useState } from 'react';
import './UserManagement.css';
import Modal from './Modal';

const UserManagement = ({ users, currentUser, onAddUser, onUpdateUser, onDeleteUser }) => {
    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add'); // 'add' | 'edit'

    // Form state
    const [formData, setFormData] = useState({ username: '', password: '', name: '', role: 'user' });
    const [originalUsername, setOriginalUsername] = useState(''); // Track ID for updates

    const openAddModal = () => {
        setModalMode('add');
        setFormData({ username: '', password: '', name: '', role: 'user' });
        setOriginalUsername('');
        setIsModalOpen(true);
    };

    const openEditModal = (user) => {
        setModalMode('edit');
        setFormData({ ...user });
        setOriginalUsername(user.username); // Store original ID
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.username || !formData.password || !formData.name) {
            alert('Por favor complete todos los campos');
            return;
        }

        if (formData.password.length < 6) {
            alert('La contraseña debe tener al menos 6 caracteres.');
            return;
        }

        if (modalMode === 'add') {
            onAddUser(formData);
        } else {
            onUpdateUser(originalUsername, formData);
        }
        setIsModalOpen(false);
    };

    const handleDelete = (username) => {
        if (window.confirm(`¿Seguro que desea eliminar al usuario ${username}?`)) {
            onDeleteUser(username);
        }
    };

    // Check if current user is super admin
    const isSuperAdmin = currentUser && currentUser.role === 'superadmin';

    return (
        <div className="user-management-container">
            <div className="user-mgmt-header">
                <h2>Gestión de Usuarios</h2>
                <button className="add-user-btn" onClick={openAddModal}>
                    <span>+</span> Nuevo Usuario
                </button>
            </div>

            <div className="users-list-section">
                <table className="users-table">
                    <thead>
                        <tr>
                            <th>Correo / Usuario</th>
                            <th>Nombre</th>
                            <th>Rol</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u.username}>
                                <td>{u.username}</td>
                                <td>{u.name}</td>
                                <td>
                                    <span className={`role-badge ${u.role}`}>{u.role}</span>
                                </td>
                                <td>
                                    {/* Prevent editing/deleting superadmin unless you are superadmin */}
                                    {(u.role !== 'superadmin' || isSuperAdmin) && (
                                        <div className="action-buttons">
                                            <button onClick={() => openEditModal(u)} className="action-btn edit" title="Editar">
                                                <span>✎</span> Editar
                                            </button>
                                            <button onClick={() => handleDelete(u.username)} className="action-btn delete" title="Eliminar">
                                                <span>✕</span> Eliminar
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* User Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={modalMode === 'add' ? 'Agregar Nuevo Usuario' : 'Editar Usuario'}
            >
                <form onSubmit={handleSubmit} className="user-form-modal">
                    <div className="form-group">
                        <label>Correo / Usuario (ID)</label>
                        <input
                            type="text"
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            placeholder="ej. usuario@empresa.com"
                            className="modern-input"
                        // Now editable even in edit mode
                        />
                        {modalMode === 'edit' && <small className="hint-text">Puede modificar el correo/usuario.</small>}
                    </div>
                    <div className="form-group">
                        <label>Contraseña</label>
                        <input
                            type="text"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            className="modern-input"
                        />
                    </div>
                    <div className="form-group">
                        <label>Nombre Completo</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="modern-input"
                        />
                    </div>

                    <div className="form-group">
                        <label>Rol</label>
                        <select
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            disabled={!isSuperAdmin} // Disable if not superadmin (forces 'user')
                            className="modern-input"
                        >
                            <option value="user">Usuario</option>
                            {isSuperAdmin && <option value="admin">Administrador</option>}
                            {isSuperAdmin && <option value="superadmin">Super Administrador</option>}
                        </select>
                        {!isSuperAdmin && <small className="hint-text">Solo Super Admin puede crear otros administradores.</small>}
                    </div>

                    <div className="form-actions-footer">
                        <button type="button" className="btn-cancel" onClick={() => setIsModalOpen(false)}>Cancelar</button>
                        <button type="submit" className="btn-submit">{modalMode === 'add' ? 'Crear Usuario' : 'Guardar Cambios'}</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default UserManagement;
