import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

const ProductsContext = createContext();

export const useProducts = () => useContext(ProductsContext);

export const ProductsProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .order('name', { ascending: true });

        if (error) {
            console.error('Error fetching products:', error);
        } else {
            setProducts(data || []);
        }
        setLoading(false);
    };

    const addProduct = async (product) => {
        const newProduct = {
            ...product,
            id: `prod-${Date.now()}`,
            stock: Number(product.stock)
        };

        const { error } = await supabase
            .from('products')
            .insert([newProduct]);

        if (error) {
            console.error('Error adding product:', error);
            alert('Error al guardar producto: ' + error.message);
        } else {
            fetchProducts();
        }
    };

    const updateProduct = async (id, updatedProduct) => {
        const { error } = await supabase
            .from('products')
            .update(updatedProduct)
            .eq('id', id);

        if (error) {
            console.error('Error updating product:', error);
        } else {
            setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updatedProduct } : p)));
        }
    };

    const deleteProduct = async (id) => {
        const { error } = await supabase
            .from('products')
            .delete()
            .eq('id', id);

        if (error) {
            console.error('Error deleting product:', error);
        } else {
            setProducts((prev) => prev.filter((p) => p.id !== id));
        }
    };

    const adjustProductStock = async (id, amount) => {
        const product = products.find(p => p.id === id);
        if (!product) return;

        const newStock = Math.max(0, product.stock + amount);

        const { error } = await supabase
            .from('products')
            .update({ stock: newStock })
            .eq('id', id);

        if (error) {
            console.error('Error adjusting stock:', error);
        } else {
            setProducts((prev) =>
                prev.map((p) =>
                    p.id === id ? { ...p, stock: newStock } : p
                )
            );
        }
    };

    return (
        <ProductsContext.Provider value={{ products, addProduct, updateProduct, deleteProduct, adjustProductStock, loading }}>
            {children}
        </ProductsContext.Provider>
    );
};
