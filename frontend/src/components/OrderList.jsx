import React, { useEffect, useState } from 'react';
import axios from 'axios';

const OrderList = () => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = () => {
        axios.get('/api/orders')
            .then(res => setOrders(res.data))
            .catch(err => console.error(err));
    };

    const updateStatus = (id, newStatus) => {
        axios.patch(`/api/orders/${id}/status`, { status: newStatus })
            .then(res => {
                fetchOrders(); // Recargar lista
            })
            .catch(err => {
                console.error("Error updating status:", err);
                alert("Error al actualizar estado");
            });
    };

    const getStatusBadge = (status) => {
        const statusConfig = {
            'CREADA': { color: '#3b82f6', label: 'Creada' },
            'PROCESO': { color: '#f59e0b', label: 'En Proceso' },
            'TERMINADO': { color: '#10b981', label: 'Terminado' }
        };
        const config = statusConfig[status] || { color: '#6b7280', label: status };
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

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(amount);
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return 'N/D';
        try {
            const date = new Date(dateStr);
            return date.toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        } catch {
            return dateStr;
        }
    };

    return (
        <div>
            <div className="page-header">
                <h2>Pedidos de Clientes</h2>
            </div>
            {orders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 20px', background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)', border: '1px solid #e5e7eb' }}>
                    <h3 style={{ color: '#374151', marginBottom: '10px', fontWeight: '500' }}>No hay pedidos registrados</h3>
                    <p style={{ color: '#6b7280' }}>Crea tu primer pedido desde el menú "Nuevo Pedido"</p>
                </div>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Cliente</th>
                            <th>Contacto</th>
                            <th>Fecha</th>
                            <th>Total (COP)</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <tr key={order.id}>
                                <td><strong>#{order.id}</strong></td>
                                <td style={{ fontWeight: '500' }}>
                                    {order.customer?.name || 'N/D'}
                                </td>
                                <td>
                                    {order.customer?.phone || 'N/D'}
                                </td>
                                <td>{formatDate(order.orderDate)}</td>
                                <td style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#27ae60' }}>
                                    {formatCurrency(order.totalAmount || 0)}
                                </td>
                                <td>{getStatusBadge(order.status)}</td>
                                <td>
                                    {order.status === 'CREADA' && (
                                        <button
                                            onClick={() => updateStatus(order.id, 'PROCESO')}
                                            style={{
                                                padding: '6px 12px',
                                                background: '#3b82f6',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '4px',
                                                cursor: 'pointer',
                                                fontSize: '0.8rem'
                                            }}
                                        >
                                            Iniciar Proceso
                                        </button>
                                    )}
                                    {order.status === 'PROCESO' && (
                                        <button
                                            onClick={() => updateStatus(order.id, 'TERMINADO')}
                                            style={{
                                                padding: '6px 12px',
                                                background: '#10b981',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '4px',
                                                cursor: 'pointer',
                                                fontSize: '0.8rem'
                                            }}
                                        >
                                            Terminar
                                        </button>
                                    )}
                                    {order.status === 'TERMINADO' && (
                                        <span style={{ color: '#6b7280', fontSize: '0.8rem' }}>Completado</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default OrderList;
