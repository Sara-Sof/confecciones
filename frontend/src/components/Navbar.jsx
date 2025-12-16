import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="navbar">
            <span>Gestión Confecciones</span>
            <Link to="/">Productos</Link>
            <Link to="/orders">Pedidos</Link>
            <Link to="/create-order">Nuevo Pedido</Link>
            <Link to="/income">Ingresos</Link>
            <Link to="/users">Usuarios</Link>
        </nav>
    );
};

export default Navbar;
