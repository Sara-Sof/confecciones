import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProductList from './components/ProductList'
import ProductForm from './components/ProductForm'
import OrderList from './components/OrderList'
import CreateOrder from './components/CreateOrder'
import UserList from './components/UserList'
import UserForm from './components/UserForm'
import IncomePage from './components/IncomePage'

function App() {
    return (
        <Router>
            <div className="app-container">
                <Navbar />
                <div className="content">
                    <Routes>
                        <Route path="/" element={<ProductList />} />
                        <Route path="/products/new" element={<ProductForm />} />
                        <Route path="/products/:id/edit" element={<ProductForm />} />
                        <Route path="/orders" element={<OrderList />} />
                        <Route path="/create-order" element={<CreateOrder />} />
                        <Route path="/income" element={<IncomePage />} />
                        <Route path="/users" element={<UserList />} />
                        <Route path="/users/new" element={<UserForm />} />
                        <Route path="/users/:id/edit" element={<UserForm />} />
                    </Routes>
                </div>
            </div>
        </Router>
    )
}

export default App
