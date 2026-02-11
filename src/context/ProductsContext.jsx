import React, { createContext, useContext, useState, useEffect } from 'react';

const ProductsContext = createContext();

export const useProducts = () => useContext(ProductsContext);

export const ProductsProvider = ({ children }) => {
    const [products, setProducts] = useState(() => {
        const saved = localStorage.getItem('locksmith_products');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('locksmith_products', JSON.stringify(products));
    }, [products]);

    const addProduct = (product) => {
        setProducts((prev) => [...prev, { ...product, id: `prod-${Date.now()}`, stock: Number(product.stock) }]);
    };

    const updateProduct = (id, updatedProduct) => {
        setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updatedProduct } : p)));
    };

    const deleteProduct = (id) => {
        setProducts((prev) => prev.filter((p) => p.id !== id));
    };

    const adjustProductStock = (id, amount) => {
        setProducts((prev) =>
            prev.map((p) =>
                p.id === id ? { ...p, stock: Math.max(0, p.stock + amount) } : p
            )
        );
    };

    return (
        <ProductsContext.Provider value={{ products, addProduct, updateProduct, deleteProduct, adjustProductStock }}>
            {children}
        </ProductsContext.Provider>
    );
};
