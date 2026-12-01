# othaku Library

Aplicação web para organizar bibliotecas pessoais de animes e mangás. Frontend em React + TypeScript + Vite, catálogo via AniList GraphQL API e autenticação obrigatória e persistência isolada por usuário com Supabase.

## Requisitos
- Node.js 20 ou superior
- npm

## Executar localmente
```bash
npm install
npm run dev
```

## Estrutura do código

```text
src/
├── App.tsx                    # composição da aplicação e coordenação dos fluxos
├── main.tsx                   # inicialização do React
├── styles.css                 # estilos globais e identidade visual
├── vite-env.d.ts              # tipos de ambiente do Vite
├── components/
│   ├── common/                # cards, títulos e estados vazios reutilizáveis
│   ├── layout/                # sidebar e barra superior
│   └── modals/                # modal de catálogo e autenticação
├── data/
│   └── demoLibrary.ts         # dados ilustrativos locais
├── features/
│   ├── dashboard/             # visão geral e resumo
│   ├── library/               # telas de animes, mangás e lista de desejos
│   └── stats/                 # estatísticas
├── hooks/
│   ├── useCatalogSearch.ts    # estado e ciclo de vida da pesquisa externa
│   └── useLibrary.ts          # carregamento e operações da biblioteca
├── services/
│   ├── catalogService.ts      # integração com AniList GraphQL, timeout e rate limit
│   ├── libraryService.ts      # persistência local e Supabase
│   └── supabaseClient.ts      # inicialização do cliente Supabase
└── types/
    └── media.ts               # tipos compartilhados de domínio

supabase/
└── schema.sql                 # estrutura e políticas RLS do banco
```

## Configuração do Supabase (obrigatória para usar o app)

1. Crie um projeto em https://supabase.com.
2. No **SQL Editor**, execute o conteúdo de `supabase/schema.sql`. A tabela usa Row Level Security (RLS) e políticas que permitem que cada conta leia e altere somente os próprios registros.
3. Em **Authentication → Providers**, habilite **Email**. O cadastro por e-mail e senha já está disponível na tela de acesso.
4. Para login Google, habilite **Google** em Authentication → Providers e configure o OAuth Client ID/Secret do Google Cloud. No Google Cloud, use como URI de redirecionamento autorizado o callback exibido pelo Supabase, no formato `https://SEU-PROJETO.supabase.co/auth/v1/callback`.
5. Em **Authentication → URL Configuration**, configure a Site URL e adicione as URLs de redirecionamento do app, por exemplo `http://localhost:5173/**` e a URL publicada do seu site.
6. Copie `.env.example` para `.env.local` e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` com os dados de **Project Settings → API**. Reinicie o servidor Vite depois de alterar o arquivo.
7. Execute `npm install` e `npm run dev`.

O aplicativo exige login para acessar a biblioteca e adicionar/alterar/remover obras. Sem uma sessão válida, a lista fica vazia e as operações são bloqueadas. A segurança real dos dados é garantida também no banco pelas políticas RLS — não dependa apenas das proteções da interface. Nunca coloque a `service_role` key no frontend; use somente a chave pública/anon.

