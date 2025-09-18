# PWIII — Aprimoramento do Sistema de Autenticação (Next.js)

Projeto desenvolvido para a atividade de PWIII, aprimorando o sistema de autenticação em **Next.js (App Router)** com **persistência**, **tema claro/escuro**, **componentização** e **página protegida**.

## 🧰 Stack
- Next.js (App Router)
- React (Context API)
- Tailwind CSS (v3)
- js-cookie

## ✅ Funcionalidades Entregues
- [x] **Login** com validação e mensagem de erro  
- [x] **Lembrar-me** (persistência via cookie)  
- [x] **Página protegida** (`/default`) com redirecionamento p/ `/login` se não autenticado  
- [x] **Header** e **Footer** reutilizáveis  
- [x] **Tema** claro/escuro com toggle (Context + Tailwind `darkMode: 'class'`)  
- [x] **3 seções** na página principal (Indicadores, Recursos, Novidades)  
- [x] **2 componentes parametrizados**: `KPIBox` (cards de indicadores) e `FeatureCard` (cards de recursos)  

## 🗂️ Estrutura (resumo)
```
src/
  app/
    components/
      Header.js
      Footer.js
      KPIBox.js
      FeatureCard.js
    default/
      page.js        # página protegida (3 seções)
    login/
      page.js        # tela de login (validação + lembrar-me)
    globals.css
    layout.js        # Providers globais
  context/
    AuthContext.js   # auth + cookie
    ThemeContext.js  # tema claro/escuro
  hooks/
    useAuthGuard.js  # bloqueio de rota
tailwind.config.js
postcss.config.js
```

## ▶️ Como rodar
```bash
# 1) Instalar dependências
npm install

# 2) Rodar em desenvolvimento
npm run dev

# 3) Acessar
http://localhost:3000
```

## 🔐 Credenciais de teste
- **Usuário:** `admin`  
- **Senha:** `admin123`  
> Marque “Lembrar-me” para persistir o login por mais tempo.

## 🧠 Decisões técnicas
- **AuthContext**: gerencia `isAuth`, `login`, `logout` e lê/escreve o cookie `authToken` (via `js-cookie`).  
- **useAuthGuard**: hook que redireciona para `/login` quando não há cookie (protege `/default`).  
- **ThemeContext**: controla `isDark` e aplica a classe `dark` na raiz para Tailwind.  
- **Tailwind v3**: mantido para simplicidade e compatibilidade; `darkMode: 'class'`.  

## 💡 Dicas de uso
- Para sair do sistema: botão **Sair** no Header (remove cookie e volta ao `/login`).  
- Alternância de tema: botão **Tema** no Header.  
- Os componentes parametrizados (`KPIBox`, `FeatureCard`) aceitam `props` e podem ser reutilizados em outras páginas.

## 📌 Mapeamento com a rubrica do professor
- Autenticação com validação + mensagem de erro ✅  
- Persistência (lembrar-me) ✅  
- Componentes reutilizáveis (Header, Footer, KPIBox, FeatureCard) ✅  
- Hooks/Context (AuthContext, ThemeContext, useAuthGuard) ✅  
- Tema claro/escuro com Tailwind ✅  
- Página principal com **3 seções** e uso de **2 componentes parametrizados** ✅

## 🚀 Próximos passos (opcional)
- Integrar login real com API/DB.  
- Salvar preferência de tema no localStorage.  
- Add `app/loading.js` para feedback de carregamento durante transições.
