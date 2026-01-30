# Diagnóstico - Verificação da Tabela Reservations

Execute este SQL no Supabase para verificar a estrutura da tabela:

```sql
-- Ver estrutura completa da tabela
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'reservations'
ORDER BY ordinal_position;

-- Ver dados existentes (se houver)
SELECT * FROM public.reservations LIMIT 5;
```

---

## Se a coluna `payment_status` NÃO existir:

Execute este SQL para adicionar:

```sql
-- Adicionar coluna payment_status
ALTER TABLE public.reservations 
ADD COLUMN IF NOT EXISTS payment_status TEXT DEFAULT 'pendente';

-- Se já existe coluna 'status', renomear para payment_status
-- ALTER TABLE public.reservations RENAME COLUMN status TO payment_status;
```

---

## Se `bus_seat_number` não existir:

```sql
ALTER TABLE public.reservations 
ADD COLUMN IF NOT EXISTS bus_seat_number INTEGER;

ALTER TABLE public.reservations 
ADD CONSTRAINT check_seat_number CHECK (bus_seat_number >= 9 OR bus_seat_number IS NULL);
```

---

**Depois de executar, me envie um print da estrutura da tabela!**
