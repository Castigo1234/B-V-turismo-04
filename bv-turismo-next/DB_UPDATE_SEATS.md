# Atualização do Banco de Dados - Sistema de Assentos

## O que mudou?

Adicionamos um **seletor visual de assentos** ao sistema de reservas. Agora é necessário atualizar a tabela `reservations` no Supabase para armazenar o número do assento escolhido.

---

## SQL para Executar no Supabase

Copie e execute este código no **SQL Editor** do Supabase:

```sql
-- Adicionar coluna bus_seat_number na tabela reservations
ALTER TABLE public.reservations 
ADD COLUMN IF NOT EXISTS bus_seat_number INTEGER;

-- Adicionar constraint para garantir que assentos comecem do 9
ALTER TABLE public.reservations 
ADD CONSTRAINT check_seat_number CHECK (bus_seat_number >= 9);

-- Criar índice para melhorar performance em consultas de disponibilidade
CREATE INDEX IF NOT EXISTS idx_reservations_trip_seat 
ON public.reservations(trip_id, bus_seat_number);
```

---

## Passos

1. Acesse o [Supabase Dashboard](https://supabase.com/dashboard)
2. Selecione seu projeto
3. Vá em **SQL Editor** → **New Query**
4. Cole o código acima
5. Clique em **Run** (▶️)

✅ **Pronto!** O sistema de seleção de assentos estará totalmente funcional.

---

## Como funciona

1. **Assentos 1-8**: Reservados para a equipe (não aparecem para clientes)
2. **Assentos 9+**: Disponíveis para seleção
3. **Capacidades**:
   - Paraty: 46 assentos
   - Copacabana: 46 assentos
   - Festa da Uva: 30 assentos
   - Campos do Jordão: 30 assentos
4. **Bloqueio automático**: Assentos já reservados ficam cinza e bloqueados
5. **Validação dupla**: Frontend e backend verificam disponibilidade
