---
title: "1.7 Funções Recursivas"
upstream_sha256: "9047276159100c878182b13d3ed107d9ebf6a4d85a145a9dbaefae3af8eb418f"
---

# 1.7 Funções Recursivas

<iframe src="https://www.youtube-nocookie.com/embed/B2_8t2jyvX0" title="Recursive Functions" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Uma função é chamada de *recursiva* se o corpo da função chama a própria função, direta ou indiretamente. Ou seja, o processo de executar o corpo de uma função recursiva pode, por sua vez, exigir que essa função seja aplicada de novo. Em Python, funções recursivas não usam nenhuma sintaxe especial, mas exigem algum esforço para serem entendidas e criadas.

Começaremos com um problema de exemplo: escrever uma função que soma os dígitos de um número natural. Ao projetar funções recursivas, procuramos formas de decompor um problema em problemas mais simples. Neste caso, os operadores `%` e `//` podem ser usados para separar um número em duas partes: seu último dígito e todos os dígitos menos o último.

```python
>>> 18117 % 10
7
>>> 18117 // 10
1811
```

A soma dos dígitos de 18117 é `1+8+1+1+7 = 18`. Assim como podemos separar o número, podemos separar essa soma no último dígito, 7, e na soma de todos os dígitos menos o último, `1+8+1+1 = 11`. Essa separação nos dá um algoritmo: para somar os dígitos de um número `n`, some o seu último dígito, `n % 10`, à soma dos dígitos de `n // 10`. Há um caso especial: se um número tem apenas um dígito, a soma dos seus dígitos é ele mesmo. Esse algoritmo pode ser implementado como uma função recursiva.

```python
>>> def sum_digits(n):
        """Retorna a soma dos dígitos do inteiro positivo n."""
        if n < 10:
            return n
        else:
            all_but_last, last = n // 10, n % 10
            return sum_digits(all_but_last) + last
```

Essa definição de `sum_digits` é completa e correta, ainda que a função `sum_digits` seja chamada dentro do seu próprio corpo. O problema de somar os dígitos de um número é decomposto em dois passos: somar todos os dígitos menos o último e, depois, somar o último dígito. Os dois passos são mais simples que o problema original. A função é recursiva porque o primeiro passo é o mesmo tipo de problema que o problema original. Ou seja, `sum_digits` é exatamente a função de que precisamos para implementar `sum_digits`.

```python
>>> sum_digits(9)
9
>>> sum_digits(18117)
18
>>> sum_digits(9437184)
36
>>> sum_digits(11408855402054064613470328848384)
126
```

Podemos entender com precisão como essa função recursiva é aplicada com sucesso usando o nosso modelo de ambiente da computação. Nenhuma regra nova é necessária.

<EnvDiagram src="/diagrams/5d312e56218267d8c6afe85f4036372e.html" />

Quando a instrução `def` é executada, o nome `sum_digits` é vinculado a uma função nova, mas o corpo dessa função ainda não é executado. Por isso, a natureza circular de `sum_digits` ainda não é um problema. Depois, `sum_digits` é chamada com 738:

1. É criado um quadro local para `sum_digits` com `n` vinculado a 738, e o corpo de `sum_digits` é executado no ambiente que começa com esse quadro.
2. Como 738 não é menor que 10, a instrução de atribuição da linha 5 é executada, separando 738 em 73 e 8.
3. Na instrução `return` seguinte, `sum_digits` é chamada com 73, o valor de `all_but_last` no ambiente atual.
4. É criado outro quadro local para `sum_digits`, desta vez com `n` vinculado a 73. O corpo de `sum_digits` é executado de novo no novo ambiente, que começa com esse quadro.
5. Como 73 também não é menor que 10, 73 é separado em 7 e 3, e `sum_digits` é chamada com 7, o valor de `all_but_last` avaliado nesse quadro.
6. É criado um terceiro quadro local para `sum_digits`, com `n` vinculado a 7.
7. No ambiente que começa com esse quadro, `n < 10` é verdadeiro, e por isso 7 é retornado.
8. No segundo quadro local, esse valor de retorno 7 é somado a 3, o valor de `last`, e o resultado retornado é 10.
9. No primeiro quadro local, esse valor de retorno 10 é somado a 8, o valor de `last`, e o resultado retornado é 18.

Essa função recursiva é aplicada corretamente, apesar do seu caráter circular, porque é aplicada duas vezes, mas cada vez com um argumento diferente. Além disso, a segunda aplicação foi uma instância mais simples do problema de somar dígitos do que a primeira. Gere o diagrama de ambiente da chamada `sum_digits(18117)` para ver que cada chamada sucessiva a `sum_digits` recebe um argumento menor que o da anterior, até que finalmente se chega a uma entrada de um único dígito.

