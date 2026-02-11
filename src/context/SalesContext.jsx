import React, { createContext, useContext, useState, useEffect } from 'react';

const SalesContext = createContext();

export const useSales = () => useContext(SalesContext);

export const SalesProvider = ({ children }) => {
    const [sales, setSales] = useState(() => {
        const saved = localStorage.getItem('locksmith_sales');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('locksmith_sales', JSON.stringify(sales));
    }, [sales]);

    const addSale = (sale) => {
        setSales((prev) => [
            ...prev,
            {
                ...sale,
                id: Date.now().toString(),
                date: new Date().toISOString(),
                total: Number(sale.price) * Number(sale.quantity),
            },
        ]);
    };

    return (
        <SalesContext.Provider value={{ sales, addSale }}>
            {children}
        </SalesContext.Provider>
    );
};
