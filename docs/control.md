---
title: "1.5 Controle"
upstream_sha256: "76c67b9b5e8b5c4135e0fec1e2a150392e11b815dc9c47549b871e5b2ac78af1"
---

# 1.5 Controle

O poder expressivo das funções que conseguimos definir até aqui é muito limitado, porque ainda não apresentamos uma forma de fazer comparações e de executar operações diferentes conforme o resultado de uma comparação. As *instruções de controle* (*control statements*) nos dão essa capacidade. São instruções que controlam o fluxo de execução de um programa com base nos resultados de comparações lógicas.

As instruções de controle diferem das expressões que estudamos até agora. Elas não têm um valor, como uma expressão tem. Em vez disso, executar uma instrução de controle determina o que o interpretador deve fazer em seguida.

## Instruções {#statements}

Já vimos três tipos de instrução (*statement*): a atribuição, a instrução `def` e a instrução `return`. Essas linhas de código Python não são, elas próprias, expressões, embora todas contenham expressões como componentes.

Em vez de serem avaliadas, as instruções são *executadas*. Cada instrução descreve alguma mudança no estado do interpretador, e executá-la aplica essa mudança. Como vimos com as instruções `return` e de atribuição, executar instruções pode envolver a avaliação das subexpressões que elas contêm.

O corpo de uma função é uma sequência de instruções. Em Python, uma expressão pode ser escrita sozinha em uma linha; nesse caso, ela é tratada como uma instrução e chamada de *instrução de expressão* (*expression statement*). O valor dessa expressão é descartado.

Por exemplo, deixar de fora a palavra-chave `return` no exemplo abaixo faz de `mul(x, x)` uma instrução de expressão. Assim, `x` é multiplicado por ele mesmo, mas o resultado é descartado em vez de retornado.

```python
>>> def square(x):
        mul(x, x) # Cuidado! Esta chamada não retorna um valor.

>>> print(square(3))
None
>>> y = square(4)
>>> print(y)
None
```

Para fazer algo com o valor de uma expressão, ela precisa fazer parte de alguma instrução maior, como uma atribuição ou uma instrução `return`.

```python
>>> def square(x):
        return mul(x, x)

>>> print(square(3))
9
>>> y = square(4)
>>> print(y)
16
```

Às vezes faz sentido, sim, ter uma função cujo corpo é uma expressão, quando se chama uma função não pura como `print`. Porém, exibir um valor com `print` não o retorna, e por isso esse valor não fica disponível para ser atribuído ou combinado de outra forma.

```python
>>> def print_square(x):
        print(mul(x, x))
>>> print_square(3)
9
>>> y = print_square(4)
16
>>> print(y)
None
```

A tarefa do interpretador Python é executar programas, que são sequências de instruções. No entanto, boa parte do trabalho interessante da computação vem da avaliação de expressões. As instruções controlam quais expressões são avaliadas em um programa, em que ambientes elas são avaliadas e o que acontece com seus resultados.

## Instruções Compostas {#compound-statements}

Uma instrução simples é uma única linha que não termina em dois-pontos. Uma instrução composta (*compound statement*) tem esse nome porque é composta de outras instruções (simples e compostas). Instruções compostas costumam ocupar várias linhas e começam com um cabeçalho de uma linha terminado em dois-pontos, que identifica o tipo da instrução. Um cabeçalho junto com um bloco (*suite*) indentado de instruções forma uma cláusula (*clause*). Uma instrução composta consiste em uma ou mais cláusulas:

```
<header>:
    <statement>
    <statement>
    ...
<separating header>:
    <statement>
    <statement>
    ...
...
```

Podemos entender as instruções que já apresentamos nesses termos.

- Instruções de expressão, instruções `return` e instruções de atribuição são instruções simples.
- Uma instrução `def` é uma instrução composta. O bloco que vem depois do cabeçalho `def` define o corpo da função.

Regras de avaliação específicas para cada tipo de cabeçalho determinam quando e se as instruções do seu bloco são executadas. Dizemos que o cabeçalho controla o seu bloco. Por exemplo, no caso das instruções `def`, vimos que a expressão de retorno não é avaliada imediatamente: ela é armazenada para uso posterior, quando a função definida for finalmente chamada.

Agora também podemos entender programas de várias linhas.

- Para executar uma sequência de instruções, execute a primeira instrução. Se essa instrução não redirecionar o controle, prossiga executando o restante da sequência de instruções, se ainda houver alguma.

