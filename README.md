# Temporizador Pomodoro

Um temporizador Pomodoro simples desenvolvido com Bootstrap 5 e JavaScript puro.

## Funcionalidades

- **Modos de Temporização**:
  - Pomodoro: 25 minutos de foco
  - Pausa Curta: 5 minutos
  - Pausa Longa: 15 minutos

- **Contagem Regressiva**: Exibe o tempo restante em formato MM:SS
- **Animações**: Círculo animado que diminui com o progresso e barra de progresso
- **Som**: Beep sonoro quando o tempo acaba
- **Controles**: Botões para iniciar, pausar e resetar o temporizador
- **Estatísticas**: Rastreamento de Pomodoros completados, tempo total trabalhado e sessões diárias, com histórico salvo localmente

## Como Usar

1. Abra o `index.html` em um navegador web
2. Selecione o modo desejado (Pomodoro, Pausa Curta ou Pausa Longa)
3. Clique em "Iniciar" para começar a contagem regressiva
4. Use "Pausar" para interromper e "Resetar" para reiniciar

## Tecnologias Utilizadas

- HTML5
- CSS3 (com animações)
- Bootstrap 5
- JavaScript (ES6+)

## Estrutura do Projeto

```text
├── index.html          # Página principal
├── script.js           # Lógica do temporizador
├── stats.js            # Lógica de estatísticas e persistência
├── style/
│   └── style.css       # Estilos e animações
└── README.md           # Este arquivo
```
