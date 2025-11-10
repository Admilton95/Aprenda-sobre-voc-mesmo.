# MOTIV8 - Configuração do Firebase

Para que este aplicativo funcione corretamente com o novo sistema de autenticação e banco de dados na nuvem, você precisa configurá-lo com um projeto do Firebase. Siga os passos abaixo.

## Passo 1: Criar um Projeto no Firebase

1.  Vá para o [Console do Firebase](https://console.firebase.google.com/).
2.  Clique em **"Adicionar projeto"** e siga as instruções para criar um novo projeto. É gratuito.

## Passo 2: Adicionar um Aplicativo Web ao Projeto

1.  No painel do seu novo projeto, clique no ícone da web `</>` para adicionar um aplicativo da web.
2.  Dê um apelido ao seu aplicativo (ex: "MOTIV8 Web App") e clique em **"Registrar aplicativo"**.
3.  O Firebase fornecerá um objeto de configuração `firebaseConfig`. **Copie este objeto**. Você precisará dele no próximo passo.

## Passo 3: Configurar as Credenciais no Código

1.  No código do projeto, encontre o arquivo `src/firebase.ts`.
2.  Você verá um objeto `firebaseConfig` com valores de placeholder. **Substitua esses valores** pelos que você copiou do Firebase no passo anterior.

```javascript
// Em src/firebase.ts

const firebaseConfig = {
  apiKey: "SUA_API_KEY", // Cole aqui
  authDomain: "SEU_AUTH_DOMAIN", // Cole aqui
  projectId: "SEU_PROJECT_ID", // Cole aqui
  storageBucket: "SEU_STORAGE_BUCKET", // Cole aqui
  messagingSenderId: "SEU_MESSAGING_SENDER_ID", // Cole aqui
  appId: "SEU_APP_ID" // Cole aqui
};
```

## Passo 4: Habilitar o Firestore

1.  No menu esquerdo do Console do Firebase, vá para **Build > Firestore Database**.
2.  Clique em **"Criar banco de dados"**.
3.  Escolha iniciar no **"Modo de produção"** e clique em "Avançar".
4.  Escolha uma localização para o seu banco de dados (geralmente a mais próxima de você) e clique em **"Ativar"**.
5.  **Importante:** Vá para a aba **"Regras"** e altere as regras para permitir leitura e escrita para usuários autenticados. Substitua o conteúdo pelo seguinte:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```
6.  Clique em **"Publicar"**.

## Passo 5: Habilitar a Autenticação

1.  No menu esquerdo, vá para **Build > Authentication**.
2.  Clique em **"Vamos começar"**.
3.  Na aba **"Sign-in method"**, selecione **"E-mail/senha"** na lista de provedores.
4.  Ative a opção **"E-mail/senha"** e clique em **"Salvar"**.

Pronto! Seu aplicativo agora está conectado ao seu próprio backend no Firebase, com autenticação e um banco de dados seguro na nuvem.
