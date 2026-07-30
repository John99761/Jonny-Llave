import React, { useState, useMemo } from 'react';
import { useInventory } from '../../context/InventoryContext';
import { useProducts } from '../../context/ProductsContext';
import { useSales } from '../../context/SalesContext';
import { ShoppingCart, Plus, Search, Calendar, Package, Key } from 'lucide-react';
import { format } from 'date-fns';

const Sales = () => {
    const { items, adjustStock } = useInventory();
    const { products, adjustProductStock } = useProducts();
    const { sales, addSale } = useSales();
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ itemId: '', quantity: 1 });

    // Combined inventory for selection
    const allItems = useMemo(() => [
        ...items.map(i => ({ ...i, category: 'Llave' })),
        ...products.map(p => ({ ...p, category: p.category || 'Producto' }))
    ], [items, products]);

    const selectedItem = allItems.find(i => i.id === formData.itemId);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!selectedItem) return;

        if (selectedItem.stock < formData.quantity) {
            alert('¡Stock insuficiente!');
            return;
        }

        addSale({
            itemId: selectedItem.id,
            itemName: selectedItem.name,
            itemBrand: selectedItem.brand,
            itemCategory: selectedItem.category,
            quantity: Number(formData.quantity),
            price: Number(selectedItem.price),
        });

        // Adjust specific context
        if (selectedItem.id.startsWith('prod-')) {
            adjustProductStock(selectedItem.id, -Number(formData.quantity));
        } else {
            adjustStock(selectedItem.itemId || selectedItem.id, -Number(formData.quantity));
        }

        setFormData({ itemId: '', quantity: 1 });
        setShowModal(false);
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
                <h1 style={{ fontSize: '1.5rem' }}>Registro de Ventas</h1>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <Plus size={20} /> Nueva Venta
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card glass">
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Ventas Totales</p>
                    <h2 style={{ fontSize: '2rem', margin: '0.5rem 0' }}>{sales.length}</h2>
                    <span style={{ color: 'var(--success)', fontSize: '0.8rem' }}>Registro histórico</span>
                </div>
                <div className="card glass">
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Ingresos Totales</p>
                    <h2 style={{ fontSize: '2rem', margin: '0.5rem 0' }}>
                        ${sales.reduce((sum, s) => sum + s.total, 0).toFixed(2)}
                    </h2>
                    <span style={{ color: 'var(--primary)', fontSize: '0.8rem' }}>Bruto acumulado</span>
                </div>
            </div>

            {/* Desktop Table View */}
            <div className="card hide-mobile" style={{ padding: 0, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: 'rgba(255,255,255,0.03)', textAlign: 'left' }}>
                            <th style={{ padding: '1.25rem' }}>Fecha</th>
                            <th style={{ padding: '1.25rem' }}>Categoría</th>
                            <th style={{ padding: '1.25rem' }}>Producto</th>
                            <th style={{ padding: '1.25rem' }}>Cantidad</th>
                            <th style={{ padding: '1.25rem' }}>Precio Unit.</th>
                            <th style={{ padding: '1.25rem' }}>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sales.slice().reverse().map(sale => (
                            <tr key={sale.id} style={{ borderTop: '1px solid var(--border)' }}>
                                <td style={{ padding: '1.25rem', color: 'var(--text-muted)' }}>
                                    {format(new Date(sale.date), 'dd/MM/yyyy HH:mm')}
                                </td>
                                <td style={{ padding: '1.25rem' }}>
                                    <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>
                                        {sale.itemCategory}
                                    </span>
                                </td>
                                <td style={{ padding: '1.25rem' }}>
                                    <div style={{ fontWeight: '600' }}>{sale.itemName}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{sale.itemBrand}</div>
                                </td>
                                <td style={{ padding: '1.25rem' }}>{sale.quantity} uds</td>
                                <td style={{ padding: '1.25rem' }}>${sale.price.toFixed(2)}</td>
                                <td style={{ padding: '1.25rem', fontWeight: 'bold', color: 'var(--success)' }}>
                                    ${sale.total.toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Card View */}
            <div className="hide-desktop" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {sales.slice().reverse().map(sale => (
                    <div key={sale.id} className="card glass" style={{ padding: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                {format(new Date(sale.date), 'dd/MM/yyyy HH:mm')}
                            </span>
                            <span style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.05)', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
                                {sale.itemCategory}
                            </span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{sale.itemName}</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: '4px 0 0 0' }}>{sale.itemBrand}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontWeight: 'bold', color: 'var(--success)', fontSize: '1.2rem' }}>${sale.total.toFixed(2)}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{sale.quantity} uds x ${sale.price.toFixed(2)}</div>
                            </div>
                        </div>
                    </div>
                ))}
                {sales.length === 0 && (
                    <div className="card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                        No hay ventas registradas todavía.
                    </div>
                )}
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
                        <h2>Registrar Venta</h2>
                        <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Seleccionar Producto o Llave</label>
                                <select
                                    className="card"
                                    style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)' }}
                                    value={formData.itemId}
                                    onChange={e => setFormData({ ...formData, itemId: e.target.value })}
                                    required
                                >
                                    <option value="">Selecciona una opción...</option>
                                    <optgroup label="Llaves Especializadas">
                                        {items.map(item => (
                                            <option key={item.id} value={item.id}>
                                                🔑 {item.name} ({item.brand}) - ${item.price} - Stock: {item.stock}
                                            </option>
                                        ))}
                                    </optgroup>
                                    <optgroup label="Productos Generales">
                                        {products.map(p => (
                                            <option key={p.id} value={p.id}>
                                                📦 {p.name} ({p.brand}) - ${p.price} - Stock: {p.stock}
                                            </option>
                                        ))}
                                    </optgroup>
                                </select>
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Cantidad</label>
                                <input
                                    type="number"
                                    min="1"
                                    className="card"
                                    style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)' }}
                                    value={formData.quantity}
                                    onChange={e => setFormData({ ...formData, quantity: e.target.value })}
                                    required
                                />
                            </div>

                            {selectedItem && (
                                <div className="card" style={{ background: 'rgba(99, 102, 241, 0.1)', borderColor: 'var(--primary)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span>Subtotal:</span>
                                        <span>${(selectedItem.price * formData.quantity).toFixed(2)}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.1rem' }}>
                                        <span>Total:</span>
                                        <span style={{ color: 'var(--success)' }}>${(selectedItem.price * formData.quantity).toFixed(2)}</span>
                                    </div>
                                </div>
                            )}

                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <button type="button" className="btn" onClick={() => setShowModal(false)} style={{ flex: 1, border: '1px solid var(--border)' }}>Cancelar</button>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Confirmar Venta</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Sales;
