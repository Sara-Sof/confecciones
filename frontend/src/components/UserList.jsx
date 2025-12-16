import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserList = () => {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = () => {
        axios.get('/api/users')
            .then(res => setUsers(res.data))
            .catch(err => console.error(err));
    };

    const handleDelete = (id) => {
        if (window.confirm('¿Está seguro de eliminar este usuario?')) {
            axios.delete(`/api/users/${id}`)
                .then(() => {
                    alert('Usuario eliminado exitosamente');
                    fetchUsers();
                })
                .catch(err => {
                    alert('Error al eliminar usuario');
                    console.error(err);
                });
        }
    };

    const getRoleBadge = (role) => {
        const roleConfig = {
            'ADMIN': { color: '#dc2626', label: 'Administrador' },
            'EMPLOYEE': { color: '#3b82f6', label: 'Empleado' }
        };
        const config = roleConfig[role] || { color: '#6b7280', label: role };
        return (
            <span style={{
                padding: '6px 12px',
                borderRadius: '6px',
                backgroundColor: config.color + '15',
                color: config.color,
                fontWeight: '600',
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
            }}>
                {config.label}
            </span>
        );
    };

    return (
        <div>
            <div className="page-header">
                <h2>Gestión de Usuarios</h2>
                <button className="btn btn-primary" onClick={() => navigate('/users/new')}>
                    Nuevo Usuario
                </button>
            </div>
            {users.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 20px', background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)', border: '1px solid #e5e7eb' }}>
                    <h3 style={{ color: '#374151', marginBottom: '10px', fontWeight: '500' }}>No hay usuarios registrados</h3>
                    <p style={{ color: '#6b7280' }}>Comienza agregando el primer usuario del sistema</p>
                </div>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Usuario</th>
                            <th>Rol</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td><strong>#{user.id}</strong></td>
                                <td style={{ fontWeight: '500' }}>{user.username}</td>
                                <td>{getRoleBadge(user.role)}</td>
                                <td>
                                    <button 
                                        className="btn btn-small btn-secondary" 
                                        onClick={() => navigate(`/users/${user.id}/edit`)}
                                        style={{ marginRight: '5px' }}
                                    >
                                        Editar
                                    </button>
                                    <button 
                                        className="btn btn-small btn-danger" 
                                        onClick={() => handleDelete(user.id)}
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default UserList;

