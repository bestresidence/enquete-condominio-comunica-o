# 📋 Enquete – Central de Telefonia do Condomínio

Aplicação web completa para coleta de votos dos moradores, com painel administrativo e exportação de dados.

---

## 🗂️ Estrutura do projeto

```
enquete-condominio/
├── server.js          ← Backend Node.js + Express + SQLite
├── package.json       ← Dependências
├── enquete.db         ← Banco de dados (criado automaticamente)
└── public/
    └── index.html     ← Interface completa (enquete + admin)
```

---

## 🚀 Como rodar localmente (para testar no seu PC)

### 1. Instale o Node.js
Acesse https://nodejs.org e baixe a versão **LTS** (recomendada).

### 2. Abra o terminal dentro da pasta do projeto
```bash
cd enquete-condominio
```

### 3. Instale as dependências
```bash
npm install
```

### 4. Inicie o servidor
```bash
npm start
```

### 5. Acesse no navegador
```
http://localhost:3000
```

---

## ☁️ Deploy online (para compartilhar o link no WhatsApp)

### Opção A — Railway (recomendado, gratuito)

1. Crie uma conta em https://railway.app (pode usar conta Google ou GitHub)
2. Clique em **"New Project"** → **"Deploy from GitHub repo"**
3. Faça upload do projeto ou conecte ao GitHub
4. Railway detecta automaticamente o Node.js
5. Em **Variables**, adicione a variável de ambiente:
   ```
   ADMIN_PASSWORD = suaSenhaSegura123
   ```
6. Clique em **Deploy** e aguarde ~2 minutos
7. Railway gera um link público como:
   ```
   https://enquete-condominio-production.up.railway.app
   ```
8. Compartilhe esse link no grupo do WhatsApp! ✅

---

### Opção B — Render (também gratuito)

1. Acesse https://render.com e crie uma conta
2. Clique em **"New Web Service"**
3. Conecte seu repositório GitHub (ou faça upload manual)
4. Configure:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** Node
5. Adicione a variável de ambiente:
   ```
   ADMIN_PASSWORD = suaSenhaSegura123
   ```
6. Clique em **Create Web Service**
7. Link disponível em ~3 minutos

> ⚠️ No plano gratuito do Render, o servidor "dorme" após 15 min sem uso. Railway é mais estável para uso contínuo.

---

### Opção C — Upload manual via GitHub

1. Instale o Git: https://git-scm.com
2. Crie repositório em https://github.com
3. Execute no terminal:
   ```bash
   git init
   git add .
   git commit -m "Enquete condomínio"
   git remote add origin https://github.com/SEU_USUARIO/enquete-condominio.git
   git push -u origin main
   ```
4. Conecte o repositório ao Railway ou Render (passos acima)

---

## 🔑 Senha do painel administrativo

- **Padrão local:** `cond2025`
- **Em produção:** defina a variável de ambiente `ADMIN_PASSWORD` com uma senha forte

Para acessar o painel, clique em **"Admin"** no canto superior direito da aplicação.

---

## 📱 Como compartilhar com os moradores

Mensagem sugerida para o grupo do WhatsApp:

```
Olá, moradores! 

O condomínio está realizando uma enquete sobre a substituição da central de telefonia.

Por favor, respondam pelo link abaixo — leva menos de 1 minuto:

👉 https://SEU-LINK-AQUI.up.railway.app

Cada apartamento pode responder apenas uma vez.

Obrigado pela participação! 🙏
```

---

## 🛠️ Personalização

| O que mudar | Onde |
|---|---|
| Senha admin padrão | `server.js`, linha `ADMIN_PASSWORD` |
| Porta do servidor | `server.js`, linha `PORT` |
| Texto da enquete | `public/index.html` (seção "Contexto") |
| Cores e visual | `public/index.html` (seção `:root` no CSS) |

---

## 📊 Dados salvos por resposta

| Campo | Descrição |
|---|---|
| `id` | Identificador automático |
| `nome` | Nome do morador |
| `apartamento` | Número do apartamento (único) |
| `opcao` | `ip` ou `interfone` |
| `frequencia` | `nunca`, `raramente`, `as-vezes` ou `frequentemente` |
| `criado_em` | Data e hora (fuso de Brasília) |

---

## ❓ Dúvidas frequentes

**O banco de dados fica salvo?**
Sim. O arquivo `enquete.db` é criado automaticamente e persiste todos os dados. No Railway, os dados ficam no volume do projeto.

**Posso exportar as respostas?**
Sim. No painel admin, clique em **"Exportar CSV"**. O arquivo abre corretamente no Excel com acentos.

**E se um morador tentar votar duas vezes?**
O sistema bloqueia pelo número do apartamento e exibe uma mensagem de aviso.
