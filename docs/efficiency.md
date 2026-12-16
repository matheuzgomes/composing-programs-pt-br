---
title: "2.9 Eficiência"
upstream_sha256: "bf63de548d83ece99fad012efd631a0e3abe4d48bb03c7bf8a92feaa83b3d27d"
---

# 2.9 Eficiência

As decisões sobre como representar e processar dados costumam depender da eficiência (*efficiency*) das alternativas. Eficiência é o consumo de recursos computacionais por uma representação ou por um processo, como o tempo e a memória necessários para calcular o resultado de uma função ou para representar um objeto. Esses valores podem variar muito conforme os detalhes de uma implementação.

## Medindo a Eficiência {#measuring-efficiency}

Medir com exatidão quanto tempo um programa leva para executar ou quanta memória ele consome é difícil, porque os resultados dependem de muitos detalhes da configuração do computador. Uma forma mais confiável de caracterizar a eficiência de um programa é contar quantas vezes ocorre algum evento, como uma chamada de função.

Vamos voltar à nossa primeira função com recursão em árvore (*tree recursion*), a função `fib`, que calcula os números da sequência de Fibonacci.

```python
>>> def fib(n):
        if n == 0:
            return 0
        if n == 1:
            return 1
        return fib(n-2) + fib(n-1)

>>> fib(5)
5
```

Considere o padrão de computação que resulta da avaliação de `fib(5)`, mostrado abaixo. Para calcular `fib(5)`, calculamos `fib(3)` e `fib(4)`. Para calcular `fib(3)`, calculamos `fib(1)` e `fib(2)`. Em geral, o processo gerado tem a forma de uma árvore. Cada ponto azul indica o cálculo concluído de um número de Fibonacci durante o percurso dessa árvore.

![](/img/fib-184e7c507147bf3c7ab7a7c40d284e11.png)

Essa função é instrutiva como exemplo típico de recursão em árvore, mas calcula os números de Fibonacci de um jeito terrivelmente ineficiente, porque repete muito trabalho. A computação inteira de `fib(3)` é duplicada, e `fib(2)` é calculado três vezes separadas.

Podemos medir essa ineficiência. A função de ordem superior `count` retorna, para o seu argumento, uma função equivalente que também mantém um atributo `call_count`. Assim, podemos inspecionar quantas vezes `fib` é chamada.

```python
>>> def count(f):
        def counted(*args):
            counted.call_count += 1
            return f(*args)
        counted.call_count = 0
        return counted
```

Contando as chamadas a `fib`, vemos que o número de chamadas necessárias cresce mais rápido que os próprios números de Fibonacci. Essa expansão rápida do número de chamadas é característica das funções com recursão em árvore.

```python
>>> fib = count(fib)
>>> fib(19)
4181
>>> fib.call_count
13529
```

**Espaço.** Para entender o espaço (*space*) que uma função exige, precisamos especificar de modo geral como a memória é usada, preservada e recuperada no nosso modelo de avaliação por ambientes. Ao avaliar uma expressão, o interpretador preserva todos os ambientes *ativos* e todos os valores e quadros referenciados por esses ambientes. Um ambiente está ativo se fornece o contexto de avaliação de alguma expressão que está sendo avaliada. Um ambiente deixa de estar ativo quando a chamada de função para a qual o seu primeiro quadro foi criado finalmente retorna um valor.

Por exemplo, ao avaliar `fib`, o interpretador calcula cada valor na ordem mostrada antes, percorrendo a estrutura da árvore. Para isso, em qualquer ponto da computação ele só precisa guardar os nós que estão acima do nó atual na árvore. A memória usada para avaliar o restante dos ramos pode ser recuperada, porque não pode afetar a computação futura. Em geral, o espaço necessário para funções com recursão em árvore é proporcional à profundidade máxima da árvore.

O diagrama abaixo mostra o ambiente criado pela avaliação de `fib(2)`. Ao avaliar a expressão de retorno da aplicação inicial de `fib`, a expressão `fib(n-2)` é avaliada e resulta no valor 0. Depois que esse valor é calculado, o quadro de ambiente correspondente (em cinza) deixa de ser necessário: ele não faz parte de um ambiente ativo. Assim, um interpretador bem projetado pode recuperar a memória que guardava esse quadro. Por outro lado, se o interpretador está avaliando `fib(n-1)` neste momento, o ambiente criado por essa aplicação de `fib` (em que `n` é 1) está ativo. Por sua vez, o ambiente criado originalmente para aplicar `fib` a 2 está ativo, porque o seu valor de retorno ainda não foi calculado.

