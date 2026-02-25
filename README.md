# nova_notify

Sistema de notificações do NOVA Framework. Notificações in-game (sucesso, erro, informação) com som e estilo configurável.

## Dependências

- **nova_core** (obrigatório)

## Instalação

1. Coloca a pasta `nova_notify` em `resources/[nova]/`.
2. No `server.cfg`:

```cfg
ensure nova_core
ensure nova_notify
```

## Uso

Outros resources (ex.: nova_fuel, nova_bank) chamam o notify para mostrar mensagens ao jogador. Export ou evento conforme a API do resource.

## Configuração

Em `config/config.lua` e ficheiros em `locales/` (en, tr, etc.) definem-se posição, duração, som e textos.

## Estrutura

- `client/main.lua` — mostrar notificações
- `server/main.lua` — trigger de notificações (se aplicável)
- `config/config.lua`
- `dist/` — UI (index, assets, sons)

## Documentação

[NOVA Framework Docs](https://github.com/NoVaPTdev).

## Licença

Parte do ecossistema NOVA Framework.
