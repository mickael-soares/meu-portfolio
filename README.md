# Portfólio Profissional - Mickael Dias Soares

<div align="center">
  <img src="assets/foto_perfil.jpg" alt="Mickael Dias Soares" width="140" style="border-radius: 50%; border: 3px solid #3b82f6;" />

  <h2><b>Mickael Dias Soares</b></h2>
  <p><b>Desenvolvedor Full Stack • Front-End • Back-End • Infraestrutura Corporativa</b></p>

  <p>
    <a href="https://mickael-soares.github.io/meu-portfolio/"><img src="https://img.shields.io/badge/Acessar-Portfólio%20Web-00d26a?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfólio Web" /></a>
    <a href="https://www.linkedin.com/in/mickael-s-97755098/"><img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
    <a href="https://github.com/mickael-soares"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
    <a href="mailto:gumimds@gmail.com"><img src="https://img.shields.io/badge/Status-Disponível%20para%20Contratação-success?style=for-the-badge" alt="Status" /></a>
  </p>

  <p align="center">
    <img src="https://skillicons.dev/icons?i=ts,js,react,nextjs,tailwind,bootstrap,nodejs,nestjs,postgres,supabase,docker,cloudflare" />
  </p>
</div>

---

## Sobre Mim

Com **mais de 10 anos de experiência sólida em infraestrutura corporativa, redes e governança de tecnologia**, atuo no desenvolvimento de software de ponta a ponta (*Full Stack*).

Especialista na concepção, arquitetura e entrega de aplicações web resilientes e escaláveis, unindo **regras de negócio complexas, otimização extrema de performance, segurança da informação e conformidade regulatória (Portaria 671 MTE e LGPD)**.

Aberto a **novas oportunidades e contratações**.

---

## Stack Tecnológica & Domínio Técnico

| Camada | Tecnologias & Competências |
| :--- | :--- |
| **Frontend & UI/UX** | **React, Next.js, TypeScript, JavaScript (ES6+), Tailwind CSS, Bootstrap 5**, HTML5 Semântico, CSS3 Moderno, Responsive Design, Dark/Light Mode |
| **Backend & APIs** | **Node.js, Express, NestJS, TypeScript**, RESTful APIs, JWT, Middlewares de Segurança, Compressão e Cache |
| **Bancos de Dados & ORM** | **PostgreSQL, Prisma ORM, Supabase, MySQL, SQLite**, Modelagem Relacional ACID, Cache RAM In-Memory (Zero Polling) |
| **IA & Arquitetura Web** | **IA Facial no Navegador (TensorFlow / Face-API.js), PWA Offline-First**, Service Workers, IndexedDB, Processamento de Linguagem Natural (NLP) |
| **Cloud, Edge & DevOps** | **Cloudflare Workers (Edge Interceptor / Proxy), Cloudflare R2 / AWS S3, Docker, Git/GitHub, CI/CD** |
| **Governança & Infra** | **+10 Anos em Servidores Windows/Linux, Redes Corporativas**, Active Directory, Gestão de Incidentes com SLA, ITIL, LGPD |

---

## Projetos & Estudos de Caso em Destaque

### 1. PontoSmart - SaaS de Ponto Eletrônico & Biometria Facial
> *Status: Em Produção & Homologação • Ambiente Corporativo*

