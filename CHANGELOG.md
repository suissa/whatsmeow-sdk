# Changelog

All notable changes to this project will be documented in this file.

## [Release] v0.1.0

### What's Changed

- ✨ Implementação de testes utilizando a biblioteca local `packages/tests2dialects`.
- 🛡️ Adição de especificações imperativas para o módulo de instâncias (`tests/instance.spec.ts`).
- 📖 Adição de especificações narrativas para o módulo de mensagens (`tests/messages.spec.ts`).
- 🔧 Integração da dependência local `@purecore/one-proof-4-all` no `package.json`.
- 📝 Criação automática de relatórios de execução.
- 🐛 Correção do CLI de `tests2dialects` para aceitar argumentos de arquivos específicos.
- ✨ Adição de suporte a `forceThrow` e outros métodos de erro nos mocks automáticos.
- ♻️ Atualização das especificações para usar o caminho local da biblioteca e corrigir configuração de stubs.
- 🧪 Implementação de cobertura total de testes para todos os módulos: `chats`, `groups`, `profile`, `presence`, `media`, `appstate` e `receipts`.
- ✅ 100% de sucesso em 34 especificações de comportamento (testes poliglotas).
- 📝 Atualização do README de testes com documentação técnica detalhada.
