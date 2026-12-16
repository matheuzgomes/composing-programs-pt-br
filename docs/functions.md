---
title: "Referência: Funções"
upstream_sha256: "c9c67bf67721652978df9153d2273fd4414c7691ba81179d9974a10168f5aa87"
---

# Referência: Funções

O primeiro capítulo trata de expressões, nomes, atribuição, controle e funções. Esta seção de referência reúne as definições mais importantes do capítulo, junto com uma lista de funções embutidas e um pouco do material matemático de apoio que aparece nos exemplos.

## Expressões {#expressions}

Uma *expressão* é um trecho de código que pode ser *avaliado* e que, portanto, tem um *valor*.

Aprender Python envolve aprender suas diferentes formas de expressão e como elas são avaliadas. Alguns tipos importantes de expressão:

- Números, que são avaliados como eles mesmos: `3.14` é avaliado como o número `3.14`
- Nomes, que são avaliados como seus valores no ambiente atual
- Expressões de chamada, que chamam uma função com alguns argumentos

### Nomes {#names}

Os programas podem ter comportamentos diferentes (como exibir mensagens, enviar e-mails etc.), mas existem principalmente para manipular valores. *Valor* é um termo geral para um dado qualquer, que pode ser um único número ou um documento inteiro. Este curso começa se concentrando em poucos tipos de valor: números, valores booleanos (`True` e `False`), o valor `None`, *strings* e funções.

O código inclui nomes, que se referem a valores. Toda expressão é avaliada em algum *ambiente* (*environment*), que é a parte do interpretador Python que registra quais nomes se referem a quais valores. Quando um nome e um valor estão *vinculados* (*bound*) no ambiente, o nome é avaliado como esse valor nesse ambiente.

Dizer que um nome está *vinculado* a um valor é o mesmo que dizer que um valor está *atribuído* a um nome.

### Expressões de Chamada {#call-expressions}

Aqui estão dois exemplos de expressões de chamada e seus valores:

```python
pow(2, 10)
```

```text
1024
```

```python
pow(1 + 1, min(3, abs(-4)))
```

```text
8
```

Uma expressão de chamada (*call expression*) tem uma expressão antes dos parênteses, que neste curso chamamos de expressão *operador* (*operator*) [^operator]. O operador quase sempre é um nome, e ele é avaliado como a função que está sendo chamada.

Uma expressão de chamada também tem, dentro dos parênteses, expressões separadas por vírgulas, que neste curso chamamos de expressões *operando* (*operand*). Elas são avaliadas como os argumentos da função.

O Python avalia uma expressão de chamada avaliando o operador, depois avaliando os operandos e, por fim, chamando a função (o valor do operador) com os seus argumentos (os valores dos operandos). Chamar uma função com alguns argumentos retorna um valor, e o valor da expressão de chamada é o valor retornado pela função chamada.

Por exemplo, em `pow(1 + 1, min(3, abs(-4)))`:

- o operador é o nome `pow`, e o seu valor é a função embutida `pow`.
- os operandos são `1 + 1` e `min(3, abs(-4))`, e os seus valores são 2 e 3.
- chamar a função `pow` com 2 e 3 retorna 8, que é o valor da expressão inteira.

### Funções Embutidas {#built-in-functions}

O Python começa a executar todo programa no ambiente global. De início, muitos nomes estão vinculados a funções embutidas (*built-in functions*). Por exemplo, o nome `max` começa vinculado à função embutida max. As funções embutidas usadas na primeira unidade do curso são:

- `pow` sempre recebe dois números. `pow(x, y)` retorna `x` elevado à potência `y`. `pow(2, 3)` retorna 8.
- `abs` recebe um único número e retorna o seu valor absoluto. `abs(-5)` retorna 5.
- `bool` recebe um único argumento e retorna `True` se o argumento for um valor verdadeiro (às vezes chamado de valor *truthy*); caso contrário, retorna `False`. Alguns valores falsos: `0`, `False`, `''`, `None`. Todos os outros números e *strings* são valores verdadeiros, assim como todas as funções.
- `str` retorna uma *string* para qualquer valor. `str(123)` retorna `'123'`.
- `round` recebe um número e, opcionalmente, o número de casas decimais para o arredondamento, e retorna o número arredondado. `round(3.14159, 2)` retorna 3.14, `round(3.5)` retorna 4.
- `max` recebe dois ou mais argumentos e retorna o maior deles. `max(1, 5, 3)` retorna 5.
- `min` recebe dois ou mais argumentos e retorna o menor deles. `min(1, 5, 3)` retorna 1.
- `len` recebe um argumento que tem comprimento, como uma *string*, e retorna o comprimento da *string*. Não pode ser chamada com um número.

