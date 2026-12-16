---
title: "1.2 Elementos de Programação"
upstream_sha256: "796a195707bea452cddf67baf09f462f69380419f442b6f7d422fbca494a0263"
---

# 1.2 Elementos de Programação

Uma linguagem de programação é mais do que um meio de instruir o computador a executar tarefas. A linguagem também nos oferece formas de organizar nossas descrições de processos computacionais. Os programas servem para comunicar essas ideias entre os membros de uma comunidade de programação. O prefácio da primeira edição do SICP original enfatizava esse ponto: “Os programas devem ser escritos para que as pessoas os leiam e, apenas incidentalmente, para que as máquinas os executem.”

Ao descrever uma linguagem, devemos prestar atenção especial aos meios que ela oferece para compor descrições simples em descrições mais complexas. Toda linguagem poderosa tem três mecanismos desse tipo:

- **expressões e instruções primitivas**, que representam os blocos de construção mais simples que a linguagem oferece,
- **meios de combinação**, pelos quais elementos compostos são construídos a partir de elementos mais simples, e
- **meios de abstração**, pelos quais elementos compostos podem receber um nome e ser manipulados como unidades.

A programação lida principalmente com dois tipos de coisas: funções e dados. (Logo descobriremos que, na verdade, elas não são tão distintas assim.) De modo informal, dados são as informações que queremos manipular, e as funções descrevem os passos dessa manipulação. Assim, qualquer linguagem de programação poderosa deve ser capaz de descrever dados e funções, além de ter métodos para combinar e abstrair tanto funções quanto dados.

## Expressões {#expressions}

<iframe src="https://www.youtube-nocookie.com/embed/vguCdBIHQmI" title="Expressions" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Vamos começar pelo simples e, em breve, avançar para exemplos mais interessantes.

Uma expressão primitiva (*primitive expression*) não contém nenhuma outra expressão dentro de si. Um tipo de expressão primitiva é o número. Mais precisamente, a expressão que você digita consiste nos dígitos que representam o número.

```python
>>> 42
42
```

Expressões que representam números podem ser combinadas com operadores matemáticos para formar uma expressão composta, que o interpretador avaliará:

```python
>>> -1 - -1
0
>>> 1/2 + 1/4 + 1/8 + 1/16 + 1/32 + 1/64 + 1/128
0.9921875
```

Python tem muitas maneiras de formar expressões compostas. Em vez de tentar enumerá-las todas de uma vez, vamos apresentar novas formas de expressão ao longo do caminho, junto com os recursos da linguagem que elas viabilizam.

## Expressões de Chamada {#call-expressions}

<iframe src="https://www.youtube-nocookie.com/embed/2SopsFYlGr4" title="Functions, Objects, and Interpreters" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

O tipo mais importante de expressão composta é a *expressão de chamada* (*call expression*), que chama uma função com alguns argumentos. Em matemática, uma função associa valores de entrada a um valor de saída. Da mesma forma, em Python uma função é aplicada a valores de entrada chamados de *argumentos*, realiza algum cálculo e, por fim, *retorna* um valor de saída, em geral chamado de *valor de retorno*. Por exemplo, a função `max` associa suas entradas a uma única saída, que é a maior delas. Uma expressão de chamada tem a mesma forma de uma chamada de função em matemática.

```python
>>> max(7.5, 9.5)
9.5
```

Essa expressão de chamada tem subexpressões: o *operador* é a expressão que precede os parênteses, e os parênteses envolvem uma lista de expressões *operando* separadas por vírgulas. [^operator]

![](/img/call_expression-1d9cc541d4f1b0d2180c5aefce2760e9.png)

O operador é avaliado como a *função* a ser chamada. Cada operando é avaliado como um dos *argumentos*. Em seguida, a função é *aplicada* a seus argumentos.

A ordem dos argumentos em uma expressão de chamada importa. Por exemplo, a função `pow` eleva seu primeiro argumento à potência indicada pelo segundo.

```python
>>> pow(100, 2)
10000
>>> pow(2, 100)
1267650600228229401496703205376
```

A notação de função tem três vantagens principais sobre a convenção matemática de colocar um operador como `+` entre duas expressões, chamada de *notação infixa*. Primeiro, as funções podem receber um número arbitrário de argumentos, não só dois:

```python
>>> max(1, -2, 3, -4)
3
```

Segundo, a notação de função permite expressões *aninhadas*, em que os elementos são, eles próprios, expressões compostas. Ao contrário de operadores como `+` e `*`, que têm regras de precedência que precisam ser decoradas, a ordem de uma expressão de chamada aninhada fica explícita nos parênteses aninhados.

```python
>>> max(min(1, -2), min(pow(3, 5), -4))
-2
```

