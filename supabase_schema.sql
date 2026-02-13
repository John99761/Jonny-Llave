-- ACTUALIZACIÓN DE TABLAS PARA EL SISTEMA DE CERRAJERÍA
-- Ejecuta este script en el SQL Editor de Supabase para corregir los errores de guardado.

-- 1. Tabla de Productos (Llaves y productos generales)
CREATE TABLE IF NOT EXISTS public.products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    brand TEXT,
    price DECIMAL(10, 2) DEFAULT 0,
    stock INTEGER DEFAULT 0,
    category TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Si la tabla ya existe, añadir columnas faltantes
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='products' AND column_name='brand') THEN
        ALTER TABLE public.products ADD COLUMN brand TEXT;
    END IF;
END $$;

-- 2. Tabla de Ventas
CREATE TABLE IF NOT EXISTS public.sales (
    id TEXT PRIMARY KEY,
    date TIMESTAMPTZ DEFAULT NOW(),
    total DECIMAL(10, 2) DEFAULT 0,
    item_id TEXT,
    item_name TEXT,
    item_brand TEXT,
    item_category TEXT,
    quantity INTEGER DEFAULT 1,
    price DECIMAL(10, 2) DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Si la tabla ya existe, añadir columnas faltantes
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='sales' AND column_name='item_id') THEN
        ALTER TABLE public.sales ADD COLUMN item_id TEXT;
        ALTER TABLE public.sales ADD COLUMN item_brand TEXT;
        ALTER TABLE public.sales ADD COLUMN item_category TEXT;
    END IF;
END $$;

-- 3. Tabla de Inventario (Materiales/Consumibles)
CREATE TABLE IF NOT EXISTS public.inventory (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    brand TEXT,
    price DECIMAL(10, 2) DEFAULT 0,
    stock INTEGER DEFAULT 0,
    min_stock INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Si la tabla ya existe, añadir columnas faltantes
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='inventory' AND column_name='brand') THEN
        ALTER TABLE public.inventory ADD COLUMN brand TEXT;
        ALTER TABLE public.inventory ADD COLUMN price DECIMAL(10, 2) DEFAULT 0;
    END IF;
END $$;

-- 4. Tabla de Registros Dañados
CREATE TABLE IF NOT EXISTS public.damaged_records (
    id TEXT PRIMARY KEY,
    date TIMESTAMPTZ DEFAULT NOW(),
    item_id TEXT,
    item_name TEXT,
    item_brand TEXT,
    item_category TEXT,
    quantity INTEGER DEFAULT 0,
    reason TEXT,
    lost_value DECIMAL(10, 2) DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Si la tabla ya existe, añadir columnas faltantes
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='damaged_records' AND column_name='item_id') THEN
        ALTER TABLE public.damaged_records ADD COLUMN item_id TEXT;
        ALTER TABLE public.damaged_records ADD COLUMN item_brand TEXT;
        ALTER TABLE public.damaged_records ADD COLUMN item_category TEXT;
        ALTER TABLE public.damaged_records ADD COLUMN lost_value DECIMAL(10, 2) DEFAULT 0;
        -- Intentar renombrar product_name a item_name si existe
        IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='damaged_records' AND column_name='product_name') THEN
            ALTER TABLE public.damaged_records RENAME COLUMN product_name TO item_name;
        END IF;
    END IF;
END $$;

-- DESACTIVAR RLS PARA DESARROLLO
ALTER TABLE public.inventory DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.products DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.sales DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.damaged_records DISABLE ROW LEVEL SECURITY;
