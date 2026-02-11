import React, { useState, useMemo } from 'react';
import { useInventory } from '../../context/InventoryContext';
import { useProducts } from '../../context/ProductsContext';
import { useDamaged } from '../../context/DamagedContext';
import { Trash2, Plus, AlertTriangle, Package, Key } from 'lucide-react';
import { format } from 'date-fns';

const Damaged = () => {
    const { items, adjustStock } = useInventory();
    const { products, adjustProductStock } = useProducts();
    const { damagedRecords, addDamagedRecord } = useDamaged();
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ itemId: '', quantity: 1, reason: '' });

    // Combined records for selection
    const allItems = useMemo(() => [
        ...items.map(i => ({ ...i, category: 'Llave' })),
        ...products.map(p => ({ ...p, category: p.category || 'Producto' }))
    ], [items, products]);

    const selectedItem = allItems.find(i => i.id === formData.itemId);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!selectedItem) return;

        if (selectedItem.stock < formData.quantity) {
            alert('¡Stock insuficiente para reportar daño!');
            return;
        }

        addDamagedRecord({
            itemId: selectedItem.id,
            itemName: selectedItem.name,
            itemBrand: selectedItem.brand,
            itemCategory: selectedItem.category,
            quantity: Number(formData.quantity),
            reason: formData.reason,
            lostValue: Number(selectedItem.price) * Number(formData.quantity)
        });

        // Adjust specific context
        if (selectedItem.id.startsWith('prod-')) {
            adjustProductStock(selectedItem.id, -Number(formData.quantity));
        } else {
            adjustStock(selectedItem.itemId || selectedItem.id, -Number(formData.quantity));
        }

        setFormData({ itemId: '', quantity: 1, reason: '' });
        setShowModal(false);
    };

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>Control de Pérdidas</h1>
                <button className="btn" onClick={() => setShowModal(true)} style={{ background: 'var(--error)', color: 'white' }}>
                    <Plus size={20} /> Reportar Daño/Pérdida
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card glass" style={{ borderLeft: '4px solid var(--error)' }}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Pérdidas Totales</p>
                    <h2 style={{ fontSize: '2rem', margin: '0.5rem 0' }}>
                        ${damagedRecords.reduce((sum, r) => sum + r.lostValue, 0).toFixed(2)}
                    </h2>
                    <span style={{ color: 'var(--error)', fontSize: '0.8rem' }}>Pérdida por merma histórica</span>
                </div>
                <div className="card glass">
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Ítems Afectados</p>
                    <h2 style={{ fontSize: '2rem', margin: '0.5rem 0' }}>
                        {damagedRecords.reduce((sum, r) => sum + r.quantity, 0)}
                    </h2>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Unidades retiradas de stock</span>
                </div>
            </div>

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: 'rgba(255,255,255,0.03)', textAlign: 'left' }}>
                            <th style={{ padding: '1.25rem' }}>Fecha</th>
                            <th style={{ padding: '1.25rem' }}>Tipo</th>
                            <th style={{ padding: '1.25rem' }}>Producto</th>
                            <th style={{ padding: '1.25rem' }}>Cant.</th>
                            <th style={{ padding: '1.25rem' }}>Motivo</th>
                            <th style={{ padding: '1.25rem' }}>Valor</th>
                        </tr>
                    </thead>
                    <tbody>
                        {damagedRecords.slice().reverse().map(record => (
                            <tr key={record.id} style={{ borderTop: '1px solid var(--border)' }}>
                                <td style={{ padding: '1.25rem', color: 'var(--text-muted)' }}>
                                    {format(new Date(record.date), 'dd/MM/yyyy')}
                                </td>
                                <td style={{ padding: '1.25rem' }}>
                                    <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>
                                        {record.itemCategory}
                                    </span>
                                </td>
                                <td style={{ padding: '1.25rem' }}>
                                    <div style={{ fontWeight: '600' }}>{record.itemName}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{record.itemBrand}</div>
                                </td>
                                <td style={{ padding: '1.25rem' }}>{record.quantity}</td>
                                <td style={{ padding: '1.25rem' }}>{record.reason}</td>
                                <td style={{ padding: '1.25rem', fontWeight: 'bold', color: 'var(--error)' }}>
                                    -${record.lostValue.toFixed(2)}
                                </td>
                            </tr>
                        ))}
                        {damagedRecords.length === 0 && (
                            <tr>
                                <td colSpan="6" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                                    No hay registros de pérdidas.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div className="glass" style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(0,0,0,0.6)', zIndex: 100
                }}>
                    <div className="card" style={{ width: '450px', background: 'var(--surface)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                            <AlertTriangle color="var(--error)" />
                            <h2 style={{ margin: 0 }}>Reportar Daño o Pérdida</h2>
                        </div>
                        <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Seleccionar del Inventario</label>
                                <select
                                    className="card"
                                    style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)' }}
                                    value={formData.itemId}
                                    onChange={e => setFormData({ ...formData, itemId: e.target.value })}
                                    required
                                >
                                    <option value="">Selecciona el ítem...</option>
                                    <optgroup label="Llaves Especializadas">
                                        {items.map(item => (
                                            <option key={item.id} value={item.id}>
                                                🔑 {item.name} ({item.brand}) - Stock: {item.stock}
                                            </option>
                                        ))}
                                    </optgroup>
                                    <optgroup label="Productos Generales">
                                        {products.map(p => (
                                            <option key={p.id} value={p.id}>
                                                📦 {p.name} ({p.brand}) - Stock: {p.stock}
                                            </option>
                                        ))}
                                    </optgroup>
                                </select>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ flex: 1 }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Cantidad</label>
                                    <input
                                        type="number" min="1" className="card"
                                        style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)' }}
                                        value={formData.quantity}
                                        onChange={e => setFormData({ ...formData, quantity: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Motivo de la Pérdida</label>
                                <textarea
                                    className="card"
                                    style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', resize: 'none', height: '80px' }}
                                    placeholder="Ej: Se dañó el candado, error en programación de portón, batería defectuosa..."
                                    value={formData.reason}
                                    onChange={e => setFormData({ ...formData, reason: e.target.value })}
                                    required
                                />
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <button type="button" className="btn" onClick={() => setShowModal(false)} style={{ flex: 1, border: '1px solid var(--border)' }}>Cancelar</button>
                                <button type="submit" className="btn" style={{ flex: 1, background: 'var(--error)', color: 'white' }}>Reportar Pérdida</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Damaged;
