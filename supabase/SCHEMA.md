# Schema Supabase da Life DevTech

O schema acompanha o cliente React/Vite e os fluxos administrativos da `main`. As tabelas de aplicação usam UUID, exceto a configuração institucional de linha única. As tabelas operacionais e editoriais registram criação e atualização, e as atualizações têm data atribuída pelo banco.

| Tabela | Dados e relacionamentos |
| --- | --- |
| `profiles` | Mesmo UUID de `auth.users`, com papel e estado de ativação. A exclusão do usuário remove o perfil. Novas contas recebem `viewer`. O e-mail permanece no Auth. |
| `contact_leads` | Nome, empresa, e-mail, WhatsApp, interesse, mensagem e origem. O CRM usa os estados `new`, `contacted`, `closed` e `archived`. Índices suportam os leads recentes e a contagem por estado. |
| `orders` | Pedido comercial com total decimal, moeda, itens e estado. Pode se referir a um lead e a um usuário Auth. A remoção de um deles desvincula o pedido e preserva o registro. |
| `payment_requests` | Solicitação de pagamento ou tentativa de checkout, com os campos do contrato `PaymentRequest`. Pode ser vinculada a um pedido. O par provedor e referência externa evita duplicação quando ambos existem. |
| `services` | Catálogo por código e slug únicos, descrições, entregas, arquitetura, categoria, faixa de preço textual e publicação. |
| `testimonials` | Citação, autoria atribuída, cargo e organização opcionais, com fluxo de publicação. |
| `content_posts` | Conteúdo editorial por slug, com resumo, categoria, autoria, imagem e data de publicação. Rascunhos e publicações futuras têm acesso restrito. |
| `faqs` | Pergunta e resposta por slug, com ordem e estado editorial. |
| `portfolio_items` | Case ou referência de arquitetura. Pode ter capa, galeria, categoria e link. As referências institucionais ficam fora da contagem de projetos e têm atribuição de cliente vazia. |
| `ai_agents` | Dossiês institucionais por código e slug, com atribuições, aplicações, sistemas associados e referências aos retratos existentes no repositório. |
| `site_settings` | Configuração institucional de linha única (`id = true`). Guarda textos e contatos destinados ao site público. |
| `audit_logs` | Eventos gerados pelo banco com tabela, ID do registro, ação, usuário Auth quando disponível e data. Os IDs históricos permanecem após a exclusão do registro original. |
| `storage.buckets` e `storage.objects` | Metadados nativos do Supabase Storage. Buckets `portfolio`, `posts` e `brand` para imagens públicas. O limite por arquivo é 10 MiB e os tipos são JPEG, PNG, WebP, AVIF e GIF. |

## Matriz de acesso

| Área | Visitante | Usuário autenticado | Administrador ativo |
| --- | --- | --- | --- |
| Perfis | Sem acesso | Leitura do próprio perfil | Leitura e atualização de papel e estado |
| Leads | Envio dos campos do formulário com validação e estado inicial do banco | Mesmo envio público | Leitura, atualização de estado e exclusão |
| Pedidos | Sem acesso | Sem acesso | Leitura, inserção, atualização e exclusão |
| Solicitações de pagamento | Sem acesso | Sem acesso | Somente leitura |
| Conteúdo editorial | Leitura de publicados | Leitura de publicados | Edição, leitura de rascunhos e publicação |
| Configurações | Leitura institucional | Leitura institucional | Inserção e atualização da linha única |
| Auditoria | Sem acesso | Sem acesso | Somente leitura |
| Imagens públicas | Download por URL conhecida | Download por URL conhecida | Listagem, upload, atualização e remoção nos três buckets |

A autorização administrativa consulta o papel atual no banco pela identidade Supabase Auth. A função de autorização fica em um schema privado, sem confiar em metadados editáveis pelo usuário. Sessões do tipo anônimo do Supabase Auth ficam sem permissão administrativa.

As permissões de inserção de leads limitam as colunas aceitas. O banco atribui ID, datas e estado. O visitante recebe a confirmação da inserção sem acesso ao registro gravado. Alterações operacionais e editoriais passam pelos gatilhos de auditoria, que registram identificadores e ações sem copiar nomes, e-mails, telefones, mensagens ou valores de gateway. A escrita de solicitações de pagamento é reservada a servidores autorizados.

## Origem dos dados e das imagens

O seed carrega o conteúdo institucional de `src/constants.ts` e `src/data/agents.ts`. Chaves estáveis preservam registros e edições existentes ao executar novamente o seed. As datas de blog conservaram o dia editorial em São Paulo. Capas de blog e portfólio guardam a chave em `BRAND_ASSETS`, resolvida pelo Vite. As referências de retratos apontam para os arquivos existentes em `src/assets/images/`.

O painel usa o banco para o blog administrativo e os fluxos operacionais. As páginas públicas de catálogo, blog, referências de arquitetura e agentes continuam servindo as fontes locais já aprovadas. As páginas institucionais, o simulador visual e os layouts ficam no código do site.
