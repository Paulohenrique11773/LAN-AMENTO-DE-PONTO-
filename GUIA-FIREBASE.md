# Guia — Colocar o Controle de Ponto online (Firebase)

Este guia leva o sistema de "cada aparelho isolado" para um **sistema online de verdade**, onde o administrador e todos os colaboradores acessam **os mesmos dados em tempo real**, de qualquer celular ou computador.

Você vai fazer isto **uma única vez**. Leva cerca de 15 minutos. É gratuito.

---

## Visão geral (o que vamos fazer)

1. Criar um projeto gratuito no Firebase (banco de dados da Google).
2. Ativar o banco de dados (Firestore) e o login anônimo.
3. Copiar as chaves de conexão para o arquivo `firebase-config.js`.
4. Colar as regras de segurança.
5. Publicar a pasta do app.

No fim, você terá um endereço (link) que qualquer colaborador abre no celular, faz login e bate o ponto — e você, como administrador, vê tudo num lugar só.

---

## Passo 1 — Criar o projeto no Firebase

1. Acesse **https://console.firebase.google.com** e entre com uma conta Google (pode ser a sua conta pessoal do Gmail).
2. Clique em **“Adicionar projeto” / “Create a project”**.
3. Dê um nome, por exemplo **ponto-cariacica**. Avance.
4. Na etapa do Google Analytics, pode **desativar** (não é necessário). Clique em **Criar projeto** e aguarde.

## Passo 2 — Ativar o banco de dados (Firestore)

1. No menu à esquerda, clique em **Build → Firestore Database**.
2. Clique em **Criar banco de dados / Create database**.
3. Escolha **Iniciar em modo de produção** (production mode). Avance.
4. Em localização, escolha **southamerica-east1 (São Paulo)** (ou deixe a sugerida). Clique em **Ativar / Enable**.

## Passo 3 — Ativar o login anônimo

1. No menu à esquerda, clique em **Build → Authentication**.
2. Clique em **Get started / Começar**.
3. Na aba **Sign-in method / Método de login**, encontre **Anonymous / Anônimo**, clique, **ative (Enable)** e **salve**.

> Isso é o que permite as regras de segurança exigirem que a pessoa esteja "conectada" para ler/gravar dados, sem precisar de e-mail/senha do Google.

## Passo 4 — Colocar as Regras de Segurança

1. Volte em **Firestore Database** e abra a aba **Regras / Rules**.
2. Apague o que estiver lá e cole exatamente isto:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

3. Clique em **Publicar / Publish**.

> O que essas regras fazem: só quem abriu o aplicativo (e portanto está autenticado de forma anônima) consegue ler e gravar. Alguém sem o app não acessa os dados pela internet.
>
> **Aviso honesto de segurança:** com estas regras, qualquer pessoa que tenha o app consegue tecnicamente ler/gravar no banco — a separação entre "administrador" e "colaborador" é feita dentro do aplicativo, não no banco. Para a maioria das equipes internas isso é suficiente para começar. Se depois você quiser uma segurança mais rígida (cada colaborador só enxergando os próprios dados no nível do banco), me avise que eu preparo uma versão com login individual do Firebase e regras mais fechadas.

## Passo 5 — Pegar as chaves de conexão

1. No topo do menu à esquerda, clique na **engrenagem ⚙ → Configurações do projeto / Project settings**.
2. Desça até **Seus aplicativos / Your apps** e clique no ícone **`</>` (Web)**.
3. Dê um apelido (ex: **ponto-web**) e clique em **Registrar app / Register app**. (Não precisa ativar Hosting agora.)
4. Vai aparecer um bloco de código com `const firebaseConfig = { ... }`. Copie os valores de dentro das aspas.

## Passo 6 — Preencher o arquivo `firebase-config.js`

Abra o arquivo **`firebase-config.js`** (que veio junto) em qualquer editor de texto (Bloco de Notas serve) e substitua cada `COLE_AQUI_...` pelo valor correspondente que você copiou. Deve ficar parecido com:

```js
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyD...suachave...",
  authDomain: "ponto-cariacica.firebaseapp.com",
  projectId: "ponto-cariacica",
  storageBucket: "ponto-cariacica.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

Salve o arquivo.

## Passo 7 — Publicar

Junte numa pasta **todos** estes arquivos (eles vieram juntos):

- `index.html`
- `firebase-config.js`  ← o que você acabou de preencher
- `manifest.webmanifest`
- `service-worker.js`
- `icon-192.png`, `icon-512.png`, `icon-180.png`

Publique a pasta inteira (as duas opções são gratuitas e dão HTTPS, necessário para a localização funcionar):

- **Netlify Drop** (mais fácil): acesse **https://app.netlify.com/drop** e arraste a **pasta inteira** para a área indicada. Em segundos você recebe um link público.
- **Firebase Hosting** (já que você tem o projeto): dá para hospedar no próprio Firebase, mas exige instalar uma ferramenta no computador. Se quiser esse caminho, me peça o passo a passo.

Pronto! Abra o link no celular, faça login e teste.

---

## Como usar depois de publicado

- **Administradores:** logins **PAULO** e **ERIQUE**, senha **123** (troque a senha depois, se quiser — me peça).
- **Primeiro acesso:** entre como administrador e, em **Colaboradores**, crie o **login e senha** de cada colaborador (ícone 🔑).
- **Colaboradores:** abrem o mesmo link, instalam na tela inicial (botão **“Instalar aplicativo”** no Android, ou **Compartilhar → Adicionar à Tela de Início** no iPhone) e batem o ponto. A localização é obrigatória.
- Tudo que qualquer um fizer aparece para os outros **automaticamente**, em tempo real.

## Perguntas comuns

- **É realmente grátis?** Sim. O plano gratuito do Firebase (Spark) é bem folgado para uma filial. Você só pagaria se tivesse um volume muito alto de acessos, o que não é o caso.
- **Preciso preencher o `firebase-config.js` em cada celular?** Não. Ele é publicado junto com o site, então todos os aparelhos já pegam a configuração ao abrir o link.
- **Quando você me mandar uma atualização do sistema**, é só substituir o `index.html` e publicar de novo — o seu `firebase-config.js` continua o mesmo.
- **A tela ficou em "Sistema ainda não conectado".** Falta preencher o `firebase-config.js` (Passo 6) ou ele não foi publicado junto. Confira também se o Firestore e o login anônimo estão ativados.
