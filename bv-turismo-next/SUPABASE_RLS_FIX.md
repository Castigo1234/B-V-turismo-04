# Configuração de Políticas RLS - Supabase

## Problema Identificado

Os erros `401` e `Erro ao buscar assentos ocupados: {}` acontecem porque a tabela `reservations` está com **Row Level Security (RLS)** ativado, mas sem políticas que permitam acesso público.

---

## Solução: Criar Políticas RLS

Execute este SQL no **SQL Editor** do Supabase:

```sql
-- 1. Permitir que qualquer pessoa LEIA as reservas (para ver assentos ocupados)
CREATE POLICY "Permitir leitura pública de reservas"
ON public.reservations
FOR SELECT
TO anon, authenticated
USING (true);

-- 2. Permitir que qualquer pessoa CRIE uma reserva
CREATE POLICY "Permitir criação de reservas"
ON public.reservations
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- 3. (OPCIONAL) Se você quiser desabilitar RLS completamente para testes
-- ALTER TABLE public.reservations DISABLE ROW LEVEL SECURITY;
```

---

## Alternativa Rápida (Apenas para Teste)

Se quiser **desabilitar** RLS temporariamente para testar:

```sql
ALTER TABLE public.reservations DISABLE ROW LEVEL SECURITY;
```

⚠️ **Atenção**: Em produção, você deve ter políticas RLS adequadas!

---

## Depois de rodar o SQL

1. Recarregue a página do site
2. Abra o Console (F12)
3. Tente fazer uma reserva
4. Os logs devem mostrar os assentos corretamente agora

---

## Como Verificar se Funcionou

No Console, você deve ver:
```
[getOccupiedSeats] Trip copacabana: [...]
[getOccupiedSeats] Assentos ocupados: [9, 10, 15]
```

✅ Os assentos ocupados ficarão **cinza e bloqueados**!