<EnvDiagram src="/diagrams/b074c2c7bc349ac7b60af61be90592c3.html" />

A função de ordem superior `count_frames` registra `open_count`, o número de chamadas à função `f` que ainda não retornaram um valor. O atributo `max_count` é o maior valor que `open_count` já atingiu, e corresponde ao número máximo de quadros que ficam ativos ao mesmo tempo durante a computação.

```python
>>> def count_frames(f):
        def counted(*args):
            counted.open_count += 1
            counted.max_count = max(counted.max_count, counted.open_count)
            result = f(*args)
            counted.open_count -= 1
            return result
        counted.open_count = 0
        counted.max_count = 0
        return counted

>>> fib = count_frames(fib)
>>> fib(19)
4181
>>> fib.open_count
0
>>> fib.max_count
19
>>> fib(24)
46368
>>> fib.max_count
24
```

Resumindo, a exigência de espaço da função `fib`, medida em quadros ativos, é igual à entrada, que costuma ser pequena. A exigência de tempo, medida no total de chamadas recursivas, é maior que a saída, que é enorme mesmo para entradas pequenas.

## Memoização {#memoization}

Processos computacionais com recursão em árvore costumam ficar mais eficientes com a *memoização* (*memoization*), uma técnica poderosa para aumentar a eficiência de funções recursivas que repetem cálculos. Uma função memoizada guarda o valor de retorno para todos os argumentos que já recebeu. Uma segunda chamada a `fib(25)` não calcularia o valor de retorno recursivamente de novo: retornaria o valor que já foi construído.

A memoização pode ser expressa naturalmente como uma função de ordem superior, que também pode ser usada como decorador (*decorator*). A definição abaixo cria um *cache* de resultados já calculados, indexado pelos argumentos a partir dos quais eles foram calculados. O uso de um dicionário exige que o argumento da função memoizada seja imutável.

```python
>>> def memo(f):
        cache = {}
        def memoized(n):
            if n not in cache:
                cache[n] = f(n)
            return cache[n]
        return memoized
```

Se aplicarmos `memo` ao cálculo recursivo dos números de Fibonacci, surge um novo padrão de computação, mostrado abaixo.

![](/img/fib_memo-44c19b46b2615d87758595e370d517d0.png)

Nesse cálculo de `fib(5)`, os resultados de `fib(2)` e `fib(3)` são reaproveitados no cálculo de `fib(4)`, no ramo da direita da árvore. Como consequência, boa parte da computação com recursão em árvore deixa de ser necessária.

Usando `count`, podemos ver que a função `fib` é chamada apenas uma vez para cada entrada distinta de `fib`.

```python
>>> counted_fib = count(fib)
>>> fib = memo(counted_fib)
>>> fib(19)
4181
>>> counted_fib.call_count
20
>>> fib(34)
5702887
>>> counted_fib.call_count
35
```

O decorador `functools.cache(None)` da biblioteca padrão se comporta do mesmo modo que `memo`.

## Comparando a Eficiência {#comparing-efficiency}

Como os exemplos anteriores mostram, processos podem diferir enormemente na taxa com que consomem os recursos computacionais de espaço e de tempo. No entanto, determinar com exatidão quanto espaço ou tempo será usado ao chamar uma função é uma tarefa muito difícil, que depende de muitos fatores. Uma forma útil de analisar um processo é medir o seu consumo de recursos para muitos tamanhos de entrada diferentes e traçar o resultado em um gráfico.

**Exponenciação recursiva.** Vamos examinar duas maneiras de elevar um número `b` a uma potência `n` inteira e não negativa. É claro que poderíamos chamar a função embutida `pow` ou usar o operador `**`, mas este exemplo é instrutivo para comparar a eficiência de implementações diferentes. Uma das implementações usa esta definição matemática recursiva:

$$
\begin{aligned}
b^n &= b \cdot b^{n-1} \\
b^0 &= 1
\end{aligned}
$$

que se traduz facilmente na função recursiva:

```python
def exp(b, n):
    if n == 0:
        return 1
    else:
        return b * exp(b, n-1)

exp(2, 10)
```

```text
1024
```

A função `timeit` da biblioteca padrão chama uma função sem argumentos `number` vezes e retorna o total de segundos que essas chamadas levaram.

```python
from timeit import timeit

timeit(lambda: exp(2, 400), number=1)
```