Não há limite (em princípio) para a profundidade desse aninhamento nem para a complexidade total das expressões que o interpretador do Python consegue avaliar. No entanto, as pessoas se confundem rapidamente com aninhamentos profundos. Um papel importante seu como programador é estruturar as expressões de modo que continuem compreensíveis para você, para seus colegas de programação e para outras pessoas que possam ler suas expressões no futuro.

Terceiro, a notação matemática tem uma grande variedade de formas: a multiplicação aparece entre os termos, os expoentes aparecem como sobrescritos, a divisão como uma barra horizontal e a raiz quadrada como um telhado com laterais inclinadas. Parte dessa notação é muito difícil de digitar! Uma maneira conveniente de simplificar toda essa notação, tornando-a fácil de digitar, é expressar todas as operações como expressões de chamada.

## Importando Funções de Bibliotecas {#importing-library-functions}

Python define um número muito grande de funções, mas não deixa todos os seus nomes disponíveis por padrão. Em vez disso, organiza as funções embutidas (*built-in functions*) em módulos, que juntos formam a Biblioteca Padrão do Python. Para usar esses elementos, é preciso importá-los. Por exemplo, o módulo `math` oferece uma variedade de funções matemáticas conhecidas:

```python
>>> from math import sqrt
>>> sqrt(256)
16.0
```

e o módulo `operator` dá acesso a funções que correspondem aos operadores infixos:

```python
>>> from operator import add, sub, mul
>>> add(14, 28)
42
>>> sub(100, mul(7, add(8, 4)))
16
```

Uma instrução `import` indica o nome de um módulo (por exemplo, `operator` ou `math`) e depois lista os atributos desse módulo que serão importados, pelo nome (por exemplo, `sqrt`). Depois que uma função é importada, ela pode ser chamada várias vezes.

Não há diferença entre usar essas funções de `operator` (por exemplo, `add`) e os próprios símbolos dos operadores (por exemplo, `+`).

