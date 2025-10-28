# ✨ O Tradutor de Tom

Uma aplicação web moderna que usa Inteligência Artificial para reescrever seus rascunhos em diferentes tons de comunicação.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=flat-square&logo=tailwind-css)
![Groq](https://img.shields.io/badge/Groq-IA-orange?style=flat-square)

## 🚀 Características

- ✅ **4 Tons de Comunicação**: Profissional, Amigável, Urgente e Persuasivo
- ⚡ **Streaming em Tempo Real**: Veja a resposta sendo gerada instantaneamente
- 📱 **100% Responsivo**: Design perfeito para mobile, tablet e desktop
- 🎨 **Interface Profissional**: Design moderno com gradientes e animações suaves
- 🔒 **Edge Runtime**: Velocidade máxima com processamento na borda
- 🆓 **Gratuito**: Usando Llama 3 via Groq (API gratuita)

## 📋 Pré-requisitos

- Node.js 18+ instalado
- Uma conta no [Groq](https://console.groq.com) (gratuita)
- Chave da API do Groq

## 🛠️ Instalação

### 1. Clone ou baixe o projeto

```bash
cd tradutor-de-tom
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure a variável de ambiente

Abra o arquivo `.env` e adicione sua chave da API do Groq:

```env
GROQ_API_KEY=sua_chave_aqui
```

**Como obter sua chave da API do Groq:**
1. Acesse [console.groq.com](https://console.groq.com)
2. Crie uma conta (gratuita)
3. Vá em "API Keys"
4. Clique em "Create API Key"
5. Copie a chave e cole no arquivo `.env`

### 4. Execute o projeto

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🌐 Deploy na Vercel

### Opção 1: Deploy Automático

1. Faça push do código para o GitHub
2. Acesse [vercel.com](https://vercel.com)
3. Clique em "Import Project"
4. Selecione seu repositório
5. Adicione a variável de ambiente `GROQ_API_KEY`
6. Clique em "Deploy"

### Opção 2: Deploy via CLI

```bash
npm install -g vercel
vercel
```

**Importante:** Não esqueça de adicionar a variável `GROQ_API_KEY` nas configurações do projeto na Vercel.

## 💡 Como Usar

1. **Digite seu rascunho** no campo "Seu Rascunho"
   - Exemplo: "Preciso do relatório até amanhã"

2. **Escolha um tom** clicando em um dos 4 botões:
   - 💼 **Profissional**: Para e-mails corporativos e comunicações formais
   - 🤝 **Amigável**: Para mensagens calorosas e acessíveis
   - ⚡ **Urgente**: Para comunicações diretas que exigem ação imediata
   - 🎯 **Persuasivo**: Para convencer e motivar ação

3. **Veja a mágica acontecer** no campo "Resultado IA"
   - A resposta aparece em tempo real (streaming)

4. **Copie o texto** clicando no botão "Copiar Texto"

## 🏗️ Estrutura do Projeto

```
tradutor-de-tom/
├── app/
│   ├── api/
│   │   └── rewrite/
│   │       └── route.ts          # API endpoint (Edge Runtime)
│   ├── globals.css               # Estilos globais com Tailwind
│   ├── layout.tsx                # Layout principal
│   └── page.tsx                  # Página principal (Frontend)
├── .env                          # Variáveis de ambiente
├── next.config.js                # Configuração do Next.js
├── package.json                  # Dependências
├── postcss.config.js             # Configuração do PostCSS
├── tailwind.config.js            # Configuração do Tailwind CSS
└── tsconfig.json                 # Configuração do TypeScript
```

## 🎯 Tecnologias Utilizadas

- **Next.js 14**: Framework React com App Router
- **TypeScript**: Tipagem estática
- **Tailwind CSS**: Estilização utilitária
- **Vercel AI SDK**: Gerenciamento de streaming de IA
- **@ai-sdk/groq**: Integração com Groq
- **Llama 3.3 70B**: Modelo de IA (via Groq)
- **Edge Runtime**: Processamento ultra-rápido

## 📊 Exemplo de Uso

**Entrada (Rascunho):**
```
Leo, cadê o relatório? O prazo era ontem.
```

**Saída (Tom Profissional):**
```
Olá Leo, tudo bem? Gostaria de fazer um follow-up sobre o relatório X. 
O prazo original era ontem, e ele é essencial para darmos andamento no projeto. 
Poderia me dar uma atualização sobre o status?
```

## 🔧 Troubleshooting

### Erro: "GROQ_API_KEY is not defined"
- Verifique se o arquivo `.env` está na raiz do projeto
- Confirme se a variável está escrita corretamente: `GROQ_API_KEY=`
- Reinicie o servidor de desenvolvimento

### Erro na instalação do npm
```bash
rm -rf node_modules package-lock.json
npm install
```

### Página em branco
- Verifique o console do navegador (F12)
- Confirme se todas as dependências foram instaladas
- Tente limpar o cache: `rm -rf .next`

## 📝 Licença

Projeto open source gratuito licenciado sob MIT License.

## 🌐 Deploy Detalhado

### Deploy na Vercel (Recomendado)

**Opção 1: Deploy via GitHub (Mais Fácil)**

1. Crie um repositório no GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin SEU_REPOSITORIO_GITHUB
   git push -u origin main
   ```

2. Acesse [vercel.com](https://vercel.com) e faça login
3. Clique em "New Project"
4. Importe seu repositório do GitHub
5. Nas configurações, adicione a variável de ambiente:
   - Key: `GROQ_API_KEY`
   - Value: sua chave da API Groq
6. Clique em "Deploy"

**Opção 2: Deploy via CLI**

```bash
npm install -g vercel
vercel
# Siga as instruções do terminal
# Quando pedir "Add environment variables", digite: GROQ_API_KEY
# Cole sua chave da API
```

### Como Obter a API Key do Groq (Gratuito)

1. Acesse: https://console.groq.com
2. Clique em "Sign Up" (crie conta gratuita)
3. Após o login, vá em "API Keys" no menu lateral
4. Clique em "Create API Key"
5. Dê um nome (ex: "Tradutor de Tom")
6. Copie a chave gerada (formato: `gsk_xxxxxxxxxxxx...`)
7. Salve no arquivo `.env` localmente ou nas variáveis de ambiente da Vercel

### Outras Opções de Deploy

- **Railway**: Simples e rápido, similar à Vercel
- **Render**: Suporte a Node.js, deploy automático
- **Fly.io**: Potente para aplicações serverless
- **Netlify**: Alternativa popular, funciona bem com Next.js

## 👨‍💻 Autor

**Leo Oliveira** - Desenvolvedor e Estudioso de IA

Desenvolvido com ❤️ usando Next.js, TypeScript e Inteligência Artificial.

### 🚀 Siga para Mais Conteúdo de IA

Estou criando uma nova aplicação de IA **TODO DIA** para demonstrar o poder da tecnologia e ajudar empreendedores a aumentar sua produtividade!

- 📱 **Novidades diárias** sobre ferramentas de IA
- 💼 **Aplicações práticas** para aumentar produtividade
- 🎓 **Tutoriais** de como implementar IA nos seus projetos
- 🔥 **Dicas e truques** para empreendedores

#### 🌐 Conecte-se Comigo:

- 🐙 **GitHub**: [github.com/LeoOliveiraSP](https://github.com/LeoOliveiraSP)
- 💼 **LinkedIn**: [leonardooliveira360](https://www.linkedin.com/in/leonardooliveira360/)
- 📸 **Instagram**: [@LeoOliveira360](https://instagram.com/LeoOliveira360)
- 🌐 **WINIIA**: [www.winiia.com.br](https://www.winiia.com.br)

**Não deixe de me seguir! Todo dia tem aplicação nova e muita novidade para todos que estão buscando aprender sobre IA, ferramentas de IA para empreendedores e produtividade! 🚀**

---

**💡 Dica:** Use esta ferramenta para melhorar sua comunicação profissional diária e economizar tempo na escrita de e-mails e mensagens! ⚡