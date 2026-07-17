# FazUnsPila

App de freelance que conecta quem precisa de **serviços simples e rápidos** a quem busca uma **renda extra**.
Front-end em **React Native (Expo + TypeScript)** com dados mockados.

> O cliente anuncia o serviço (descrição, valor, prazo e localização) e o trabalhador
> cadastra habilidades, filtra oportunidades e negocia pelo chat.

## Como rodar

```bash
npm install        # caso ainda não tenha instalado
npm start          # abre o Expo Dev Tools (escaneie o QR com o app Expo Go)
# ou
npm run android    # abre no emulador/dispositivo Android
npm run ios        # abre no simulador iOS (macOS)
npm run web        # abre no navegador
```

Precisa apenas do app **Expo Go** no celular para testar sem build nativo.

## Telas

| Tela | O que faz |
|------|-----------|
| **Onboarding** | Escolha do papel: *Trabalhador* ou *Cliente* |
| **Início** | Feed de serviços com busca, banner e filtro por categoria |
| **Buscar** | Filtros avançados: categoria, faixa de valor, urgência e ordenação |
| **Publicar** | Formulário para o cliente anunciar um serviço |
| **Mensagens** | Lista de conversas com prévia e badge de não lidas |
| **Chat** | Conversa em tempo real (mock) para negociar |
| **Perfil** | Stats, habilidades editáveis e troca de papel |
| **Detalhe do serviço** | Informações completas + CTA para negociar |

## Estrutura

```
src/
├── components/   # UI reutilizável (Button, Avatar, ServiceCard, ...)
├── context/      # AppContext — estado global (papel, serviços, conversas)
├── data/         # mock.ts — categorias, usuários, serviços, conversas
├── navigation/   # RootNavigator (stack) + TabNavigator (abas)
├── screens/      # As 8 telas do app
├── theme/        # Cores, espaçamentos, tipografia, sombras
├── types/        # Tipos do domínio
└── utils/        # Formatação (BRL, distância)
```

## Notas

- **Back-end de autenticação** em `server/` (Express + bcrypt, porta 3333): `npm run server`.
  Login e cadastro passam por ele; o restante (feed, chat, publicação) roda em memória via `AppContext`.
- Avatares usam `i.pravatar.cc` (requer internet para carregar as imagens).
- Pronto para plugar uma API real: basta trocar as funções do `AppContext` por chamadas HTTP.
