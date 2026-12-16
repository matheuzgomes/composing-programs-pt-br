---
title: "2.7 Abstração de Objetos"
upstream_sha256: "c54d762fd45d8d25167aa271dd3c8c72e6def5562f789112e5144ac1dbd96e78"
---

# 2.7 Abstração de Objetos

O sistema de objetos permite que os programadores construam e usem representações abstratas de dados. Um último passo no projeto do comportamento de classes definidas pelo usuário é especificar como suas instâncias podem usar a sintaxe embutida do Python, como imprimir, exibir, somar, chamar e indexar objetos.

Um conceito central na abstração de objetos (*object abstraction*) é o de *função genérica* (*generic function*), que é uma função capaz de aceitar valores de vários tipos diferentes. A forma mais comum de o Python implementar funções genéricas é por meio de interfaces compartilhadas.

## Conversão para String {#string-conversion}

Para representar dados de forma eficaz, o valor de um objeto deve se comportar como o tipo de dado que ele pretende representar, o que inclui produzir uma representação de si mesmo em forma de *string*. As representações em *string* de valores de dados são especialmente importantes em uma linguagem interativa como o Python, que exibe automaticamente a representação em *string* dos valores das expressões em uma sessão interativa (*interactive session*).

Os valores do tipo *string* são um meio fundamental para comunicar informação entre pessoas. Sequências de caracteres podem ser exibidas em uma tela, impressas em papel, lidas em voz alta, convertidas para braille ou transmitidas em código Morse. As *strings* também são fundamentais na programação porque podem representar expressões Python.

O Python estabelece que todos os objetos devem produzir duas representações diferentes em *string*: uma que é um texto interpretável por pessoas e outra que é uma expressão interpretável pelo Python. A função construtora (*constructor*) das *strings*, `str`, retorna uma *string* legível por pessoas. Sempre que possível, a função `repr` retorna uma expressão Python cujo valor é um objeto igual. A *docstring* de *repr* explica essa propriedade:

```
repr(object) -> string

Return the canonical string representation of the object.
For most object types, eval(repr(object)) == object.
```

O resultado de chamar `repr` sobre o valor de uma expressão é o que o Python imprime em uma sessão interativa.

```python
>>> 12e12
12000000000000.0
>>> print(repr(12e12))
12000000000000.0
```

Nos casos em que não existe nenhuma representação que avalie para o valor original, o Python costuma produzir uma descrição entre colchetes angulares.

```python
>>> repr(min)
'<built-in function min>'
```

O construtor `str` muitas vezes coincide com `repr`, mas, em alguns casos, fornece uma representação em texto mais fácil de interpretar. Por exemplo, vemos uma diferença entre `str` e `repr` com datas.

```python
>>> from datetime import date
>>> tues = date(2011, 9, 12)
>>> repr(tues)
'datetime.date(2011, 9, 12)'
>>> str(tues)
'2011-09-12'
```

Definir a função `repr` apresenta um novo desafio: queremos que ela se aplique corretamente a todos os tipos de dados, até mesmo àqueles que não existiam quando `repr` foi implementada. Queremos que ela seja uma função genérica, ou *função polimórfica* (*polymorphic function*), isto é, uma função que pode ser aplicada a muitas (*poly*) formas (*morph*) diferentes de dados.

O sistema de objetos oferece, neste caso, uma solução elegante: a função `repr` sempre invoca, em seu argumento, um método chamado `__repr__`.

```python
>>> tues.__repr__()
'datetime.date(2011, 9, 12)'
```

Ao implementar esse mesmo método em classes definidas pelo usuário, podemos estender a aplicabilidade de `repr` a qualquer classe que criarmos no futuro. Esse exemplo destaca outro benefício das expressões de ponto em geral: elas oferecem um mecanismo para estender o domínio de funções existentes a novos tipos de objetos.

O construtor `str` é implementado de maneira parecida: ele invoca, em seu argumento, um método chamado `__str__`.

```python
>>> tues.__str__()
'2011-09-12'
```

Essas funções polimórficas são exemplos de um princípio mais geral: certas funções devem se aplicar a vários tipos de dados. Além disso, uma forma de criar uma função assim é usar um mesmo nome de método, com uma definição diferente em cada classe.

## Métodos Especiais {#special-methods}

Em Python, certos *nomes especiais* (*special names*) são invocados pelo interpretador em circunstâncias especiais. Por exemplo, o método `__init__` de uma classe é invocado automaticamente sempre que um objeto é construído. O método `__str__` é invocado automaticamente na impressão, e `__repr__` é invocado em uma sessão interativa para exibir valores.

Há nomes especiais para muitos outros comportamentos em Python. Alguns dos usados com mais frequência são descritos a seguir.

**Valores verdadeiros e falsos.** Vimos antes que os números em Python têm um valor de verdade. Mais especificamente, 0 é um valor falso e todos os outros números são valores verdadeiros. Na verdade, todos os objetos em Python têm um valor de verdade. Por padrão, os objetos de classes definidas pelo usuário são considerados verdadeiros, mas o método especial `__bool__` pode ser usado para sobrescrever (*override*) esse comportamento. Se um objeto define o método `__bool__`, o Python chama esse método para determinar o seu valor de verdade.

Como exemplo, suponha que queremos que uma conta bancária com saldo 0 seja falsa. Podemos adicionar um método `__bool__` à classe `Account` para criar esse comportamento.

```python
>>> Account.__bool__ = lambda self: self.balance != 0
```

