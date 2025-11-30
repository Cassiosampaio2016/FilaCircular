# Fila Circular em TypeScript

Este projeto implementa uma **estrutura de dados Fila Circular**, utilizando TypeScript e exibindo o funcionamento no console e alertas no navegador.

##  O que é uma Fila Circular?

Uma Fila Circular é uma variação da fila tradicional onde o último elemento retorna ao início do array, permitindo reutilização das posições vazias — evitando deslocamentos.

Ela usa:

- `inicio` → posição do primeiro elemento  
- `fim` → onde o próximo elemento será inserido  
- `quantidade` → total de elementos  
- `capacidade` → tamanho máximo da fila  

Tudo controlado via módulo `%`.

---

##  Funcionalidades da Classe

- Adicionar elemento no final (`addFinal`)
- Remover elemento do início (`remover`)
- Verificar o primeiro elemento (`verificarInicio`)
- Mostrar o estado da fila (`exibir`)
- Verificar se está cheia (`filaCheia`)
- Verificar se está vazia (`estaVazio`)
- Ver capacidade máxima
- Ver quantidade atual
- Ver quanto ainda pode ser inserido