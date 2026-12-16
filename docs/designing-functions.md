---
title: "1.4 Projetando Funções"
upstream_sha256: "0a4658eae8fa691489046a7a06383e41c9825531e0951173696ee124e5cb6116"
---

# 1.4 Projetando Funções

<iframe src="https://www.youtube-nocookie.com/embed/FzbVzGnVBB4" title="Designing Functions" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Funções são um ingrediente essencial de todo programa, grande ou pequeno, e são o nosso principal meio de expressar processos computacionais em uma linguagem de programação. Até aqui, discutimos as propriedades formais das funções e como elas são aplicadas. Agora vamos tratar do que faz uma função ser boa. No fundo, as qualidades de uma boa função reforçam a ideia de que funções são abstrações.

- Cada função deve ter exatamente uma tarefa. Essa tarefa deve ser identificável por um nome curto e descritível em uma única linha de texto. Funções que executam várias tarefas em sequência devem ser divididas em várias funções.
- *Don’t repeat yourself* (não se repita) é um princípio central da engenharia de software. O chamado princípio DRY diz que vários fragmentos de código não devem descrever lógica redundante. Em vez disso, essa lógica deve ser implementada uma vez, receber um nome e ser aplicada várias vezes. Se você se pegar copiando e colando um bloco de código, provavelmente encontrou uma oportunidade de abstração funcional (*functional abstraction*).
- Funções devem ser definidas de forma geral. Elevar ao quadrado não está na biblioteca do Python justamente porque é um caso particular da função `pow`, que eleva números a potências arbitrárias.

Essas diretrizes melhoram a legibilidade do código, reduzem o número de erros e muitas vezes diminuem a quantidade total de código escrito. Decompor uma tarefa complexa em funções concisas é uma habilidade que exige experiência para dominar. Felizmente, o Python oferece vários recursos para apoiar seu esforço.

## Documentação {#documentation}

Uma definição de função muitas vezes inclui uma documentação que descreve a função, chamada de *docstring*, que deve ser indentada junto com o corpo da função. Por convenção, *docstrings* ficam entre aspas triplas. A primeira linha descreve a tarefa da função em uma linha. As linhas seguintes podem descrever os argumentos e esclarecer o comportamento da função:

```python
>>> def pressure(v, t, n):
        """Calcula a pressão, em pascals, de um gás ideal.

        Aplica a lei dos gases ideais: https://en.wikipedia.org/wiki/Ideal_gas_law

        v -- volume do gás, em metros cúbicos
        t -- temperatura absoluta, em kelvins
        n -- partículas de gás
        """
        k = 1.38e-23  # constante de Boltzmann
        return n * k * t / v
```

Quando você chama `help` com o nome de uma função como argumento, vê a *docstring* dela (digite `q` para sair da ajuda do Python).

```python
>>> help(pressure)
```

Ao escrever programas em Python, inclua *docstrings* em todas as funções, exceto nas mais simples. Lembre-se: o código é escrito uma única vez, mas muitas vezes é lido várias vezes. A documentação do Python inclui [diretrizes para docstrings](https://www.python.org/dev/peps/pep-0257/) que mantêm a consistência entre diferentes projetos em Python.

**Comentários.** Em Python, comentários podem ser colocados no fim de uma linha, depois do símbolo `#`. Por exemplo, o comentário `constante de Boltzmann` acima descreve `k`. Esses comentários nunca aparecem no `help` do Python e são ignorados pelo interpretador. Eles existem só para os humanos.

## Valores Padrão de Argumentos {#default-argument-values}

Uma consequência de definir funções gerais é o surgimento de argumentos adicionais. Funções com muitos argumentos podem ser incômodas de chamar e difíceis de ler.

Em Python, podemos fornecer valores padrão (*default values*) para os argumentos de uma função. Ao chamar essa função, os argumentos com valor padrão são opcionais. Se eles não forem fornecidos, o valor padrão é vinculado ao nome do parâmetro formal. Por exemplo, se uma aplicação costuma calcular a pressão de um mol de partículas, esse valor pode ser dado como padrão:

```python
>>> def pressure(v, t, n=6.022e23):
        """Calcula a pressão, em pascals, de um gás ideal.

        v -- volume do gás, em metros cúbicos
        t -- temperatura absoluta, em kelvins
        n -- partículas de gás (padrão: um mol)
        """
        k = 1.38e-23  # constante de Boltzmann
        return n * k * t / v
```

Neste exemplo, o símbolo `=` significa duas coisas diferentes, dependendo do contexto em que é usado. No cabeçalho da instrução `def`, `=` não faz uma atribuição: ele indica um valor padrão a ser usado quando a função `pressure` for chamada. Já a instrução de atribuição a `k` no corpo da função vincula o nome `k` a uma aproximação da constante de Boltzmann.

```python
>>> pressure(1, 273.15)
2269.974834
>>> pressure(1, 273.15, 3 * 6.022e23)
6809.924502
```

A função `pressure` é definida para receber três argumentos, mas apenas dois são fornecidos na primeira expressão de chamada acima. Nesse caso, o valor de `n` vem do padrão definido na instrução `def`. Se um terceiro argumento for fornecido, o padrão é ignorado.

Como regra geral, a maioria dos valores de dados usados no corpo de uma função deve ser expressa como valor padrão de argumentos nomeados, para que sejam fáceis de inspecionar e possam ser alterados por quem chama a função. Alguns valores que nunca mudam, como a constante fundamental `k`, podem ser vinculados no corpo da função ou no quadro global.