```text
3.587501123547554e-05
```

Uma única medição como essa não informa muito. O valor depende da velocidade do computador que a executou e do que mais esse computador estava fazendo na hora, e executá-la repetidamente produz tempos diferentes. O mais importante é que ela não diz nada sobre como o tempo muda quando `n` muda.

Um experimento mais informativo mede o tempo para muitos valores diferentes de `n` e traça o resultado em um gráfico. A função `plot_times` abaixo faz isso usando `repeat`, uma variante de `timeit` que retorna uma lista de medições separadas, cada uma com o tempo total de `number` chamadas. A menor dessas medições é a menos afetada pelo que mais o computador estava fazendo na hora, e dividi-la por `number` dá o tempo de uma única chamada. O gráfico é desenhado pelo `matplotlib`, um módulo de visualização de dados do Python. [^matplotlib]

```python
import matplotlib.pyplot as plt
from timeit import repeat

def plot_times(f, xs):
    """Traça o gráfico do tempo, em microssegundos, para calcular f(x) para cada x em xs."""
    ys = []
    for x in xs:
        seconds = repeat(lambda: f(x), number=100, repeat=15)
        ys.append(min(seconds) / 100 * 1e6)  # converte para microssegundos
    plt.figure(figsize=(6, 4))
    plt.plot(xs, ys)
    plt.xlabel('n')
    plt.ylabel('microseconds')
    plt.ylim(bottom=0)
    plt.show()
```

O gráfico do tempo para calcular `exp(2, n)`, com valores de `n` de 10 a 900, mostra que o tempo cresce em proporção a `n`: os pontos ficam perto de uma reta que passa pela origem, de modo que dobrar `n` dobra aproximadamente o tempo.

```python
plot_times(lambda n: exp(2, n), range(10, 901, 10))
```

![](/img/exp_time-7e64282a59e2616ac1b5324f53a2ba1b.png)

Esse formato não é surpresa. Calcular `exp(b, n)` chama `exp` um total de `n+1` vezes, e cada chamada faz uma quantidade de trabalho aproximadamente fixa: uma comparação, uma subtração e uma multiplicação. (Multiplicar inteiros muito grandes dá mais trabalho que multiplicar inteiros pequenos, mas por enquanto vamos ignorar essa diferença.) Os números do eixo vertical seriam diferentes em outro computador, mas o formato do gráfico seria o mesmo.

O mesmo formato linear aparece se medirmos o número de chamadas em vez do tempo. Aplicar a função `count`, vista antes nesta seção, a `exp` faz com que toda chamada a `exp`, inclusive cada chamada recursiva, incremente `exp.call_count`. Se zerarmos `call_count` antes de cada cálculo, obtemos o número de chamadas feitas para calcular apenas `exp(2, n)`.

```python
exp = count(exp)

def calls(n):
    """O número de chamadas a exp feitas ao calcular exp(2, n)."""
    exp.call_count = 0
    exp(2, n)
    return exp.call_count

ns = range(10, 451, 10)
plt.figure(figsize=(6, 4))
plt.plot(ns, [calls(n) for n in ns])
plt.xlabel('n')
plt.ylabel('calls to exp')
plt.ylim(bottom=0)
plt.show()
```

![](/img/exp_calls-fd8e9d1b822e9e9c5af79689225dfcae.png)

Ao contrário do gráfico de tempo, este gráfico é uma reta perfeita, e seria exatamente o mesmo em qualquer computador.

**Exponenciação rápida.** Podemos calcular exponenciais em menos passos com quadrados sucessivos. Por exemplo, em vez de calcular $b^8$ como

$$
b \cdot (b \cdot (b \cdot (b \cdot (b \cdot (b \cdot (b \cdot b))))))
$$

podemos calculá-lo com três multiplicações:

$$
\begin{aligned}
b^2 &= b \cdot b \\
b^4 &= b^2 \cdot b^2 \\
b^8 &= b^4 \cdot b^4
\end{aligned}
$$

Esse método funciona bem para expoentes que são potências de 2. Também podemos aproveitar os quadrados sucessivos para calcular exponenciais em geral, se usarmos esta regra recursiva:

$$
\begin{aligned}
b^n = \begin{cases} (b^{\frac{1}{2} n})^2 & \text{if $n$ is even} \\
b \cdot b^{n-1}     & \text{if $n$ is odd}
\end{cases}
\end{aligned}
$$

Também podemos expressar esse método como uma função recursiva:

```python
def square(x):
    return x * x

def exp_fast(b, n):
    if n == 0:
        return 1
    elif n % 2 == 0:
        return square(exp_fast(b, n//2))
    else:
        return b * exp_fast(b, n-1)

exp_fast(2, 100)
```

```text
1267650600228229401496703205376
```

O gráfico do tempo para calcular `exp_fast(2, n)` tem um formato bem diferente. Ele sobe depressa para valores pequenos de `n` e depois se achata. A escala do eixo vertical também é diferente: para `n` igual a 900, `exp_fast` é muitas vezes mais rápida que `exp`.

```python
plot_times(lambda n: exp_fast(2, n), range(10, 901, 10))
```

![](/img/exp_fast_time-f36bf10bb576985464bfecd7fcc3d1f7.png)

O processo gerado por `exp_fast` cresce muito mais devagar que `n`, porque a chamada recursiva muitas vezes reduz o tamanho do problema pela metade, e não em 1. O gráfico é irregular porque o número de multiplicações depende de mais do que apenas o tamanho de `n`. Cada expoente ímpar encontrado no caminho exige uma multiplicação extra, de modo que calcular `exp_fast(b, 512)` exige 10 multiplicações, enquanto `exp_fast(b, 511)` exige 17. Mas a irregularidade não é a característica importante. O que importa é o formato geral: ele mostra que entradas muito grandes exigem apenas uma quantidade modesta de tempo. Essa implementação é muito mais eficiente que a anterior.

Medir o número de chamadas em vez do tempo mostra um formato parecido.

```python
exp_fast = count(exp_fast)

def fast_calls(n):
    """O número de chamadas a exp_fast feitas ao calcular exp_fast(2, n)."""
    exp_fast.call_count = 0
    exp_fast(2, n)
    return exp_fast.call_count

ns = range(10, 901, 10)
plt.figure(figsize=(6, 4))
plt.plot(ns, [fast_calls(n) for n in ns])
plt.xlabel('n')
plt.ylabel('calls to exp_fast')
plt.ylim(bottom=0)
plt.show()
```

![](/img/exp_fast_calls-1d6e76143b1f4505fd2bbacef9c6cf96.png)

Cada chamada a `exp_fast` faz no máximo uma multiplicação, de modo que este gráfico também conta multiplicações (mais uma, para a chamada final com `n` igual a 0). Ele é irregular pelo mesmo motivo que o gráfico de tempo e seria exatamente o mesmo em qualquer computador.

**Processos aninhados.** Quando um processo computacional interno se repete a cada passo de um processo externo, o tempo exigido pelo processo inteiro é proporcional ao produto do número de passos dos processos externo e interno. Por exemplo, a função `overlap` abaixo conta os pares formados por um item da lista `a` e um item da lista `b` que são iguais.

```python
def overlap(a, b):
    count = 0
    for item in a:
        for other in b:
            if item == other:
                count += 1
    return count

overlap([3, 5, 7, 6], [4, 5, 6, 5])
```

```text
3
```

Se `a` e `b` têm ambas comprimento `n`, a instrução `for` interna é executada `n` vezes, uma para cada item de `a`, e cada vez compara `n` pares de itens. Assim, a expressão `item == other` é avaliada $n \cdot n = n^2$ vezes. O gráfico do tempo de chamada de `overlap` com duas listas de comprimento `n` mostra que o tempo cresce mais rápido que `n`: a curva se inclina para cima.

```python
plot_times(lambda n: overlap(list(range(n)), list(range(n))), range(10, 201, 10))
```

![](/img/overlap_time-a6907a36d85c099822cd1d49d30d0cf8.png)

O formato da curva que se obtém ao traçar uma medida, como o tempo de execução ou o número de chamadas recursivas, em função do tamanho da entrada é a forma mais comum pela qual cientistas da computação descrevem a eficiência da implementação de uma função. A terminologia específica sobre limites superiores e inferiores é descrita no [Apêndice: Ordens de Crescimento](/orders-of-growth), para os leitores interessados.

[^matplotlib]: Ao contrário de `timeit`, `matplotlib` não faz parte da biblioteca padrão do Python, então precisa ser instalado antes de poder ser importado. Para instalá-lo, digite `py -m pip install matplotlib` (Windows) ou `python3 -m pip install matplotlib` (Mac/Linux) em um terminal, como aquele que você abre no VS Code para iniciar uma sessão interativa ([Seção 1.1](/getting-started)).