Este exemplo também mostra como funções de corpo simples podem desenvolver processos computacionais complexos por meio da recursão.

## A Anatomia das Funções Recursivas {#the-anatomy-of-recursive-functions}

<iframe src="https://www.youtube-nocookie.com/embed/8G7a8ANMwzQ" title="Recursion in Environment Diagrams" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Um padrão comum aparece no corpo de muitas funções recursivas. O corpo começa com um *caso base* (*base case*), uma instrução condicional que define o comportamento da função para as entradas mais simples de processar. No caso de `sum_digits`, o caso base é qualquer argumento de um único dígito, e simplesmente retornamos esse argumento. Algumas funções recursivas têm vários casos base.

Os casos base são seguidos de uma ou mais *chamadas recursivas* (*recursive calls*). As chamadas recursivas sempre têm uma característica: elas simplificam o problema original. As funções recursivas expressam a computação simplificando os problemas aos poucos. Por exemplo, somar os dígitos de 7 é mais simples que somar os dígitos de 73, que por sua vez é mais simples que somar os dígitos de 738. A cada chamada seguinte, resta menos trabalho a fazer.

As funções recursivas muitas vezes resolvem problemas de um jeito diferente das abordagens iterativas que usamos antes. Considere uma função `fact` para calcular o fatorial de `n`, em que, por exemplo, `fact(4)` calcula $4! = 4 \cdot 3 \cdot 2 \cdot 1 = 24$.

Uma implementação natural com uma instrução `while` acumula o total multiplicando entre si todos os inteiros positivos até `n`.

```python
>>> def fact_iter(n):
        total, k = 1, 1
        while k <= n:
            total, k = total * k, k + 1
        return total

>>> fact_iter(4)
24
```

Já uma implementação recursiva do fatorial pode expressar `fact(n)` em termos de `fact(n-1)`, um problema mais simples. O caso base da recursão é a forma mais simples do problema: `fact(1)` é 1.

<EnvDiagram src="/diagrams/e3894c496431929831b4af972a165a98.html" />

Essas duas funções de fatorial diferem conceitualmente. A função iterativa constrói o resultado partindo do caso base, 1, até o total final, multiplicando sucessivamente cada termo. Já a função recursiva constrói o resultado diretamente a partir do termo final, `n`, e do resultado do problema mais simples, `fact(n-1)`.

À medida que a recursão se “desenrola” por aplicações sucessivas da função *fact* a instâncias cada vez mais simples do problema, o resultado acaba sendo construído a partir do caso base. A recursão termina ao passar o argumento 1 para `fact`; o resultado de cada chamada depende da seguinte, até que o caso base seja alcançado.

É fácil verificar que essa função recursiva está correta a partir da definição usual da função matemática fatorial:

$$
\begin{aligned}
(n-1)! &=     (n-1) \cdot (n-2) \cdot \dots \cdot 1 \\
n!     &= n \cdot (n-1) \cdot (n-2) \cdot \dots \cdot 1 \\
n!     &= n \cdot (n-1)!
\end{aligned}
$$

Embora possamos desenrolar a recursão usando o nosso modelo de computação, muitas vezes fica mais claro pensar nas chamadas recursivas como abstrações funcionais. Ou seja, não devemos nos preocupar com a forma como `fact(n-1)` é implementada no corpo de `fact`; devemos simplesmente confiar que ela calcula o fatorial de `n-1`. Tratar uma chamada recursiva como uma abstração funcional já foi chamado de *salto de fé recursivo* (*recursive leap of faith*). Definimos uma função em termos dela mesma, mas, ao verificar se a função está correta, simplesmente confiamos que os casos mais simples vão funcionar corretamente. Neste exemplo, confiamos que `fact(n-1)` vai calcular `(n-1)!` corretamente; só precisamos verificar que `n!` é calculado corretamente se essa suposição for válida. Dessa forma, verificar se uma função recursiva está correta é uma forma de prova por indução.

As funções *fact\_iter* e *fact* também diferem porque a primeira precisa introduzir dois nomes adicionais, `total` e `k`, que não são necessários na implementação recursiva. Em geral, funções iterativas precisam manter algum estado local que muda ao longo da computação. Em qualquer ponto da iteração, esse estado caracteriza o resultado do trabalho já concluído e a quantidade de trabalho que ainda falta. Por exemplo, quando `k` é 3 e o total é 2, ainda faltam processar dois termos, 3 e 4. Já *fact* é caracterizada pelo seu único argumento, `n`. O estado da computação está inteiramente contido na estrutura do ambiente, cujos valores de retorno fazem o papel de `total` e que vincula `n` a valores diferentes em quadros diferentes, em vez de acompanhar `k` explicitamente.

