import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = () => {
        axios.get('/api/products')
            .then(res => setProducts(res.data))
            .catch(err => console.error(err));
    };

    const handleDelete = (id) => {
        if (window.confirm('¿Está seguro de eliminar este producto?')) {
            axios.delete(`/api/products/${id}`)
                .then(() => {
                    alert('Producto eliminado exitosamente');
                    fetchProducts();
                })
                .catch(err => {
                    alert('Error al eliminar producto');
                    console.error(err);
                });
        }
    };


    return (
        <div>
            <div className="page-header">
                <h2>Catálogo de Productos</h2>
                <button className="btn btn-primary" onClick={() => navigate('/products/new')}>
                    Agregar Producto
                </button>
            </div>
            {products.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 20px', background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)', border: '1px solid #e5e7eb' }}>
                    <h3 style={{ color: '#374151', marginBottom: '10px', fontWeight: '500' }}>No hay productos registrados</h3>
                    <p style={{ color: '#6b7280' }}>Comienza agregando tu primer producto al catálogo</p>
                </div>
            ) : (
                <div className="product-grid">
                    {products.map(product => (
                        <div key={product.id} className="product-card">
                            <div className="product-card-header">
                                <h3>{product.name}</h3>
                            </div>
                            <div className="product-card-body">
                                <p className="product-description">{product.description || 'Sin descripción'}</p>

                                <div className="product-info">
                                    {product.size && (
                                        <span className="product-badge size">
                                            {product.size}
                                        </span>
                                    )}
                                    {product.color && (
                                        <span className="product-badge color">
                                            {product.color}
                                        </span>
                                    )}
                                    {product.category && (
                                        <span className="product-badge category">
                                            {product.category}
                                        </span>
                                    )}
                                </div>

                                <div className="product-price">
                                    $ {new Intl.NumberFormat('es-CO', {
                                        style: 'decimal',
                                        minimumFractionDigits: 0
                                    }).format(product.price)}
                                </div>

                                <div className="product-actions">
                                    <button
                                        className="btn btn-small btn-secondary"
                                        onClick={() => navigate(`/products/${product.id}/edit`)}
                                        style={{ flex: 1 }}
                                    >
                                        Editar
                                    </button>
                                    <button
                                        className="btn btn-small btn-danger"
                                        onClick={() => handleDelete(product.id)}
                                        style={{ flex: 1 }}
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductList;
