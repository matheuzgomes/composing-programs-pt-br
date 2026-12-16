---
title: "Apêndice: Ordens de Crescimento"
upstream_sha256: "fd141ca50c46bca3f7af531a6c62dbdac83a22b40e6ae0dce59c08bf4f43baee"
---

# Apêndice: Ordens de Crescimento

A [Seção 2.9](/efficiency#comparing-efficiency) comparou a eficiência de funções medindo quanto tempo elas levavam para muitas entradas diferentes e traçando os resultados em gráficos. Esses gráficos tinham algumas formas características: uma linha reta para `exp`, uma curva que vai se achatando para `exp_fast` e uma curva que se inclina para cima para `overlap`. Este apêndice apresenta a terminologia que os cientistas da computação usam para descrever essas formas com precisão, por meio de limites superiores e inferiores (*upper and lower bounds*).

Determinar com exatidão quanto espaço ou tempo será usado em uma chamada de função é uma tarefa muito difícil, que depende de muitos fatores. Uma maneira útil de analisar um processo é classificá-lo em um grupo de processos que têm exigências semelhantes. Uma classificação útil é a *ordem de crescimento* (*order of growth*) de um processo, que expressa em termos simples como os recursos exigidos por ele crescem em função da entrada.

Como introdução às ordens de crescimento, vamos analisar a função `count_factors` abaixo, que conta quantos inteiros positivos dividem exatamente uma entrada `n`. A função tenta dividir `n` por todo inteiro menor ou igual à sua raiz quadrada. A implementação aproveita o fato de que, se $k$ divide $n$ e $k < \sqrt{n}$, então existe outro divisor $j = n / k$ tal que $j > \sqrt{n}$.

<EnvDiagram src="/diagrams/02a1553bb02ef8bdad18c321565a5744.html" />

Quanto tempo é necessário para avaliar `count_factors`? A resposta exata varia de uma máquina para outra, mas podemos fazer algumas observações gerais úteis sobre a quantidade de computação envolvida. O número total de vezes que esse processo executa o corpo da instrução `while` é o maior inteiro menor que $\sqrt{n}$. As instruções antes e depois dessa instrução `while` são executadas exatamente uma vez. Portanto, o número total de instruções executadas é $w \times \sqrt{n} + v$, em que $w$ é o número de instruções no corpo do `while` e $v$ é o número de instruções fora da instrução `while`. Embora não seja exata, essa fórmula caracteriza de modo geral quanto tempo será necessário para avaliar `count_factors` em função da entrada `n`.

É difícil obter uma descrição mais exata. As constantes $w$ e $v$ não são nada constantes, porque as instruções de atribuição a `factors` às vezes são executadas e às vezes não. Uma análise de ordem de crescimento nos permite deixar esses detalhes de lado e observar a forma geral do crescimento. Em particular, a ordem de crescimento de `count_factors` expressa em termos precisos que o tempo necessário para calcular `count_factors(n)` cresce à taxa de $\sqrt{n}$, dentro de uma margem de alguns fatores constantes.

**Notação Theta.** Seja $n$ um parâmetro que mede o tamanho da entrada de algum processo, e seja $R(n)$ a quantidade de algum recurso que o processo exige para uma entrada de tamanho $n$. Nos exemplos anteriores, $n$ era o número para o qual uma dada função deveria ser calculada, mas há outras possibilidades. Por exemplo, se o objetivo é calcular uma aproximação da raiz quadrada de um número, podemos tomar $n$ como o número de dígitos de precisão exigidos.

$R(n)$ pode medir a quantidade de memória usada, o número de passos elementares de máquina executados e assim por diante. Em computadores que executam apenas um número fixo de passos por vez, o tempo necessário para avaliar uma expressão é proporcional ao número de passos elementares executados durante a avaliação.

Dizemos que $R(n)$ tem ordem de crescimento $\Theta(f(n))$, o que se escreve $R(n) = \Theta(f(n))$ (lê-se “theta de $f(n)$”), se existem constantes positivas $k_1$ e $k_2$, independentes de $n$, tais que

$$
k_1 \times f(n) \leq R(n) \leq k_2 \times f(n)
$$

para qualquer valor de $n$ maior que algum mínimo $m$. Em outras palavras, para $n$ grande, o valor $R(n)$ fica sempre espremido entre dois valores que crescem, ambos, com $f(n)$:

- Um limite inferior $k_1 \times f(n)$ e
- Um limite superior $k_2 \times f(n)$

Podemos aplicar essa definição para mostrar que o número de passos necessários para avaliar `count_factors(n)` cresce como $\Theta(\sqrt{n})$, inspecionando o corpo da função.

Primeiro, escolhemos $k_1=1$ e $m=0$, de modo que o limite inferior afirma que `count_factors(n)` exige pelo menos $1 \times \sqrt{n}$ passos para qualquer $n>0$. Há pelo menos 4 linhas executadas fora da instrução `while`, e cada uma leva pelo menos 1 passo para executar. Há pelo menos duas linhas executadas dentro do corpo do `while`, além do próprio cabeçalho do `while`. Todas elas exigem pelo menos um passo. O corpo do `while` é avaliado pelo menos $\sqrt{n}-1$ vezes. Compondo esses limites inferiores, vemos que o processo exige pelo menos $4 + 3 \times (\sqrt{n}-1)$ passos, o que é sempre maior que $k_1 \times \sqrt{n}$.

Segundo, podemos verificar o limite superior. Supomos que qualquer linha do corpo de `count_factors` exige no máximo $p$ passos. Essa suposição não vale para toda linha de Python, mas vale neste caso. Então, avaliar `count_factors(n)` pode exigir no máximo $p \times (6 + 4 \times \sqrt{n})$ passos, porque há 5 linhas fora da instrução `while` e 4 dentro (incluindo o cabeçalho), e o cabeçalho é avaliado uma vez a mais que o corpo. Esse limite superior vale mesmo que todo cabeçalho de `if` seja avaliado como verdadeiro. Por fim, se escolhemos $k_2=10 \times p$, os passos exigidos são sempre menos que $k_2 \times \sqrt{n}$ para qualquer $n \geq 1$.

Portanto, o número de passos é sempre limitado inferiormente por $1 \times \sqrt{n}$ e superiormente por $10 \times p \times \sqrt{n}$, e assim o número de passos de `count_factors(n)` cresce como $\Theta(\sqrt{n})$.

## Exemplo: Exponenciação {#example-exponentiation}

A [Seção 2.9](/efficiency#comparing-efficiency) apresentou duas funções para calcular $b^n$. A primeira, `exp`, segue a definição recursiva $b^n = b \times b^{n-1}$, com $b^0 = 1$.

```python
>>> def exp(b, n):
        if n == 0:
            return 1
        else:
            return b * exp(b, n-1)
```

Esse é um processo recursivo linear, que exige $\Theta(n)$ passos e $\Theta(n)$ espaço. Assim como no fatorial, é fácil formular uma iteração linear equivalente, que exige um número semelhante de passos, mas espaço constante.

```python
>>> def exp_iter(b, n):
        result = 1
        for _ in range(n):
            result = result * b
        return result
```

A segunda, `exp_fast`, usa quadrados sucessivos: $b^n = (b^{\frac{1}{2} n})^2$ quando $n$ é par.

```python
>>> def square(x):
        return x * x

>>> def exp_fast(b, n):
        if n == 0:
            return 1
        elif n % 2 == 0:
            return square(exp_fast(b, n//2))
        else:
            return b * exp_fast(b, n-1)

>>> exp_fast(2, 100)
1267650600228229401496703205376
```

O processo gerado por `exp_fast` cresce logaritmicamente com `n`, tanto em espaço quanto em número de passos. Calcular $b^{2n}$ com `exp_fast` exige apenas uma multiplicação a mais do que calcular $b^n$, então o número de multiplicações necessárias para um expoente `n` cresce mais ou menos tão rápido quanto o logaritmo de `n` na base 2. O processo tem crescimento $\Theta(\log n)$. A diferença entre o crescimento $\Theta(\log n)$ e o crescimento $\Theta(n)$ se torna impressionante à medida que $n$ aumenta. Por exemplo, `exp_fast` para `n` igual a 1000 exige apenas 15 multiplicações, em vez de 1000.

## Categorias de Crescimento {#growth-categories}

As ordens de crescimento servem para simplificar a análise e a comparação de processos computacionais. Muitos processos diferentes podem ter ordens de crescimento equivalentes, o que indica que eles crescem de maneira semelhante. Conhecer e reconhecer as ordens de crescimento comuns e identificar processos de mesma ordem é uma habilidade essencial para um cientista da computação.

**Constantes.** Termos constantes não afetam a ordem de crescimento de um processo. Assim, por exemplo, $\Theta(n)$ e $\Theta(500 \times n)$ são a mesma ordem de crescimento. Essa propriedade decorre da definição da notação theta, que nos permite escolher constantes arbitrárias $k_1$ e $k_2$ (como $\frac{1}{500}$) para os limites superior e inferior. Por simplicidade, as constantes são sempre omitidas das ordens de crescimento.

**Logaritmos.** A base de um logaritmo não afeta a ordem de crescimento de um processo. Por exemplo, $\log_2 n$ e $\log_{10} n$ são a mesma ordem de crescimento. Mudar a base de um logaritmo equivale a multiplicar por um fator constante.

**Aninhamento.** Quando um processo computacional interno é repetido a cada passo de um processo externo, a ordem de crescimento do processo inteiro é o produto do número de passos dos processos externo e interno.

Por exemplo, esta versão da função `overlap` da [Seção 2.9](/efficiency#comparing-efficiency) usa o operador `in` para calcular quantos itens da lista `a` também aparecem na lista `b`.

```python
>>> def overlap(a, b):
        count = 0
        for item in a:
            if item in b:
                count += 1
        return count

>>> overlap([1, 3, 2, 2, 5, 1], [5, 4, 2])
3
```

O operador `in` para listas exige tempo $\Theta(n)$ no pior caso, em que $n$ é o comprimento da lista `b`. Ele é aplicado $\Theta(m)$ vezes, em que $m$ é o comprimento da lista `a`. A expressão `item in b` é o processo interno, e o laço `for item in a` é o processo externo. Portanto, a ordem de crescimento total dessa função é $\Theta(m \times n)$ no pior caso.

**Termos de ordem inferior.** À medida que a entrada de um processo cresce, a parte da computação que cresce mais rápido domina o total de recursos usados. A notação theta captura essa intuição. Em uma soma, todos os termos, exceto o que cresce mais rápido, podem ser descartados sem mudar a ordem de crescimento.

Por exemplo, considere a função `one_more`, que retorna quantos itens de uma lista `a` são uma unidade maiores que algum outro item de `a`. Ou seja, na lista `[3, 14, 15, 9]`, o item 15 é uma unidade maior que 14, então `one_more` retorna 1.

```python
>>> def one_more(a):
        return overlap([x-1 for x in a], a)

>>> one_more([3, 14, 15, 9])
1
```

Essa computação tem duas partes: a compreensão de lista (*list comprehension*) e a chamada a `overlap`. Para uma lista `a` de comprimento $n$, a compreensão de lista exige $\Theta(n)$ passos, enquanto a chamada a `overlap` exige $\Theta(n^2)$ passos. A soma dos passos é $\Theta(n + n^2)$, mas essa não é a maneira mais simples de expressar a ordem de crescimento.

$\Theta(n^2 + k \times n)$ e $\Theta(n^2)$ são equivalentes para qualquer constante $k$, porque o termo $n^2$ acaba dominando o total para qualquer $k$. Essa equivalência decorre do fato de que os limites só precisam valer para $n$ maior que algum mínimo $m$. Por simplicidade, os termos de ordem inferior são sempre omitidos das ordens de crescimento, e por isso nunca veremos uma soma dentro de uma expressão theta.

**Categorias comuns.** Dadas essas propriedades de equivalência, surge um pequeno conjunto de categorias comuns que descreve a maioria dos processos computacionais. As mais comuns estão listadas abaixo, do crescimento mais lento para o mais rápido, com descrições do crescimento conforme a entrada aumenta.

| **Categoria** | **Notação Theta** | **Descrição do Crescimento** | **Exemplo** |
| --- | --- | --- | --- |
| Constante | $\Theta(1)$ | O crescimento independe da entrada | `abs` |
| Logarítmica | $\Theta(\log{n})$ | Multiplicar a entrada incrementa os recursos | `exp_fast` |
| Linear | $\Theta(n)$ | Incrementar a entrada incrementa os recursos | `exp` |
| Quadrática | $\Theta(n^2)$ | Incrementar a entrada acrescenta n recursos | `one_more` |
| Exponencial | $\Theta(b^n)$ | Incrementar a entrada multiplica os recursos | `fib` |

Existem outras categorias, como o crescimento $\Theta(\sqrt{n})$ de `count_factors`. No entanto, essas são particularmente comuns.

O crescimento exponencial descreve muitas ordens de crescimento diferentes, porque mudar a base $b$ afeta, sim, a ordem de crescimento. Por exemplo, o número de passos da nossa computação de Fibonacci com recursão em árvore, `fib`, cresce exponencialmente em função da entrada $n$. Em particular, é possível mostrar que o n-ésimo número de Fibonacci é o inteiro mais próximo de

$$
\frac{\phi^{n}}{\sqrt{5}}
$$

em que $\phi$ é a razão áurea:

$$
\phi = \frac{1 + \sqrt{5}}{2} \approx 1.6180
$$

Acontece que o número de chamadas feitas por `fib(n)` é $2 \times \text{fib}(n+1)-1$, e por isso o processo com recursão em árvore exige $\Theta(\phi^n)$ passos, uma função que cresce exponencialmente com $n$.
