---
title: "1.6 Funções de Ordem Superior"
upstream_sha256: "2d7a644dca30900d04b49f96492af1645b0b4f82451eacf47b539a852a771c0d"
---

# 1.6 Funções de Ordem Superior

<iframe src="https://www.youtube-nocookie.com/embed/UlXvz-34Me0" title="Higher-Order Functions" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Vimos que as funções descrevem operações compostas independentemente dos valores particulares de seus argumentos. Ou seja, em `square`,

```python
>>> def square(x):
        return x * x
```

não estamos falando do quadrado de um número em particular, e sim de um método para obter o quadrado de qualquer número. É claro que poderíamos viver sem nunca definir essa função, escrevendo sempre expressões como

```python
>>> 3 * 3
9
>>> 5 * 5
25
```

e nunca mencionando `square` explicitamente. Essa prática bastaria para cálculos simples como `square`, mas ficaria penosa em exemplos mais complexos, como `abs` ou `fib`. De modo geral, não ter definições de função nos deixaria em desvantagem, obrigando-nos a trabalhar sempre no nível das operações particulares que por acaso são primitivas na linguagem (a multiplicação, neste caso), e não em termos de abstrações funcionais. Nossos programas conseguiriam calcular quadrados, mas faltaria à nossa linguagem a capacidade de expressar o conceito de elevar ao quadrado.

Uma das coisas que devemos exigir de uma linguagem de programação poderosa é a capacidade de construir abstrações dando nomes a padrões comuns e, depois, trabalhar diretamente em termos desses nomes. As funções oferecem essa capacidade. Como veremos nos exemplos a seguir, há padrões de programação comuns que se repetem no código, mas que são usados com várias funções diferentes. Esses padrões também podem ser abstraídos, recebendo nomes.

Para expressar certos padrões gerais como conceitos nomeados, precisaremos construir funções que aceitam outras funções como argumentos ou que retornam funções como valores. Funções que manipulam funções são chamadas de funções de ordem superior (*higher-order functions*). Esta seção mostra como as funções de ordem superior podem servir como mecanismos poderosos de abstração, aumentando enormemente o poder expressivo da nossa linguagem.

## Funções como Argumentos {#functions-as-arguments}

Considere as três funções a seguir, que calculam somatórios. A primeira, `sum_naturals`, calcula a soma dos números naturais até `n`:

```python
>>> def sum_naturals(n):
        total, k = 0, 1
        while k <= n:
            total = total + k
            k = k + 1
        return total

>>> sum_naturals(100)
5050
```

A segunda, `sum_cubes`, calcula a soma dos cubos dos números naturais até `n`.

```python
>>> def sum_cubes(n):
        total, k = 0, 1
        while k <= n:
            total = total + k * k * k
            k = k + 1
        return total

>>> sum_cubes(100)
25502500
```

A terceira, `pi_sum`, calcula a soma dos termos da série

$$
\frac{8}{1 \cdot 3} + \frac{8}{5 \cdot 7} + \frac{8}{9 \cdot 11} + \dots
$$

que converge para $\pi$ (muito lentamente).

```python
>>> def pi_sum(n):
        total, k = 0, 1
        while k <= n:
            total = total + 8 / ((4*k-3) * (4*k-1))
            k = k + 1
        return total

>>> pi_sum(100)
3.1365926848388144
```

Essas três funções claramente compartilham um padrão subjacente comum. Elas são praticamente idênticas e diferem apenas no nome e na expressão em `k` usada para calcular o termo a ser somado. Poderíamos gerar cada uma das funções preenchendo as lacunas de um mesmo modelo:

```
def <name>(n):
    total, k = 0, 1
    while k <= n:
        total = total + <term>(k)
        k = k + 1
    return total
```

A presença de um padrão comum como esse é um forte indício de que há uma abstração útil esperando para vir à tona. Cada uma dessas funções é um somatório de termos. Como projetistas de programas, gostaríamos que a nossa linguagem fosse poderosa o bastante para escrevermos uma função que expressa o próprio conceito de somatório, e não apenas funções que calculam somas particulares. Em Python, fazemos isso com facilidade pegando o modelo comum mostrado acima e transformando as “lacunas” em parâmetros formais:

No exemplo abaixo, `summation` recebe como seus dois argumentos o limite superior `n` e a função `term`, que calcula o k-ésimo termo. Podemos usar `summation` como usaríamos qualquer função, e ela expressa somatórios de forma sucinta. Reserve um tempo para executar este exemplo passo a passo e observe como vincular `cube` ao nome local `term` garante que o resultado `1*1*1 + 2*2*2 + 3*3*3 = 36` seja calculado corretamente. Neste exemplo, os quadros que não são mais necessários são removidos para economizar espaço.

<EnvDiagram src="/diagrams/852d978c561a3759992bdcc688451e34.html" />

Usando uma função `identity`, que retorna o seu argumento, também podemos somar números naturais com exatamente a mesma função `summation`.

```python
>>> def summation(n, term):
        total, k = 0, 1
        while k <= n:
            total = total + term(k)
            k = k + 1
        return total

>>> def identity(x):
        return x

>>> def sum_naturals(n):
        return summation(n, identity)

>>> sum_naturals(10)
55
```

A função `summation` também pode ser chamada diretamente, sem definir outra função para uma sequência específica.

```python
>>> summation(10, square)
385
```

Podemos definir `pi_sum` usando a nossa abstração `summation`, definindo uma função `pi_term` para calcular cada termo. Passamos o argumento `1e6`, uma abreviação de `1 * 10^6 = 1000000`, para gerar uma boa aproximação de pi.

```python
>>> def pi_term(x):
        return 8 / ((4*x-3) * (4*x-1))

>>> def pi_sum(n):
        return summation(n, pi_term)

>>> pi_sum(1e6)
3.141592153589902
```

## Funções como Métodos Gerais {#functions-as-general-methods}

Apresentamos as funções definidas pelo usuário como um mecanismo para abstrair padrões de operações numéricas, de modo a torná-los independentes dos números particulares envolvidos. Com as funções de ordem superior, começamos a ver um tipo de abstração mais poderoso: algumas funções expressam métodos gerais de computação, independentes das funções particulares que elas chamam.

Apesar dessa ampliação conceitual do que significa uma função, o nosso modelo de ambiente para avaliar uma expressão de chamada se estende com elegância ao caso das funções de ordem superior, sem nenhuma mudança. Quando uma função definida pelo usuário é aplicada a alguns argumentos, os parâmetros formais são vinculados aos valores desses argumentos (que podem ser funções) em um novo quadro local.

