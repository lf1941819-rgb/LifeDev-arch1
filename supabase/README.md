# Supabase da Life DevTech

| Arquivo | Finalidade |
| --- | --- |
| [20261211123610_lifedev_schema.sql](migrations/20261211123610_lifedev_schema.sql) | Entidades, integridade, índices, timestamps e RLS habilitada. |
| [20261211123614_lifedev_access_and_media.sql](migrations/20261211123614_lifedev_access_and_media.sql) | Perfis Auth, permissões, políticas RLS, auditoria e buckets. |
| [seed.sql](seed.sql) | Conteúdo institucional existente com inserção idempotente. |
| [SCHEMA.md](SCHEMA.md) | Entidades, relacionamentos e matriz de permissões. |
| [MIGRATION_PLAN.md](MIGRATION_PLAN.md) | Sequência de provisionamento e validação. |

## Ambiente Vite

1. Copie o [.env.example](../.env.example) para `.env.local`.
2. Preencha `VITE_SUPABASE_URL` com a URL do projeto e `VITE_SUPABASE_ANON_KEY` com a chave publicável `sb_publishable_…`. A chave JWT legada com papel `anon` continua compatível.
3. Execute `npm ci` e `npm run dev`.

O Vite inclui as variáveis públicas no bundle. A configuração de build valida o tipo da chave e recusa valores privilegiados. Use as chaves administrativas somente no ambiente privado da operação autorizada.

## Desenvolvimento local

Com a CLI Supabase e Docker disponíveis, execute `supabase init` se ainda não houver configuração local, depois `supabase start`. Na instância local, `supabase db reset --local` recria o banco de desenvolvimento, aplica as migrations e roda o seed. Para um banco compartilhado, siga o plano de migração e use o histórico do projeto de destino.

O teste de banco desta etapa usou PostgreSQL local em PGlite com as interfaces `auth.users`, `auth.uid()`, `auth.jwt()` e Storage representadas em um banco descartável. O teste completo de login, PostgREST e upload no Supabase hospedado fica para o provisionamento.
