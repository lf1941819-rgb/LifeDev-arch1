# Painel administrativo Life DevTech

O [guia Supabase](supabase/README.md) descreve as migrations, as permissões e o provisionamento do banco.

Abra [o Portal Administrativo](https://www.lifedevtech.com.br/admin/login) pelo rodapé do site. A rota `/admin` encaminha usuários sem sessão ao mesmo formulário.

Use o e-mail e a senha da sua conta no Supabase Auth. O acesso exige que o identificador do usuário em **Authentication → Users** corresponda ao campo `profiles.id`, com `role = 'admin'` e `is_active = true`. Para recuperar o acesso, solicite a redefinição de senha pelo projeto Supabase de produção ao responsável pela conta.

O frontend usa `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` no ambiente de produção da Vercel. A chave deve ser publicável ou do tipo `anon`. Mantenha as chaves privilegiadas no servidor. As políticas de Row Level Security do Supabase precisam proteger perfis, leads e as operações administrativas. A proteção de rotas no navegador controla o acesso à interface.

O painel consulta `contact_leads`, `portfolio_items`, `content_posts` e `site_settings` na base existente. O cabeçalho usa o e-mail da sessão e o dashboard exibe contagens do banco. Os módulos de pedidos, páginas e auditoria exibem indisponibilidade enquanto estiverem sem fonte conectada.