Considere o exemplo a seguir, que implementa um método geral de melhoria iterativa e o usa para calcular a [razão áurea](http://www.geom.uiuc.edu/~demo5337/s97b/art.htm). A razão áurea, muitas vezes chamada de “phi” ou $\phi$, é um número próximo de 1,6 que aparece com frequência na natureza, na arte e na arquitetura. É o número que é exatamente uma unidade maior que o seu inverso: $\phi = 1 + \frac{1}{\phi}$.

Um algoritmo de melhoria iterativa começa com um palpite (`guess`) para a solução de uma equação. Ele aplica repetidamente uma função `update` para melhorar esse palpite e usa uma comparação `close` para verificar se o palpite (`guess`) atual está “perto o bastante” para ser considerado correto.

```python
>>> def improve(update, close, guess=1):
        while not close(guess):
            guess = update(guess)
        return guess
```

Essa função `improve` é uma expressão geral de refinamento repetitivo. Ela não especifica que problema está sendo resolvido: esses detalhes ficam a cargo das funções `update` e `close` passadas como argumentos.

Entre as propriedades conhecidas da razão áurea estão o fato de que ela pode ser calculada somando repetidamente 1 ao inverso de qualquer número positivo, e o de que ela é uma unidade menor que o seu quadrado. Podemos expressar essas propriedades como funções para usar com `improve`.

```python
>>> def golden_update(guess):
        return 1/guess + 1

>>> def square_close_to_successor(guess):
        return approx_eq(guess * guess, guess + 1)
```

Acima, introduzimos uma chamada a `approx_eq`, que deve retornar `True` se os seus argumentos forem aproximadamente iguais entre si. Para implementar `approx_eq`, podemos comparar o valor absoluto da diferença entre dois números com um valor pequeno de tolerância.

```python
>>> def approx_eq(x, y, tolerance=1e-15):
        return abs(x - y) < tolerance
```

Chamar `improve` com os argumentos `golden_update` e `square_close_to_successor` calcula uma aproximação finita da razão áurea.

```python
>>> improve(golden_update, square_close_to_successor)
1.6180339887498951
```

Acompanhando os passos da avaliação, podemos ver como esse resultado é calculado. Primeiro, é construído um quadro local para `improve`, com vínculos para `update`, `close` e `guess`. No corpo de `improve`, o nome `close` está vinculado a `square_close_to_successor`, que é chamada com o valor inicial de `guess`. Acompanhe o restante dos passos para ver o processo computacional que se desenrola para calcular a razão áurea.

<EnvDiagram src="/diagrams/7431dbe2b327ba2478dc152c16cdcee5.html" />

Este exemplo ilustra duas grandes ideias relacionadas da ciência da computação. Primeiro, os nomes e as funções nos permitem abstrair uma enorme quantidade de complexidade. Embora cada definição de função tenha sido trivial, o processo computacional posto em movimento pelo nosso procedimento de avaliação é bastante intrincado. Segundo, é só porque temos um procedimento de avaliação extremamente geral para a linguagem Python que componentes pequenos podem ser compostos em processos complexos. Entender o procedimento de interpretação de programas nos permite validar e inspecionar o processo que criamos.

Como sempre, o nosso novo método geral `improve` precisa de um teste para verificar que está correto. A razão áurea pode fornecer esse teste, porque ela também tem uma solução exata em forma fechada, que podemos comparar com esse resultado iterativo.

```python
>>> from math import sqrt
>>> phi = 1/2 + sqrt(5)/2
>>> def improve_test():
        approx_phi = improve(golden_update, square_close_to_successor)
        assert approx_eq(phi, approx_phi), 'phi differs from its approximation'

>>> improve_test()
```

Neste teste, a falta de notícias é uma boa notícia: `improve_test` retorna `None` depois que sua instrução `assert` é executada com sucesso.

## Definindo Funções III: Definições Aninhadas {#defining-functions-iii-nested-definitions}

Os exemplos acima mostram como a capacidade de passar funções como argumentos aumenta muito o poder expressivo da nossa linguagem de programação. Cada conceito geral ou equação corresponde a uma função curta própria. Uma consequência negativa dessa abordagem é que o quadro global fica entulhado de nomes de funções pequenas, que precisam ser todos únicos. Outro problema é que ficamos presos a assinaturas de função específicas: o argumento `update` de `improve` precisa receber exatamente um argumento. As definições de função aninhadas (*nested definitions*) resolvem esses dois problemas, mas exigem que enriqueçamos o nosso modelo de ambiente.

Vamos considerar um problema novo: calcular a raiz quadrada de um número. Em linguagens de programação, “raiz quadrada” (*square root*) costuma ser abreviada como `sqrt`. A aplicação repetida da seguinte atualização converge para a raiz quadrada de `a`:

```python
>>> def average(x, y):
        return (x + y)/2

>>> def sqrt_update(x, a):
        return average(x, a/x)
```

Essa função de atualização de dois argumentos é incompatível com `improve` (ela recebe dois argumentos, não um) e fornece apenas uma única atualização, quando o que realmente nos interessa é calcular raízes quadradas por atualizações repetidas. A solução para esses dois problemas é colocar definições de função dentro do corpo de outras definições.

```python
>>> def sqrt(a):
        def sqrt_update(x):
            return average(x, a/x)
        def sqrt_close(x):
            return approx_eq(x * x, a)
        return improve(sqrt_update, sqrt_close)
```

Assim como a atribuição local, as instruções `def` locais afetam apenas o quadro local atual. Essas funções só estão no escopo enquanto `sqrt` está sendo avaliada. De acordo com o nosso procedimento de avaliação, essas instruções `def` locais nem sequer são avaliadas até que `sqrt` seja chamada.

### Escopo Léxico {#lexical-scope}

As funções definidas localmente também têm acesso aos vínculos de nomes do escopo em que são definidas. Neste exemplo, `sqrt_update` faz referência ao nome `a`, que é um parâmetro formal da função que a envolve, `sqrt`. Essa disciplina de compartilhar nomes entre definições aninhadas é chamada de *escopo léxico* (*lexical scoping*). O ponto crucial é que as funções internas têm acesso aos nomes do ambiente onde são definidas (e não de onde são chamadas).

Precisamos de duas extensões no nosso modelo de ambiente para permitir o escopo léxico.

1. Cada função definida pelo usuário tem um ambiente pai: o ambiente em que ela foi definida.
2. Quando uma função definida pelo usuário é chamada, o pai do seu quadro local é esse ambiente pai.

Antes de `sqrt`, todas as funções eram definidas no ambiente global e, portanto, todas tinham o mesmo pai: o global. Já quando o Python avalia as duas primeiras cláusulas de `sqrt`, ele cria funções associadas a um ambiente local. Na chamada

```python
>>> sqrt(256)
16.0
```

o ambiente primeiro ganha um quadro local para `sqrt` e avalia as instruções `def` de `sqrt_update` e `sqrt_close`.

<EnvDiagram src="/diagrams/cfb9c776cabf9003cb1c82a6cc7da3aa.html" />

Cada valor de função tem agora uma anotação nova, que passaremos a incluir nos diagramas de ambiente: um *pai* (*parent*). O pai de um valor de função é o primeiro quadro do ambiente em que essa função foi definida. Funções sem anotação de pai foram definidas no ambiente global. Quando uma função definida pelo usuário é chamada, o quadro criado tem o mesmo pai que essa função.

Em seguida, o nome `sqrt_update` é resolvido para essa função recém-definida, que é passada como argumento para `improve`. Dentro do corpo de `improve`, precisamos aplicar a nossa função `update` (vinculada a `sqrt_update`) ao palpite inicial `x`, que é 1. Essa última aplicação cria um ambiente para `sqrt_update` que começa com um quadro local contendo apenas `x`, mas cujo quadro pai, `sqrt`, ainda contém um vínculo para `a`.

<EnvDiagram src="/diagrams/a8d825a35b359251ba05ef806ea6ae69.html" />

A parte mais importante desse procedimento de avaliação é a transferência do pai de `sqrt_update` para o quadro criado pela chamada de `sqrt_update`. Esse quadro também é anotado com `[parent=f1]`.

**Ambientes estendidos.** Um ambiente pode consistir em uma cadeia arbitrariamente longa de quadros, que sempre termina no quadro global. Antes deste exemplo de `sqrt`, os ambientes tinham no máximo dois quadros: um quadro local e o quadro global. Chamando funções que foram definidas dentro de outras funções, por meio de instruções `def` aninhadas, podemos criar cadeias mais longas. O ambiente desta chamada a `sqrt_update` consiste em três quadros: o quadro local de `sqrt_update`, o quadro de `sqrt` em que `sqrt_update` foi definida (rotulado `f1`) e o quadro global.

A expressão de retorno no corpo de `sqrt_update` consegue resolver um valor para `a` seguindo essa cadeia de quadros. Procurar um nome encontra o primeiro valor vinculado a esse nome no ambiente atual. O Python verifica primeiro o quadro de `sqrt_update` -- não existe nenhum `a`. Depois verifica o quadro pai, `f1`, e encontra um vínculo de `a` com 256.

Assim, percebemos duas vantagens fundamentais do escopo léxico em Python.

- Os nomes de uma função local não interferem com nomes externos à função em que ela é definida, porque o nome da função local é vinculado no ambiente local atual em que ela foi definida, e não no ambiente global.
- Uma função local pode acessar o ambiente da função que a envolve, porque o corpo da função local é avaliado em um ambiente que estende o ambiente de avaliação em que ela foi definida.

A função `sqrt_update` carrega consigo alguns dados: o valor de `a` referenciado no ambiente em que ela foi definida. Por “encerrarem” informação dessa forma, as funções definidas localmente costumam ser chamadas de *closures*.

## Funções como Valores de Retorno {#functions-as-returned-values}

<iframe src="https://www.youtube-nocookie.com/embed/Q9ztlG4ezVs" title="Functions as Return Values" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Podemos alcançar ainda mais poder expressivo nos nossos programas criando funções cujos valores de retorno são, eles próprios, funções. Uma característica importante das linguagens de programação com escopo léxico é que as funções definidas localmente mantêm o seu ambiente pai quando são retornadas. O exemplo a seguir ilustra a utilidade desse recurso.

Depois que muitas funções simples estão definidas, a *composição* de funções é um meio de combinação natural para incluir na nossa linguagem de programação. Isto é, dadas duas funções `f(x)` e `g(x)`, podemos querer definir `h(x) = f(g(x))`. Podemos definir a composição de funções com as ferramentas que já temos:

```python
>>> def compose1(f, g):
        def h(x):
            return f(g(x))
        return h
```

O diagrama de ambiente deste exemplo mostra como os nomes `f` e `g` são resolvidos corretamente, mesmo na presença de nomes conflitantes.

<EnvDiagram src="/diagrams/b75015f3bb8e88cb7844461abce5ad11.html" />

O 1 em `compose1` indica que todas as funções compostas recebem um único argumento. Essa convenção de nomes não é imposta pelo interpretador; o 1 é só parte do nome da função.

Neste ponto, começamos a colher os frutos do nosso esforço para definir com precisão o modelo de ambiente da computação. Nenhuma modificação no modelo de ambiente é necessária para explicar a nossa capacidade de retornar funções dessa forma.

## Exemplo: Método de Newton {#example-newtons-method}

<iframe src="https://www.youtube-nocookie.com/embed/zJlcbEOw1VU" title="Newton's Method" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Este exemplo mais longo mostra como valores de retorno de funções e definições locais podem trabalhar juntos para expressar ideias gerais de forma concisa. Vamos implementar um algoritmo amplamente usado em aprendizado de máquina, computação científica, projeto de hardware e otimização.

O método de Newton é uma abordagem iterativa clássica para encontrar os argumentos de uma função matemática que produzem o valor de retorno 0. Esses valores são chamados de *zeros* da função. Encontrar um zero de uma função muitas vezes equivale a resolver algum outro problema de interesse, como calcular uma raiz quadrada.

Um comentário motivador antes de prosseguir: é fácil considerar natural o fato de sabermos calcular raízes quadradas. Não só o Python, mas também o seu celular, o seu navegador ou a sua calculadora de bolso podem fazer isso por você. No entanto, parte de aprender ciência da computação é entender como quantidades como essas podem ser calculadas, e a abordagem geral apresentada aqui serve para resolver uma grande classe de equações, além das que vêm embutidas no Python.

O método de Newton é um algoritmo de melhoria iterativa: ele melhora um palpite para o zero de qualquer função *diferenciável*, isto é, que pode ser aproximada por uma reta em qualquer ponto. O método de Newton segue essas aproximações lineares para encontrar os zeros de funções.

Imagine uma reta que passa pelo ponto $(x, f(x))$ e tem a mesma inclinação que a curva da função $f(x)$ nesse ponto. Essa reta é chamada de *tangente*, e sua inclinação é chamada de *derivada* de $f$ em $x$.

A inclinação dessa reta é a razão entre a variação do valor da função e a variação do argumento da função. Assim, deslocar $x$ por $f(x)$ dividido pela inclinação nos dá o valor do argumento em que essa reta tangente toca o 0.

![](/img/newton-c5c0c192a3d3e38dcb70cfc9336974ee.png)

Uma `newton_update` expressa o processo computacional de seguir essa reta tangente até o 0, para uma função `f` e sua derivada `df`.

```python
>>> def newton_update(f, df):
        def update(x):
            return x - f(x) / df(x)
        return update
```

Por fim, podemos definir a função `find_zero` em termos de `newton_update`, do nosso algoritmo `improve` e de uma comparação para ver se $f(x)$ está perto de 0.

```python
>>> def find_zero(f, df):
        def near_zero(x):
            return approx_eq(f(x), 0)
        return improve(newton_update(f, df), near_zero)
```

### Calculando Raízes {#computing-roots}

Usando o método de Newton, podemos calcular raízes de grau arbitrário $n$. A raiz de grau $n$ de $a$ é o $x$ tal que $x \cdot x \cdot x \dots x = a$, com $x$ repetido $n$ vezes. Por exemplo,

- A raiz quadrada (segunda) de 64 é 8, porque $8 \cdot 8 = 64$.
- A raiz cúbica (terceira) de 64 é 4, porque $4 \cdot 4 \cdot 4 = 64$.
- A raiz sexta de 64 é 2, porque $2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 64$.

Podemos calcular raízes com o método de Newton a partir das seguintes observações:

- A raiz quadrada de 64 (escrita $\sqrt{64}$) é o valor $x$ tal que $x^2 - 64 = 0$
- De modo mais geral, a raiz de grau $n$ de $a$ (escrita $\sqrt[n]{a}$) é o valor $x$ tal que $x^n - a = 0$

Se conseguirmos encontrar um zero desta última equação, conseguiremos calcular raízes de grau $n$. Traçando as curvas para $n$ igual a 2, 3 e 6 e $a$ igual a 64, podemos visualizar essa relação.

![](/img/curves-ba850b8116c401136155fa92a30a3379.png)

<iframe src="https://www.youtube-nocookie.com/embed/71Vp90zsSds" title="Iterative Improvement" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

<iframe src="https://www.youtube-nocookie.com/embed/OtNBPOKpB30" title="Implementing Newton's Method" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Primeiro implementamos `square_root_newton`, definindo `f` e sua derivada `df`. Usamos o fato, vindo do cálculo, de que a derivada de $f(x) = x^2 - a$ é a função linear $df(x) = 2x$.

```python
>>> def square_root_newton(a):
        def f(x):
            return x * x - a
        def df(x):
            return 2 * x
        return find_zero(f, df)

>>> square_root_newton(64)
8.0
```

Generalizando para raízes de grau arbitrário $n$, calculamos $f(x) = x^n - a$ e sua derivada $df(x) = n \cdot x^{n-1}$.

```python
>>> def power(x, n):
        """Retorna x * x * x * ... * x, com x repetido n vezes."""
        product, k = 1, 0
        while k < n:
            product, k = product * x, k + 1
        return product

>>> def nth_root_of_a(n, a):
        def f(x):
            return power(x, n) - a
        def df(x):
            return n * power(x, n-1)
        return find_zero(f, df)

>>> nth_root_of_a(2, 64)
8.0
>>> nth_root_of_a(3, 64)
4.0
>>> nth_root_of_a(6, 64)
2.0
```

O erro de aproximação em todos esses cálculos pode ser reduzido trocando a `tolerance` de `approx_eq` por um número menor.

Ao fazer experimentos com o método de Newton, saiba que ele nem sempre converge. O palpite inicial de `improve` precisa estar suficientemente perto do zero, e várias condições sobre a função precisam ser satisfeitas. Apesar dessa limitação, o método de Newton é um método computacional geral e poderoso para resolver equações diferenciáveis. Nos computadores modernos, algoritmos muito rápidos para logaritmos e para a divisão de inteiros grandes usam variantes dessa técnica.

## Currying {#currying}

<iframe src="https://www.youtube-nocookie.com/embed/6HMa5hfhRVc" title="Currying" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Podemos usar funções de ordem superior para converter uma função que recebe vários argumentos em uma cadeia de funções que recebem, cada uma, um único argumento. Mais especificamente, dada uma função `f(x, y)`, podemos definir uma função `g` tal que `g(x)(y)` seja equivalente a `f(x, y)`. Aqui, `g` é uma função de ordem superior que recebe um único argumento `x` e retorna outra função, que recebe um único argumento `y`. Essa transformação é chamada de *currying*.

Como exemplo, podemos definir uma versão *curried* da função `pow`:

```python
>>> def curried_pow(x):
        def h(y):
            return pow(x, y)
        return h

>>> curried_pow(2)(3)
8
```

Algumas linguagens de programação, como Haskell, só permitem funções que recebem um único argumento, de modo que o programador precisa aplicar *currying* a todos os procedimentos de vários argumentos. Em linguagens mais gerais, como Python, o *currying* é útil quando precisamos de uma função que recebe um único argumento. Por exemplo, o padrão *map* aplica uma função de um argumento a uma sequência de valores. Em capítulos posteriores, veremos exemplos mais gerais do padrão *map*, mas, por enquanto, podemos implementar o padrão em uma função:

```python
>>> def map_to_range(start, end, f):
        while start < end:
            print(f(start))
            start = start + 1
```

Podemos usar `map_to_range` e `curried_pow` para calcular as dez primeiras potências de dois, em vez de escrever uma função específica para isso:

```python
>>> map_to_range(0, 10, curried_pow(2))
1
2
4
8
16
32
64
128
256
512
```

Da mesma forma, podemos usar essas duas funções para calcular potências de outros números. O *currying* nos permite fazer isso sem escrever uma função específica para cada número cujas potências queremos calcular.

Nos exemplos acima, aplicamos manualmente a transformação de *currying* à função `pow` para obter `curried_pow`. Em vez disso, podemos definir funções que automatizam o *currying*, assim como a transformação inversa, o *uncurrying*:

```python
>>> def curry2(f):
        """Retorna uma versão com currying da função de dois argumentos dada."""
        def g(x):
            def h(y):
                return f(x, y)
            return h
        return g

>>> def uncurry2(g):
        """Retorna uma versão de dois argumentos da função com currying dada."""
        def f(x, y):
            return g(x)(y)
        return f

>>> pow_curried = curry2(pow)
>>> pow_curried(2)(5)
32
>>> map_to_range(0, 10, pow_curried(2))
1
2
4
8
16
32
64
128
256
512
```

A função `curry2` recebe uma função de dois argumentos `f` e retorna uma função de um argumento `g`. Quando `g` é aplicada a um argumento `x`, ela retorna uma função de um argumento `h`. Quando `h` é aplicada a `y`, ela chama `f(x, y)`. Assim, `curry2(f)(x)(y)` é equivalente a `f(x, y)`. A função `uncurry2` desfaz a transformação de *currying*, de modo que `uncurry2(curry2(f))` é equivalente a `f`.

```python
>>> uncurry2(pow_curried)(2, 5)
32
```

## Expressões Lambda {#lambda-expressions}

<iframe src="https://www.youtube-nocookie.com/embed/vCeNq_P3akI" title="Lambda Expressions" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Até aqui, toda vez que quisemos definir uma função nova, precisamos dar um nome a ela. Mas, para outros tipos de expressão, não precisamos associar valores intermediários a um nome. Ou seja, podemos calcular `a*b + c*d` sem ter de nomear as subexpressões `a*b` ou `c*d`, nem a expressão completa. Em Python, podemos criar valores de função na hora usando expressões `lambda` (*lambda expressions*), que são avaliadas como funções sem nome. Uma expressão lambda é avaliada como uma função que tem uma única expressão de retorno como corpo. Instruções de atribuição e de controle não são permitidas.

```python
>>> def compose1(f, g):
        return lambda x: f(g(x))
```

Podemos entender a estrutura de uma expressão `lambda` construindo uma frase correspondente em inglês:

```
lambda            x            :          f(g(x))
"A function that    takes x    and returns     f(g(x))"
```

Em português, a frase seria: “Uma função que recebe x e retorna f(g(x))”.

O resultado de uma expressão lambda é chamado de função lambda. Ela não tem nome intrínseco (e por isso o Python exibe `<lambda>` como nome), mas, fora isso, se comporta como qualquer outra função.

```python
>>> s = lambda x: x * x
>>> s
<function <lambda> at 0xf3f490>
>>> s(12)
144
```

Em um diagrama de ambiente, o resultado de uma expressão lambda também é uma função, identificada pela letra grega λ (lambda). O nosso exemplo de composição pode ser expresso de forma bem compacta com expressões lambda.

<EnvDiagram src="/diagrams/836e9de079e6173aa62fad170b53fbb6.html" />

Alguns programadores acham que usar funções sem nome, vindas de expressões lambda, é mais curto e direto. No entanto, expressões `lambda` compostas são notoriamente ilegíveis, apesar de breves. A definição a seguir está correta, mas muitos programadores têm dificuldade para entendê-la rapidamente.

```python
>>> compose1 = lambda f,g: lambda x: f(g(x))
```

Em geral, o estilo do Python prefere instruções `def` explícitas a expressões lambda, mas as admite em casos em que uma função simples é necessária como argumento ou valor de retorno.

Regras de estilo como essas são apenas diretrizes; você pode programar como quiser. Porém, ao escrever programas, pense no público de pessoas que podem ler o seu programa algum dia. Quando você consegue tornar o seu programa mais fácil de entender, faz um favor a essas pessoas.

O termo *lambda* é um acidente histórico, resultado da incompatibilidade entre a notação matemática escrita e as limitações dos primeiros sistemas de composição tipográfica.

> Pode parecer estranho usar lambda para introduzir um procedimento/função. A notação remonta a Alonzo Church, que nos anos 1930 começou com um símbolo de “chapéu”; ele escrevia a função quadrado como “ŷ . y × y”. Mas tipógrafos frustrados moveram o chapéu para a esquerda do parâmetro e o trocaram por um lambda maiúsculo: “Λy . y × y”; daí o lambda maiúsculo virou minúsculo, e hoje vemos “λy . y × y” nos livros de matemática e `(lambda (y) (* y y))` em Lisp.
>
> — Peter Norvig ([norvig​.com​/lispy2​.html](http://norvig.com/lispy2.html))

Apesar da etimologia incomum, as expressões `lambda` e a linguagem formal correspondente para a aplicação de funções, o *cálculo lambda* (*lambda calculus*), são conceitos fundamentais da ciência da computação, compartilhados muito além da comunidade de programação em Python. Voltaremos a esse assunto quando estudarmos o projeto de interpretadores no Capítulo 3.

## Abstrações e Funções de Primeira Classe {#abstractions-and-first-class-functions}

<iframe src="https://www.youtube-nocookie.com/embed/bi_2gAetCiI" title="Abstraction" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Começamos esta seção observando que as funções definidas pelo usuário são um mecanismo de abstração crucial, porque nos permitem expressar métodos gerais de computação como elementos explícitos da nossa linguagem de programação. Agora vimos como as funções de ordem superior nos permitem manipular esses métodos gerais para criar novas abstrações.

Como programadores, devemos estar atentos às oportunidades de identificar as abstrações subjacentes aos nossos programas, construir sobre elas e generalizá-las para criar abstrações mais poderosas. Isso não quer dizer que se deva sempre escrever programas da forma mais abstrata possível; programadores experientes sabem escolher o nível de abstração adequado à tarefa. Mas é importante conseguir pensar em termos dessas abstrações, para estarmos prontos a aplicá-las em contextos novos. A importância das funções de ordem superior está em nos permitir representar essas abstrações explicitamente como elementos da nossa linguagem de programação, para que possam ser tratadas como qualquer outro elemento computacional.

Em geral, as linguagens de programação impõem restrições às formas como os elementos computacionais podem ser manipulados. Dos elementos com menos restrições se diz que têm status de primeira classe (*first-class*). Alguns dos “direitos e privilégios” dos elementos de primeira classe são:

1. Podem ser vinculados a nomes.
2. Podem ser passados como argumentos para funções.
3. Podem ser retornados como resultado de funções.
4. Podem ser incluídos em estruturas de dados.

O Python concede às funções status completo de primeira classe, e o ganho resultante em poder expressivo é enorme.

## Decoradores de Função {#function-decorators}

<iframe src="https://www.youtube-nocookie.com/embed/th_SlHfhlBo" title="Decorators" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

O Python oferece uma sintaxe especial para aplicar funções de ordem superior como parte da execução de uma instrução `def`, chamada de decorador (*decorator*). Talvez o exemplo mais comum seja um rastreamento (*trace*).

```python
>>> def trace(fn):
        def wrapped(x):
            print('-> ', fn, '(', x, ')')
            return fn(x)
        return wrapped

>>> @trace
    def triple(x):
        return 3 * x

>>> triple(12)
->  <function triple at 0x102a39848> ( 12 )
36
```

Neste exemplo, é definida uma função de ordem superior `trace`, que retorna uma função que, antes de chamar o seu argumento, executa uma instrução `print` que exibe o argumento. A instrução `def` de `triple` tem uma anotação, `@trace`, que afeta a regra de execução do `def`. Como de costume, a função `triple` é criada. Porém, o nome `triple` não é vinculado a essa função. Em vez disso, o nome `triple` é vinculado ao valor de função retornado pela chamada de `trace` com a função `triple` recém-definida. Em código, esse decorador equivale a:

```python
>>> def triple(x):
        return 3 * x

>>> triple = trace(triple)
```

Nos projetos associados a este texto, os decoradores são usados para rastreamento e também para selecionar quais funções chamar quando um programa é executado pela linha de comando.

**Extra para especialistas.** O símbolo de decorador `@` também pode ser seguido de uma expressão de chamada. A expressão que vem depois de `@` é avaliada primeiro (assim como o nome `trace` foi avaliado acima), a instrução `def` em segundo lugar e, por fim, o resultado da avaliação da expressão do decorador é aplicado à função recém-definida, e o resultado é vinculado ao nome da instrução `def`.
