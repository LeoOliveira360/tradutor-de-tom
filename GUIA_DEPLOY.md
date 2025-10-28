# 🚀 Guia Completo de Deploy

Este guia te ajudará a colocar o Tradutor de Tom no ar em poucos minutos!

---

## 📋 Pré-requisitos

Antes de começar, você precisará de:

- ✅ Node.js 18+ instalado
- ✅ Conta no GitHub (gratuita)
- ✅ Conta na Vercel (gratuita)
- ✅ Conta no Groq (gratuita)

---

## 🔑 Passo 1: Criar API Key do Groq (GRATUITO)

### 1.1 Acesse o Console do Groq

1. Vá para: https://console.groq.com
2. Clique em **"Sign Up"** ou **"Log In"** se já tem conta

### 1.2 Crie uma Conta

- Pode usar Google, GitHub ou criar conta com email
- **É totalmente gratuito** para começar!

### 1.3 Gere sua API Key

1. Depois de fazer login, vá em **"API Keys"** no menu lateral
2. Clique em **"Create API Key"**
3. Dê um nome descritivo (ex: "Tradutor de Tom")
4. Copie a chave gerada (formato: `gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`)
5. **Guarde essa chave com segurança!** Você vai precisar dela.

### ℹ️ Informações Importantes

- ✅ A API do Groq é **gratuita** até 100.000+ requisições/mês
- ✅ Sem necessidade de cartão de crédito
- ✅ Ideal para projetos pessoais e estudos
- ✅ Velocidade super rápida (Edge Computing)

---

## 💻 Passo 2: Configuração Local

### 2.1 Configure o Projeto

```bash
# Clone ou baixe o projeto
cd tradutor-de-tom

# Instale as dependências
npm install
```

### 2.2 Configure a API Key

1. Crie um arquivo `.env` na raiz do projeto (se não existir)
2. Adicione sua chave:

```env
GROQ_API_KEY=gsk_sua_chave_aqui
```

3. Salve o arquivo

### 2.3 Teste Localmente

```bash
npm run dev
```

Acesse: http://localhost:3000

---

## 🌐 Passo 3: Deploy na Vercel (Gratuito)

### Opção A: Deploy via GitHub (Recomendado)

#### 3.1 Crie o Repositório no GitHub

```bash
# Na raiz do projeto
git init
git add .
git commit -m "Initial commit: O Tradutor de Tom"

# No GitHub, crie um novo repositório
# Depois execute:
git remote add origin https://github.com/SEU_USUARIO/tradutor-de-tom.git
git branch -M main
git push -u origin main
```

**Importante:** Não commite o arquivo `.env`! Ele já está no `.gitignore`.

#### 3.2 Deploy na Vercel

1. Acesse: https://vercel.com
2. Clique em **"Login"** (pode usar GitHub)
3. Clique em **"New Project"**
4. Importe seu repositório do GitHub
5. Nas configurações, encontre **"Environment Variables"**
6. Adicione:
   - **Name**: `GROQ_API_KEY`
   - **Value**: sua chave da API Groq
7. Clique em **"Deploy"**

### Opção B: Deploy via CLI

```bash
# Instale a CLI da Vercel
npm install -g vercel

# No diretório do projeto
vercel

# Siga as instruções:
# - Selecione o projeto
# - Adicione a variável GROQ_API_KEY quando solicitado
# - Pronto! Seu site está no ar!
```

### ℹ️ Informações Importantes sobre a Vercel

- ✅ Plano Hobby é **totalmente gratuito**
- ✅ Domínios `.vercel.app` gratuitos
- ✅ HTTPS automático
- ✅ Deploy automático a cada push no GitHub
- ✅ Edge Functions incluídas
- ✅ Analytics gratuito (opcional)

---

## 📊 Passo 4: Verificar se Está Funcionando

1. Acesse sua URL na Vercel (ex: `tradutor-de-tom.vercel.app`)
2. Digite um texto de teste no campo "Seu Rascunho"
3. Clique em um dos tons
4. Verifique se a resposta da IA aparece

✅ **Pronto! Seu app está funcionando!**

---

## 🆘 Troubleshooting

### Erro: "GROQ_API_KEY is not defined"

**Causa:** A variável de ambiente não foi configurada corretamente.

**Solução:**
1. No painel da Vercel, vá em Settings → Environment Variables
2. Verifique se `GROQ_API_KEY` está configurada
3. Faça um novo deploy

### Erro: "Failed to fetch"

**Causa:** Problemas com a chave da API ou limite atingido.

**Solução:**
1. Verifique se a chave está correta no console do Groq
2. Verifique se não atingiu o limite (improvável no plano gratuito)

### Build Failing na Vercel

**Causa:** Problemas nas dependências ou build.

**Solução:**
1. Execute `npm run build` localmente
2. Se der erro, corrija e faça commit
3. Verifique os logs de build na Vercel

---

## 🎯 Próximos Passos

### Domínio Customizado (Opcional)

1. Na Vercel, vá em Settings → Domains
2. Adicione seu domínio
3. Configure o DNS conforme instruções
4. Espere a propagação (pode levar horas)

### Analytics (Opcional)

1. Na Vercel, instale o Vercel Analytics
2. Veja métricas de visitantes e performance

### Configurar CORS (Se Necessário)

Se precisar usar em outro domínio, configure CORS no arquivo `next.config.js`.

---

## 📈 Monitoramento

### Vercel Dashboard

Acesse: https://vercel.com/dashboard

Você pode ver:
- Número de requisições
- Tempo de resposta
- Erros e logs
- Tráfego de visitantes

### Groq Console

Acesse: https://console.groq.com

Você pode ver:
- Uso da API
- Requisições restantes
- Histórico de chamadas

---

## 💰 Custos

### Gratuidade Completa

- ✅ **Vercel Hobby**: 100 GB bandwidth/mês (suficiente para começar)
- ✅ **Groq API**: 100.000+ requisições/mês (mais que suficiente)
- ✅ **Domínio .vercel.app**: Gratuito

### Upgrade (Opcional)

Se você precisar de mais recursos:
- Vercel Pro: $20/mês (bandwidth ilimitado)
- Groq Pro: Consulte preços no site

---

## 🎉 Parabéns!

Você acabou de:
- ✅ Criar uma conta no Groq
- ✅ Configurar sua API key
- ✅ Fazer deploy na Vercel
- ✅ Ter um app de IA funcionando na internet!

---

## 👨‍💻 Autor

**Leo Oliveira** - Desenvolvedor e Estudioso de IA

### 🚀 Siga para Mais Conteúdo de IA

Estou criando uma nova aplicação de IA **TODO DIA** para demonstrar o poder da tecnologia e ajudar empreendedores a aumentar sua produtividade!

**Não deixe de me seguir! Todo dia tem aplicação nova e muita novidade para todos que estão buscando aprender sobre IA, ferramentas de IA para empreendedores e produtividade! 🚀**

#### 🌐 Conecte-se Comigo:

- 🐙 **GitHub**: [github.com/LeoOliveiraSP](https://github.com/LeoOliveiraSP)
- 💼 **LinkedIn**: [leonardooliveira360](https://www.linkedin.com/in/leonardooliveira360/)
- 📸 **Instagram**: [@LeoOliveira360](https://instagram.com/LeoOliveira360)
- 🌐 **WINIIA**: [www.winiia.com.br](https://www.winiia.com.br)

---

**💡 Dica:** Compartilhe seu projeto no LinkedIn e marque-me! Vou adorar ver sua criação no ar! 🚀