Essa definição expõe a estrutura essencial de uma *sequência* definida recursivamente: uma sequência pode ser decomposta em seu primeiro item e no restante de seus itens. O *restante* de uma sequência de instruções é, ele mesmo, uma sequência de instruções! Assim, podemos aplicar essa regra de execução recursivamente.

A consequência importante dessa regra é que as instruções são executadas em ordem, mas as instruções posteriores podem nunca ser alcançadas se o controle for redirecionado.

**Orientação prática.** Ao indentar um bloco, todas as linhas devem ser indentadas na mesma quantidade e da mesma forma (use espaços, não tabulações). Qualquer variação na indentação causa um erro.

## Atribuição Local {#local-assignment}

No início, dissemos que o corpo de uma função definida pelo usuário consistia apenas em uma instrução `return` com uma única expressão de retorno. Na verdade, funções podem definir uma sequência de operações que vai além de uma única expressão.

Sempre que uma função definida pelo usuário é aplicada, a sequência de cláusulas no bloco de sua definição é executada em um ambiente que começa com um quadro local, criado pela chamada dessa função. Uma instrução `return` redireciona o controle: o processo de aplicação da função termina assim que a primeira instrução `return` é executada, e o valor da expressão do `return` é o valor retornado pela função que está sendo aplicada.

Instruções de atribuição podem aparecer dentro do corpo de uma função. Por exemplo, esta função retorna a diferença absoluta entre duas quantidades como porcentagem da primeira, usando um cálculo em duas etapas:

<EnvDiagram src="/diagrams/08e2432f6393fe54434966dfec3af628.html" />

O efeito de uma instrução de atribuição é vincular um nome a um valor no primeiro quadro do ambiente atual. Como consequência, instruções de atribuição dentro do corpo de uma função não podem afetar o quadro global. O fato de as funções só poderem manipular o seu quadro local simplifica muito a programação. Funções puras interagem apenas pelos valores que recebem e retornam, sem afetar o comportamento de outras funções.

É claro que a função `percent_difference` poderia ser escrita como uma única expressão, como mostrado abaixo, mas a expressão de retorno fica mais complexa.

```python
>>> def percent_difference(x, y):
        return 100 * abs(x-y) / x
>>> percent_difference(40, 50)
25.0
```

Até aqui, a atribuição local não aumentou o poder expressivo das nossas definições de função. Ela fará isso quando combinada com outras instruções de controle. Mesmo sozinha, ela pode ser útil para esclarecer o significado de expressões complexas, dando nomes a quantidades intermediárias.

## Instruções Condicionais {#conditional-statements}

<iframe src="https://www.youtube-nocookie.com/embed/dijoBZH44kU" title="Conditional Statements" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

O Python tem uma função embutida para calcular valores absolutos.

```python
>>> abs(-2)
2
```

Gostaríamos de conseguir implementar uma função assim nós mesmos, mas isso exige uma comparação e uma escolha. Queremos expressar que, se `x` for negativo, `abs(x)` retorna `-x`. Além disso, se `x` for 0, `abs(x)` retorna 0. Caso contrário, `x` é positivo, e então `abs(x)` retorna `x`. Em Python, podemos expressar essa escolha com uma instrução condicional (*conditional statement*).

<EnvDiagram src="/diagrams/27568765ee744f72478970ad529d0975.html" />

Uma instrução condicional em Python consiste em uma série de cabeçalhos e blocos: uma cláusula `if` obrigatória, uma sequência opcional de cláusulas `elif` e, por fim, uma cláusula `else` opcional:

```
if <expression>:
    <suite>
elif <expression>:
    <suite>
else:
    <suite>
```

Ao executar uma instrução condicional, cada cláusula é considerada em ordem. O processo computacional de executar uma cláusula condicional é o seguinte.

1. Avalie a expressão do cabeçalho.
2. Se for um valor verdadeiro, execute o bloco. Depois, pule todas as cláusulas seguintes da instrução condicional.

Se a cláusula `else` for alcançada (o que só acontece se todas as expressões de `if` e `elif` forem avaliadas como valores falsos), o bloco dela é executado.

### Valores e Operadores Booleanos {#boolean-values-and-operators}

**Contextos booleanos.** Acima, os procedimentos de execução mencionam “um valor falso” e “um valor verdadeiro”. Diz-se que as expressões dentro dos cabeçalhos de blocos condicionais estão em *contextos booleanos* (*boolean contexts*): o valor-verdade delas importa para o fluxo de controle, mas, fora isso, seus valores não são atribuídos nem retornados. O Python tem vários valores falsos, entre eles 0, `None` e o valor *booleano* `False`. Todos os outros números são valores verdadeiros. No Capítulo 2, veremos que todo tipo de dado embutido no Python tem valores verdadeiros e falsos.

