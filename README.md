# Thalita Nery — Psicologia Online (TCC)

Aplicação web completa de nível de produção projetada para a psicóloga **Thalita Nery**, com direção de arte editorial exclusiva (**Rosé & Branco** no tema claro e **Rosé & Preto** no tema escuro), conformidade ética com as normas do CRP/CFP, SEO técnico, sistema de agendamento com **Plano Mensal (4 sessões)** e **Sessão Avulsa**, notificações automáticas (E-mail + WhatsApp) e **Painel da Psicóloga** protegido.

---

## 1. Stack Recomendada & Justificativa

- **Next.js 15 (App Router) + React 19 + TypeScript**: SSR/SSG nativo para excelente SEO, Core Web Vitals, `sitemap.xml`, `robots.txt`, `next/image` otimizado e rotas de API integradas.
- **Tailwind CSS v4 + CSS Variables**: design system leve e preciso para alternância suave entre **Rosé & Branco** (`light`) e **Rosé & Preto** (`dark`) via `next-themes`.
- **PostgreSQL + Prisma ORM**: integridade relacional, transação atômica contra *double booking* (`@@unique([date, time])`), controle de créditos do plano mensal e logs persistentes de notificação.
  - *Nota de conveniência*: enquanto `USE_PRISMA=false` (padrão local), o app funciona imediatamente usando persistência local atômica em `.data/thalita-nery-db.json` para você testar agendamento e painel antes mesmo de subir o PostgreSQL.
- **Resend**: disparo transacional confiável de e-mails HTML/texto para `psicologathalitanery@gmail.com`.
- **WhatsApp Backend Service (Webhook ou Meta Cloud API)**: envio server-side com retry exponencial e log persistente para `+5511939427028` (Evolution API, Z-API, Make, n8n ou API oficial da Meta).
- **Zod + Scrypt + HMAC-SHA256**: validação estrita no backend e autenticação segura por cookies HTTP-only.

---

## 2. Como Executar Localmente

1. **Instale as dependências** (requer Node.js 20+):
   ```bash
   npm install
   ```
2. **Copie as variáveis de ambiente**:
   ```bash
   cp .env.example .env.local
   ```
3. **Substitua os campos configuráveis** em `.env.local` (e/ou `src/config/site.ts`):
   - `NEXT_PUBLIC_THERAPIST_CRP` — número oficial do CRP
   - `NEXT_PUBLIC_INSTAGRAM_HANDLE` — `@` oficial do Instagram
   - `SESSION_SECRET` — gere com `openssl rand -hex 32`
   - `ADMIN_PASSWORD` — senha segura para o `/painel`
4. **Modo Banco de Dados PostgreSQL (produção)**:
   ```bash
   # Defina USE_PRISMA=true e DATABASE_URL no .env.local
   npx prisma migrate dev --name init
   npm run db:seed
   ```
5. **Inicie o servidor**:
   ```bash
   npm run dev
   ```
   - Site público: `http://localhost:3000`
   - Painel restrito: `http://localhost:3000/painel`
   - Login padrão de desenvolvimento (se não alterar `.env.local`): `psicologathalitanery@gmail.com` / `Thalita@2026`

---

## 3. Substituindo as Fotos em 3D

As imagens atuais em `public/images/thalita-hero.jpg` e `public/images/thalita-sobre.jpg` são ativos editoriais provisórios (sem retratar pessoas). Basta substituí-las pelas fotos profissionais da Thalita mantendo os mesmos nomes ou ajustando `photos` em `src/config/site.ts`.

---

## 4. Configuração de Notificações (E-mail & WhatsApp)

### E-mail automático (`Resend`)
1. Crie uma conta em [resend.com](https://resend.com) e verifique seu domínio.
2. Preencha `RESEND_API_KEY`, `EMAIL_FROM` e `EMAIL_TO_THERAPIST="psicologathalitanery@gmail.com"`.

### WhatsApp automático (`+5511939427028`)
Escolha uma das opções em `.env.local`:
- **`WHATSAPP_PROVIDER="webhook"`**: ideal para Evolution API, Z-API, n8n ou Make. Preencha `WHATSAPP_WEBHOOK_URL` e opcionalmente `WHATSAPP_WEBHOOK_TOKEN`. O backend envia JSON contendo `{ to, message, protocol, appointment }`.
- **`WHATSAPP_PROVIDER="meta_cloud"`**: API oficial Meta WhatsApp Business Cloud. Preencha `WHATSAPP_META_PHONE_NUMBER_ID`, `WHATSAPP_META_ACCESS_TOKEN` e (recomendado fora da janela de 24h) `WHATSAPP_META_TEMPLATE_NAME`.

Em caso de falha de rede ou API, o serviço realiza **até 3 tentativas com backoff exponencial** e grava o resultado em `NotificationLog`. No `/painel` → aba **Logs de Notificação**, é possível reenviar manualmente com 1 clique.

---

## 5. Checklist de Deploy, LGPD/CRP e Testes

### Ética & CRP
- [ ] Atualizar `NEXT_PUBLIC_THERAPIST_CRP` com o número oficial de registro e confirmar e-Psi ativo.
- [ ] Revisar textos da página `/sobre-thalita` com formação acadêmica e especializações reais.
- [ ] Confirmar que os valores referenciais em `src/config/site.ts` refletem os honorários vigentes.
- [ ] Conferir que o **bloco de crise (CVV 188, SAMU 192, CAPS)** permanece visível no rodapé de todas as páginas.
- [ ] Atualizar `NEXT_PUBLIC_INSTAGRAM_HANDLE` com o `@` real.

### LGPD & Segurança
- [ ] Definir `SESSION_SECRET` forte (>= 32 caracteres) e senha única no PostgreSQL (seed).
- [ ] Confirmar HTTPS obrigatório em produção (Vercel / Cloud).
- [ ] Revisar `/politica-de-privacidade` e `/termos` com assessoria jurídica, se desejado.
- [ ] Garantir backup automático do banco PostgreSQL.

### Deploy & SEO
- [ ] Configurar `NEXT_PUBLIC_SITE_URL` com o domínio definitivo.
- [ ] Rodar `npx prisma migrate deploy` e `npm run db:seed` no ambiente de produção.
- [ ] Submeter `https://seudominio.com.br/sitemap.xml` no Google Search Console.
- [ ] Validar Rich Results (`Person`, `MedicalBusiness`, `FAQPage`, `Article`).

### Testes Recomendados
- [ ] `npm run typecheck && npm run build`
- [ ] Testar fluxo completo de agendamento em `/agendar` (Plano Mensal e Avulsa).
- [ ] Testar proteção contra double booking tentando reservar o mesmo horário em duas abas.
- [ ] Testar login, alteração de status, link de videochamada e ajuste dos 4 créditos em `/painel`.
- [ ] Testar alternância de tema claro (**Rosé & Branco**) ↔ escuro (**Rosé & Preto**) em mobile e desktop.
- [ ] Testar `prefers-reduced-motion` nas animações de preloader e foto 3D.
