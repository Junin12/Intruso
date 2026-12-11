# Atualizar o Intruso na Play Store (versão 5 · 1.2.1)

**Versão 1.2.1 (dez/2026), depois da recusa de 08/12 ("Target Age Groups and Audience: Inaccurate Target Audience"):**
o Google achou que o app parecia feito para crianças (bichinhos fofos, "ótimo com criança", "para todas as idades") com o público-alvo declarado 13+.
Mudou: 20 personagens adultos (convidados da festa) no lugar dos bichinhos, textos do jogo e da ficha sem apelo infantil, capturas novas,
política de privacidade dizendo que o jogo não é direcionado a crianças e o link de convite só em wiapps.com.br (o www redireciona e quebrava a verificação).
Nome da versão no Play Console: `5 (1.2.1)`. No `assinar.ps1`, troque para `1.2.1` / `v5`.

### Antes de reenviar (Play Console)
1. **Política › Conteúdo do app › Público-alvo e conteúdo:** faixas **13–15, 16–17 e 18+** (nenhuma abaixo de 13). Se perguntar se o app pode atrair crianças, responda **Não**.
2. **Presença na loja › Página principal da loja:** troque as 6 capturas pelas novas de `play-store/capturas/` e cole as descrições novas de `TEXTOS-DA-LOJA.md` (PT, e também EN e ES nas traduções).
3. **Política de privacidade:** suba o `site-wiapps/intruso/privacidade.html` novo para o cPanel.
4. Envie o `.aab` 1.2.1 (v5) para produção no lugar da 1.2.0 e mande para revisão. Se perguntar o que mudou, diga que o público-alvo é 13+ e que os elementos que podiam atrair crianças foram retirados da ficha e do app.

---

Histórico: versão 4 · 1.2.0 (recusada)

**Versão 1.2.0 (dez/2026):** telas novas (anfitrião pula a vez, encerra a votação e tira jogador; sala de espera mais curta).
Os botões novos chamam ações novas do servidor, então o servidor (`vila-sossego`) tem que estar atualizado **antes** do app chegar às pessoas.
Antes de gerar o `.aab`, confira: `npm run conferir-app` (ou `node android/copiar-jogo.mjs --conferir`) tem que dizer "App em dia com o jogo".
Nome da versão no Play Console: `4 (1.2.0)`. Notas: bloco "O que há de novo (versão 1.2.0)" de `TEXTOS-DA-LOJA.md`.
Atualize a cópia `C:\dev\intruso-android` com o projeto deste repositório (pasta `android/`) antes do passo 2. A página de convite (seção 1, passo 2) não mudou.

Faça nesta ordem: primeiro o servidor e o site, depois o app.
Se o app chegar às pessoas antes do servidor estar atualizado, as salas não abrem. O modo 1 celular funciona mesmo assim.

## 1. Servidor e página de convite (antes de enviar o app)
1. **Servidor:** fazer push do `vila-sossego` (libera o CORS para o app). O Render publica sozinho em uns 3 minutos.
   Para conferir, abra https://vila-sossego.onrender.com/intruso/privacidade.html: tem que aparecer "Política de Privacidade do Intruso".
2. **Página de convite:** envie para o cPanel o conteúdo de `site-wiapps/intruso/` (`index.html`, `privacidade.html`, `icone.png`, `.htaccess`)
   para `public_html/intruso/`, substituindo o que está lá.
   Para conferir, https://wiapps.com.br/intruso/?sala=ABCD tem que mostrar "Intruso", o código e os botões.

## 2. Gerar o arquivo .aab assinado
O Google só aceita a versão nova assinada com a **mesma chave de upload** da versão 1 (um arquivo `.jks` ou `.keystore` com senha).
Essa chave não está neste computador. Procure onde você gerou a versão 1 (Android Studio, pen drive, Google Drive).

**Com a chave em mãos (Android Studio):**
1. Abra o Android Studio › File › Open › `C:\dev\intruso-android` (cópia sem acento no caminho, já com a versão nova).
2. Build › Generate Signed App Bundle or APK › **Android App Bundle** › Next.
3. Key store path: escolha o `.jks` da versão 1, digite as senhas e o alias › Next › **release** › Create.
4. O arquivo sai em `C:\dev\intruso-android\app\release\app-release.aab`. Confira que é `versionCode 4` (já está no projeto).

**Perdeu a chave?** Play Console › Intruso › Testar e lançar › Configuração › **Integridade do app** › Assinatura do app ›
"Solicitar redefinição da chave de upload". Crie uma chave nova no Android Studio (passo 2, "Create new…"), exporte o certificado `.pem`
como o Console pede e envie. O Google aprova em cerca de 2 dias. Depois disso, gere o `.aab` com a chave nova.
O app das pessoas continua funcionando: quem assina o app final é o Google (Play App Signing), não a chave de upload.

