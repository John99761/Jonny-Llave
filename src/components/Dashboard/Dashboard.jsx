import React, { useMemo } from 'react';
import { useSales } from '../../context/SalesContext';
import { useDamaged } from '../../context/DamagedContext';
import { useInventory } from '../../context/InventoryContext';
import { useProducts } from '../../context/ProductsContext';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area, Legend
} from 'recharts';
import {
    format, subDays, parseISO, eachDayOfInterval, eachMonthOfInterval,
    startOfMonth, endOfMonth
} from 'date-fns';
import { TrendingUp, TrendingDown, Package, DollarSign } from 'lucide-react';

const Dashboard = () => {
    const { sales } = useSales();
    const { damagedRecords } = useDamaged();
    const { items } = useInventory();
    const { products } = useProducts();

    // Stats
    const totalRevenue = useMemo(() => sales.reduce((sum, s) => sum + s.total, 0), [sales]);
    const totalLoss = useMemo(() => damagedRecords.reduce((sum, r) => sum + r.lostValue, 0), [damagedRecords]);
    const netProfit = totalRevenue - totalLoss;
    const lowStockCount = useMemo(() =>
        items.filter(i => i.stock < 10).length + products.filter(p => p.stock < 5).length,
        [items, products]);

    // Chart Data: Last 7 Days
    const chartData7Days = useMemo(() => {
        const end = new Date();
        const start = subDays(end, 6);
        const interval = eachDayOfInterval({ start, end });

        return interval.map(day => {
            const dayStr = format(day, 'yyyy-MM-dd');
            const daySales = sales.filter(s => format(parseISO(s.date), 'yyyy-MM-dd') === dayStr);
            const dayDamaged = damagedRecords.filter(r => format(parseISO(r.date), 'yyyy-MM-dd') === dayStr);

            return {
                name: format(day, 'EEE'),
                ventas: daySales.reduce((sum, s) => sum + s.total, 0),
                perdidas: dayDamaged.reduce((sum, r) => sum + r.lostValue, 0)
            };
        });
    }, [sales, damagedRecords]);

    // Chart Data: Monthly (Last 12 Months)
    const chartDataMonths = useMemo(() => {
        const end = endOfMonth(new Date());
        const start = startOfMonth(subDays(end, 365));
        const months = eachMonthOfInterval({ start, end });

        return months.map(month => {
            const monthStr = format(month, 'yyyy-MM');
            const monthSales = sales.filter(s => format(parseISO(s.date), 'yyyy-MM') === monthStr);
            const monthDamaged = damagedRecords.filter(r => format(parseISO(r.date), 'yyyy-MM') === monthStr);

            return {
                name: format(month, 'MMM'),
                ganancia: monthSales.reduce((sum, s) => sum + s.total, 0),
                perdida: monthDamaged.reduce((sum, r) => sum + r.lostValue, 0)
            };
        });
    }, [sales, damagedRecords]);

    return (
        <div className="animate-fade-in" style={{ paddingBottom: '3rem' }}>
            <h1 style={{ marginBottom: '2rem' }}>Resumen del Negocio</h1>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                <div className="card glass" style={{ borderLeft: '4px solid var(--primary)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Ventas Totales</p>
                            <h2 style={{ fontSize: '1.8rem', margin: '0.5rem 0' }}>${totalRevenue.toFixed(2)}</h2>
                        </div>
                        <DollarSign color="var(--primary)" size={32} />
                    </div>
                </div>

                <div className="card glass" style={{ borderLeft: '4px solid var(--success)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Ganancia Neta</p>
                            <h2 style={{ fontSize: '1.8rem', margin: '0.5rem 0' }}>
                                <TrendingUp size={24} style={{ marginRight: '0.5rem' }} color="var(--success)" />
                                ${netProfit.toFixed(2)}
                            </h2>
                        </div>
                        <TrendingUp color="var(--success)" size={32} />
                    </div>
                </div>

                <div className="card glass" style={{ borderLeft: '4px solid var(--error)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Pérdidas Totales</p>
                            <h2 style={{ fontSize: '1.8rem', margin: '0.5rem 0' }}>${totalLoss.toFixed(2)}</h2>
                        </div>
                        <TrendingDown color="var(--error)" size={32} />
                    </div>
                </div>

                <div className="card glass" style={{ borderLeft: `4px solid ${lowStockCount > 0 ? 'var(--warning)' : 'var(--success)'}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Stock Bajo</p>
                            <h2 style={{ fontSize: '1.8rem', margin: '0.5rem 0' }}>{lowStockCount} ítems</h2>
                        </div>
                        <Package color={lowStockCount > 0 ? 'var(--warning)' : 'var(--success)'} size={32} />
                    </div>
                </div>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                gap: '1.5rem'
            }}>

                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem' }}>Ventas vs Pérdidas (7 días)</h3>
                    <div style={{ width: '100%', height: '300px' }}>
                        <ResponsiveContainer>
                            <BarChart data={chartData7Days}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} />
                                <YAxis stroke="var(--text-muted)" fontSize={12} />
                                <Tooltip
                                    contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px' }}
                                />
                                <Legend />
                                <Bar dataKey="ventas" name="Ventas ($)" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="perdidas" name="Pérdidas ($)" fill="var(--error)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem' }}>Proyección Anual</h3>
                    <div style={{ width: '100%', height: '300px' }}>
                        <ResponsiveContainer>
                            <AreaChart data={chartDataMonths}>
                                <defs>
                                    <linearGradient id="colorGanancia" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} />
                                <YAxis stroke="var(--text-muted)" fontSize={12} />
                                <Tooltip
                                    contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px' }}
                                />
                                <Area type="monotone" dataKey="ganancia" name="Ventas ($)" stroke="var(--primary)" fillOpacity={1} fill="url(#colorGanancia)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
