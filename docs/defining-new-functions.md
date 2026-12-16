---
title: "1.3 Definindo Novas Funções"
upstream_sha256: "95c8d07ea719c6dd5330f755c324d48bb3c0432e123feeead56332335d818bc1"
---

# 1.3 Definindo Novas Funções

<iframe src="https://www.youtube-nocookie.com/embed/j3uTRrPBrKk" title="Defining Functions" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Identificamos em Python alguns dos elementos que devem estar presentes em qualquer linguagem de programação poderosa:

1. Números e aritmética são valores de dados e funções ou operadores embutidos *primitivos*.
2. A aplicação aninhada de funções fornece uma forma de *combinar* operações.
3. Vincular nomes a valores fornece uma forma limitada de *abstração*.

Agora vamos conhecer as *definições de função*, uma técnica de abstração muito mais poderosa, na qual um nome pode ser vinculado a uma operação composta, que passa a ser tratada como uma unidade.

Começamos examinando como expressar a ideia de *elevar ao quadrado*. Poderíamos dizer: “Para elevar algo ao quadrado, multiplique-o por ele mesmo.” Em Python, isso se expressa assim:

```python
>>> def square(x):
        return mul(x, x)
```

o que define uma nova função, à qual demos o nome `square`. Essa função definida pelo usuário (*user-defined function*) não vem embutida no interpretador. Ela representa a operação composta de multiplicar algo por ele mesmo. O `x` nessa definição é chamado de *parâmetro formal*, que fornece um nome para aquilo que será multiplicado. A definição cria essa função definida pelo usuário e a vincula ao nome `square`.

## Instruções Def {#def-statements}

Uma definição de função consiste em uma instrução (*statement*) `def`, que indica um `<name>` e uma lista, separada por vírgulas, de `<formal parameters>` nomeados, seguida de uma instrução `return`, chamada de corpo (*body*) da função, que especifica a `<return expression>` da função, isto é, uma expressão a ser avaliada sempre que a função for aplicada:

```
def <name>(<formal parameters>):
    return <return expression>
```

A segunda linha *deve* ser indentada --- a maioria dos programadores usa quatro espaços para indentar. A expressão de retorno não é avaliada imediatamente; ela é armazenada como parte da função recém-definida e só é avaliada quando a função for finalmente aplicada.

Depois de definir `square`, podemos aplicá-la com uma expressão de chamada (*call expression*):

```python
>>> square(21)
441
>>> square(add(2, 5))
49
>>> square(square(3))
81
```

Também podemos usar `square` como bloco de construção na definição de outras funções. Por exemplo, podemos definir com facilidade uma função `sum_squares` que, dados dois números quaisquer como argumentos, retorna a soma de seus quadrados:

```python
>>> def sum_squares(x, y):
        return add(square(x), square(y))

>>> sum_squares(3, 4)
25
```

Funções definidas pelo usuário são usadas exatamente da mesma maneira que as funções embutidas. De fato, olhando a definição de `sum_squares`, não há como saber se `square` é embutida no interpretador, importada de um módulo ou definida pelo usuário.

Tanto as instruções `def` quanto as instruções de atribuição (*assignment statements*) vinculam nomes a valores, e qualquer vínculo existente é perdido. Por exemplo, no código abaixo `g` primeiro se refere a uma função sem argumentos, depois a um número e, por fim, a uma outra função de dois argumentos.

```python
>>> def g():
        return 1
>>> g()
1
>>> g = 2
>>> g
2
>>> def g(h, i):
        return h + i
>>> g(1, 2)
3
```

## Ambientes {#environments}

<iframe src="https://www.youtube-nocookie.com/embed/gyk0Qutui1s" title="Environment Diagrams" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Nosso subconjunto de Python já é complexo o bastante para que o significado dos programas deixe de ser óbvio. E se um parâmetro formal tiver o mesmo nome de uma função embutida? Duas funções podem compartilhar nomes sem causar confusão? Para resolver essas questões, precisamos descrever os ambientes (*environments*) com mais detalhe.

