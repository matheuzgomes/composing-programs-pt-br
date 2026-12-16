---
title: "2.8 Avaliação Preguiçosa"
upstream_sha256: "72bc5d1e9591bcda2f865dba750fef2c658062ee3cadbe8292d66c9978483359"
---

# 2.8 Avaliação Preguiçosa

O Python não executa o corpo de uma função recém-criada: ele espera até que essa função seja chamada. Definir uma função cria a possibilidade de calcular resultados para qualquer entrada, mas o cálculo em si só acontece quando é pedido.

Esse padrão de preparar um cálculo possível, mas só executá-lo quando solicitado, pode se estender a outros tipos de objeto além das funções. Nesta seção, estendemos o padrão às sequências e criamos objetos que sabem calcular os itens de uma sequência em ordem, mas só os calculam quando são solicitados.

**Avaliação Preguiçosa.** De modo geral, o termo *avaliação preguiçosa* (*lazy evaluation*) descreve preparar um cálculo e adiá-lo até que seja necessário. Ela contrasta com a *avaliação ávida* (*eager evaluation*), termo que descreve o cálculo feito assim que é descrito. Exemplos simples de cada uma são as funções `lazy_fib` e `eager_fib` abaixo, que retornam números de Fibonacci. (O item no índice -2 é o penúltimo item de uma lista, e -1 é o índice do último.)

```python
>>> eager_cache = [0, 1]
>>> for _ in range(2, 100):
        eager_cache.append(eager_cache[-2] + eager_cache[-1])
>>> def eager_fib(n):
        assert n < 100
        return eager_cache[n]

>>> lazy_cache = [0, 1]
>>> def lazy_fib(n):
        while len(lazy_cache) < n + 1:
            lazy_cache.append(lazy_cache[-2] + lazy_cache[-1])
        return lazy_cache[n]

>>> eager_fib(15), lazy_fib(15)
(610, 610)
>>> eager_fib(10), lazy_fib(10)
(55, 55)
>>> eager_fib(20), lazy_fib(20)
(6765, 6765)
```

A avaliação preguiçosa pode ser útil tanto para a eficiência quanto para a interatividade. Se criássemos uma lista longa de valores e só alguns deles fossem usados para calcular o resultado final que nos interessa, criar o restante seria ineficiente. Além disso, quando um software é usado de forma interativa, o usuário costuma fazer uma série de pedidos, e o software deve estar preparado para responder a cada um deles, mas sem executar o cálculo antes de o pedido chegar. A avaliação preguiçosa também pode ser mais flexível, como no exemplo acima: `eager_fib` fica limitada a valores de n menores que 100, enquanto `lazy_fib` é limitada apenas pela memória do computador.

**Sequências Implícitas.** Uma sequência pode ser representada sem que cada item seja armazenado explicitamente na memória do computador. Ou seja, podemos construir um objeto que dá acesso a todos os itens de um conjunto de dados sequencial sem calcular o valor de cada item com antecedência. Em vez disso, calculamos os itens sob demanda.

Um exemplo dessa ideia aparece no tipo de contêiner `range`, apresentado na Seção 2.2. Um `range` representa uma sequência consecutiva e limitada de números inteiros. No entanto, os itens dessa sequência não ficam representados explicitamente na memória. Quando um item é pedido a um `range`, ele é calculado. Por isso, podemos representar intervalos muito grandes de inteiros sem usar grandes blocos de memória. Somente as extremidades do intervalo são armazenadas como parte do objeto `range`.

```python
>>> r = range(10000, 1000000000)
>>> r[45006230]
45016230
```

Neste exemplo, os 999.990.000 inteiros do intervalo não são todos armazenados quando a instância de intervalo é construída. Em vez disso, o objeto de intervalo soma o primeiro item, 10.000, ao índice 45.006.230 para produzir o item 45.016.230. Calcular valores sob demanda, em vez de buscá-los em uma representação já existente, é outro exemplo de avaliação preguiçosa.

