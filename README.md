<div align="center">
    <img
      src="assets/logo.png"
      width="720"
    />
  <br>
</div>

## Sobre

O Psicologando é uma nova experiência mobile de apoio ao bem-estar emocional. O projeto busca reunir, em um ambiente acolhedor e acessível, ferramentas para registrar sentimentos, organizar lembretes de medicamentos, encontrar conteúdos de apoio e acessar uma rede confiável de profissionais.

Esta aplicação é uma base moderna e independente. Ela não depende do projeto legado atualmente em uso e foi construída para evoluir com segurança, privacidade e integrações verificáveis.

## Proposta do produto

O aplicativo foi pensado em torno de cinco áreas principais:

- **Início:** visão breve do dia, acessos rápidos e check-in emocional.
- **Diário das Emoções:** registros com título, data, emoção, reflexão, música, foto e vídeo.
- **Alarmes:** lembretes diários para apoiar a rotina de medicamentos.
- **Materiais de Apoio:** artigos, podcasts, vídeos e conteúdo motivacional provenientes de fontes online reais.
- **Profissionais:** diretório baseado em fonte ou parceria confiável, consentida e verificável, com filtros de localidade e especialidade.

O Psicologando não substitui acompanhamento psicológico, psiquiátrico ou médico. Recursos de conteúdo e diretório deverão apresentar origem clara e critérios de confiança.

## Tecnologias e arquitetura

- Expo SDK 54, React Native e TypeScript.
- Componentes reutilizáveis e tokens de cor, espaçamento e tipografia.
- Organização por telas, componentes, hooks, serviços, tipos e tema.
- Navegação principal por barra inferior e menu lateral.
- Safe areas nativas para adaptação à barra de status e diferentes aparelhos.
- Contratos de serviço para uma API própria, mantendo credenciais de fornecedores fora do aplicativo.
- Estados explícitos de carregamento, falha, ausência de conexão/configuração e resultado vazio.

## Estado atual

- [x] Base independente criada com Expo, React Native e TypeScript.
- [x] Identidade visual em amarelo, branco e grafite aplicada ao design moderno.
- [x] Cabeçalho com marca, safe area e menu lateral pela esquerda.
- [x] Navegação inferior entre as cinco áreas principais.
- [x] Tela inicial com resumo, atalhos e check-in emocional.
- [x] Fluxo demonstrativo de criação e listagem do Diário das Emoções.
- [x] Fluxo demonstrativo de criação e ativação de alarmes.
- [x] Contratos remotos para Materiais de Apoio e Profissionais.
- [x] Estados de carregamento, erro e conteúdo vazio nas áreas remotas.
- [x] Base validada com TypeScript e bundle Android.

## Download para Android

Uma versão instalável do Psicologando está disponível através do GitHub Releases.

<div align="center">
  <a href="https://github.com/danielifpb/Psicologando-2.0/releases/tag/Psicologando">
    <img src="https://img.shields.io/badge/BAIXAR_APK-PSICOLOGANDO-EEC802?style=for-the-badge&logo=android&logoColor=000000&labelColor=EEC802&color=EEC802" alt="Baixar Psicologando 2.0 para Android">
  </a>
</div>

> A instalação é realizada através de um arquivo APK. Como o aplicativo não é distribuído pela Google Play Store, o Android poderá solicitar autorização para instalar aplicativos provenientes do navegador ou gerenciador de arquivos utilizado.

As versões publicadas do aplicativo podem ser consultadas na página de Releases do projeto.

## Próximas etapas

- [ ] Tornar o Diário das Emoções completo e persistente, incluindo edição, exclusão, busca, armazenamento seguro e tratamento de foto, vídeo e música.
- [ ] Tornar Alarmes completo e persistente, com edição, exclusão, recorrência, permissões e notificações locais confiáveis.
- [ ] Definir autenticação, recuperação de conta e sincronização segura entre dispositivos.
- [ ] Configurar a Sofia e o backend seguro, delimitando claramente seu papel, dados acessíveis, proteção contra abuso e encaminhamento em situações sensíveis.
- [ ] Escolher fontes oficiais ou fornecedores licenciados para materiais, podcasts e conteúdos motivacionais, considerando termos de uso, custos, atribuição, moderação e atualização.
- [ ] Firmar fonte ou parceria consentida para o diretório de profissionais; pesquisa web genérica não será tratada como diretório clínico.
- [ ] Definir filtros, campos, validação de registro profissional, disponibilidade e formas de contato/agendamento.
- [ ] Implementar cache e comportamento offline adequado, sem apresentar conteúdo desatualizado como atual.
- [ ] Concluir política de privacidade, consentimentos, retenção e exclusão de dados conforme a LGPD.
- [ ] Realizar revisão de acessibilidade, segurança e linguagem clínica.
- [ ] Criar testes unitários, de integração, navegação e fluxos críticos em aparelhos reais.
- [ ] Configurar observabilidade, tratamento de falhas e métricas com coleta mínima de dados.
- [ ] Preparar ícones, splash, permissões, assinatura, build de produção e validações para distribuição.

## Princípios de integração

Chaves e segredos de fornecedores nunca devem ser distribuídos no aplicativo. O cliente mobile deve conversar com uma API própria, responsável por autenticação, autorização, normalização de dados, limites de uso e auditoria.

Materiais e profissionais não serão preenchidos com dados inventados nem obtidos por scraping. Cada integração externa deverá ser aprovada considerando confiabilidade da fonte, consentimento, cobertura, custo, manutenção e impacto sobre a privacidade das pessoas usuárias.
