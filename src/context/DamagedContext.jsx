import React, { createContext, useContext, useState, useEffect } from 'react';

const DamagedContext = createContext();

export const useDamaged = () => useContext(DamagedContext);

export const DamagedProvider = ({ children }) => {
    const [damagedRecords, setDamagedRecords] = useState(() => {
        const saved = localStorage.getItem('locksmith_damaged');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('locksmith_damaged', JSON.stringify(damagedRecords));
    }, [damagedRecords]);

    const addDamagedRecord = (record) => {
        setDamagedRecords((prev) => [
            ...prev,
            {
                ...record,
                id: Date.now().toString(),
                date: new Date().toISOString(),
            },
        ]);
    };

    return (
        <DamagedContext.Provider value={{ damagedRecords, addDamagedRecord }}>
            {children}
        </DamagedContext.Provider>
    );
};
