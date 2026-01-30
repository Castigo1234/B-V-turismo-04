# Configuração do Supabase (Correção de Tabelas)

🚨 **IMPORTANTE:** As tabelas que você criou usam `UUID` (códigos aleatórios), mas o seu site foi programado para usar IDs de texto (`paraty`, `copacabana`, etc.). Isso gera incompatibilidade e erro ao salvar.

Para corrigir e fazer funcionar agora, rode este script no **SQL Editor** do Supabase. Ele vai ajustar tudo para o formato correto do site:

```sql
-- ⚠️ CUIDADO: Isso limpa as tabelas antigas para criar as corretas
DROP TABLE IF EXISTS public.reservations;
DROP TABLE IF EXISTS public.trips;

-- 1. Cria a Tabela de Viagens (Compatível com IDs de texto do site)
CREATE TABLE public.trips (
  id text PRIMARY KEY, -- 'paraty', 'copacabana', etc.
  title text NOT NULL,
  destination text,
  price text,
  travel_date text,
  image_url text
);

-- 2. Cadastra as suas viagens automaticamente
INSERT INTO public.trips (id, title, price, travel_date, image_url) VALUES
('paraty', 'Paraty, RJ', '299,90', '21 de Fevereiro', '/assets/img/destinos/paraty-01.jpg'),
('copacabana', 'Copacabana, RJ', '180,00', '14 de Março', '/assets/img/destinos/copacabana.jpg'),
('festaUva', 'Festa da Uva & Vinho', '99,90', '07 de Fevereiro', '/assets/img/destinos/festa-uva-oficial.jpg'),
('campos', 'Campos do Jordão - SP', '220,00', 'Junho e Julho', '/assets/img/destinos/campos-do-jordao.jpg');

-- 3. Cria a Tabela de Reservas (Ligada corretamente)
CREATE TABLE public.reservations (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  trip_id text NOT NULL REFERENCES public.trips(id), -- Agora aceita texto!
  
  full_name text NOT NULL,
  cpf text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  address text NOT NULL,
  birth_date date NOT NULL,
  selected_boarding_location text NOT NULL,
  payment_method text CHECK (payment_method IN ('pix', 'credit_card')),
  status text DEFAULT 'pendente', -- Site envia 'pendente'
  created_at timestamptz DEFAULT now()
);

-- Índices para performance
CREATE INDEX idx_reservations_trip_id ON public.reservations(trip_id);
```

### Como executar:
1. Copie todo o código acima.
2. No Supabase, vá em **SQL Editor** > **New Query**.
3. Cole e clique em **Run**.

✅ Depois disso, o erro de incompatibilidade sumirá e as reservas funcionarão!
