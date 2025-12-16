import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CreateOrder = () => {
    const [products, setProducts] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [orderItems, setOrderItems] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [size, setSize] = useState('');
    const [color, setColor] = useState('');
    const [selectedCustomer, setSelectedCustomer] = useState('');
    const [newCustomerName, setNewCustomerName] = useState('');
    const [newCustomerPhone, setNewCustomerPhone] = useState('');
    const [newCustomerAddress, setNewCustomerAddress] = useState('');
    const [useNewCustomer, setUseNewCustomer] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('/api/products')
            .then(res => setProducts(res.data))
            .catch(err => console.error(err));
        
        axios.get('/api/orders/customers')
            .then(res => setCustomers(res.data))
            .catch(err => console.error(err));
    }, []);

    const addItem = () => {
        const product = products.find(p => p.id === parseInt(selectedProduct));
        if (product) {
            const item = {
                productId: product.id,
                productName: product.name,
                quantity: parseInt(quantity),
                size: size || product.size || '',
                color: color || product.color || '',
                price: parseFloat(product.price),
                total: parseFloat(product.price) * parseInt(quantity)
            };
            setOrderItems([...orderItems, item]);
            // Reset form
            setSelectedProduct('');
            setQuantity(1);
            setSize('');
            setColor('');
        }
    };

    const removeItem = (index) => {
        setOrderItems(orderItems.filter((_, i) => i !== index));
    };

    const submitOrder = () => {
        if (orderItems.length === 0) {
            alert('Debes agregar al menos un producto al pedido');
            return;
        }

        if (!useNewCustomer && !selectedCustomer) {
            alert('Debes seleccionar o crear un cliente');
            return;
        }

        const orderData = {
            orderDate: new Date().toISOString().split('T')[0],
            userId: 1, // Mock User ID
            status: 'CREADA',
            paymentMethod: paymentMethod || 'EFECTIVO',
            items: orderItems.map(item => ({
                productId: item.productId,
                quantity: item.quantity,
                size: item.size,
                color: item.color,
                price: item.price
            }))
        };

        // Manejar cliente
        if (useNewCustomer) {
            if (!newCustomerName) {
                alert('El nombre del cliente es requerido');
                return;
            }
            orderData.customer = {
                name: newCustomerName,
                phone: newCustomerPhone,
                address: newCustomerAddress
            };
        } else {
            orderData.customer = {
                id: parseInt(selectedCustomer)
            };
        }

        axios.post('/api/orders', orderData)
            .then(() => {
                alert('¡Pedido creado exitosamente!');
                navigate('/orders');
            })
            .catch(err => {
                alert('Error al crear pedido: ' + (err.response?.data?.message || err.response?.data || err.message));
                console.error(err);
            });
    };

    const totalAmount = orderItems.reduce((sum, item) => sum + item.total, 0);

    return (
        <div>
            <div className="page-header">
                <h2>Nuevo Pedido del Cliente</h2>
            </div>
            
            <div className="form-container" style={{ maxWidth: '1000px' }}>
                {/* Sección de Cliente */}
                <div style={{ marginBottom: '30px', padding: '20px', background: '#f9fafb', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
                    <h3 style={{ marginBottom: '20px', color: '#1a1a1a', fontWeight: '600', fontSize: '1.1rem' }}>Información del Cliente</h3>
                    
                    <div className="form-group">
                        <label>
                            <input
                                type="radio"
                                checked={!useNewCustomer}
                                onChange={() => setUseNewCustomer(false)}
                                style={{ marginRight: '10px', width: 'auto' }}
                            />
                            Seleccionar Cliente Existente
                        </label>
                        {!useNewCustomer && (
                            <select
                                value={selectedCustomer}
                                onChange={e => setSelectedCustomer(e.target.value)}
                                style={{ marginTop: '10px' }}
                            >
                                <option value="">Selecciona un cliente...</option>
                                {customers.map(c => (
                                    <option key={c.id} value={c.id}>
                                        {c.name} - {c.phone}
                                    </option>
                                ))}
                            </select>
                        )}
                    </div>

                    <div className="form-group" style={{ marginTop: '20px' }}>
                        <label>
                            <input
                                type="radio"
                                checked={useNewCustomer}
                                onChange={() => setUseNewCustomer(true)}
                                style={{ marginRight: '10px', width: 'auto' }}
                            />
                            Crear Nuevo Cliente
                        </label>
                        {useNewCustomer && (
                            <div style={{ marginTop: '15px', display: 'grid', gap: '15px' }}>
                                <input
                                    type="text"
                                    value={newCustomerName}
                                    onChange={e => setNewCustomerName(e.target.value)}
                                    placeholder="Nombre completo del cliente *"
                                    required
                                />
                                <input
                                    type="text"
                                    value={newCustomerPhone}
                                    onChange={e => setNewCustomerPhone(e.target.value)}
                                    placeholder="Teléfono"
                                />
                                <textarea
                                    value={newCustomerAddress}
                                    onChange={e => setNewCustomerAddress(e.target.value)}
                                    placeholder="Dirección"
                                    rows="2"
                                />
                            </div>
                        )}
                    </div>
                </div>

                {/* Sección de Productos */}
                <div style={{ marginBottom: '30px', padding: '20px', background: '#f9fafb', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
                    <h3 style={{ marginBottom: '20px', color: '#1a1a1a', fontWeight: '600', fontSize: '1.1rem' }}>Agregar Productos al Pedido</h3>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: '15px', alignItems: 'end' }}>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label>Producto</label>
                            <select value={selectedProduct} onChange={e => setSelectedProduct(e.target.value)}>
                                <option value="">Seleccionar...</option>
                                {products.map(p => (
                                    <option key={p.id} value={p.id}>
                                        {p.name} - ${parseFloat(p.price).toFixed(2)} COP
                                    </option>
                                ))}
                            </select>
                        </div>
                        
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label>Talla</label>
                            <select value={size} onChange={e => setSize(e.target.value)}>
                                <option value="">Auto</option>
                                <option value="XS">XS</option>
                                <option value="S">S</option>
                                <option value="M">M</option>
                                <option value="L">L</option>
                                <option value="XL">XL</option>
                                <option value="28">28</option>
                                <option value="30">30</option>
                                <option value="32">32</option>
                                <option value="34">34</option>
                                <option value="36">36</option>
                            </select>
                        </div>
                        
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label>Color</label>
                            <input
                                type="text"
                                value={color}
                                onChange={e => setColor(e.target.value)}
                                placeholder="Ej: Rojo"
                            />
                        </div>
                        
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label>Cantidad</label>
                            <input
                                type="number"
                                value={quantity}
                                onChange={e => setQuantity(e.target.value)}
                                min="1"
                                placeholder="1"
                            />
                        </div>
                        
                        <button 
                            className="btn btn-primary" 
                            onClick={addItem}
                            disabled={!selectedProduct}
                        >
                            Agregar
                        </button>
                    </div>
                </div>

                {/* Lista de Items */}
                {orderItems.length > 0 && (
                    <div style={{ marginBottom: '30px' }}>
                        <h3 style={{ marginBottom: '20px', color: '#1a1a1a', fontWeight: '600', fontSize: '1.1rem' }}>Detalle del Pedido</h3>
                        <div style={{ background: '#f9fafb', padding: '20px', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Producto</th>
                                        <th>Talla</th>
                                        <th>Color</th>
                                        <th>Cantidad</th>
                                        <th>Precio Unit.</th>
                                        <th>Total</th>
                                        <th>Acción</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orderItems.map((item, idx) => (
                                        <tr key={idx}>
                                            <td>{item.productName}</td>
                                            <td>{item.size || '-'}</td>
                                            <td>{item.color || '-'}</td>
                                            <td><strong>{item.quantity}</strong></td>
                                            <td>${item.price.toFixed(2)} COP</td>
                                            <td style={{ fontWeight: 'bold', color: '#27ae60' }}>
                                                ${item.total.toFixed(2)} COP
                                            </td>
                                            <td>
                                                <button 
                                                    className="btn btn-small btn-danger"
                                                    onClick={() => removeItem(idx)}
                                                >
                                                    Eliminar
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            
                            <div style={{ 
                                marginTop: '20px',
                                padding: '20px',
                                background: '#1a1a1a',
                                borderRadius: '8px',
                                color: 'white',
                                fontSize: '1.2rem',
                                fontWeight: '600',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <span>Total del Pedido</span>
                                <span style={{ fontSize: '1.4rem' }}>${totalAmount.toFixed(2)} COP</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Método de Pago */}
                <div className="form-group">
                    <label>Método de Pago</label>
                    <select value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
                        <option value="EFECTIVO">Efectivo</option>
                        <option value="TRANSFERENCIA">Transferencia</option>
                        <option value="TARJETA">Tarjeta</option>
                        <option value="NEQUI">Nequi</option>
                        <option value="DAVIPLATA">Daviplata</option>
                    </select>
                </div>

                {/* Botón de Confirmar */}
                {orderItems.length > 0 && (
                    <div className="form-actions" style={{ marginTop: '30px' }}>
                        <button 
                            className="btn btn-primary" 
                            onClick={submitOrder}
                            style={{ width: '100%', fontSize: '1rem', padding: '14px' }}
                        >
                            Confirmar Pedido
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CreateOrder;