Podemos chamar o construtor `bool` para ver o valor de verdade de um objeto, e podemos usar qualquer objeto em um contexto booleano.

```python
>>> bool(Account('Spock'))
False
>>> if not Account('Spock'):
        print('Spock is broke')
Spock is broke
```

**Operações de sequência.** Já vimos que podemos chamar a função `len` para determinar o comprimento de uma sequência.

```python
>>> len('Go Bears!')
9
```

A função `len` invoca o método `__len__` de seu argumento para determinar o comprimento. Todos os tipos de sequência embutidos implementam esse método.

```python
>>> 'Go Bears!'.__len__()
9
```

O Python usa o comprimento de uma sequência para determinar o seu valor de verdade, se ela não fornecer um método `__bool__`. As sequências vazias são falsas, e as sequências não vazias são verdadeiras.

```python
>>> bool('')
False
>>> bool([])
False
>>> bool('Go Bears!')
True
```

O método `__getitem__` é invocado pelo operador de seleção de item, mas também pode ser invocado diretamente.

```python
>>> 'Go Bears!'[3]
'B'
>>> 'Go Bears!'.__getitem__(3)
'B'
```

**Objetos chamáveis.** Em Python, as funções são objetos de primeira classe (*first-class objects*), então podem ser passadas de um lado para o outro como dados e ter atributos como qualquer outro objeto. O Python também nos permite definir objetos que podem ser “chamados” como funções, incluindo um método `__call__`. Com esse método, podemos definir uma classe que se comporta como uma função de ordem superior (*higher-order function*).

Como exemplo, considere a função de ordem superior a seguir, que retorna uma função que soma um valor constante ao seu argumento.

```python
>>> def make_adder(n):
        def adder(k):
            return n + k
        return adder

>>> add_three = make_adder(3)
>>> add_three(4)
7
```

Podemos criar uma classe `Adder` que define um método `__call__` para oferecer a mesma funcionalidade.

```python
>>> class Adder:
        def __init__(self, n):
            self.n = n
        def __call__(self, k):
            return self.n + k

>>> add_three_obj = Adder(3)
>>> add_three_obj(4)
7
```

Aqui, a classe `Adder` se comporta como a função de ordem superior `make_adder`, e o objeto `add_three_obj` se comporta como a função `add_three`. Borramos ainda mais a linha entre dados e funções.

**Aritmética.** Os métodos especiais também podem definir o comportamento de operadores embutidos como `+` e `*` quando aplicados a objetos definidos pelo usuário. Para oferecer essa generalidade, o Python segue protocolos específicos para aplicar cada operador. Por exemplo, para avaliar expressões que contêm o operador `+`, o Python procura métodos especiais nos operandos esquerdo e direito da expressão. Primeiro, o Python procura um método `__add__` no valor do operando esquerdo e, depois, um método `__radd__` no valor do operando direito. Se um dos dois for encontrado, esse método é invocado com o valor do outro operando como argumento. Um exemplo aparece a seguir. Para quem tiver interesse em mais detalhes, a documentação do Python descreve o conjunto completo de [nomes de método para operadores](https://docs.python.org/py3k/reference/datamodel.html#special-method-names). O livro *Dive into Python 3* tem um capítulo sobre [nomes de método especiais](https://diveintopython3.net/special-method-names.html) que descreve como vários desses nomes especiais são usados.

## Exemplo: Razões {#example-ratios}

Uma razão (*ratio*) de inteiros, também chamada de número racional, é um tipo importante de número. Um número racional como `1/3` ou `17/29` costuma ser escrito assim:

```
<numerator>/<denominator>
```

em que o `<numerator>` e o `<denominator>` são marcadores de posição para valores inteiros. As duas partes são necessárias para caracterizar com exatidão o valor da razão. Dividir de fato os inteiros produz uma aproximação `float`, perdendo a precisão exata dos inteiros.

```python
>>> 1/3
0.3333333333333333
>>> 1/3 == 0.33333333333333330123456789  # Dividir inteiros produz uma aproximação
True
```

No entanto, podemos criar uma representação exata para razões usando uma classe. A classe definida abaixo armazena a razão em sua forma irredutível, dividindo o numerador e o denominador recebidos pelo máximo divisor comum deles. Os métodos especiais fornecem o comportamento adequado ao exibir, somar e multiplicar razões.

```python
>>> from __future__ import annotations
>>> import math
>>> class Ratio:
        "A ratio of integers: numer / denom"
        def __init__(self, n: int, d: int):
            g = math.gcd(n, d)
            self.numer = n // g
            self.denom = d // g
        def __str__(self):
            return f'{self.numer}/{self.denom}'
        def __repr__(self):
            return f'Ratio({self.numer}, {self.denom})'
        def __add__(self, other: Ratio):
            return Ratio(self.numer * other.denom + other.numer * self.denom, self.denom * other.denom)
        def __mul__(self, other: Ratio):
            return Ratio(self.numer * other.numer, self.denom * other.denom)
```

```python
>>> half = Ratio(2, 4)
>>> half
Ratio(1, 2)
>>> print(half)
1/2
>>> fifth = Ratio(1, 5)
>>> print(half * fifth)
1/10
>>> print(fifth + fifth)
2/5
```

Como mostra o exemplo acima, a nossa implementação de números racionais reduz as razões à forma irredutível cada vez que uma é construída, de modo que `fifth + fifth` é dois quintos, e não dez vinte e cinco avos.