## Iteradores {#iterators}

O Python e muitas outras linguagens de programação oferecem uma forma unificada de processar sequencialmente os itens de um valor contêiner, chamada iterador. Um *iterador* (*iterator*) é um objeto que dá acesso sequencial a valores, um por um.

A abstração de iterador é um mecanismo para obter o próximo item da sequência que está sendo processada, o que faz o iterador avançar. Em Python, é possível obter um iterador para qualquer contêiner, como uma lista ou um intervalo, chamando a função embutida (*built-in function*) `iter`. O conteúdo do iterador pode ser acessado chamando a função embutida `next`.

```python
>>> primes = [2, 3, 5, 7]
>>> type(primes)
<class 'list'>
>>> iterator = iter(primes)
>>> type(iterator)
<class 'list_iterator'>
>>> next(iterator)
2
>>> next(iterator)
3
>>> next(iterator)
5
```

Em Python, chamar `next` em um iterador que já avançou além do último item da sequência que ele representa é um erro.

```python
>>> next(iterator)
7
>>> next(iterator)
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
StopIteration
```

Um iterador mantém um estado local (*local state*) para representar a sua posição em uma sequência. Cada vez que `next` é chamada, essa posição avança. Dois iteradores separados podem acompanhar duas posições diferentes na mesma sequência. Já dois nomes para o mesmo iterador compartilham uma posição, porque ambos são nomes do mesmo objeto iterador.

```python
>>> r = range(3, 13)
>>> s = iter(r)  # 1º iterador sobre r
>>> next(s)
3
>>> next(s)
4
>>> t = iter(r)  # 2º iterador sobre r
>>> next(t)
3
>>> next(t)
4
>>> u = t        # Nome alternativo para o 2º iterador
>>> next(u)
5
>>> next(u)
6
```

Avançar o segundo iterador não afeta o primeiro. Como o último valor retornado pelo primeiro iterador foi 4, ele está posicionado para retornar 5 em seguida. Já o segundo iterador está posicionado para retornar 7.

```python
>>> next(s)
5
>>> next(t)
7
```

Chamar `iter` em um iterador retorna esse mesmo iterador, não uma cópia. O Python tem esse comportamento para que o programador possa chamar `iter` em um valor e obter um iterador sem se preocupar se o valor é um iterador ou um contêiner.

```python
>>> v = iter(t)  # Outro nome alternativo para o 2º iterador
>>> next(v)
8
>>> next(u)
9
>>> next(t)
10
```

A utilidade dos iteradores vem do fato de que a série de dados subjacente a um iterador pode não estar representada explicitamente na memória. Um iterador oferece um mecanismo para considerar, um de cada vez, cada valor de uma série, sem que todos esses itens precisem ser armazenados ao mesmo tempo. Quando o próximo item é pedido a um iterador, ele pode ser calculado sob demanda em vez de ser buscado na memória, o que é um exemplo de avaliação preguiçosa.

Os intervalos conseguem calcular os itens de uma sequência de forma preguiçosa porque a sequência representada é uniforme, e qualquer item é fácil de calcular a partir dos limites inicial e final do intervalo. Os iteradores permitem a geração preguiçosa de uma classe bem mais ampla de conjuntos de dados sequenciais subjacentes, porque não precisam dar acesso a itens arbitrários da sequência. Eles só precisam calcular o próximo item da sequência, em ordem, cada vez que outro item é pedido. O *acesso sequencial* (*sequential access*) a dados sequenciais não é tão flexível quanto o acesso a itens arbitrários de uma sequência (chamado *acesso aleatório*, ou *random access*), mas costuma bastar para aplicações de processamento de dados.

## Iteráveis {#iterables}

Qualquer valor que possa produzir iteradores é chamado de valor *iterável* (*iterable*). Em Python, um valor iterável é qualquer coisa que possa ser passada à função embutida `iter`. Os iteráveis incluem valores de sequência, como *strings* e tuplas, e também outros contêineres, como conjuntos e dicionários.

