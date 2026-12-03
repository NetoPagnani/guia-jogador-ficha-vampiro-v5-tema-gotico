# [🩸 Guia Completo do Jogador & Ficha Interativa — Vampiro: A Máscara (5ª Edição / V5)](https://guiadojogadorvampiro.vercel.app/)

Aplicação web completa construída com **Vue 3 + Vite**, com visual gótico-punk, painéis translúcidos estilo glassmorphism escuro, **Ficha Interativa V5** e **Guia Completo das 12 Disciplinas e 13 Clãs**.

## 🖼️ Como Colocar a Imagem de Fundo

1. Baixe a imagem gótico-punk gerada nesta conversa.
2. Salve-a dentro da pasta **`public/`** do projeto com o nome exato **`bg-v5.jpg`** (`public/bg-v5.jpg`).
3. O CSS já está configurado para carregar `/bg-v5.jpg` automaticamente em tela cheia fixa com efeito escuro translúcido nos cartões.

## 🚀 Como Rodar Localmente

```bash
npm install
npm run dev
```

## ☁️ Deploy no Cloudflare Pages

1. Suba todos os arquivos (incluindo `public/bg-v5.jpg`) para o seu repositório no **GitHub**.
2. No painel da **Cloudflare**, acesse **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Configure:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Clique em **Save and Deploy**.