* **Arquitetura & IA:** PWA *Offline-First* com IA de visão computacional diretamente no client-side (`face-api.js`/TensorFlow), cerca geográfica GPS e sincronização em segundo plano via `IndexedDB`.
* **Conformidade Legal:** Homologado conforme exigências da **Portaria 671 do MTP e LGPD**, com geração de arquivos fiscais regulatórios (**AFD, AEJ**) e espelho de ponto.
* **Engenharia de Alta Performance:** Arquitetura *Zero-Polling* no banco de dados com cache em memória RAM (**respostas em 0 ms**) e Cold-Start Interceptor no **Cloudflare Worker**.
* **Stack:** React, TypeScript, Tailwind CSS, Node.js, PostgreSQL.
* 🔗 [Acessar Ambiente de Homologação](https://homologacao.tisuportems.com.br)

---

### 2. Sistema de Agendamento Online - SaaS Multi-Tenant
> *Status: Em Produção • Ambiente Corporativo*

* Plataforma completa de agendamento online 24/7 para clínicas, consultórios, estética e serviços.
* Gestão dinâmica de salas, cabines, equipes, regras de antecedência e link público exclusivo por cliente.
* **Stack:** Next.js 16, React 19, TypeScript, Prisma ORM, PostgreSQL, Tailwind CSS.
* 🔗 [Acessar Sistema Online](https://agendamento.tisuportems.com.br)

---

### 3. Sistema de Cobrança & Gestão Recorrente - Fintech SaaS
> *Status: Em Produção • Ambiente Corporativo*

* Arquitetura corporativa em NestJS e Next.js para faturamento, gestão de inadimplência e conciliação bancária.
* Réguas automatizadas de cobrança via WhatsApp (E.164) e E-mail, emissão de PIX Dinâmico com QR Code e precisão contábil em centavos.
* **Stack:** NestJS, Next.js, TypeScript, PostgreSQL, Supabase, Prisma ORM.
* 🔗 [Acessar Sistema Online](https://cobranca.tisuportems.com.br)

---

### 4. Portal do Cliente & Service Desk - Gestão de Chamados
> *Status: Em Produção • Ambiente Corporativo*

* Sistema corporativo de helpdesk e chamados para atendimento B2B com controle estrito de **SLAs**.
* Painel administrativo, visão do cliente, upload de evidências e autenticação granular por perfis (**RBAC**).
* **Stack:** Node.js, Express, PostgreSQL, Bootstrap 5.
* 🔗 [Acessar Portal de Chamados](https://portal.tisuportems.com.br)

---

### 5. Condo Access Management - Controle de Portaria & Temporada (Airbnb)
> *Status: Projeto Doado ao Condomínio • Em Produção*

* Idealizado e desenvolvido como doação em produção para resolver um problema real de controle de acesso do meu condomínio — moradores fixos e locações por temporada (*short-stay* / Airbnb / Booking) com *self check-in*.
* Armazenamento seguro de documentos sensíveis no **Cloudflare R2** via URLs pré-assinadas temporárias (15 min) em estrita conformidade com a **LGPD** e isolamento **Row-Level Security (RLS)** no Supabase.
* **Stack:** Next.js 15, React 19, TypeScript, Supabase (PostgreSQL RLS), Cloudflare R2, Tailwind CSS v4.
* 🔗 [Acessar Aplicação](https://condo.tisuportems.com.br)

---

### 6. Microsserviço Financeiro - Arquitetura de Alta Performance
> *Status: Código Aberto • Repositório Público*

* Processamento assíncrono de transações financeiras com foco em resiliência e concorrência.
* Filas & mensageria com baixa latência, garantia de idempotência e auditoria imutável.
* **Stack:** Node.js, TypeScript, Docker, Redis/Message Queues.
* 🔗 [Ver Repositório no GitHub](https://github.com/mickael-soares/microsservico-financeiro)

---

### 7. TISUPORTEMS - Presença Web & Landing Page Corporativa
> *Status: Em Produção • Live*

* **Performance Extrema:** Pontuação **100/100 no Google Lighthouse (Core Web Vitals)** com carregamento inferior a 1 segundo.
* **SEO Semântico:** Estruturação avançada para mecanismos de busca e conversão direta via WhatsApp API.
* 🔗 [Acessar Site Oficial](https://tisuportems.com.br/)

---

## Contato & Conexões

- **LinkedIn:** [linkedin.com/in/mickael-s-97755098](https://www.linkedin.com/in/mickael-s-97755098/)
- **Portfólio Web:** [mickael-soares.github.io/meu-portfolio](https://mickael-soares.github.io/meu-portfolio/)
- **GitHub:** [github.com/mickael-soares](https://github.com/mickael-soares)
- **E-mail:** [gumimds@gmail.com](mailto:gumimds@gmail.com)
- **Localização:** Várzea Grande - MT • *Disponível para atuação Remota*

---

<div align="center">
  <sub>Desenvolvido por <b>Mickael Dias Soares</b> • Aberto a Contratações & Parcerias • © 2026</sub>
</div>