```python
>>> d = {'one': 1, 'two': 2, 'three': 3}
>>> d
{'one': 1, 'two': 2, 'three': 3}
>>> k = iter(d)
>>> next(k)
'one'
>>> next(k)
'two'
>>> v = iter(d.values())
>>> next(v)
1
>>> next(v)
2
```

Os iteradores também são iteráveis, porque podem ser passados à função `iter`.

## Iteradores Embutidos {#built-in-iterators}

Várias funções embutidas recebem valores iteráveis como argumentos e retornam iteradores. Essas funções são muito usadas no processamento preguiçoso de sequências.

A função `map` é preguiçosa: chamá-la não executa o cálculo necessário para obter os itens do seu resultado. Em vez disso, é criado um objeto iterador que pode retornar resultados quando consultado com `next`. Podemos observar isso no exemplo a seguir, em que a chamada a `print` é adiada até que o item correspondente seja pedido ao iterador `doubled`.

```python
>>> def double_and_print(x):
        print('***', x, '=>', 2*x, '***')
        return 2*x
>>> s = range(3, 7)
>>> doubled = map(double_and_print, s)  # double_and_print ainda não foi chamada
>>> next(doubled)                       # double_and_print chamada uma vez
*** 3 => 6 ***
6
>>> next(doubled)                       # double_and_print chamada de novo
*** 4 => 8 ***
8
>>> list(doubled)                       # double_and_print chamada mais duas vezes
*** 5 => 10 ***
*** 6 => 12 ***
[10, 12]
```

As funções `filter`, `zip` e `reversed` também retornam iteradores.

## Instruções For {#for-statements}

A instrução `for` do Python opera sobre iteradores. Qualquer objeto iterável pode ser o valor da `<expression>` no cabeçalho de uma instrução `for`:

```
for <name> in <expression>:
    <suite>
```

Para executar uma instrução `for`, o Python avalia a `<expression>` do cabeçalho, que deve produzir um valor iterável. Em seguida, chama `iter` nesse valor. Até que uma exceção `StopIteration` seja levantada, o Python chama `next` repetidamente nesse iterador, vincula o resultado ao `<name>` da instrução `for` e executa o `<suite>`.

```python
>>> counts = [1, 2, 3]
>>> for item in counts:
        print(item)
1
2
3
```

No exemplo acima, a lista `counts` fornece um iterador de lista. A instrução `for` então chama `next` nesse iterador repetidamente e atribui o valor retornado a `item` a cada vez. Esse processo continua até que o iterador levante uma exceção `StopIteration`, momento em que a execução da instrução `for` termina.

## Geradores e Instruções Yield {#generators-and-yield-statements}

Um *gerador* (*generator*) é um iterador retornado por uma classe especial de função, chamada *função geradora* (*generator function*). As funções geradoras se distinguem das funções comuns por usarem instruções `yield` para produzir os itens de uma sequência.

Um gerador controla a execução da sua função geradora, que roda até que a próxima instrução `yield` seja executada cada vez que `next` é chamada no gerador.

```python
>>> def letters_generator():
        current = 'a'
        while current <= 'd':
            yield current
            current = chr(ord(current)+1)

>>> for letter in letters_generator():
        print(letter)
a
b
c
d
```

A instrução `yield` indica que estamos definindo uma função geradora. Quando é chamada, uma função geradora não retorna um valor produzido em particular, e sim um `generator` (que é um tipo de iterador) capaz de produzir os valores. Chamar `next` no gerador retoma a execução da função geradora do ponto em que ela havia parado, até que outra instrução `yield` seja executada.

Na primeira vez que `next` é chamada, o programa executa as instruções do corpo da função `letters_generator` até encontrar a instrução `yield`. Então ele faz uma pausa e retorna o valor de `current`. A instrução `yield` não sai da função geradora nem remove o seu ambiente. Em vez disso, a execução do corpo da função geradora continua quando `next` é chamada de novo, exatamente de onde havia parado. Os valores de `current` e de quaisquer outros nomes vinculados no escopo de `letters_generator` são preservados entre as chamadas seguintes a `next`.