**Valores booleanos.** O Python tem dois valores booleanos, chamados `True` e `False`. Valores booleanos representam valores-verdade em expressões lógicas. As operações de comparação embutidas, `>, <, >=, <=, ==, !=`, retornam esses valores.

```python
>>> 4 < 2
False
>>> 5 >= 5
True
```

O segundo exemplo se lê “5 é maior ou igual a 5” e corresponde à função `ge` do módulo `operator`.

```python
>>> 0 == -0
True
```

Este último exemplo se lê “0 é igual a -0” e corresponde a `eq` do módulo `operator`. Observe que o Python distingue a atribuição (`=`) da comparação de igualdade (`==`), uma convenção compartilhada por muitas linguagens de programação.

**Operadores booleanos.** Três operadores lógicos básicos também vêm embutidos no Python:

```python
>>> True and False
False
>>> True or False
True
>>> not False
True
```

As expressões lógicas têm procedimentos de avaliação correspondentes. Esses procedimentos exploram o fato de que o valor-verdade de uma expressão lógica às vezes pode ser determinado sem avaliar todas as suas subexpressões, um recurso chamado de *avaliação em curto-circuito* (*short-circuiting*).

Para avaliar a expressão `<left> and <right>`:

1. Avalie a subexpressão `<left>`.
2. Se o resultado for um valor falso `v`, a expressão é avaliada como `v`.
3. Caso contrário, a expressão é avaliada como o valor da subexpressão `<right>`.

Para avaliar a expressão `<left> or <right>`:

1. Avalie a subexpressão `<left>`.
2. Se o resultado for um valor verdadeiro `v`, a expressão é avaliada como `v`.
3. Caso contrário, a expressão é avaliada como o valor da subexpressão `<right>`.

Para avaliar a expressão `not <exp>`:

1. Avalie `<exp>`; o valor é `True` se o resultado for um valor falso, e `False` caso contrário.

Esses valores, regras e operadores nos dão uma forma de combinar os resultados de comparações. Funções que fazem comparações e retornam valores booleanos costumam começar com `is`, sem um sublinhado em seguida (por exemplo, `isfinite`, `isdigit`, `isinstance` etc.).

## Iteração {#iteration}

<iframe src="https://www.youtube-nocookie.com/embed/x23Rw591l-s" title="Iteration" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Além de selecionar quais instruções executar, as instruções de controle servem para expressar repetição. Se cada linha de código que escrevemos fosse executada uma única vez, programar seria um exercício muito pouco produtivo. Só com a execução repetida de instruções liberamos todo o potencial dos computadores. Já vimos uma forma de repetição: uma função pode ser aplicada muitas vezes, embora seja definida uma única vez. As estruturas de controle iterativas são outro mecanismo para executar as mesmas instruções muitas vezes.

Considere a sequência dos números de Fibonacci, em que cada número é a soma dos dois anteriores:

```
0, 1, 1, 2, 3, 5, 8, 13, 21, ...
```

Cada valor é construído aplicando repetidamente a regra de somar os dois anteriores. O zero-ésimo e o primeiro são fixados em 0 e 1, de modo que 1 é o segundo item. Por exemplo, o oitavo número de Fibonacci é 21.

Podemos usar uma instrução `while` para calcular o `n`-ésimo número de Fibonacci. Precisamos acompanhar a que valor chegamos (`k`), junto com o k-ésimo valor (`curr`) e o seu antecessor (`pred`). Execute esta função passo a passo e observe como os números de Fibonacci evoluem um a um, vinculados a `curr`.

<EnvDiagram src="/diagrams/7f8ce73bb04ceaec05e6c3ce35d02121.html" />

Lembre-se de que vírgulas separam vários nomes e valores em uma instrução de atribuição. A linha:

```
pred, curr = curr, pred + curr
```

tem o efeito de revincular o nome `pred` ao valor de `curr` e, ao mesmo tempo, revincular `curr` ao valor de `pred + curr`. Todas as expressões à direita de `=` são avaliadas antes que qualquer revinculação aconteça.

Essa ordem dos eventos -- avaliar tudo à direita de `=` antes de atualizar qualquer vínculo à esquerda -- é essencial para que esta função esteja correta.

Uma cláusula `while` contém uma expressão de cabeçalho seguida de um bloco:

```
while <expression>:
    <suite>
```

Para executar uma cláusula `while`:

1. Avalie a expressão do cabeçalho.
2. Se for um valor verdadeiro, execute o bloco e depois volte ao passo 1.

