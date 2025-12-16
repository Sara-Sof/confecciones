import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const ProductForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState({
        name: '',
        description: '',
        price: '',
        size: '',
        color: '',
        category: ''
    });

    useEffect(() => {
        if (id) {
            axios.get(`/api/products/${id}`)
                .then(res => {
                    const p = res.data;
                    setProduct({
                        name: p.name || '',
                        description: p.description || '',
                        price: p.price || '',
                        size: p.size || '',
                        color: p.color || '',
                        category: p.category || ''
                    });
                })
                .catch(err => {
                    console.error(err);
                    alert('Error al cargar el producto');
                });
        }
    }, [id]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const productData = {
            ...product,
            price: parseFloat(product.price)
        };

        const request = id 
            ? axios.put(`/api/products/${id}`, { ...productData, id: parseInt(id) })
            : axios.post('/api/products', productData);

        request
            .then(() => {
                alert(id ? 'Producto actualizado exitosamente' : 'Producto creado exitosamente');
                navigate('/');
            })
            .catch(err => {
                alert('Error: ' + (err.response?.data?.message || err.message));
                console.error(err);
            });
    };

    return (
        <div className="form-container">
            <h2>{id ? 'Editar Producto' : 'Nuevo Producto'}</h2>
            <form onSubmit={handleSubmit} className="form">
                <div className="form-group">
                    <label>Nombre del Producto</label>
                    <input
                        type="text"
                        value={product.name}
                        onChange={e => setProduct({...product, name: e.target.value})}
                        placeholder="Ej: Camisa Formal Blanca"
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Descripción</label>
                    <textarea
                        value={product.description}
                        onChange={e => setProduct({...product, description: e.target.value})}
                        rows="3"
                        placeholder="Describe las características del producto..."
                    />
                </div>
                <div className="form-group">
                    <label>Precio</label>
                    <input
                        type="number"
                        step="0.01"
                        value={product.price}
                        onChange={e => setProduct({...product, price: e.target.value})}
                        placeholder="0.00"
                        required
                    />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div className="form-group">
                        <label>Talla</label>
                        <select
                            value={product.size}
                            onChange={e => setProduct({...product, size: e.target.value})}
                        >
                            <option value="">Seleccionar...</option>
                            <option value="XS">XS - Extra Pequeña</option>
                            <option value="S">S - Pequeña</option>
                            <option value="M">M - Mediana</option>
                            <option value="L">L - Grande</option>
                            <option value="XL">XL - Extra Grande</option>
                            <option value="28">28</option>
                            <option value="30">30</option>
                            <option value="32">32</option>
                            <option value="34">34</option>
                            <option value="36">36</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Color</label>
                        <input
                            type="text"
                            value={product.color}
                            onChange={e => setProduct({...product, color: e.target.value})}
                            placeholder="Ej: Blanco, Negro, Azul..."
                        />
                    </div>
                </div>
                <div className="form-group">
                    <label>Categoría</label>
                    <select
                        value={product.category}
                        onChange={e => setProduct({...product, category: e.target.value})}
                    >
                        <option value="">Seleccionar categoría...</option>
                        <option value="Camisas">Camisas</option>
                        <option value="Pantalones">Pantalones</option>
                        <option value="Vestidos">Vestidos</option>
                        <option value="Chaquetas">Chaquetas</option>
                        <option value="Faldas">Faldas</option>
                        <option value="Blusas">Blusas</option>
                        <option value="Abrigos">Abrigos</option>
                    </select>
                </div>
                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                        {id ? 'Actualizar Producto' : 'Crear Producto'}
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ProductForm;

