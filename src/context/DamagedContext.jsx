import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

const DamagedContext = createContext();

export const useDamaged = () => useContext(DamagedContext);

export const DamagedProvider = ({ children }) => {
    const [damagedRecords, setDamagedRecords] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDamagedRecords();
    }, []);

    const fetchDamagedRecords = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('damaged_records')
            .select('*')
            .order('date', { ascending: false });

        if (error) {
            console.error('Error fetching damaged records:', error);
        } else {
            const mappedData = (data || []).map(r => ({
                id: r.id,
                date: r.date,
                itemId: r.item_id,
                itemName: r.item_name,
                itemBrand: r.item_brand,
                itemCategory: r.item_category,
                quantity: r.quantity,
                reason: r.reason,
                lostValue: r.lost_value
            }));
            setDamagedRecords(mappedData);
        }
        setLoading(false);
    };

    const addDamagedRecord = async (record) => {
        const newRecord = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            item_id: record.itemId,
            item_name: record.itemName,
            item_brand: record.itemBrand,
            item_category: record.itemCategory,
            quantity: Number(record.quantity),
            reason: record.reason,
            lost_value: Number(record.lostValue)
        };

        const { error } = await supabase
            .from('damaged_records')
            .insert([newRecord]);

        if (error) {
            console.error('Error adding damaged record:', error);
            alert('Error al reportar pérdida: ' + error.message);
        } else {
            fetchDamagedRecords();
        }
    };

    return (
        <DamagedContext.Provider value={{ damagedRecords, addDamagedRecord, loading }}>
            {children}
        </DamagedContext.Provider>
    );
};
