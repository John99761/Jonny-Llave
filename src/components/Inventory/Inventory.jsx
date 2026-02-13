import React, { useState } from 'react';
import { useInventory } from '../../context/InventoryContext';
import { Trash2, Edit2, Plus, Search } from 'lucide-react';

const Inventory = () => {
    const { items, addItem, deleteItem, updateItem } = useInventory();
    const [showModal, setShowModal] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState({ name: '', brand: '', price: '', stock: '' });
    const [editingId, setEditingId] = useState(null);

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            updateItem(editingId, formData);
        } else {
            addItem(formData);
        }
        setFormData({ name: '', brand: '', price: '', stock: '' });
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
                <h1 style={{ fontSize: '1.5rem' }}>Inventario de Llaves</h1>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <Plus size={20} /> Añadir Llave
                </button>
            </div>

            <div className="card" style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Search size={20} color="var(--text-muted)" />
                <input
                    type="text"
                    placeholder="Buscar llave o marca..."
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
                            <th style={{ padding: '1.25rem' }}>Marca</th>
                            <th style={{ padding: '1.25rem' }}>Precio</th>
                            <th style={{ padding: '1.25rem' }}>Stock</th>
                            <th style={{ padding: '1.25rem', textAlign: 'right' }}>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredItems.map(item => (
                            <tr key={item.id} style={{ borderTop: '1px solid var(--border)' }}>
                                <td style={{ padding: '1.25rem' }}>{item.name}</td>
                                <td style={{ padding: '1.25rem' }}>{item.brand}</td>
                                <td style={{ padding: '1.25rem' }}>${Number(item.price).toFixed(2)}</td>
                                <td style={{ padding: '1.25rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: 'var(--radius-sm)',
                                        background: item.stock < 10 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                                        color: item.stock < 10 ? 'var(--error)' : 'var(--success)',
                                        fontWeight: 'bold'
                                    }}>
                                        {item.stock} uds
                                    </span>
                                </td>
                                <td style={{ padding: '1.25rem', textAlign: 'right' }}>
                                    <button onClick={() => {
                                        setFormData(item);
                                        setEditingId(item.id);
                                        setShowModal(true);
                                    }} style={{ marginRight: '1rem', color: 'var(--text-muted)' }}><Edit2 size={18} /></button>
                                    <button onClick={() => deleteItem(item.id)} style={{ color: 'var(--error)' }}><Trash2 size={18} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Card View */}
            <div className="hide-desktop" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {filteredItems.map(item => (
                    <div key={item.id} className="card glass" style={{ padding: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <h3 style={{ fontSize: '1.1rem' }}>{item.name}</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Marca: {item.brand}</p>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button onClick={() => {
                                    setFormData(item);
                                    setEditingId(item.id);
                                    setShowModal(true);
                                }} style={{ padding: '0.5rem', color: 'var(--text-muted)' }}><Edit2 size={18} /></button>
                                <button onClick={() => deleteItem(item.id)} style={{ padding: '0.5rem', color: 'var(--error)' }}><Trash2 size={18} /></button>
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                            <span style={{ fontWeight: 'bold', color: 'var(--primary)', fontSize: '1.1rem' }}>${Number(item.price).toFixed(2)}</span>
                            <span style={{
                                padding: '0.25rem 0.5rem',
                                borderRadius: 'var(--radius-sm)',
                                background: item.stock < 10 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                                color: item.stock < 10 ? 'var(--error)' : 'var(--success)',
                                fontWeight: 'bold',
                                fontSize: '0.8rem'
                            }}>
                                {item.stock} uds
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
                    <div className="card" style={{ width: '100%', maxWidth: '400px', background: 'var(--surface)' }}>
                        <h2>{editingId ? 'Editar Llave' : 'Añadir Nueva Llave'}</h2>
                        <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Nombre de llave</label>
                                <input
                                    className="card"
                                    style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)' }}
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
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
                                        type="number"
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


export default Inventory;
