# BV Turismo - Sistema de Reservas

## 🚌 Sobre o Projeto

Site de agência de turismo com sistema integrado de reservas e seleção de assentos.

## ✅ Funcionalidades Implementadas

- **Landing Page** com design moderno e responsivo
- **Catálogo de Viagens** com detalhes e preços
- **Modal de Reserva** com formulário completo
- **Seletor Visual de Assentos** (assentos 1-8 reservados para equipe)
- **Integração com Supabase** para persistência de dados
- **Validação de Formulário** (CPF, Email, Telefone)

## 🛠️ Tecnologias

- Next.js 16+
- TypeScript
- TailwindCSS
- Supabase
- React Hook Form
- Zod

## 🚀 Como Executar

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente
# Copie .env.local.example para .env.local e preencha as credenciais

# Executar em desenvolvimento
npm run dev

# Abrir http://localhost:3000
```

## ⚙️ Configuração do Supabase

Consulte os arquivos na pasta do projeto:
- `SUPABASE_SETUP.md` - Configuração inicial
- `DB_UPDATE_SEATS.md` - SQL para colunas de assentos
- `SUPABASE_RLS_FIX.md` - Políticas de segurança

## ⚠️ Pendências / TODO

- [ ] Revisar validação de CPF duplicado por viagem
- [ ] Implementar sistema de confirmação por email
- [ ] Criar dashboard administrativo
- [ ] Adicionar opção de cancelamento de reserva
- [ ] Implementar sistema de pagamento

## 📁 Estrutura de Pastas

```
├── app/
│   ├── viagens/[id]/actions.ts   # Server Action de reservas
│   └── page.tsx                  # Página principal
├── components/
│   ├── BusSeatSelector.tsx       # Seletor de assentos
│   ├── BookingForm.tsx           # Formulário de reserva
│   └── TravelModal.tsx           # Modal de viagem
├── data/
│   └── travels.ts                # Dados das viagens
└── lib/
    ├── supabase.ts               # Cliente Supabase
    └── getOccupiedSeats.ts       # Busca assentos ocupados
```

## 📝 Licença

Projeto privado - BV Turismo © 2026
