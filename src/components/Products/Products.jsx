import React, { useState } from 'react';
import { useProducts } from '../../context/ProductsContext';
import { Trash2, Edit2, Plus, Search, Package } from 'lucide-react';

const Products = () => {
    const { products, addProduct, deleteProduct, updateProduct } = useProducts();
    const [showModal, setShowModal] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState({ name: '', brand: '', price: '', stock: '', category: '' });
    const [editingId, setEditingId] = useState(null);

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            updateProduct(editingId, formData);
        } else {
            addProduct(formData);
        }
        setFormData({ name: '', brand: '', price: '', stock: '', category: '' });
        setShowModal(false);
        setEditingId(null);
    };

    return (
        <div className="animate-fade-in">
            <div style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem',
                gap: '1rem',
                flexWrap: 'wrap'
            }}>
                <h1 style={{ fontSize: '1.5rem' }}>Productos Generales</h1>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <Plus size={20} /> Añadir Producto
                </button>
            </div>

            <div className="card" style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Search size={20} color="var(--text-muted)" />
                <input
                    type="text"
                    placeholder="Buscar productos, marcas o categorías..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        background: 'none',
                        border: 'none',
                        width: '100%',
                        outline: 'none',
                        fontSize: '1rem'
                    }}
                />
            </div>

            {/* Desktop Table View */}
            <div className="card hide-mobile" style={{ padding: 0, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: 'rgba(255,255,255,0.03)', textAlign: 'left' }}>
                            <th style={{ padding: '1.25rem' }}>Nombre</th>
                            <th style={{ padding: '1.25rem' }}>Categoría</th>
                            <th style={{ padding: '1.25rem' }}>Marca</th>
                            <th style={{ padding: '1.25rem' }}>Precio</th>
                            <th style={{ padding: '1.25rem' }}>Stock</th>
                            <th style={{ padding: '1.25rem', textAlign: 'right' }}>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.map(product => (
                            <tr key={product.id} style={{ borderTop: '1px solid var(--border)' }}>
                                <td style={{ padding: '1.25rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Package size={16} color="var(--primary)" />
                                        {product.name}
                                    </div>
                                </td>
                                <td style={{ padding: '1.25rem' }}>
                                    <span style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                                        {product.category}
                                    </span>
                                </td>
                                <td style={{ padding: '1.25rem' }}>{product.brand}</td>
                                <td style={{ padding: '1.25rem' }}>${Number(product.price).toFixed(2)}</td>
                                <td style={{ padding: '1.25rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: 'var(--radius-sm)',
                                        background: product.stock < 5 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                                        color: product.stock < 5 ? 'var(--error)' : 'var(--success)',
                                        fontWeight: 'bold'
                                    }}>
                                        {product.stock} uds
                                    </span>
                                </td>
                                <td style={{ padding: '1.25rem', textAlign: 'right' }}>
                                    <button onClick={() => {
                                        setFormData(product);
                                        setEditingId(product.id);
                                        setShowModal(true);
                                    }} style={{ marginRight: '1rem', color: 'var(--text-muted)' }}><Edit2 size={18} /></button>
                                    <button onClick={() => deleteProduct(product.id)} style={{ color: 'var(--error)' }}><Trash2 size={18} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Card View */}
            <div className="hide-desktop" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {filteredProducts.map(product => (
                    <div key={product.id} className="card glass" style={{ padding: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Package size={16} color="var(--primary)" />
                                    <h3 style={{ fontSize: '1.1rem' }}>{product.name}</h3>
                                </div>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>
                                    {product.category} • {product.brand}
                                </p>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button onClick={() => {
                                    setFormData(product);
                                    setEditingId(product.id);
                                    setShowModal(true);
                                }} style={{ padding: '0.5rem', color: 'var(--text-muted)' }}><Edit2 size={18} /></button>
                                <button onClick={() => deleteProduct(product.id)} style={{ padding: '0.5rem', color: 'var(--error)' }}><Trash2 size={18} /></button>
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                            <span style={{ fontWeight: 'bold', color: 'var(--primary)', fontSize: '1.1rem' }}>${Number(product.price).toFixed(2)}</span>
                            <span style={{
                                padding: '0.25rem 0.5rem',
                                borderRadius: 'var(--radius-sm)',
                                background: product.stock < 5 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                                color: product.stock < 5 ? 'var(--error)' : 'var(--success)',
                                fontWeight: 'bold',
                                fontSize: '0.8rem'
                            }}>
                                {product.stock} uds
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {showModal && (
                <div className="glass" style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(0,0,0,0.6)', zIndex: 1100,
                    padding: '1rem'
                }}>
                    <div className="card" style={{ width: '100%', maxWidth: '450px', background: 'var(--surface)' }}>
                        <h2>{editingId ? 'Editar Producto' : 'Añadir Nuevo Producto'}</h2>
                        <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
                                <div style={{ flex: 1 }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Nombre del Producto</label>
                                    <input
                                        className="card"
                                        placeholder="Ej: Candado 50mm"
                                        style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)' }}
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Categoría</label>
                                    <input
                                        className="card"
                                        placeholder="Baterías, Candado..."
                                        style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)' }}
                                        value={formData.category}
                                        onChange={e => setFormData({ ...formData, category: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Marca</label>
                                <input
                                    className="card"
                                    style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)' }}
                                    value={formData.brand}
                                    onChange={e => setFormData({ ...formData, brand: e.target.value })}
                                    required
                                />
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ flex: 1 }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Precio</label>
                                    <input
                                        type="number" step="0.01"
                                        className="card"
                                        style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)' }}
                                        value={formData.price}
                                        onChange={e => setFormData({ ...formData, price: e.target.value })}
                                        required
                                    />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Stock Inicial</label>
                                    <input
                                        type="number"
                                        className="card"
                                        style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)' }}
                                        value={formData.stock}
                                        onChange={e => setFormData({ ...formData, stock: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <button type="button" className="btn" onClick={() => setShowModal(false)} style={{ flex: 1, border: '1px solid var(--border)' }}>Cancelar</button>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Guardar</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Products;
