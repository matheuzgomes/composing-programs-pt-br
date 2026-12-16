---
title: "3.1 Introdução"
upstream_sha256: "d7b747f9cb75564a03b30483cd0f5b99bf322d7c34cb94620e200fe8d4504460"
---

# 3.1 Introdução

Os Capítulos 1 e 2 descrevem a conexão estreita entre dois elementos fundamentais da programação: funções, que expressam comportamento, e dados, que expressam informação. Vimos como as funções podem ser manipuladas como dados com o uso de funções de ordem superior. Vimos também como os dados podem ganhar comportamento por meio de um sistema de objetos. Estudamos ainda técnicas para organizar programas grandes, como a abstração funcional, a abstração de dados e as classes. Esses conceitos centrais formam uma base sólida para construir programas modulares, de fácil manutenção e extensíveis.

Este capítulo trata do terceiro elemento fundamental da programação: os próprios programas. Um programa em Python é apenas uma coleção de texto. Só pelo processo de interpretação realizamos alguma computação significativa a partir desse texto. Uma linguagem de programação como o Python é útil porque podemos definir um *interpretador* (*interpreter*), um programa que executa os procedimentos de avaliação e de execução do Python. Não é exagero considerar esta a ideia mais fundamental da programação: um interpretador, que determina o significado das expressões de uma linguagem de programação, é apenas mais um programa.

## Linguagens de Programação {#programming-languages}

As linguagens de programação variam muito em sua estrutura sintática, em seus recursos e em seu domínio de aplicação. Entre as linguagens de propósito geral, as funções estão por toda parte. Por outro lado, existem linguagens poderosas que não têm um sistema de objetos, nem mutação, nem mesmo estruturas de controle como as instruções `while` e `for`. Como exemplo de uma linguagem poderosa sem nenhum desses recursos, vamos apresentar a linguagem [Gleam](https://en.wikipedia.org/wiki/Gleam_(programming_language)).

Aprender uma nova linguagem é uma oportunidade de ver quanto do que você aprendeu sobre programação no Python se aplica de forma mais geral. O Python e o Gleam (e muitas outras linguagens) compartilham muitos conceitos, como a forma de procurar nomes nos ambientes (chamada de escopo estático) e o que acontece quando funções são chamadas.

Aprender uma nova linguagem também pode apresentar a você conceitos novos. O Gleam é uma excelente linguagem para aprender casamento de padrões (*pattern matching*) e tipos de dado algébricos (como em Rust, TypeScript, Swift e outras), tratamento de erros baseado em valores (como em Rust, Go, Elm e outras) e trabalho com dados imutáveis (como em Rust, Erlang, Scala, OCaml, Haskell e outras). Para quem quer aprender Rust, uma linguagem que se tornou imensamente popular para desenvolver aplicações confiáveis e de alto desempenho, aprender Gleam primeiro é um caminho natural.

## Interpretadores {#interpreters}

Este capítulo também trata do projeto de interpretadores e dos processos computacionais que eles criam ao executar programas. A ideia de projetar um interpretador para uma linguagem de programação geral pode parecer assustadora. Afinal, interpretadores são programas que podem executar qualquer computação possível, dependendo da entrada. No entanto, muitos interpretadores têm uma estrutura comum elegante: duas funções mutuamente recursivas. A primeira avalia expressões em ambientes; a segunda aplica funções a argumentos.

Essas funções são recursivas no sentido de que são definidas uma em termos da outra: aplicar uma função exige avaliar as expressões do seu corpo, enquanto avaliar uma expressão pode envolver a aplicação de uma ou mais funções.

O Gleam foi escolhido em parte porque a sua abordagem de tipos e de casamento de padrões é muito adequada para implementar um interpretador.
