# Site da clínica odontológica

Site estático (HTML + CSS + JS puro), mobile-first, sem banco de dados, sem login e sem bibliotecas externas.

## Estrutura
```
index.html                   página única com âncoras
politica-de-privacidade.html modelo LGPD (revisar com advogado)
404.html                     página de erro
css/style.css                estilos (mobile-first, cores da marca em :root)
js/main.js                   menu, ano do rodapé, destaque do menu (sem JS inline)
img/                         ícones SVG; coloque aqui as fotos em WebP
fonts/                       fontes locais (opcional)
_headers                     cabeçalhos de segurança (Netlify / Cloudflare Pages)
robots.txt, sitemap.xml, .well-known/security.txt
```

## O que preencher
1. **Textos entre aspas**, ex.: "Nome da clínica", "Número do CRO", "Cidade". Procure por `"` + nome.
2. **`logo aqui`**: troque o `<span class="logo__placeholder">` por `<img src="img/logo.webp" ...>` (topo e rodapé).
3. **Espaços para fotos** (`foto-placeholder`): troque por `<img ... loading="lazy">` em WebP (há exemplo comentado no HTML).
4. **Marcadores técnicos** (use “localizar e substituir em todos os arquivos”):

| Marcador | Trocar por | Exemplo |
|---|---|---|
| `NUMERO_TELEFONE` | DDD + número, só dígitos | `3432100000` |
| `EMAIL_DA_CLINICA` / `EMAIL_DO_ENCARREGADO` | e-mails | `contato@clinica.com.br` |
| `CODIGO_DO_MAPA` | valor `pb=` do código de incorporação do Google Maps | |
| `ENDERECO_CODIFICADO` | endereço codificado para URL | `Rua%20Exemplo%20123%20Uberlandia` |
| `DOMINIO` | domínio final | `www.clinica.com.br` |

Também atualize os horários no JSON-LD (`<script type="application/ld+json">` no `index.html`).

## WhatsApp
Os links do site apontam para `/agendar` (com mensagem pronta) e `/whatsapp`. O número fica **só** no arquivo `_redirects`, nunca no HTML. Para trocar o número, edite apenas o `_redirects`. Esses links só funcionam com o site publicado; abrindo o `index.html` direto do computador, eles não abrem (use o `site-completo.html` para testar).

## Publicação (Netlify ou Cloudflare Pages)
1. Repositório **privado** no GitHub → conectar na Netlify/Cloudflare Pages (deploy automático a cada `git push`).
2. Sem etapa de build: a pasta publicada é a raiz.
3. Ative HTTPS e o redirecionamento HTTP→HTTPS. O `_headers` já envia HSTS, CSP etc.
4. Domínio .com.br no Registro.br **em nome da clínica**, com 2FA e DNSSEC.
5. E-mail do domínio com SPF, DKIM e DMARC.

## Regras de segurança do projeto
- **Nada de JS ou CSS inline** (`onclick=`, `style=`, `<script>` com código): a CSP bloqueia. Use `js/main.js` e `css/style.css`.
- Sem plugins, widgets ou CDNs. Se for inevitável, use SRI (`integrity` + `crossorigin`) e libere o domínio na CSP.
- Sem formulários que peçam dados de saúde. O agendamento é pelo WhatsApp.
- Analytics só com consentimento, ou com uma ferramenta sem cookies (Plausible/Umami). Se usar, inclua o domínio dela em `script-src`/`connect-src`.
- Nunca suba senhas ou tokens (o `.gitignore` já bloqueia `.env`).

## Ética (CFO)
Confira o Código de Ética Odontológica e as resoluções vigentes do CFO sobre publicidade: nome e CRO do responsável técnico visíveis (já estão no rodapé e na equipe), sem promessas de resultado, sem preços promocionais e sem "antes e depois" fora das regras.

## Checklist antes de entregar
- [ ] securityheaders.com → A/A+  · [ ] Mozilla Observatory → A  · [ ] SSL Labs → A
- [ ] PageSpeed Insights (celular) 90+  · [ ] Lighthouse 90+ em todas as categorias
- [ ] Botão do WhatsApp abre a conversa com a mensagem pronta (Android e iPhone)
- [ ] Mapa no endereço exato  · [ ] CRO do responsável técnico visível
- [ ] UptimeRobot configurado  · [ ] Renovação automática do domínio