Podemos percorrer o gerador chamando `next` manualmente:

```python
>>> letters = letters_generator()
>>> type(letters)
<class 'generator'>
>>> next(letters)
'a'
>>> next(letters)
'b'
>>> next(letters)
'c'
>>> next(letters)
'd'
>>> next(letters)
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
StopIteration
```

O gerador não começa a executar nenhuma das instruções do corpo da sua função geradora até que `next` seja chamada nele pela primeira vez. O gerador levanta uma exceção `StopIteration` sempre que a sua função geradora termina.

As funções geradoras permitem a avaliação preguiçosa de sequências arbitrárias. Qualquer sequência de valores pode ser definida com uma função geradora, mas nenhum deles é calculado até que `next` seja chamada no gerador para pedi-los.

**Produzindo a partir de um iterável.** Uma instrução `yield from` produz todos os itens de um iterável. Ela equivale a percorrer o iterável e produzir cada item. As duas implementações de `range_twice` a seguir são equivalentes.

```python
>>> def range_twice(a, b):
        yield from range(a, b)
        yield from range(a, b)
>>> list(range_twice(2, 6))
[2, 3, 4, 5, 2, 3, 4, 5]
>>> def range_twice(a, b):
        for x in range(a, b):
            yield x
        for x in range(a, b):
            yield x
>>> list(range_twice(2, 6))
[2, 3, 4, 5, 2, 3, 4, 5]
```

**Vários Geradores.** Várias chamadas à mesma função geradora criam vários geradores, e cada um guarda o seu próprio ambiente e a sua posição no corpo da função. O exemplo abaixo mostra três geradores e o resultado de chamar `next` várias vezes em cada um.

```python
>>> def squares_and_cubes(n):
        while n < 5:
            yield n * n
            yield n * n * n
            n = n + 1
>>> a = squares_and_cubes(3)  # 9, 27, 16, 64
>>> next(a)
9
>>> b = squares_and_cubes(3)  # 9, 27, 16, 64
>>> next(a)
27
>>> next(b)  # b não é afetado pelas chamadas a next(a)
9
>>> next(a)
16
>>> c = squares_and_cubes(2)  # 4, 8, 9, 27, 16, 64
>>> next(c)
4
>>> for v in b:
        print('the next item in b is', v)
the next item in b is 27
the next item in b is 16
the next item in b is 64
>>> list(c)
[8, 9, 27, 16, 64]
>>> list(c)  # c não tem mais itens
[]
>>> list(a)
[64]
```

**Geradores Infinitos.** Como o corpo de uma função geradora é executado de forma preguiçosa, ela pode, em princípio, calcular e produzir um número infinito de valores sem que o programa rode para sempre, desde que apenas um prefixo desses valores seja pedido com `next` ou `for`.

Por exemplo, esta função percorre todos os quadrados de números positivos.

```python
>>> def squares(n):
        while True:
            yield n * n
            n = n + 1
>>> all_squares = squares(1)
>>> [next(all_squares), next(all_squares), next(all_squares)]
[1, 4, 9]
```

No entanto, chamar `list(squares(1))` iniciaria um cálculo infinito, que usaria toda a memória disponível e depois falharia com um erro.

## Geradores Recursivos {#recursive-generators}

Uma função geradora pode chamar a si mesma. Toda chamada a uma função geradora retorna um gerador, e por isso o resultado da chamada recursiva exige o processamento desse gerador, na maioria das vezes com uma instrução `for`.

A função `partitions`, definida na Seção 2.3, retornava uma lista das partições de n usando partes de tamanho até m. Aquela função calcula todas as partições de forma ávida. A versão abaixo calcula as mesmas partições de forma preguiçosa.