A [documentação da Biblioteca Padrão do Python 3](https://docs.python.org/3/library/index.html) lista as funções definidas por cada módulo, como o [módulo math](https://docs.python.org/3/library/math.html). No entanto, essa documentação é escrita para desenvolvedores que conhecem bem a linguagem inteira. Por enquanto, você talvez descubra que experimentar uma função revela mais sobre o comportamento dela do que ler a documentação. À medida que você se familiarizar com a linguagem e o vocabulário do Python, essa documentação se tornará uma valiosa fonte de consulta.

## Nomes e o Ambiente {#names-and-the-environment}

<iframe src="https://www.youtube-nocookie.com/embed/JinchX1Vn-I" title="Names, Assignment, and User-Defined Functions" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Um recurso essencial de uma linguagem de programação são as maneiras de atribuir nomes a valores. Se um valor recebeu um nome, dizemos que o nome *se vincula* (*binds*) ao valor.

Em Python, podemos estabelecer novos vínculos usando uma instrução de atribuição (*assignment statement*), que contém um nome à esquerda de `=` e um valor à direita:

```python
>>> radius = 10
>>> radius
10
>>> 2 * radius
20
>>> radius
10
>>> diameter = 2 * radius
>>> diameter
20
```

Nomes também são vinculados por instruções `import`.

```python
>>> from math import pi
>>> pi * 71 / 223
1.0002380197528042
```

O símbolo `=` é chamado de operador de *atribuição* em Python (e em muitas outras linguagens). A atribuição é nosso meio de *abstração* mais simples, pois nos permite usar nomes simples para nos referir aos resultados de expressões compostas, como o `diameter` calculado acima. Assim, programas complexos são construídos criando, passo a passo, dados de complexidade crescente.

A possibilidade de vincular nomes a valores e depois recuperar esses valores pelo nome significa que o interpretador precisa manter algum tipo de memória que registre os nomes, os valores e os vínculos. Essa memória é chamada de *ambiente* (*environment*).

Nomes também podem ser vinculados a funções. Por exemplo, o nome `max` está vinculado à função max que temos usado. Funções, ao contrário de números, são difíceis de representar como texto, então, quando pedimos que Python descreva uma função, ele imprime uma descrição identificadora:

```python
>>> max
<built-in function max>
```

Podemos usar instruções de atribuição para dar novos nomes a funções existentes.

```python
>>> f = max
>>> f
<built-in function max>
>>> f(2, 3, 4)
4
```

E instruções de atribuição sucessivas podem revincular um nome a um novo valor.

```python
>>> f = 2
>>> f
2
```

Em Python, os nomes costumam ser chamados de *nomes de variável* ou *variáveis*, porque podem ser vinculados a valores diferentes no decorrer da execução de um programa. Quando um nome é vinculado a um novo valor por atribuição, ele deixa de estar vinculado a qualquer valor anterior. É possível até vincular nomes embutidos a novos valores.

```python
>>> max = 5
>>> max
5
```

Depois de atribuir 5 a `max`, o nome `max` não está mais vinculado a uma função, e por isso tentar chamar `max(2, 3, 4)` causará um erro.

Ao executar uma instrução de atribuição, Python avalia a expressão à direita de `=` antes de alterar o vínculo do nome à esquerda. Portanto, é possível se referir a um nome na expressão do lado direito, mesmo que ele seja o nome a ser vinculado pela instrução de atribuição.

```python
>>> x = 2
>>> x = x + 1
>>> x
3
```

Também podemos atribuir vários valores a vários nomes em uma única instrução, com os nomes à esquerda de `=` e as expressões à direita de `=` separados por vírgulas.

```python
>>> area, circumference = pi * radius * radius, 2 * pi * radius
>>> area
314.1592653589793
>>> circumference
62.83185307179586
```

Mudar o valor de um nome não afeta os outros nomes. Abaixo, embora o nome `area` tenha sido vinculado a um valor definido originalmente em termos de `radius`, o valor de `area` não mudou. Para atualizar o valor de `area`, é preciso outra instrução de atribuição.

```python
>>> radius = 11
>>> area
314.1592653589793
>>> area = pi * radius * radius
>>> area
380.1327110843649
```

Na atribuição múltipla, *todas* as expressões à direita de `=` são avaliadas antes que *qualquer* nome à esquerda seja vinculado a esses valores. Por causa dessa regra, trocar os valores vinculados a dois nomes pode ser feito em uma única instrução.

```python
>>> x, y = 3, 4.5
>>> y, x = x, y
>>> x
4.5
>>> y
3
```

## Avaliando Expressões Aninhadas {#evaluating-nested-expressions}

O processo de avaliar expressões é, em si, um procedimento computacional que podemos descrever como uma sequência de passos. Por exemplo, ao avaliar expressões de chamada aninhadas, o interpretador segue este procedimento:

1. Avaliar as subexpressões do operador e dos operandos e, depois,
2. Aplicar a função que é o valor da subexpressão do operador aos argumentos que são os valores das subexpressões dos operandos.

Até esse procedimento simples ilustra alguns pontos importantes sobre processos em geral. O primeiro passo determina que, para concluir o processo de avaliação de uma expressão de chamada, precisamos antes avaliar outras expressões. Assim, o procedimento de avaliação é *recursivo* por natureza; ou seja, inclui, como um de seus passos, a necessidade de invocar a própria regra.

Por exemplo, avaliar

```python
>>> mul(add(2, mul(4, 6)), add(3, 5))
208
```

exige que esse procedimento de avaliação seja aplicado quatro vezes. Se desenharmos cada expressão que avaliamos, podemos visualizar a estrutura hierárquica desse processo.

![](/img/expression_tree-89d69176d799502b9ab36ad5767d80a8.png)

Essa ilustração é chamada de *árvore de expressão* (*expression tree*). Cada posição da árvore é uma expressão associada ao seu valor.

Avaliar a expressão completa, no topo, exige primeiro avaliar as subexpressões abaixo dela. As expressões da base são expressões primitivas que se avaliam como funções ou como números. Vendo a avaliação em termos dessa árvore, podemos imaginar que os valores dos operandos sobem em cascata, partindo das expressões primitivas na base e se combinando em níveis cada vez mais altos.

Em seguida, observe que a aplicação repetida do primeiro passo nos leva ao ponto em que precisamos avaliar, em vez de expressões de chamada, expressões primitivas como numerais (por exemplo, 2) e nomes (por exemplo, `add`). Cuidamos dos casos primitivos estipulando que

- Um numeral é avaliado[^evaluates] como o número que ele nomeia,
- Um nome (de variável) é avaliado como o valor vinculado a esse nome no ambiente atual.

Note o papel importante do ambiente na determinação dos valores dos símbolos nas expressões. Em Python, não faz sentido falar do valor de uma expressão como

```python
>>> add(x, 1)
```

sem especificar nenhuma informação sobre o ambiente que forneceria um valor para o nome `x` (ou mesmo para o nome `add`). Os ambientes fornecem o contexto em que a avaliação acontece, o que tem um papel importante em nosso entendimento da execução de programas.

Esse procedimento de avaliação não basta para avaliar todo código Python, apenas expressões de chamada, numerais e nomes. Por exemplo, ele não trata instruções de atribuição. Executar

```python
>>> x = 3
```

não retorna um valor nem aplica uma função a alguns argumentos, já que o propósito da atribuição é vincular um nome a um valor. Instruções não são avaliadas, e sim *executadas*; elas não produzem um valor, mas fazem alguma mudança. Cada tipo de expressão ou instrução tem seu próprio procedimento de avaliação ou execução.

## Funções Puras e Não Puras {#pure-and-non-pure-functions}

<iframe src="https://www.youtube-nocookie.com/embed/jNYc5Gdwo3c" title="Print and None" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Ao longo deste texto, vamos distinguir dois tipos de funções.

### Funções Puras {#pure-functions}

As funções puras (*pure functions*) recebem alguma entrada (seus argumentos) e retornam alguma saída (o resultado de aplicá-las), e só isso. Funções puras podem realizar cálculos, mas o que as torna puras é que não têm nenhum outro impacto sobre o programa ou o computador além de fornecer seu valor de retorno, e sempre retornam o mesmo valor a cada vez que são chamadas com os mesmos argumentos.

A função embutida `abs`, que calcula e retorna o valor absoluto de seu argumento, é um exemplo.

```python
>>> abs(-2)
2
```

Ela pode ser representada como uma pequena máquina que recebe uma entrada e produz uma saída.

![](/img/function_abs-71215af3da356daab05fc72bd6177f8c.png)

### Funções Não Puras {#non-pure-functions}

Além de retornar um valor, aplicar uma função não pura (*non-pure function*) pode gerar *efeitos colaterais* (*side effects*), que alteram o estado do interpretador ou do computador. Um efeito colateral comum é gerar saída na tela. A função `print` faz isso.

```python
>>> print(1, 2, 3)
1 2 3
```

Embora `print` e `abs` pareçam semelhantes nesses exemplos, elas funcionam de maneiras fundamentalmente diferentes. O valor que `print` retorna é sempre `None`, um valor especial do Python que representa o nada. O interpretador interativo do Python não imprime automaticamente o valor `None`. No caso de `print`, a própria função imprime a saída como efeito colateral de ser chamada.

![](/img/function_print-5740972bc4f6d5a8baf662f7f3e29850.png)

Atribuir o valor de retorno a um nome mostra a diferença.

```python
>>> x = abs(-3)
>>> print(x)
3
>>> y = print(-3)
-3
>>> print(y)
None
```

Como `print` não retorna seu argumento, o resultado de chamar print não pode ser usado em uma expressão mais complicada. Por exemplo, enquanto `abs(-3) * 2` vale 6 porque `abs(-3)` *retorna* 3, `print(-3) * 2` causa um erro porque `print(-3)` retorna `None`, que não pode ser multiplicado por 2.

Uma expressão aninhada de chamadas a `print` é um caso interessante de estudar. Cada chamada a `print` exibe uma linha, e chamar `print` com o valor de retorno de uma chamada a `print` exibe `None`.

```python
>>> print(print(1), print(2))
1
2
None None
```

Se essa saída lhe parecer inesperada, desenhe uma árvore de expressão para esclarecer por que a avaliação dessa expressão produz essa saída peculiar.

As funções puras são limitadas no sentido de que não podem ter efeitos colaterais nem mudar de comportamento com o tempo. Impor essas restrições traz benefícios substanciais. Primeiro, funções puras podem ser compostas de forma confiável em expressões de chamada compostas. Já vimos que funções como `max`, `pow` e `sqrt` podem ser usadas com eficácia em expressões aninhadas.

As funções puras têm outras vantagens, como tornar programas complexos mais fáceis de entender e mais previsíveis, além de permitir que várias funções sejam aplicadas de forma concorrente.

Por essas razões, nos concentramos bastante em criar e usar funções puras no restante deste capítulo. As funções não puras serão discutidas em detalhe no Capítulo 2.

[^operator]: A [referência oficial da linguagem Python](https://docs.python.org/3/reference/expressions.html#calls) usa uma terminologia diferente para descrever as partes das expressões de chamada. Em vez de *operador*, a expressão antes dos parênteses é chamada de *primary* (ou, às vezes, apenas de *função*). Em vez de *operando*, as expressões entre parênteses são chamadas de *expressões de argumento*. Este texto usa os termos mais clássicos *operador* e *operando* porque eles ajudam a distinguir entre expressões (que são código) e valores (que são dados).

[^evaluates]: Uma observação pedante: quando dizemos que uma expressão é avaliada como um valor, na verdade queremos dizer que o interpretador do Python avalia essa expressão e chega a esse valor. É o interpretador que dá significado à linguagem de programação ao executar programas. Como o interpretador é um programa fixo que sempre se comporta de forma consistente, é natural falar de quais expressões são avaliadas como quais valores no contexto de programas Python.
