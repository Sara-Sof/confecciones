import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const UserForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState({
        username: '',
        password: '',
        role: 'EMPLOYEE'
    });

    useEffect(() => {
        if (id) {
            axios.get(`/api/users/${id}`)
                .then(res => {
                    const u = res.data;
                    setUser({
                        username: u.username || '',
                        password: '', // No mostrar password existente
                        role: u.role || 'EMPLOYEE'
                    });
                })
                .catch(err => {
                    console.error(err);
                    alert('Error al cargar el usuario');
                });
        }
    }, [id]);

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!id && !user.password) {
            alert('La contraseña es requerida para nuevos usuarios');
            return;
        }

        const userData = id 
            ? { ...user, id: parseInt(id) }
            : user;

        // Si es edición y no hay password, no enviarlo
        if (id && !user.password) {
            delete userData.password;
        }

        const request = id 
            ? axios.put(`/api/users/${id}`, userData)
            : axios.post('/api/users', userData);

        request
            .then(() => {
                alert(id ? 'Usuario actualizado exitosamente' : 'Usuario creado exitosamente');
                navigate('/users');
            })
            .catch(err => {
                alert('Error: ' + (err.response?.data?.message || err.message));
                console.error(err);
            });
    };

    return (
        <div className="form-container">
            <h2>{id ? 'Editar Usuario' : 'Nuevo Usuario'}</h2>
            <form onSubmit={handleSubmit} className="form">
                <div className="form-group">
                    <label>Nombre de Usuario</label>
                    <input
                        type="text"
                        value={user.username}
                        onChange={e => setUser({...user, username: e.target.value})}
                        placeholder="Ingresa el nombre de usuario"
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Contraseña</label>
                    <input
                        type="password"
                        value={user.password}
                        onChange={e => setUser({...user, password: e.target.value})}
                        required={!id}
                        placeholder={id ? "Dejar vacío para mantener la actual" : "Ingresa una contraseña segura"}
                    />
                    {id && (
                        <small style={{ color: '#6b7280', fontSize: '0.85rem', marginTop: '5px', display: 'block' }}>
                            Deja este campo vacío si no deseas cambiar la contraseña
                        </small>
                    )}
                </div>
                <div className="form-group">
                    <label>Rol del Usuario</label>
                    <select
                        value={user.role}
                        onChange={e => setUser({...user, role: e.target.value})}
                        required
                    >
                        <option value="EMPLOYEE">Empleado - Acceso estándar</option>
                        <option value="ADMIN">Administrador - Acceso completo</option>
                    </select>
                    <small style={{ color: '#6b7280', fontSize: '0.85rem', marginTop: '5px', display: 'block' }}>
                        {user.role === 'ADMIN' 
                            ? 'Los administradores tienen acceso completo al sistema'
                            : 'Los empleados tienen acceso limitado a funciones básicas'}
                    </small>
                </div>
                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                        {id ? 'Actualizar Usuario' : 'Crear Usuario'}
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={() => navigate('/users')}>
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UserForm;