## 3. Enviar no Play Console
1. https://play.google.com/console › **Intruso: jogo de festa**.
2. Menu **Testar e lançar** › **Teste interno** (recomendado primeiro) › **Criar nova versão**.
3. Em "App bundles", arraste o `app-release.aab`.
4. **Nome da versão:** `4 (1.2.0)`. **Notas da versão:** copie o bloco "O que há de novo" de `TEXTOS-DA-LOJA.md`.
5. **Próxima** › **Salvar e publicar**. Instale pelo link do teste interno e faça a lista do passo 4.
6. Deu tudo certo? Na mesma versão, clique em **Promover versão › Produção** (ou crie a versão em Produção e envie o mesmo `.aab`)
   › Próxima › **Enviar para revisão**. A revisão leva de algumas horas a ~3 dias.

## 4. Testar no celular (teste interno)
- [ ] O app abre na hora, sem tela azul esperando.
- [ ] Modo avião ligado: "Jogar em 1 celular só" funciona do começo ao fim.
- [ ] Criar sala e entrar de outro celular pelo código. Na primeira vez do dia pode demorar até 1 minuto (o servidor estava dormindo).
- [ ] "Convidar" manda `https://wiapps.com.br/intruso/?sala=…`; tocar no link em outro Android com o app abre a sala no app
      (ou mostra a página com "Abrir no app").
- [ ] "Trocar personagem" › "Usar minha foto" abre a galeria.
- [ ] Botão voltar do Android fecha o perfil ou o QR antes de sair do jogo.
- [ ] Perfil › "Apoie o jogo" mostra os preços (só aparecem em app instalado pela Play Store).
- [ ] Não aparece nada da "Vila Sossego" em nenhuma tela.

## 5. Ficha da loja (pode fazer junto)
- **Crescer › Presença na loja › Página principal:** troque a descrição completa pela nova (`TEXTOS-DA-LOJA.md`).
- **Política › Conteúdo do app › Política de privacidade:** `https://wiapps.com.br/intruso/privacidade.html`.
- Segurança dos dados: nada mudou (anúncios AdMob, compras, nome do jogador). Pode manter como está.

## 5b. Ligar as compras (nunca funcionaram por isto)
A conta WiApps **não tem conta de comerciante**, então o Play não deixa criar produtos e o app não tinha nada para vender.
1. Play Console › Configurações (ícone de engrenagem, na conta) › **Perfil de pagamentos** › criar. São os dados da empresa e do banco para receber.
   O Google confere a identidade, o que pode levar alguns dias.
2. Depois: app Intruso › **Monetizar com o Google Play › Produtos › Produtos únicos** › Criar produto. Crie os 4, com estes IDs exatos:

| ID do produto | Nome | Preço sugerido | Observação |
|---|---|---|---|
| `remove_ads` | Remover anúncios | R$ 9,90 | |
| `avatar_pack` | Pacote de personagens | R$ 6,90 | |
| `passe_noite` | Passe da Noite (24h) | R$ 4,90 | o app consome sozinho, dá para comprar de novo |
| `vila_completa` | (opcional: o app não mostra) | — | pode não criar |

   Em cada um, deixe a opção de compra padrão ("Comprar", compatível com versões anteriores) e clique em **Ativar**.
3. Configurar › **Teste de licença**: ponha seu e-mail. Assim você compra de teste sem ser cobrado.
4. Não precisa de app novo: assim que os produtos estiverem ativos, o preço aparece no perfil e na sala (versão 1.1.0).
   Na versão 1.0.0, os botões aparecem, mas tocar não faz nada até os produtos existirem.

## 6. Convite abrindo direto no app (App Links) — opcional, depois
Sem isto, o convite abre a página do wiapps com o botão "Abrir no app". Com isto, o Android abre o app direto.
1. Play Console › Integridade do app › Assinatura do app › copie o **SHA-256** do "Certificado da chave de assinatura do app".
2. Cole no lugar de `COLE_AQUI…` em `site-wiapps/.well-known/assetlinks.json`.
3. Envie esse arquivo para `public_html/.well-known/assetlinks.json` no cPanel.
   Para conferir: https://wiapps.com.br/.well-known/assetlinks.json abre o texto.

## 7. Anúncios fora do Brasil — opcional
AdMob › **Privacidade e mensagens** › GDPR › criar mensagem para o app Intruso e publicar.
O app 1.1.0 já mostra essa mensagem sozinho para quem está na Europa/Reino Unido. Se o app só está no Brasil, não precisa.

## Próximas atualizações
1. Mudou o jogo em `vila-sossego/public/intruso`? Rode `node android/copiar-jogo.mjs` (ou `--conferir` para só checar), aumente `versionCode` e `versionName`
   em `android/app/build.gradle.kts` e gere um `.aab` novo (passo 2).
2. Mudou só o servidor (regras, salas)? Não precisa de app novo: o push do `vila-sossego` basta.