As funções recursivas aproveitam as regras de avaliação de expressões de chamada para vincular nomes a valores, muitas vezes evitando o incômodo de atribuir corretamente nomes locais durante a iteração. Por isso, funções recursivas podem ser mais fáceis de definir corretamente. No entanto, aprender a reconhecer os processos computacionais desenvolvidos pelas funções recursivas certamente exige prática.

## Recursão Mútua {#mutual-recursion}

<iframe src="https://www.youtube-nocookie.com/embed/IhY2cNaFktw" title="Mutual Recursion" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Quando um procedimento recursivo é dividido entre duas funções que chamam uma à outra, diz-se que as funções são *mutuamente recursivas* (*mutually recursive*). Como exemplo, considere a seguinte definição de par e ímpar para inteiros não negativos:

- um número é par se for uma unidade maior que um número ímpar
- um número é ímpar se for uma unidade maior que um número par
- 0 é par

Usando essa definição, podemos implementar funções mutuamente recursivas para determinar se um número é par ou ímpar:

<EnvDiagram src="/diagrams/6c4699562f1cb13b8b5cc674b76888e4.html" />

Funções mutuamente recursivas podem ser transformadas em uma única função recursiva quebrando a fronteira de abstração entre as duas funções. Neste exemplo, o corpo de `is_odd` pode ser incorporado ao de `is_even`, tomando o cuidado de substituir `n` por `n-1` no corpo de `is_odd`, para refletir o argumento passado a ela:

```python
>>> def is_even(n):
        if n == 0:
            return True
        else:
            if (n-1) == 0:
                return False
            else:
                return is_even((n-1)-1)
```

Assim, a recursão mútua não é mais misteriosa nem mais poderosa que a recursão simples, e ela fornece um mecanismo para manter a abstração dentro de um programa recursivo complicado.

## Impressão em Funções Recursivas {#printing-in-recursive-functions}

<iframe src="https://www.youtube-nocookie.com/embed/VYYkJ1OLXBw" title="Order of Recursive Calls" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

O processo computacional desenvolvido por uma função recursiva muitas vezes pode ser visualizado com chamadas a `print`. Como exemplo, vamos implementar uma função `cascade` que imprime todos os prefixos de um número, do maior para o menor e de volta ao maior.

```python
>>> def cascade(n):
        """Imprime uma cascata de prefixos de n."""
        if n < 10:
            print(n)
        else:
            print(n)
            cascade(n//10)
            print(n)

>>> cascade(2013)
2013
201
20
2
20
201
2013
```

Nesta função recursiva, o caso base é um número de um único dígito, que é impresso. Caso contrário, uma chamada recursiva é colocada entre duas chamadas a `print`.

<iframe src="https://www.youtube-nocookie.com/embed/uK3KrG8qxPg" title="Example: Inverse Cascade" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Não é uma exigência rígida que os casos base sejam expressos antes das chamadas recursivas. Na verdade, esta função pode ser expressa de forma mais compacta, observando que `print(n)` se repete nas duas cláusulas da instrução condicional e, portanto, pode vir antes dela.

```python
>>> def cascade(n):
        """Imprime uma cascata de prefixos de n."""
        print(n)
        if n >= 10:
            cascade(n//10)
            print(n)
```

Como outro exemplo de recursão mútua, considere um jogo de dois jogadores em que há `n` pedrinhas iniciais sobre uma mesa. Os jogadores se alternam, retirando uma ou duas pedrinhas da mesa, e quem retirar a última pedrinha vence. Suponha que Alice e Bob joguem esse jogo, cada um com uma estratégia simples:

- Alice sempre retira uma única pedrinha
- Bob retira duas pedrinhas se houver um número par de pedrinhas na mesa, e uma caso contrário

Dadas `n` pedrinhas iniciais e com Alice começando, quem vence o jogo?

Uma decomposição natural deste problema é encapsular cada estratégia em sua própria função. Isso nos permite modificar uma estratégia sem afetar a outra, mantendo a barreira de abstração entre as duas. Para incorporar a natureza de turnos do jogo, essas duas funções chamam uma à outra no fim de cada turno.

```python
>>> def play_alice(n):
        if n == 0:
            print("Bob wins!")
        else:
            play_bob(n-1)

>>> def play_bob(n):
        if n == 0:
            print("Alice wins!")
        elif is_even(n):
            play_alice(n-2)
        else:
            play_alice(n-1)

>>> play_alice(20)
Bob wins!
```

