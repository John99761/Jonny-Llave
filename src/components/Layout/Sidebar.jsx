import React from 'react';
import {
    LayoutDashboard,
    Key,
    DollarSign,
    Trash2,
    PlusCircle,
    TrendingUp,
    Package
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'inventory', label: 'Llaves', icon: Key },
        { id: 'products', label: 'Productos', icon: Package },
        { id: 'sales', label: 'Ventas', icon: DollarSign },
        { id: 'damaged', label: 'Llaves Dañadas', icon: Trash2 },
    ];

    return (
        <>
            <div className="sidebar-desktop glass hide-mobile" style={{
                width: '280px',
                height: '100vh',
                padding: '2rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '2rem',
                position: 'sticky',
                top: 0
            }}>
                <div className="logo" style={{
                    fontSize: '1.5rem',
                    fontWeight: '800',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                }}>
                    <Key size={32} />
                    <span>CerrajeroSaaS</span>
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`btn ${activeTab === item.id ? 'btn-primary' : ''}`}
                            style={{
                                justifyContent: 'flex-start',
                                width: '100%',
                                backgroundColor: activeTab === item.id ? 'var(--primary)' : 'transparent',
                                color: activeTab === item.id ? 'white' : 'var(--text-muted)',
                                padding: '0.75rem 1rem'
                            }}
                        >
                            <item.icon size={20} />
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div style={{ marginTop: 'auto', padding: '1rem', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.05)' }}>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Membresía</p>
                    <p style={{ fontWeight: '600' }}>Plan Pro</p>
                </div>
            </div>

            {/* Mobile Navigation */}
            <div className="mobile-nav glass hide-desktop" style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                height: '70px',
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'center',
                padding: '0.5rem',
                zIndex: 1000,
                borderTop: '1px solid rgba(255,255,255,0.1)'
            }}>
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '4px',
                            color: activeTab === item.id ? 'var(--primary)' : 'var(--text-muted)',
                            fontSize: '0.7rem',
                            fontWeight: activeTab === item.id ? '600' : '400',
                            transition: 'all 0.2s'
                        }}
                    >
                        <item.icon size={24} color={activeTab === item.id ? 'var(--primary)' : 'var(--text-muted)'} />
                        <span>{item.label === 'Llaves Dañadas' ? 'Dañadas' : item.label}</span>
                    </button>
                ))}
            </div>
        </>
    );
};

export default Sidebar;
