# Plano de migração da Life DevTech

1. Provisione o projeto Life DevTech na organização Supabase escolhida e confirme seu identificador na integração. Use o projeto certo para todas as etapas seguintes.
2. Consulte o esquema e o histórico de migrations do destino. As migrations criam o schema inicial. Se houver dados reais em uma origem autorizada, faça o inventário e um backup antes de importá-los. Confirme os mapeamentos de clientes, usuários, leads, pedidos e conteúdo pelos identificadores existentes. Resolva conflitos de chaves e valide as contagens antes de trocar o ambiente do site.
3. Aplique os dois arquivos de `migrations/` em ordem cronológica, usando a operação de aplicação de migration da integração e preservando o histórico. A primeira migration cria as tabelas com RLS e revoga os acessos padrão. A segunda concede as permissões explícitas, configura o Auth e cria os buckets.
4. Importe os registros reais disponíveis antes de executar `seed.sql`. Execute o seed com o perfil administrativo da migração. Conflitos de chave preservam os registros existentes. O seed contém seis serviços, seis artigos, seis FAQs, três referências de arquitetura, seis agentes e uma configuração institucional. Depoimentos, usuários, leads, pedidos, pagamentos e indicadores comerciais dependem de suas fontes reais.
5. Configure o provedor de e-mail e senha do Supabase Auth para o painel. Crie ou convide a conta administrativa real no Auth. A migration cria um perfil de papel `viewer` para a conta. Promova o UUID exato com o SQL Editor ou com acesso administrativo ao banco.

   ```sql
   update public.profiles
   set role = 'admin', is_active = true
   where id = '<UUID da conta no Supabase Auth>'::uuid
   returning id, role, is_active;
   ```

6. Valide a integração na URL do novo projeto e com a chave publicável. Confirme login de administrador ativo e bloqueio de perfil comum ou inativo. Exercite o envio de lead sem sessão e confira o registro com a conta administrativa no CRM. Confira também que o visitante não consegue ler leads, pedidos ou auditoria, que um administrador pode salvar conteúdo e que os buckets aceitam apenas os uploads previstos. Os arquivos de imagem institucionais seguem no repositório e o seed mantém suas referências. Importe arquivos adicionais somente a partir da origem real.
7. Na etapa autorizada de publicação, atualize `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` no projeto Vercel correto. A troca exige um novo build. Reative o deploy automático da `main` removendo a exceção em `vercel.json` quando o novo banco estiver validado e a publicação for autorizada. Para restaurar o site em caso de incidente, use o deploy anterior e preserve o banco novo para diagnóstico. Pedidos e solicitações de pagamento ficam disponíveis como estrutura de dados, com o gateway ainda fora da operação.
