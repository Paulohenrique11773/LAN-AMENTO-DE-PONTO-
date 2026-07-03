# Guia — Transformar o Controle de Ponto em app Android

Existem **duas formas**. Comece pela A (mais simples e grátis). A B é para quando você quiser um APK "de verdade" ou colocar na Play Store.

> **Pré-requisito das duas formas:** o sistema já precisa estar **publicado online** (com o Firebase configurado e o site no ar, com endereço `https://...`). Se ainda não publicou, faça primeiro o `GUIA-FIREBASE.md`. Sem um link online, não dá para gerar o app.

---

## Forma A — Instalar direto no celular (recomendado para começar)

Não precisa de APK, nem de Play Store, nem de programação. O sistema já é um "PWA": ao abrir o link no Chrome do Android, ele pode ser instalado na tela inicial e passa a funcionar como um aplicativo (abre em tela cheia, com ícone próprio).

**No celular do colaborador (Android/Chrome):**

1. Abra o link do sistema no **Google Chrome**.
2. Vai aparecer o botão **“📲 Instalar aplicativo no celular”** na tela de login. Toque nele.
   - (Se não aparecer, toque nos **três pontinhos ⋮** no canto do Chrome → **“Instalar aplicativo”** ou **“Adicionar à tela inicial”**.)
3. Confirme. O ícone do Ponto aparece na tela inicial, como qualquer outro app.

Pronto. É a forma mais rápida, custa zero e atende a maioria dos casos. A desvantagem é que não é um arquivo APK para distribuir nem fica na Play Store.

---

## Forma B — Gerar um APK de verdade (com o PWABuilder)

Serve se você quiser **enviar um arquivo APK** para os celulares (instalar "na mão") ou **publicar na Google Play Store**. Usaremos o **PWABuilder**, uma ferramenta gratuita da Microsoft que gera o app a partir do seu link — sem você precisar instalar Android Studio nem programar.

### Passo 1 — Ter o link publicado
Tenha em mãos o endereço do seu sistema já no ar, por exemplo `https://ponto-cariacica.netlify.app`.

### Passo 2 — Gerar o pacote
1. Acesse **https://www.pwabuilder.com**.
2. Cole o seu link no campo indicado e clique em **Start / Analisar**.
3. Ele vai analisar o app (o ícone e o manifesto já estão prontos). Clique em **Package for stores / Empacotar**.
4. Escolha **Android**.
5. Em opções, deixe o padrão. Anote/guarde os campos:
   - **Package ID** (algo como `app.netlify.pontocariacica`) — guarde, é a identidade do app.
   - Ele vai gerar uma **chave de assinatura (signing key)** — **guarde o arquivo e a senha** que ele mostrar. Sem isso você não consegue atualizar o app depois.
6. Clique em **Download**. Você recebe um `.zip` com:
   - um arquivo **`.apk`** (para instalar direto no celular / testar),
   - um arquivo **`.aab`** (para enviar à Play Store),
   - e um arquivo **`assetlinks.json`** com instruções.

### Passo 3 — Verificação de domínio (para abrir sem a barra do navegador)
Para o app abrir em tela cheia (sem a barrinha de endereço do Chrome), o Android precisa confirmar que o app e o site são seus:

1. Dentro do zip do PWABuilder tem um arquivo **`assetlinks.json`**.
2. Coloque esse arquivo publicado no seu site, dentro de uma pasta chamada **`.well-known`**, de modo que ele fique acessível em:
   `https://SEU-ENDEREÇO/.well-known/assetlinks.json`
   - No Netlify: crie uma pasta `.well-known` ao lado do `index.html`, coloque o `assetlinks.json` dentro e publique de novo.
3. (Se pular esse passo, o app funciona mesmo assim, mas pode aparecer a barra de endereço do Chrome no topo.)

### Passo 4a — Instalar o APK direto nos celulares (sem Play Store)
1. Envie o arquivo **`.apk`** para o celular (WhatsApp, e-mail, cabo, etc.).
2. No celular, toque no arquivo para instalar. O Android vai pedir para permitir **“instalar de fontes desconhecidas”** — autorize para o app que está instalando.
3. Pronto, o app fica instalado. É a forma mais rápida de distribuir internamente para a equipe.

### Passo 4b — Publicar na Google Play Store (opcional)
Se quiser que apareça na Play Store para baixar como qualquer app:
1. É preciso uma **conta de desenvolvedor Google Play** — ela tem um **custo único de US$ 25** (pago uma vez, para sempre). **Não consigo criar essa conta por você**, mas o processo é simples no site `play.google.com/console`.
2. No Play Console, crie um app novo e **envie o arquivo `.aab`** que o PWABuilder gerou.
3. Preencha as fichas exigidas (nome, descrição, política de privacidade, capturas de tela) e envie para revisão. A Google costuma levar de algumas horas a alguns dias para aprovar.

---

## Qual escolher?

- **Só quer que a equipe use como app, rápido e grátis:** Forma A (instalar direto) — ou Forma B, Passo 4a (mandar o APK). Nenhuma das duas tem custo.
- **Quer presença oficial na Play Store:** Forma B completa, incluindo a conta de desenvolvedor (US$ 25 uma vez).

## Observações honestas
- Eu **não consigo gerar o APK a partir daqui** nem criar contas (Google Play): a geração é feita por você no PWABuilder (que é gratuito e não exige programação), e a conta da Play Store, se for o caso, é criada por você. Mas deixei o app 100% pronto para ser empacotado (ícone, manifesto e configurações corretos).
- Qualquer atualização futura do sistema: você atualiza o site publicado e **o app pega a nova versão sozinho** (porque ele carrega o seu site online). Só é preciso gerar um APK novo se você mudar o ícone/nome ou for subir uma nova versão para a Play Store.
- iPhone (iOS) não usa APK: lá a instalação é a Forma A (Compartilhar → Adicionar à Tela de Início).
