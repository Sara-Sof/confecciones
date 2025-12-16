import React, { useEffect, useState } from 'react';
import axios from 'axios';

const IncomePage = () => {
    const [income, setIncome] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('/api/orders/income')
            .then(res => {
                setIncome(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching income:", err);
                setLoading(false);
            });
    }, []);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(amount);
    };

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <div className="page-header">
                <h2>Reporte de Ingresos</h2>
            </div>

            <div style={{
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                borderRadius: '12px',
                padding: '40px',
                color: 'white',
                boxShadow: '0 10px 15px -3px rgba(16, 185, 129, 0.3)',
                textAlign: 'center',
                marginTop: '20px'
            }}>
                <h3 style={{ fontSize: '1.2rem', opacity: 0.9, marginBottom: '10px' }}>Ingresos Totales </h3>
                {loading ? (
                    <p>Cargando...</p>
                ) : (
                    <div style={{ fontSize: '3.5rem', fontWeight: 'bold' }}>
                        {formatCurrency(income)}
                    </div>
                )}
                <div style={{ marginTop: '20px', opacity: 0.8, fontSize: '0.9rem' }}>

                </div>
            </div>
        </div>
    );
};

export default IncomePage;
