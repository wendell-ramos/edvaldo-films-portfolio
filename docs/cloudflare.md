# Publicação da V2 na Cloudflare

Destino: Worker de arquivos estáticos, domínio principal `https://edvaldofilms.com.br`.
Este roteiro não altera o painel. Executar mudanças somente após autorização.

## Controle de publicação

- A referência local de `origin/main` na revisão da V1 é
  `82cfc764e96abb1eac759d6f9e9ddae671f683c3`. Não é o ID do Worker.
  Antes da troca, confirmar o commit remoto e a versão ativa no painel.
  Registrar ambos fora do deploy e, com aprovação, marcar o commit estável
  com uma tag Git anotada. Não mover a tag em publicações futuras.
- Em GitHub > Rulesets, proteger `main` contra exclusão e push forçado.
  Após o primeiro teste bem-sucedido do workflow em um PR, exigir PR e
  o check `validate` antes do merge. Para manutenção individual, não exigir
  aprovação de um segundo usuário sem um revisor disponível.
- No ambiente `github-pages`, permitir somente `codex/redesign-v2`.
  A V1 na main ainda pode ter um workflow antigo: verificar a restrição
  do ambiente antes de enviar qualquer atualização para main.
- O job de validação testa os dois destinos, mas só o build de demonstração
  pode ser enviado ao Pages. Não há publicação da Cloudflare pelo Actions.
  A auditoria semanal e o Dependabot dependem da configuração na branch padrão.
  Revisar PRs de dependências antes do merge, sem atualização automática da produção.
- A integração da Cloudflare pode iniciar antes do fim do Actions em um push.
  Confirmar a branch de produção, desativar deploys de outras branches se
  desnecessários e exigir os checks antes do merge, não apenas após o push.

## Antes da publicação

1. Registrar a versão estável do Worker, as regras de redirecionamento e o DNS atual.
   Conferir se a produção acompanha apenas a branch aprovada e serve `dist/`
   gerado por `npm run build`, sem `PAGES_PREVIEW=true`.
2. Conferir certificados ativos e cobertura dos hosts. Em SSL/TLS > Edge Certificates,
   verificar todos os hosts da zona antes de ativar Always Use HTTPS. Se houver
   outros serviços sem HTTPS, limitar o redirecionamento ao domínio do site.
3. Configurar `www` com DNS sob proxy da Cloudflare e certificado válido.
   Usar uma regra de redirecionamento permanente apenas para o host
   `www.edvaldofilms.com.br`, com destino HTTPS sem www, preservando caminho e consulta.
4. Conferir as regras gerenciadas do WAF e os eventos de segurança e DDoS.
   Avaliar tráfego automatizado antes de impor desafios ou limites. Evitar
   bloqueios gerais que afetem vídeos, requisições Range e prévias de links.

## Validação e reversão

- Validar a V2 em produção antes de desativar o acesso alternativo por
  `workers.dev`. Conferir links existentes e a configuração de deploy para
  que a rota não seja reativada na próxima publicação. Revisar URLs de
  prévia separadamente.
- Confirmar que HTTP e www chegam ao endereço principal sem ciclos e que
  `https://edvaldofilms.com.br/#projeto/orla-de-joao-pessoa` abre o filme.
- Confirmar na resposta HTTPS os sete cabeçalhos de `scripts/security-headers.js`.
  Não duplicar HSTS no painel. A política inicial dura 24 horas e continua
  válida no navegador mesmo após reverter o Worker.
- Verificar cache longo somente em `/assets/` com nomes versionados. Manter
  revalidação para HTML, fotos e vídeos. Não aplicar uma regra global de cache
  que ignore os cabeçalhos. Testar troca de filme e avanço no player.
- Se necessário, restaurar a versão estável do Worker e reverter separadamente
  as regras e os registros DNS alterados. Conferir novamente os dois hosts.
  Em Workers & Pages > Worker > Deployments, escolher a versão registrada e
  usar Rollback. Conferir o site, os vídeos e o orçamento. Corrigir ou reverter
  a alteração no Git via PR antes do próximo deploy automático.

Referências: [HTTPS](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/),
[www](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/),
[workers.dev](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/),
[cabeçalhos](https://developers.cloudflare.com/workers/static-assets/headers/).