Em `play_bob`, vemos que várias chamadas recursivas podem aparecer no corpo de uma função. No entanto, neste exemplo, cada chamada a `play_bob` chama `play_alice` no máximo uma vez. Na próxima seção, veremos o que acontece quando uma única chamada de função faz várias chamadas recursivas diretas.

## Recursão em Árvore {#tree-recursion}

<iframe src="https://www.youtube-nocookie.com/embed/ls0GsJyLVLw" title="Tree Recursion" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Outro padrão comum de computação é chamado de recursão em árvore (*tree recursion*), em que uma função chama a si mesma mais de uma vez. Como exemplo, considere calcular a sequência dos números de Fibonacci, em que cada número é a soma dos dois anteriores.

<EnvDiagram src="/diagrams/f279517912ca9f0fcc1f6a5edaf28480.html" />

Essa definição recursiva é muito atraente em comparação com as nossas tentativas anteriores: ela espelha exatamente a definição conhecida dos números de Fibonacci. Diz-se que uma função com várias chamadas recursivas é *recursiva em árvore* porque cada chamada se ramifica em várias chamadas menores, cada uma das quais se ramifica em chamadas ainda menores, assim como os galhos de uma árvore ficam menores, mas mais numerosos, à medida que se afastam do tronco.

Já conseguíamos definir uma função para calcular os números de Fibonacci sem recursão em árvore. Na verdade, as nossas tentativas anteriores eram mais eficientes, assunto discutido na [Seção 2.9](/efficiency). A seguir, consideramos um problema para o qual a solução recursiva em árvore é bem mais simples que qualquer alternativa iterativa.

## Exemplo: Partições {#example-partitions}

<iframe src="https://www.youtube-nocookie.com/embed/DvgT4dnSMVM" title="Tree Recursion (Part 2)" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

O número de partições de um inteiro positivo `n`, usando partes de tamanho até `m`, é o número de formas de expressar `n` como soma de partes inteiras positivas de até `m`, em ordem crescente. Por exemplo, o número de partições de 6 usando partes de até 4 é 9.

1. `6 = 2 + 4`
2. `6 = 1 + 1 + 4`
3. `6 = 3 + 3`
4. `6 = 1 + 2 + 3`
5. `6 = 1 + 1 + 1 + 3`
6. `6 = 2 + 2 + 2`
7. `6 = 1 + 1 + 2 + 2`
8. `6 = 1 + 1 + 1 + 1 + 2`
9. `6 = 1 + 1 + 1 + 1 + 1 + 1`

Vamos definir uma função `count_partitions(n, m)` que retorna o número de partições diferentes de `n` usando partes de até `m`. Essa função tem uma solução simples como função recursiva em árvore, baseada na seguinte observação:

O número de formas de particionar `n` usando inteiros de até `m` é igual à soma de

1. o número de formas de particionar `n-m` usando inteiros de até `m`, e
2. o número de formas de particionar `n` usando inteiros de até `m-1`.

Para ver por que isso é verdade, observe que todas as formas de particionar `n` podem ser divididas em dois grupos: as que incluem pelo menos um `m` e as que não incluem. Além disso, cada partição do primeiro grupo é uma partição de `n-m` seguida de um `m` acrescentado no fim. No exemplo acima, as duas primeiras partições contêm 4, e as demais não.

Portanto, podemos reduzir recursivamente o problema de particionar `n` usando inteiros de até `m` a dois problemas mais simples: (1) particionar um número menor, `n-m`, e (2) particionar com componentes menores, de até `m-1`.

Para completar a implementação, precisamos especificar os seguintes casos base:

1. Há uma forma de particionar 0: não incluir nenhuma parte.
2. Há 0 formas de particionar um `n` negativo.
3. Há 0 formas de particionar qualquer `n` maior que 0 usando partes de tamanho 0 ou menor.

```python
>>> def count_partitions(n, m):
        """Conta as maneiras de particionar n usando partes de até m."""
        if n == 0:
            return 1
        elif n < 0:
            return 0
        elif m == 0:
            return 0
        else:
            return count_partitions(n-m, m) + count_partitions(n, m-1)

>>> count_partitions(6, 4)
9
>>> count_partitions(5, 5)
7
>>> count_partitions(10, 10)
42
>>> count_partitions(15, 15)
176
>>> count_partitions(20, 20)
627
```

Podemos pensar em uma função recursiva em árvore como uma exploração de possibilidades diferentes. Neste caso, exploramos a possibilidade de usar uma parte de tamanho `m` e a possibilidade de não usar. A primeira e a segunda chamadas recursivas correspondem a essas possibilidades.

Implementar essa função sem recursão seria bem mais trabalhoso. Os leitores interessados são encorajados a tentar.