No Capítulo 2, veremos outras formas de chamar `max` e `min`. Também veremos muitas outras funções embutidas, como `sum`. Uma armadilha comum: em Python, `sum(2, 3)` não retorna 5. Use `add(2, 3)` ou `2 + 3`.

Algumas funções precisam ser importadas. As usadas na primeira unidade incluem:

- `add` sempre recebe dois argumentos, que podem ser ambos números ou ambos *strings*. `add(2, 3)` retorna 5 e `add('two', 'three')` retorna `twothree`. Para quaisquer duas expressões `x` e `y`, `add(x, y)` tem o mesmo valor e o mesmo comportamento que `x + y`
- `sub(x, y)` é o mesmo que `x - y`
- `mul(x, y)` é o mesmo que `x * y`
- `floordiv(x, y)` é o mesmo que `x // y`
- `truediv(x, y)` é o mesmo que `x / y`

## Números {#numbers}

Muitos exemplos deste curso envolvem conceitos relacionados a números, como múltiplos e divisores.

As definições que aparecem nas tarefas e nas provas buscam ser curtas, gerais e precisas, e não intuitivas e coloquiais. Por exemplo, ao definir o termo *múltiplo*, você não verá: “Os múltiplos de 10 são 20, 30, 40, 50 e assim por diante. São o que você obtém somando repetidamente o mesmo número.” Essa definição é problemática porque “e assim por diante” não é preciso, e ela deixa em aberto muitas perguntas, como se 0, 10 ou -20 são múltiplos de 10. Em vez disso, você verá: “`n` é múltiplo do inteiro `m` se `n` for igual a `m * b` para algum inteiro `b`.” Essa definição é mais curta e deixa claro que 0, 10 e -20 são todos múltiplos de 10, assim como 20, 30, 40 e 50.

Aqui estão alguns conceitos úteis relacionados a números:

Uma função `f` é *crescente* se `f(y) > f(x)` sempre que `y > x`. Algumas propriedades de uma função crescente `f`:

- Para qualquer `x` e qualquer `a` positivo, `f(x + a) > f(x)`.
- `f(max(x, y)) = max(f(x), f(y))`

Um conceito bem próximo é o de função *não decrescente*: uma função `f` é *não decrescente* se `f(y) >= f(x)` sempre que `y > x`. As propriedades são parecidas para uma função não decrescente `f`:

- Para qualquer `x` e qualquer `a` positivo, `f(x + a) >= f(x)`.
- `f(max(x, y)) = max(f(x), f(y))`

Um inteiro positivo `k` é *divisor* (*factor*) de um inteiro positivo `n` se `n/k` for um inteiro. Quando `n/k` é um inteiro, dizemos que `k` *divide* `n` (*evenly divides*). Algumas propriedades:

- `k` é divisor de `n` se `n` for múltiplo de `k`.
- Todo `n` tem pelo menos dois divisores: 1 e `n`. Se esses forem os únicos divisores, então `n` é primo.

O resto da divisão do inteiro `n` pelo inteiro `k` é o menor `r` tal que `k*d + r` seja igual a `n` para algum inteiro `d`. O resto da divisão de `n`...

- por 10 é o último dígito de `n`
- por 100 são os dois últimos dígitos de `n`
- por `pow(10, p)` são os `p` últimos dígitos de `n`, para um inteiro positivo `p`.

[^operator]: A expressão operador tem nomes diferentes em documentações diferentes. Por exemplo, na [documentação do Python](https://docs.python.org/3/reference/expressions.html#calls), ela é chamada de *primary*.