```python
>>> def partitions_gen(n: int, m: int):
        """Gera as partições de n usando partes de até m.
        Cada partição é representada como uma lista encadeada.
        """
        if n == 0:
            yield () # a partição vazia
        elif n > 0 and m > 0:
            for p in partitions_gen(n-m, m):
                yield Link(m, p)
            yield from partitions_gen(n, m-1)
```

A função `partitions_gen` é ao mesmo tempo mais curta e mais eficiente. Mesmo quando todas as partições são necessárias, a função geradora é mais eficiente, porque não copia o conteúdo de listas menores para listas maiores (o que `partitions` faz com a expressão `with_m + without_m`). No entanto, a principal vantagem de eficiência aparece quando apenas um subconjunto das partições é necessário. Em vez de criar todas as partições possíveis, `partitions_gen` cria só as que são necessárias.

**Comparação de Eficiência.** Imprimir apenas os 10 primeiros itens de `partitions(55, 20)` leva cerca de 5 segundos em um notebook comum, porque a função cria uma lista com todas as 385.528 partições e faz 5.475.736 chamadas recursivas a `partitions`.

```python
>>> for p in partitions(55, 20)[:10]:
        print(p)
(20 20 15)
(20 20 14 1)
(20 20 13 2)
(20 20 13 1 1)
(20 20 12 3)
(20 20 12 2 1)
(20 20 12 1 1 1)
(20 20 11 4)
(20 20 11 3 1)
(20 20 11 2 2)
```

As mesmas 10 partições podem ser impressas chamando `next` 10 vezes em um gerador retornado por `partitions_gen`. Essa abordagem leva cerca de 20 microssegundos, mais de 200.000 vezes mais rápido. Ela cria apenas as 10 partições de 55 que foram pedidas e, no total, faz só 45 partições (contando as partições de números menores) em apenas 135 chamadas recursivas.

```python
>>> parts = partitions_gen(55, 20)
>>> for _ in range(10):
        print(next(parts))
(20 20 15)
(20 20 14 1)
(20 20 13 2)
(20 20 13 1 1)
(20 20 12 3)
(20 20 12 2 1)
(20 20 12 1 1 1)
(20 20 11 4)
(20 20 11 3 1)
(20 20 11 2 2)
```

A tabela abaixo resume o trabalho necessário para imprimir as 10 primeiras partições de 55 usando partes de tamanho até 20. As partições criadas incluem as partições de números menores construídas pelo caminho, contadas como o número de instâncias de `Link` construídas.

|  | **`partitions`** | **`partitions_gen`** |
| --- | --- | --- |
| Tempo | cerca de 5.000.000 de microssegundos | cerca de 20 microssegundos |
| Partições criadas | 5.901.019 | 45 |
| Chamadas recursivas | 5.475.736 | 135 |

Esse ganho de velocidade cresce à medida que `n` e `m` crescem. Entradas que esgotariam a memória e levariam bilhões de anos com `partitions` são executadas instantaneamente com `partitions_gen`, desde que apenas um pequeno número de partições seja pedido com `next`.

```python
>>> parts = partitions_gen(1000, 300)
>>> for _ in range(10):
        print(next(parts))
(300 300 300 100)
(300 300 300 99 1)
(300 300 300 98 2)
(300 300 300 98 1 1)
(300 300 300 97 3)
(300 300 300 97 2 1)
(300 300 300 97 1 1 1)
(300 300 300 96 4)
(300 300 300 96 3 1)
(300 300 300 96 2 2)
```

Em contraste, `partitions(1000, 300)` construiria uma lista com todas as $2.4 \times 10^{31}$ partições de 1000 usando partes de tamanho até 300, criando cerca de $2.3 \times 10^{33}$ partições no total durante cerca de $1.2 \times 10^{33}$ chamadas recursivas. Mesmo com memória ilimitada, à taxa medida acima de cerca de 1 microssegundo por chamada recursiva, esse cálculo levaria cerca de $4 \times 10^{19}$ anos, o que é bilhões de vezes mais do que a idade do universo.
