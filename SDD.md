# Software Design Document (SDD) - Conteto Assessoria Contábil

## 1. Visão Geral
**Projeto:** Landing Page High-Ticket para Conteto (Assessoria Contábil).
**Objetivo:** Transmitir máxima autoridade, segurança e sofisticação, convertendo visitantes em leads qualificados via WhatsApp.
**Público-alvo:** Empresários e negócios que buscam contabilidade consultiva e de alto nível.

## 2. Identidade Visual e Estética
**Conceito:** "Inteligente, Minimalista, Institucional Premium". Semelhante a fintechs de alto padrão (Stripe, Revolut).
**Paleta de Cores:**
- **Fundo Principal (Light Mode):** #F8F9FA (Quase Branco)
- **Fundo Secundário / Seções:** #FFFFFF (Branco Puro)
- **Tipografia Principal:** #111827 (Cinza muito escuro / Quase Preto)
- **Tipografia Secundária:** #4B5563 (Cinza Médio)
- **Acentos / Interações:** #1F2937 (Slate/Dark Mode para botões e contrastes)
*Nota: Zero dourado. O foco é no contraste sofisticado entre branco, cinza e preto.*

## 3. Tipografia
- **Font-Family:** 'Inter', sans-serif (Limpa, geométrica, excelente leiturabilidade).
- **Pesos:**
  - Títulos: 700 (Bold) ou 600 (Semibold)
  - Corpo de texto: 400 (Regular)
  - Destaques sutis: 500 (Medium)

## 4. Estrutura de UX e Componentes (UI)
- **Hero Section:** Headline forte focada no resultado financeiro e segurança. Subheadline explicando a contabilidade consultiva. Call-to-Action (CTA) primário contrastante chamando para o WhatsApp.
- **Social Proof / Diferenciais:** Exibição sutil de "Rating 5 estrelas" e "Mais de 31 avaliações", utilizando ícones limpos (Lucide React).
- **Serviços / Como Ajudamos:** Cards minimalistas com hover sutil (Framer Motion). Sem bordas pesadas, apenas soft shadows e cantos levemente arredondados (`rounded-2xl`).
- **Contato / Localização:** Mapa, endereço (Av. Ernesto Menato, 260) e botão de WhatsApp fixo.
- **Animações (Reveal Patterns):** Elementos surgem suavemente de baixo para cima (`y: 20, opacity: 0 -> y: 0, opacity: 1`) à medida que o usuário faz o scroll.

## 5. Stack Tecnológica
- React 18 + Vite + TypeScript
- Tailwind CSS (Estilização)
- Framer Motion (Animações de entrada e scroll)
- Lucide React (Ícones)
- Lucide React (Ícones)
- Estrutura modular para fácil manutenção.

## 6. Fluxo de Conversão
1. Visitante entra, é impactado pelo contraste e headline forte.
2. Scroll revela a autoridade (rating 5 estrelas).
3. Entende que o serviço é premium e especializado.
4. Clica no CTA flutuante ou nos botões ao longo da página, sendo redirecionado para o WhatsApp (`https://wa.me/551148283366`).