No passo 2, o bloco inteiro da cláusula `while` é executado antes que a expressão do cabeçalho seja avaliada de novo.

Para evitar que o bloco de uma cláusula `while` seja executado indefinidamente, ele deve sempre alterar algum vínculo a cada passagem.

Uma instrução `while` que não termina é chamada de laço infinito. Pressione `<Control>-C` para forçar o Python a parar o laço.

## Testes {#testing}

*Testar* uma função é verificar se o comportamento dela corresponde ao esperado. A nossa linguagem de funções já é complexa o bastante para que precisemos começar a testar nossas implementações.

Um *teste* (*test*) é um mecanismo para fazer essa verificação de forma sistemática. Os testes costumam ter a forma de outra função, que contém uma ou mais chamadas de exemplo à função que está sendo testada. O valor retornado é então comparado com um resultado esperado. Diferentemente da maioria das funções, que pretendem ser gerais, os testes envolvem escolher e validar chamadas com valores específicos de argumentos. Os testes também servem como documentação: mostram como chamar uma função e que valores de argumento são apropriados.

### Asserções {#assertions}

Os programadores usam instruções `assert` para verificar expectativas, como a saída de uma função que está sendo testada. Uma instrução `assert` tem uma expressão em contexto booleano, seguida de uma linha de texto entre aspas (aspas simples ou duplas servem, mas seja consistente), que será exibida se a expressão for avaliada como um valor falso.

```python
>>> assert fib(8) == 21, 'The 8th Fibonacci number should be 21'
```

Quando a expressão afirmada é avaliada como um valor verdadeiro, executar uma instrução `assert` não tem efeito. Quando ela é um valor falso, `assert` causa um erro que interrompe a execução.

Uma função de teste para `fib` deve testar vários argumentos, incluindo valores extremos de `n`.

```python
>>> def fib_test():
        assert fib(1) == 1, 'The 1st Fibonacci number should be 1'
        assert fib(3) == 2, 'The 3rd Fibonacci number should be 2'
        assert fib(50) == 12586269025, 'Error at the 50th Fibonacci number'
```

Quando se escreve Python em arquivos, e não diretamente no interpretador, os testes costumam ficar no mesmo arquivo ou em um arquivo vizinho com o sufixo `_test.py`.

### Doctests {#doctests}

O Python oferece um jeito prático de colocar testes simples diretamente na *docstring* de uma função. A primeira linha de uma *docstring* deve conter uma descrição de uma linha da função, seguida de uma linha em branco. Depois pode vir uma descrição detalhada dos argumentos e do comportamento. Além disso, a *docstring* pode incluir uma sessão interativa de exemplo que chama a função:

```python
>>> def sum_naturals(n):
        """Retorna a soma dos n primeiros números naturais.

        >>> sum_naturals(10)
        55
        >>> sum_naturals(100)
        5050
        """
        total, k = 0, 1
        while k <= n:
            total = total + k
            k = k + 1
        return total
```

Em seguida, a interação pode ser verificada com o [módulo doctest](https://docs.python.org/py3k/library/doctest.html).

```python
>>> from doctest import testmod
>>> testmod()
TestResults(failed=0, attempted=2)
```

Para verificar as interações de *doctest* de uma única função, usamos uma função do `doctest` chamada `run_docstring_examples`. Essa função é (infelizmente) um pouco complicada de chamar. O primeiro argumento é a função a testar. O segundo deve ser sempre o resultado da expressão `globals()`, uma função embutida que retorna o ambiente global. O terceiro argumento é `True`, para indicar que queremos uma saída “verbosa”: um catálogo de todos os testes executados.

```python
>>> from doctest import run_docstring_examples
>>> run_docstring_examples(sum_naturals, globals(), True)
Finding tests in NoName
Trying:
    sum_naturals(10)
Expecting:
    55
ok
Trying:
    sum_naturals(100)
Expecting:
    5050
ok
```

Quando o valor retornado por uma função não corresponde ao resultado esperado, a função `run_docstring_examples` relata esse problema como uma falha de teste.

Quando se escreve Python em arquivos, todos os *doctests* de um arquivo podem ser executados iniciando o Python com a opção de linha de comando do doctest:

```
python3 -m doctest <python_source_file>
```

O segredo de testar com eficácia é escrever (e executar) testes logo depois de implementar novas funções. É até uma boa prática escrever alguns testes antes de implementar, para ter em mente alguns exemplos de entradas e saídas. Um teste que aplica uma única função é chamado de *teste de unidade* (*unit test*). Testes de unidade exaustivos são uma marca de um bom projeto de programa.