Um ambiente em que uma expressão é avaliada é uma sequência de *quadros* (*frames*), representados como caixas. Cada quadro contém *vínculos* (*bindings*), e cada um deles associa um nome ao valor correspondente. Dentro de um quadro, um nome só pode aparecer uma vez. Há um único quadro *global*. Instruções de atribuição e de importação adicionam entradas ao primeiro quadro do ambiente atual. Até aqui, nosso ambiente consiste apenas no quadro global.

<EnvDiagram src="/diagrams/77f3f1bd8931922c17f8475fe0d73511.html" />

Esse *diagrama de ambiente* (*environment diagram*) mostra os vínculos do ambiente atual, junto com os valores aos quais os nomes estão vinculados. Os diagramas de ambiente deste texto são interativos: você pode percorrer as linhas do pequeno programa à esquerda para ver o estado do ambiente evoluir à direita. Você também pode clicar no link “Edit code in Online Python Tutor” para carregar o exemplo no [Online Python Tutor](https://composingprograms.com/tutor.html), uma ferramenta criada por [Philip Guo](https://pg.ucsd.edu/) para gerar esses diagramas de ambiente. Recomendamos que você crie seus próprios exemplos e estude os diagramas de ambiente resultantes.

Funções também aparecem nos diagramas de ambiente. Uma instrução `import` vincula um nome a uma função embutida. Uma instrução `def` vincula um nome a uma função definida pelo usuário, criada pela definição. O ambiente resultante depois de importar `mul` e definir `square` aparece abaixo:

<EnvDiagram src="/diagrams/ff64feda2199ec0aac0b3ed372413e56.html" />

Cada função é uma linha que começa com `func`, seguida do nome da função e de seus parâmetros formais. Funções embutidas como `mul` não têm nomes de parâmetros formais e, por isso, sempre se usa `...` no lugar.

O nome de uma função é repetido duas vezes: uma no quadro e outra como parte da própria função. O nome que aparece na função é chamado de *nome intrínseco* (*intrinsic name*). O nome no quadro é um *nome vinculado* (*bound name*). Dois ou mais nomes vinculados diferentes podem se referir à mesma função, mas essa função tem um único nome intrínseco, que nunca muda.

Os nomes vinculados a funções nos quadros são os que se usam durante a avaliação. O nome intrínseco de uma função não desempenha papel algum na avaliação. Percorra o exemplo abaixo usando o botão *Forward* e veja que, depois que o nome `max` é vinculado ao valor 3, ele não pode mais ser usado como função.

<EnvDiagram src="/diagrams/48bc768f827562662aa6484612f86de9.html" />

A mensagem de erro `TypeError: 'int' object is not callable` informa que o nome `max` (atualmente vinculado ao número 3) é um inteiro, e não uma função. Portanto, ele não pode ser usado como operador em uma expressão de chamada.

**Assinaturas de função.** As funções diferem no número de argumentos que podem receber. Para registrar esses requisitos, desenhamos cada função de modo a mostrar seu nome e seus parâmetros formais. A função definida pelo usuário `square` recebe apenas `x`; fornecer mais ou menos argumentos resulta em erro. A descrição dos parâmetros formais de uma função é chamada de assinatura da função (*function signature*).

A função `max` pode receber um número arbitrário de argumentos. Ela é representada como `max(...)`. Independentemente do número de argumentos que recebem, todas as funções embutidas são representadas como `<name>(...)`, porque essas funções primitivas nunca foram definidas explicitamente.

## Chamando Funções Definidas pelo Usuário {#calling-user-defined-functions}

Para avaliar uma expressão de chamada cujo operador nomeia uma função definida pelo usuário, o interpretador Python segue um processo computacional. Como em qualquer expressão de chamada, o interpretador avalia o operador e as expressões dos operandos e, em seguida, aplica a função nomeada aos argumentos resultantes.

Aplicar uma função definida pelo usuário introduz um segundo quadro, *local*, acessível somente a essa função. Para aplicar uma função definida pelo usuário a alguns argumentos:

1. Vincule os argumentos aos nomes dos parâmetros formais da função em um novo quadro *local*.
2. Execute o corpo da função no ambiente que começa com esse quadro.

O ambiente em que o corpo é avaliado consiste em dois quadros: primeiro o quadro local, que contém os vínculos dos parâmetros formais, e depois o quadro global, que contém todo o resto. Cada aplicação de uma função tem seu próprio quadro local, independente.

Para ilustrar um exemplo em detalhe, vários passos do diagrama de ambiente do mesmo exemplo são mostrados abaixo. Depois de executar a primeira instrução de importação, apenas o nome `mul` está vinculado no quadro global.

<EnvDiagram src="/diagrams/2b793689959e46939f39201e030e3268.html" />

Primeiro, executa-se a instrução de definição da função `square`. Note que a instrução `def` inteira é processada em um único passo. O corpo de uma função não é executado até que a função seja chamada (e não quando ela é definida).

<EnvDiagram src="/diagrams/9aba3b86232e06263916fda080e72946.html" />

Em seguida, a função `square` é chamada com o argumento `-2`, e então um novo quadro é criado, com o parâmetro formal `x` vinculado ao valor `-2`.

<EnvDiagram src="/diagrams/31abe67618379d07338cad5896bf7301.html" />

Depois, o nome `x` é procurado no ambiente atual, que consiste nos dois quadros mostrados. Nas duas ocorrências, `x` é avaliado como `-2`, e por isso a função `square` retorna 4.

<EnvDiagram src="/diagrams/894b17cc51e82561eff8b34038c0ee70.html" />

O “Return value” (valor de retorno) no quadro `square()` não é um vínculo de nome; ele indica o valor retornado pela chamada de função que criou o quadro.

Mesmo neste exemplo simples, dois ambientes diferentes são usados. A expressão de nível superior `square(-2)` é avaliada no ambiente global, enquanto a expressão de retorno `mul(x, x)` é avaliada no ambiente criado pela chamada a `square`. Tanto `x` quanto `mul` estão vinculados nesse ambiente, mas em quadros diferentes.

A ordem dos quadros em um ambiente afeta o valor obtido ao procurar um nome em uma expressão. Dissemos antes que um nome é avaliado como o valor associado a ele no ambiente atual. Agora podemos ser mais precisos:

**Avaliação de nomes.** Um nome é avaliado como o valor vinculado a esse nome no primeiro quadro do ambiente atual em que o nome for encontrado. (Aqui, “primeiro” se refere à ordem em que os quadros são inspecionados, começando pelo quadro local da função que está sendo chamada.)

O objetivo de ter vários quadros é permitir que um mesmo nome tenha significados diferentes em contextos diferentes. As línguas naturais, como o inglês, também têm essa propriedade: a palavra “president” (presidente) se refere a pessoas diferentes quando usada para falar do Presidente dos Estados Unidos em um telejornal americano, que é um contexto amplo e global, compartilhado por milhões de espectadores, e quando usada para falar do presidente de um grupo estudantil durante uma reunião dos membros desse grupo, que é um contexto muito mais local. Durante a reunião do grupo estudantil, usa-se o significado de “presidente” mais relevante localmente, e não o do contexto mais global.

Essa abordagem de avaliação de nomes significa que um nome usado no corpo de uma função (o código indentado da instrução `def`) dá prioridade aos parâmetros formais e às instruções de atribuição da própria função em relação aos nomes globais. Se o mesmo nome é usado no quadro local e no quadro global, dizemos que o nome local *oculta* (*shadows*) o nome global.

Nosso arcabouço conceitual de ambientes, nomes e funções constitui um *modelo de avaliação*, que descreve de forma precisa e correta como o interpretador avalia expressões de chamada. Chamamos de modelo porque ele deixa de fora alguns detalhes, como a maneira de organizar a memória do computador. Esses detalhes acabam sendo importantes para a otimização de velocidade, mas não para entender o comportamento de um programa.

## Exemplo: Chamando uma Função Definida pelo Usuário {#example-calling-a-user-defined-function}

Vamos considerar de novo nossas duas definições simples de função e ilustrar o processo que avalia uma expressão de chamada para uma função definida pelo usuário.

<EnvDiagram src="/diagrams/dca3a546c3f4c7c9d1c9303c76aed365.html" />

Python primeiro avalia o nome `sum_squares`, que está vinculado a uma função definida pelo usuário no quadro global. As expressões numéricas primitivas 5 e 12 são avaliadas como os números que representam.

Em seguida, Python aplica `sum_squares`, o que introduz um quadro local que vincula x a 5 e y a 12.

<EnvDiagram src="/diagrams/8094aab0ea87ac1fa981d0c6a7d78d7d.html" />

O corpo de `sum_squares` contém esta expressão de chamada:

```
add       (  square(x)  ,  square(y)  )
________     _________     _________
operator     operand 0     operand 1
```

As três subexpressões são avaliadas no ambiente atual, que começa com o quadro rotulado `sum_squares()`. A subexpressão do operador, `add`, é um nome encontrado no quadro global, vinculado à função embutida de adição. As duas subexpressões dos operandos precisam ser avaliadas, uma de cada vez, antes que a adição seja aplicada. Ambos os operandos são avaliados no ambiente atual, que começa com o quadro rotulado `sum_squares`.

No `operand 0`, `square` nomeia uma função definida pelo usuário no quadro global, enquanto `x` nomeia o número 5 no quadro local. Python aplica `square` a 5 introduzindo mais um quadro local, que vincula x a 5.

<EnvDiagram src="/diagrams/48b7997db9a5e339b16f673ba8da8c2a.html" />

Usando esse ambiente, a expressão `mul(x, x)` é avaliada como 25.

Nosso procedimento de avaliação passa agora ao `operand 1`, em que `y` nomeia o número 12. Python avalia o corpo de `square` outra vez, introduzindo mais um quadro local que vincula `x` a 12. Assim, `operand 1` é avaliado como 144.

<EnvDiagram src="/diagrams/a5e9678b88217218275cf3c08688c9c5.html" />

Por fim, aplicar a adição aos argumentos 25 e 144 produz o valor de retorno final de `sum_squares`: 169.

<EnvDiagram src="/diagrams/7737d950b0e0815c5f80b768bc80b5d5.html" />

Este exemplo ilustra muitas das ideias fundamentais que desenvolvemos até aqui. Nomes são vinculados a valores, que se distribuem por vários quadros locais independentes, além de um único quadro global que contém os nomes compartilhados. Um novo quadro local é introduzido toda vez que uma função é chamada, mesmo que a mesma função seja chamada duas vezes.

Toda essa maquinaria existe para garantir que os nomes sejam resolvidos para os valores corretos nos momentos corretos durante a execução do programa. Este exemplo mostra por que nosso modelo exige a complexidade que introduzimos. Os três quadros locais contêm um vínculo para o nome `x`, mas esse nome está vinculado a valores diferentes em quadros diferentes. Os quadros locais mantêm esses nomes separados.

## Nomes Locais {#local-names}

Um detalhe da implementação de uma função que não deve afetar o comportamento dela é a escolha, por quem a implementa, dos nomes dos parâmetros formais. Assim, as funções a seguir devem ter o mesmo comportamento:

```python
>>> def square(x):
        return mul(x, x)
>>> def square(y):
        return mul(y, y)
```

Esse princípio, de que o significado de uma função deve ser independente dos nomes de parâmetros escolhidos por seu autor, tem consequências importantes, como o fato de que os nomes dos parâmetros de uma função só se referem aos seus argumentos dentro do corpo da função. Eles são *locais* à função.

Se os parâmetros não fossem locais aos corpos de suas respectivas funções, o parâmetro `x` de `square` poderia ser confundido com o parâmetro `x` de `sum_squares`. O ponto crucial é que isso não acontece: os vínculos de `x` em quadros locais diferentes não têm relação entre si. A linguagem foi projetada para garantir essa independência.

Dizemos que o *escopo* (*scope*) de um nome local se limita ao corpo da função definida pelo usuário que o define. Quando um nome deixa de ser acessível, dizemos que está fora de escopo. Esse comportamento de escopo não é um fato novo sobre nosso modelo; é uma consequência do modo como os ambientes funcionam.

Como escopo e ambientes se relacionam? O escopo diz respeito ao código: ele descreve em que lugares do código um nome pode ser usado. Por exemplo, os nomes dos parâmetros de uma função podem ser usados no corpo dela, mas não fora dele. Os ambientes dizem respeito à avaliação do código: eles registram os vínculos entre nomes e valores enquanto um programa executa. Escopo e ambientes estão relacionados porque as regras pelas quais os diferentes ambientes são criados e usados garantem que os nomes que estão no escopo estejam sempre no ambiente atual, e que os nomes fora de escopo não estejam.

## Escolhendo Nomes {#choosing-names}

A intercambiabilidade dos nomes não significa que os nomes dos parâmetros formais não tenham importância alguma. Pelo contrário: nomes bem escolhidos para funções e parâmetros são essenciais para que as pessoas consigam interpretar as definições de função!

As diretrizes a seguir foram adaptadas do [guia de estilo para código Python](https://www.python.org/dev/peps/pep-0008), que serve de referência para todos os programadores Python (não rebeldes). Um conjunto compartilhado de convenções facilita a comunicação entre os membros de uma comunidade de desenvolvedores. Como efeito colateral de seguir essas convenções, você verá que seu código se torna mais consistente internamente.

1. Nomes de funções são escritos em minúsculas, com as palavras separadas por sublinhados. Nomes descritivos são recomendados.
2. Nomes de funções normalmente evocam operações aplicadas pelo interpretador aos argumentos (por exemplo, `print`, `add`, `square`) ou o nome da quantidade que resulta delas (por exemplo, `max`, `abs`, `sum`).
3. Nomes de parâmetros são escritos em minúsculas, com as palavras separadas por sublinhados. Nomes de uma só palavra são preferíveis.
4. Nomes de parâmetros devem evocar o papel do parâmetro na função, e não apenas o tipo de argumento permitido.
5. Nomes de parâmetros com uma única letra são aceitáveis quando o papel é óbvio, mas evite “l” (L minúsculo), “O” (o maiúsculo) ou “I” (i maiúsculo), para não os confundir com numerais.

Há muitas exceções a essas diretrizes, até mesmo na biblioteca padrão de Python. Assim como o vocabulário da língua inglesa, Python herdou palavras de vários contribuidores, e o resultado nem sempre é consistente.

## Funções como Abstrações {#functions-as-abstractions}

Embora seja muito simples, `sum_squares` exemplifica a propriedade mais poderosa das funções definidas pelo usuário. A função `sum_squares` é definida em termos da função `square`, mas depende apenas da relação que `square` define entre seus argumentos de entrada e seus valores de saída, e não de como ela funciona.

Podemos escrever `sum_squares` sem nos preocuparmos com *como* elevar um número ao quadrado. Os detalhes de como o quadrado é calculado podem ser ignorados ao ler o corpo de `sum_squares`. De fato, no que diz respeito a `sum_squares`, `square` não é um corpo de função específico, e sim uma abstração de função, uma chamada abstração funcional. Ela poderia elevar ao quadrado por multiplicação, por somas repetidas ou multiplicando primeiro e somando depois. Qualquer função que calcule o quadrado é igualmente boa.

Assim, considerando apenas os valores que retornam, as duas funções a seguir para elevar um número ao quadrado devem ser indistinguíveis. Cada uma recebe um argumento numérico e produz como valor o quadrado desse número.

```python
>>> def square(x):
        return mul(x, x)
>>> def square(x):
        return mul(x, x-1) + x
```

Em outras palavras, uma definição de função dá um nome a uma relação entre entradas e saídas, mas abstrai os detalhes. Quem usa a função pode não tê-la escrito e pode nem saber como ela funciona. Um programador não deveria precisar saber como a função é implementada para usá-la. A Biblioteca Python tem essa propriedade. Muitos desenvolvedores usam as funções definidas ali, mas poucos chegam a inspecionar a implementação. Isso é a abstração em ação.

**Aspectos de uma abstração funcional.** Para dominar o uso de uma abstração funcional, muitas vezes é útil considerar seus três atributos centrais. O *domínio* de uma função é o conjunto de argumentos que ela pode receber. A *imagem* de uma função é o conjunto de valores que ela pode retornar. A *intenção* ou *comportamento* de uma função é a relação que ela calcula entre as entradas e a saída (bem como quaisquer efeitos colaterais que possa gerar). Entender as abstrações funcionais por seu domínio, sua imagem e sua intenção é fundamental para usá-las corretamente em um programa complexo.

Por exemplo, qualquer função `square` que usarmos para implementar `sum_squares` deve ter estes atributos:

- O *domínio* é qualquer número real.
- A *imagem* é qualquer número real não negativo.
- A *intenção* é que a saída seja o quadrado da entrada.

Esses atributos não especificam como a intenção é cumprida; esse detalhe é abstraído.

## Operadores {#operators}

<iframe src="https://www.youtube-nocookie.com/embed/gDsdcF1bpBs" title="Operators and Division" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>

Os operadores matemáticos (como `+` e `-`) foram nosso primeiro exemplo de um método de combinação, mas ainda não definimos um procedimento de avaliação para expressões que contêm esses operadores.

Expressões Python com operadores infixos têm, cada uma, seu próprio procedimento de avaliação, mas muitas vezes você pode pensar nelas como atalhos para expressões de chamada. Quando você vir

```python
>>> 2 + 3
5
```

considere simplesmente que é um atalho para

```python
>>> add(2, 3)
5
```

A notação infixa pode ser aninhada, assim como as expressões de chamada. Python aplica as regras matemáticas normais de precedência de operadores, que determinam como interpretar uma expressão composta com vários operadores.

```python
>>> 2 + 3 * 4 + 5
19
```

é avaliada com o mesmo resultado que

```python
>>> add(add(2, mul(3, 4)), 5)
19
```

O aninhamento na expressão de chamada é mais explícito do que na versão com operadores, mas também é mais difícil de ler. Python também permite agrupar subexpressões com parênteses, para sobrepor as regras normais de precedência ou tornar mais explícita a estrutura aninhada de uma expressão.

```python
>>> (2 + 3) * (4 + 5)
45
```

é avaliada com o mesmo resultado que

```python
>>> mul(add(2, 3), add(4, 5))
45
```

Quando se trata de divisão, Python oferece dois operadores infixos: `/` e `//`. O primeiro é a divisão normal, que resulta em um valor de *ponto flutuante* (*floating point*), ou decimal, mesmo quando o divisor divide o dividendo exatamente:

```python
>>> 5 / 4
1.25
>>> 8 / 4
2.0
```

O operador `//`, por outro lado, arredonda o resultado para baixo, até um inteiro:

```python
>>> 5 // 4
1
>>> -5 // 4
-2
```

Esses dois operadores são atalhos para as funções `truediv` e `floordiv`.

```python
>>> from operator import truediv, floordiv
>>> truediv(5, 4)
1.25
>>> floordiv(5, 4)
1
```

Sinta-se à vontade para usar operadores infixos e parênteses em seus programas. O Python idiomático prefere operadores a expressões de chamada para operações matemáticas simples.
