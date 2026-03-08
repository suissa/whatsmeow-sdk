# 🧪 Tests Suite - WhatsMeow SDK

Esta pasta contém as especificações de comportamento (testes) do SDK, utilizando a biblioteca local `packages/tests2dialects`.

🔗 [CHANGELOG.md](../CHANGELOG.md)

---

## 📑 Post do Blog Técnico: Construindo Testes Poliglotas Antifrágeis

No desenvolvimento do **WhatsMeow TS SDK**, decidimos adotar uma abordagem de testes que fosse além do tradicional `describe/it` do Jest. Utilizamos a nossa biblioteca local **`tests2dialects`**, que permite escrever testes em múltiplos "dialetos" dependendo da necessidade do módulo.

### Como foi feito?

A implementação seguiu estes passos:
1.  **Refatoração do Runner CLI**: Ajustamos o executor para permitir o carregamento seletivo de arquivos `.spec.ts` passados via argumentos, isolando a execução e otimizando o ciclo de feedback.
2.  **Extensão do Motor de Mocks (AtomicMock)**: Adicionamos capacidades de simulação de erro (`forceThrow`, `failsWith`, `mapsToError`) para garantir que o SDK saiba lidar com falhas de rede e erros de permissão de forma determinística.
3.  **Implementação Poliglota**:
    *   O módulo de **Instância** utiliza o *Dialeto Imperativo* (`ensure`, `verify`), focado em garantir contratos e transições de estado (ex: conexão).
    *   O módulo de **Mensagens** utiliza o *Dialeto Narrativo* (`intend`, `scenario`), ideal para documentar jornadas de usuário e fluxos complexos de envio.

### Como funciona?

O motor `AtomicCore` gerencia uma árvore de suítes de teste de forma isolada (`resetAtomicCore` a cada execução). Os mocks são baseados em Proxies profundos, permitindo interceptar chamadas a métodos de objetos (como `HttpClient.post`) e configurar seus retornos de forma declarativa e legível em qualquer dialeto escolhido.

### Como testar?

Para garantir a validade das especificações, utilize o Bun via WSL:

```bash
bun run ./packages/tests2dialects/src/cli.ts tests/*.spec.ts --verbose --no-spinner
```

Isso gerará um relatório visual detalhado indicando o sucesso ou falha de cada cenário.

---
**Fontes de informação:**
- [Documentação Oficial do Bun](https://bun.sh/docs)
- [Padrões de Teste Domain-Specific Language (DSL)](https://martinfowler.com/bliki/DomainSpecificLanguage.html)
- Regras operacionais do projeto WhatsMeow SDK.
