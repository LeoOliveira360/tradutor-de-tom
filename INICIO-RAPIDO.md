# 🚀 GUIA DE INÍCIO RÁPIDO

## Configuração em 3 Passos

### 1️⃣ Obtenha sua Chave da API Groq (GRATUITA)

1. Acesse: https://console.groq.com
2. Crie uma conta (é grátis!)
3. Vá em "API Keys"
4. Clique em "Create API Key"
5. Copie a chave gerada

### 2️⃣ Configure o Projeto

1. Abra o arquivo `.env` na raiz do projeto
2. Cole sua chave da API:
   ```
   GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
3. Salve o arquivo

### 3️⃣ Execute o Projeto

No terminal, execute os comandos:

```bash
npm install
npm run dev
```

Pronto! Abra http://localhost:3000 no navegador 🎉

---

## ⚡ Deploy na Vercel (Gratuito)

1. Crie uma conta em: https://vercel.com
2. Instale a CLI: `npm install -g vercel`
3. No terminal do projeto: `vercel`
4. Siga as instruções
5. Adicione a variável `GROQ_API_KEY` no painel da Vercel

---

## 💡 Dicas de Uso

**Para obter melhores resultados:**

1. Seja direto no seu rascunho
2. Use frases completas
3. Inclua o contexto necessário
4. Teste diferentes tons para a mesma mensagem

**Exemplos de rascunhos:**

✅ BOM: "Preciso do relatório até amanhã para a reunião"
❌ RUIM: "relatório"

---

## 🎨 Personalizações

### Mudar as cores principais:

Edite `tailwind.config.js`:
```js
colors: {
  primary: '#6366f1',    // Azul índigo
  secondary: '#8b5cf6',  // Roxo
}
```

### Adicionar novos tons:

Edite `app/page.tsx` no array `tones`:
```js
{
  id: 'casual',
  label: 'Casual',
  icon: '😎',
  description: 'Descontraído',
  color: 'from-orange-500 to-yellow-600',
  hoverColor: 'hover:from-orange-600 hover:to-yellow-700'
}
```

E adicione as instruções em `app/api/rewrite/route.ts`:
```js
casual: 'Reescreva de forma casual e descontraída...'
```

---

## 📊 Custos

- **Desenvolvimento Local**: Totalmente GRÁTIS
- **Groq API**: Totalmente GRÁTIS (100.000+ requisições/mês)
- **Vercel Hosting**: Totalmente GRÁTIS (plano hobby)

**Custo Total: R$ 0,00** 🎉

---

## 🆘 Precisa de Ajuda?

Verifique o arquivo `README.md` completo para:
- Troubleshooting detalhado
- Estrutura do projeto
- Exemplos de uso
- Informações técnicas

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

**Desenvolvido com ❤️ e IA**
