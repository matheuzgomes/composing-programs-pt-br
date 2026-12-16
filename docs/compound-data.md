---
title: "2.3 Dados Compostos"
upstream_sha256: "792d77f1b4c7b8578f48272cf22ab066e983b8b7944f6dd468c1c60d7099933c"
---

# 2.3 Dados Compostos

Quando pensamos na grande variedade de coisas do mundo que gostaríamos de representar em nossos programas, percebemos que a maioria delas tem uma estrutura composta. Por exemplo, uma posição geográfica tem coordenadas de latitude e longitude. Uma data tem ano, mês e dia. Introduzir tipos específicos para representar conceitos do mundo, como posições e datas, mostrou-se uma excelente maneira de organizar programas complexos.

## A Metáfora do Objeto {#the-object-metaphor}

Um objeto (*object*) combina valores e comportamento. A característica central dos objetos é que eles representam informação, mas também *se comportam* como a informação que representam. Quando um objeto é exibido, ele fornece um texto que o descreve. Se um objeto é uma combinação de partes, ele dá acesso a essas partes. Objetos são, ao mesmo tempo, informação e funcionalidade, reunidas para fornecer representações abstratas.

No Python, todos os valores são objetos. Em vez de dados formados apenas por números manipulados por funções, os dados são objetos que têm tipos, e esses tipos dotam os objetos de comportamento. O tipo `date` do Python é uma excelente ilustração. Um programa poderia usar uma lista de inteiros (um ano, um mês e um dia) para representar uma data, mas um objeto `date` reúne uma grande quantidade de funcionalidades relacionadas a datas.

```python
>>> from datetime import date
>>> date
<class 'datetime.date'>
>>> final = date(2026, 12, 18)
>>> final
datetime.date(2026, 12, 18)
```

O nome `date` está vinculado a uma *classe* (*class*), que representa um tipo de valor. Cada data individual é chamada de *instância* (*instance*) ou *objeto* dessa classe. As instâncias são *construídas* (*constructed*) pela chamada da classe com argumentos que descrevem a instância.

Embora `final` tenha sido construída a partir de números primitivos, ela se comporta como uma data. Por exemplo, subtraí-la de outra data resulta em uma diferença de tempo, que podemos exibir.

```python
>>> print(date(2026, 12, 21) - final)
3 days, 0:00:00
```

Objetos têm *atributos* (*attributes*), que são valores nomeados que fazem parte do objeto. No Python, como em muitas outras linguagens de programação, usamos a notação de ponto (*dot notation*) para designar um atributo de um objeto.

> \<expression> . \<name>

Acima, `<expression>` é avaliada como um objeto, e `<name>` é o nome de um atributo desse objeto.

Nomes de atributos não estão disponíveis no ambiente global. Eles pertencem apenas à instância do objeto que vem antes do ponto.

```python
>>> final.year
2026
>>> final.day
18
```

Objetos também têm *métodos* (*methods*), que são atributos cujos valores são funções. Metaforicamente, dizemos que o objeto “sabe” executar esses métodos. Na implementação, métodos são funções que calculam seus resultados a partir tanto dos argumentos quanto do próprio objeto. Por exemplo, o método `strftime` de `final` (abreviação de “*string format of time*”, ou “formato de tempo em *string*”) recebe um único argumento, que especifica como exibir uma data (por exemplo, `%A` indica que o dia da semana deve ser escrito por extenso).

```python
>>> final.strftime('%A, %B %d')
'Friday, December 18'
```

Calcular o valor de retorno de `strftime` exige duas entradas: a *string* que descreve o formato da saída e as informações de data reunidas em `final`. Dentro desse método, aplica-se uma lógica específica de datas para produzir o resultado. Nunca dissemos que 18 de dezembro de 2026 era uma sexta-feira, mas saber o dia da semana correspondente faz parte do que significa ser uma data. Ao reunir comportamento e informação, esse objeto do Python nos oferece uma abstração de data convincente e autocontida.

Datas são objetos, mas números, *strings*, listas e intervalos também são objetos. Eles representam valores, mas também se comportam de maneira adequada aos valores que representam. Eles também têm atributos e métodos. Por exemplo, as *strings* têm vários métodos que facilitam o processamento de texto.

```python
>>> '1234'.isnumeric()
True
>>> 'rOBERT dE nIRO'.swapcase()
'Robert De Niro'
>>> 'eyes'.upper().endswith('YES')
True
```

## Classes de Dados {#data-classes}

Para representar posições como objetos, gostaríamos que nossa linguagem de programação tivesse a capacidade de introduzir uma nova classe, `Position`, que reúne uma latitude e uma longitude em um objeto *composto* (*compound*). Nossos programas podem manipular esse objeto como uma única unidade conceitual, mas ele também tem duas coordenadas que podem ser acessadas por expressões de ponto.

Poderíamos usar uma lista de dois elementos para representar uma posição, mas aí teríamos de lembrar se a latitude ou a longitude vem primeiro em todo lugar em que quiséssemos acessar suas coordenadas.

Em vez disso, podemos criar um tipo `Position` com atributos chamados `lat` e `lon`, usando uma instrução `class` com um decorador (*decorator*) `dataclass`. A instrução `class` serve para criar novos tipos definidos pelo usuário. Muitos outros detalhes das instruções `class` serão descritos na Seção 2.5, sobre programação orientada a objetos. O decorador `dataclass` simplifica a criação de classes para dados compostos. As linhas indentadas abaixo do cabeçalho `class` declaram que todo objeto `Position` tem dois atributos, `lat` e `lon`, que devem ser números.

```python
>>> from dataclasses import dataclass

>>> @dataclass
    class Position:
        "A geographic position."
        lat: float
        lon: float
```

Depois que essa instrução `class` é executada, novos objetos `Position` podem ser criados chamando `Position` com um par de números. As coordenadas de uma posição são acessadas por expressões de ponto.

```python
>>> sydney = Position(-33.87, 151.21)
>>> sydney.lat
-33.87
>>> sydney.lon
151.21
>>> sydney
Position(lat=-33.87, lon=151.21)
>>> type(sydney) == Position
True
>>> isinstance(sydney, Position)
True
```

Uma `Position` pode ser formatada para incluir os pontos cardeais (N, S, E, W) se definirmos uma função que recebe uma `Position` e retorna uma `str`. [^repr]

```python
>>> def format_pos(p: Position) -> str:
        "Format the position as a string with directional suffixes."
        assert abs(p.lat) <= 90 and abs(p.lon) <= 180, f'{p!r} is not on Earth!'
        if p.lat >= 0:
            lat_dir = "N"
        else:
            lat_dir = "S"

        if p.lon >= 0:
            lon_dir = "E"
        else:
            lon_dir = "W"

        return f"{abs(p.lat)}° {lat_dir}, {abs(p.lon)}° {lon_dir}"

>>> format_pos(sydney)
'33.87° S, 151.21° E'
```

Podemos redefinir a classe `Position` para incluir um método `__str__`, que é uma função definida dentro de uma classe. Esse nome especial, `__str__`, instrui o Python a chamar `format_pos` sempre que uma `Position` for exibida ou passada para `str`. Uma descrição completa de como adicionar comportamento a classes aparece na Seção 2.5, sobre programação orientada a objetos. Por enquanto, vamos nos concentrar em garantir que nossos tipos de dados definidos pelo usuário forneçam informações úteis quando exibidos.

```python
>>> @dataclass
    class Position:
        "A geographic position."
        lat: float
        lon: float

        def __str__(self):
            return format_pos(self)
>>> sydney = Position(-33.87, 151.21)
>>> str(sydney)
'33.87° S, 151.21° E'
>>> print('The position of Sydney is', sydney)
The position of Sydney is 33.87° S, 151.21° E
```

## Abstração de Dados {#data-abstraction}

Antes de continuar com mais exemplos de tipos definidos pelo usuário, vale observar o papel da abstração no exemplo da posição. Ao definir uma classe, podemos usar uma `Position` (acessando seus atributos nomeados, `lat` e `lon`, ou exibindo-a) sem precisar especificar nem decidir como seus componentes primitivos são armazenados e combinados. Sem uma instrução `class`, precisaríamos decidir se uma posição é representada como uma lista, um dicionário ou de outra forma, e cada vez que quiséssemos exibir uma posição teríamos de chamar `format_pos`.

Na verdade, todas as classes nativas que usamos até aqui também são abstrações. Uma lista do Python tem uma forma própria de armazenar e combinar seus itens, mas podemos usar uma lista (acessando seu comprimento e seus itens) sem raciocinar sobre sua representação na memória do computador. Podemos exibir uma lista sem pensar no processo que constrói sua representação textual. Da mesma forma, dicionários e *strings* são abstrações que nos permitem interagir com dados compostos, abstraindo os detalhes de como exatamente um dicionário encontra um valor a partir de sua chave ou de como uma *string* pode representar letras de muitos alfabetos diferentes. Até os tipos `int` e `float` são abstrações que nos permitem trabalhar com números sem sempre raciocinar sobre os detalhes de como os números são armazenados pelos transistores de um computador.

A abstração de dados (*data abstraction*) consiste em dar um nome a um tipo de dado e interagir com valores de dados compostos por meio de um conjunto fixo de operações específicas desse tipo de dado, sem fazer suposições nem raciocinar sobre como essas operações são implementadas. Ela é análoga à abstração funcional, que consiste em dar um nome a um processo computacional e usá-lo (chamando uma função) sem fazer suposições nem raciocinar sobre como o processo é implementado.

Com o tempo, aprender sobre a implementação das abstrações de dados é, ao mesmo tempo, interessante e importante para construir software útil. Mas também é proveitoso aprender a trabalhar com dados de forma abstrata. Programadores experientes não só entendem como números, listas, dicionários e classes são implementados, como também aprendem a usar esses tipos de objetos sem pensar sempre em sua implementação. O conceito de objeto, compartilhado por muitas linguagens de programação, foi pensado para ajudar a separar o uso e a implementação dos dados compostos.

## Listas Encadeadas {#linked-lists}

Até agora, usamos apenas tipos nativos para representar sequências. No entanto, também podemos desenvolver representações de sequências que não são embutidas no Python. Por exemplo, uma representação comum e útil de uma sequência é a *lista encadeada* (*linked list*).

Uma lista encadeada combina um primeiro item (`first`) de uma sequência com o restante (`rest`) da sequência. As listas encadeadas têm uma estrutura recursiva: o restante de uma lista encadeada é outra lista encadeada. É possível representar uma lista encadeada apenas com tuplas de dois elementos, usando a tupla vazia para representar uma lista encadeada vazia. Dessa forma, vemos que qualquer método de combinar dois valores pode ser usado para representar uma sequência de qualquer comprimento.

<EnvDiagram src="/diagrams/81b50a450708c2fe6e6783e054e1a770.html" />

As listas encadeadas diferem das tuplas de dois itens por causa de sua estrutura regular: cada primeiro item tem o mesmo tipo, e cada segundo item é outra lista encadeada. Podemos expressar essa estrutura usando uma classe de dados para listas encadeadas.

```python
>>> type LinkedList[T] = Link[T] | tuple[()]

>>> @dataclass
    class Link[T]:
        "A Link has a first value of type T and the rest of the linked list."
        first: T
        rest: LinkedList[T] = ()  # por padrão, rest é uma lista encadeada vazia
```

O tipo `tuple[()]` tem um único valor compatível: a tupla vazia.

Os exemplos abaixo mostram como construir uma lista encadeada contendo os números 3, 4 e 5 e como acessar seus itens usando os atributos `first` e `rest`.

```python
>>> s = Link(3, Link(4, Link(5)))
>>> s.first
3
>>> s.rest.first
4
>>> s.rest.rest.first
5
>>> s.rest.rest.rest == ()
True
>>> s
Link(first=3, rest=Link(first=4, rest=Link(first=5, rest=())))
>>> s.rest.rest
Link(first=5, rest=())
```

Não existe uma única forma padronizada de exibir uma lista encadeada, mas uma forma comum é mostrar os itens que ela contém entre parênteses e sem vírgulas. Essa notação foi introduzida pela linguagem de programação Lisp, uma das mais antigas ainda amplamente usadas hoje.

Adicionar um método `__str__` à classe `Link` gera essa representação textual sempre que um objeto `Link` é exibido ou passado para `str`.

```python
>>> def format_link(s: Link):
        """Retorna um Link s formatado como itens entre parênteses."""
        string = '(' + str(s.first)
        remaining = s.rest
        while isinstance(remaining, Link):
            string += ' ' + str(remaining.first)
            remaining = remaining.rest
        assert remaining == (), f'{s!r} is not a LinkedList'
        return string + ')'
>>> @dataclass
    class Link[T]:
        "A Link has a first value of type T and the rest of the linked list."
        first: T
        rest: LinkedList[T] = ()  # por padrão, rest é uma lista encadeada vazia

        def __str__(self):
            return format_link(self)
>>> s = Link(3, Link(4, Link(5)))
>>> print(s)
(3 4 5)
```

A [classe Link](https://composingprograms.com/3ed/examples/#link-py) completa aparece no apêndice de exemplos.

A forma mais comum de visualizar qualquer lista encadeada, seja ela criada a partir de tuplas ou de uma classe de dados, é um diagrama de caixas e ponteiros (*box-and-pointer diagram*), em que cada `Link` é um par de caixas que guardam seu `first` e seu `rest`, e a lista vazia é indicada por uma barra atravessando o restante do último `Link` da lista encadeada. Aqui está o diagrama de `Link(3, Link(4, Link(5)))`, que seria exibido como `(3 4 5)`.

![Diagrama de caixas e ponteiros da lista encadeada (3 4 5)](/img/77605507bb76b3d77497f09be992e175.svg)

Aqui estão duas funções de exemplo que recebem listas encadeadas: `len_link` retorna o número de itens de uma lista encadeada, e `getitem_link` retorna um item a partir de sua posição.

```python
>>> def len_link(s: LinkedList):
        """Retorna o comprimento de uma lista encadeada."""
        length = 0
        while isinstance(s, Link):
            length += 1
            s = s.rest
        return length
>>> len_link(s)
3

>>> def getitem_link(s: LinkedList, i: int):
        """Retorna o item no índice i de uma lista encadeada não vazia."""
        while i > 0:
            assert isinstance(s, Link), 'Index out of range'
            s = s.rest
            i -= 1
        assert isinstance(s, Link), 'Index out of range'
        return s.first
>>> getitem_link(s, 1)
4
```

**Variáveis de tipo.** Como uma `list`, uma `LinkedList` normalmente guarda itens que compartilham um mesmo tipo. Os tipos `LinkedList[T]` e `Link[T]` têm uma variável de tipo (*type variable*) `T`, que representa o tipo compartilhado por todos os itens que eles contêm. Ela pode ser substituída por qualquer tipo. Por exemplo, `LinkedList[int]` descreve uma `LinkedList` que contém valores `int` como todos os seus itens. As funções que recebem ou retornam listas encadeadas podem, opcionalmente, especificar o tipo dos itens contidos nessas listas.

```python
>>> def sum_link(s: LinkedList[float]) -> float:
        """Retorna a soma dos itens de uma lista encadeada de números."""
        total = 0
        while isinstance(s, Link):
            total += s.first
            s = s.rest
        return total
>>> sum_link(s)
12
```

Esses exemplos mostram um padrão comum de computação com listas encadeadas, em que cada passo de uma iteração opera sobre um sufixo cada vez menor da lista original.

**Manipulação recursiva.** As funções `len_link`, `getitem_link` e `sum_link` são iterativas. Elas descascam cada `Link` até chegar ao fim da lista (em `len_link` e `sum_link`) ou ao item desejado (em `getitem_link`). Também podemos implementar as três usando recursão.

```python
>>> four = Link(1, Link(2, Link(3, Link(4))))
>>> print(four)
(1 2 3 4)
>>> def len_link_recursive(s: LinkedList) -> int:
        """Retorna o comprimento de uma lista encadeada s."""
        if not isinstance(s, Link):
            return 0
        return 1 + len_link_recursive(s.rest)
>>> len_link_recursive(four)
4

>>> def getitem_link_recursive(s: LinkedList, i: int):
        """Retorna o item no índice i da lista encadeada s."""
        assert isinstance(s, Link), 'Index out of range'
        if i == 0:
            return s.first
        return getitem_link_recursive(s.rest, i - 1)
>>> getitem_link_recursive(four, 1)
2

>>> def sum_link_recursive(s: LinkedList[float]) -> float:
        """Retorna a soma dos itens de uma lista encadeada de números."""
        if not isinstance(s, Link):
            return 0
        return s.first + sum_link_recursive(s.rest)
>>> sum_link_recursive(s)
12
```

A recursão também é útil para transformar e combinar listas encadeadas.

```python
>>> def extend_link(s: LinkedList, t: LinkedList) -> LinkedList:
        """Retorna uma lista encadeada com os itens de s seguidos pelos de t."""
        if not isinstance(s, Link):
            return t
        else:
            return Link(s.first, extend_link(s.rest, t))

>>> print(extend_link(four, four))
(1 2 3 4 1 2 3 4)

>>> def apply_to_all_link(f, s: LinkedList) -> LinkedList:
        """Retorna uma lista encadeada com f aplicada a cada item de s."""
        if not isinstance(s, Link):
            return s
        else:
            return Link(f(s.first), apply_to_all_link(f, s.rest))

>>> print(apply_to_all_link(lambda x: x*x, four))
(1 4 9 16)

>>> def keep_if_link(f, s: LinkedList) -> LinkedList:
        """Retorna uma lista encadeada com os itens de s para os quais f retorna um valor verdadeiro."""
        if not isinstance(s, Link):
            return s
        else:
            kept = keep_if_link(f, s.rest)
            if f(s.first):
                return Link(s.first, kept)
            else:
                return kept

>>> print(keep_if_link(lambda x: x%2 == 0, four))
(2 4)

>>> def join_link(s: LinkedList, separator: str) -> str:
        """Retorna uma string com todos os itens de s separados por separator."""
        if not isinstance(s, Link):
            return ""
        elif not isinstance(s.rest, Link):
            return str(s.first)
        else:
            return str(s.first) + separator + join_link(s.rest, separator)

>>> print(join_link(four, ", "))
1, 2, 3, 4
```

**Construção recursiva.** As listas encadeadas são particularmente úteis para construir sequências de forma incremental, uma situação que surge com frequência em computações recursivas.

A função `count_partitions` do Capítulo 1 contava o número de maneiras de particionar um inteiro `n` usando partes de tamanho até `m`, por meio de um processo com recursão em árvore. Com sequências, também podemos enumerar essas partições explicitamente usando um processo parecido.

Seguimos a mesma análise recursiva do problema que fizemos na contagem: particionar `n` usando inteiros até `m` envolve uma destas duas opções:

1. particionar `n-m` usando inteiros até `m`, ou
2. particionar `n` usando inteiros até `m-1`.

Nos casos base, vemos que 0 tem uma partição, que é vazia, enquanto particionar um inteiro negativo ou usar partes menores que 1 é impossível.

```python
>>> def partitions(n: int, m: int) -> list[LinkedList[int]]:
        """Retorna uma lista das partições de n usando partes de até m.
        Cada partição é representada como uma lista encadeada.
        """
        if n == 0:
            return [()] # Uma lista que contém a partição vazia
        elif n < 0 or m == 0:
            return []
        else:
            with_m = [Link(m, s) for s in partitions(n-m, m)]
            without_m = partitions(n, m-1)
            return with_m + without_m
```

No caso recursivo, construímos duas sublistas de partições. A primeira usa `m`, e por isso inserimos `m` no início de cada item retornado pela chamada recursiva `partitions(n-m, m)` para formar `with_m`. Esse uso de listas encadeadas é mais eficiente do que usar listas nativas do Python, porque inserir no início exige apenas a construção de um novo `Link`.

O resultado de `partitions` é uma lista (comum do Python) de listas encadeadas. Usando `join_link`, podemos exibir cada partição de uma forma legível para humanos.

```python
>>> def print_partitions(n: int, m: int) -> None:
        "Print the partitions of n using parts up to size m."
        for p in partitions(n, m):
            print(join_link(p, " + "))
>>> print_partitions(6, 4)
4 + 2
4 + 1 + 1
3 + 3
3 + 2 + 1
3 + 1 + 1 + 1
2 + 2 + 2
2 + 2 + 1 + 1
2 + 1 + 1 + 1 + 1
1 + 1 + 1 + 1 + 1 + 1
```

**Listas encadeadas aninhadas.** O item `first` de uma lista encadeada pode ser qualquer objeto, inclusive outra lista encadeada. Estruturas aninhadas podem ser criadas colocando listas encadeadas dentro de listas encadeadas, e os diagramas de caixas e ponteiros são úteis para visualizá-las. Aqui está o diagrama de `Link(Link(3, Link(Link(4))), Link(Link(5, Link(6)), Link(7)))`, que seria exibido como `((3 (4)) (5 6) 7)`.

![Diagrama de caixas e ponteiros da lista encadeada ((3 (4)) (5 6) 7)](/img/0cc3e4f23b2b081dbc719c69d3dd881d.svg)

## Árvores {#trees}

Aninhar listas dentro de listas é uma forma de criar estruturas hierárquicas, mas a *árvore* (*tree*) é uma abstração de dados fundamental que impõe regularidade à maneira como valores hierárquicos são estruturados e manipulados.

Uma árvore tem um rótulo da raiz (*root label*), que pode ser qualquer valor, e uma sequência de ramos (*branches*). Cada ramo de uma árvore é uma árvore. Uma árvore sem ramos é chamada de folha (*leaf*). Qualquer árvore contida em uma árvore é chamada de subárvore (*sub-tree*) dela (como um ramo de um ramo). A raiz de cada subárvore de uma árvore é chamada de nó (*node*) dessa árvore.

Aqui está uma classe de dados simples para uma `Tree`.

```python
>>> from __future__ import annotations  # para Python 3.12 e 3.13
>>> from dataclasses import field
>>> @dataclass
    class Tree[T]:
        "A Tree has a label (of type T) and a list of branches, which are trees."
        label: T
        branches: list[Tree[T]] = field(default_factory=list)  # por padrão, branches é []
```

Nas versões 3.12 e 3.13 do Python, é necessário executar `from __future__ import annotations` antes dessa definição para que uma `Tree` possa conter um atributo `list[Tree[T]]` com essa sintaxe de dica de tipo (*type hint*). Do Python 3.14 em diante, essa importação é desnecessária.

A expressão complicada `field(default_factory=list)` é necessária para fornecer uma lista vazia como valor padrão do atributo `branches`, em vez de simplesmente `[]`, por causa do conceito de mutação que será discutido na Seção 2.4. Essa expressão garante que cada folha receba a sua própria lista vazia de ramos, em vez de compartilhar a mesma lista com outros objetos `Tree`.

Árvores podem ser construídas por expressões aninhadas. O objeto `Tree` a seguir, `t`, tem rótulo da raiz 3 e dois ramos.

```python
>>> t = Tree(3, [Tree(1), Tree(2, [Tree(1), Tree(1)])])
>>> t.branches[0]
Tree(label=1, branches=[])
>>> len(t.branches)
2
>>> t.branches[1].label
2
>>> len(t.branches[1].branches)
2
```

Aqui introduzimos uma representação em *string* que mostra todos os rótulos da árvore, indentados de acordo com a profundidade em que aparecem nos ramos da árvore. O método `__str__`, recém-adicionado à classe `Tree`, garante que `format_tree` seja chamada sempre que um objeto `Tree` for exibido ou passado para `str`.

```python
>>> def format_tree(t: Tree, indent='') -> str:
        "Format a tree with each branch indented below its label."
        assert isinstance(t, Tree), f'{t!r} is not a Tree'
        assert isinstance(t.branches, list), f'branches of {t!r} is not a list'
        string = indent + str(t.label)
        for b in t.branches:
            string += '\n' + format_tree(b, indent + '  ')
        return string
>>> @dataclass
    class Tree[T]:
        "A Tree has a label (of type T) and a list of branches, which are trees."
        label: T
        branches: list[Tree[T]] = field(default_factory=list)  # por padrão, branches é []

        def __str__(self):
            return format_tree(self)
```

A função `is_leaf` recebe uma `Tree` e retorna se ela é uma folha. Ela torna os programas que usam árvores mais fáceis de acompanhar.

```python
def is_leaf(t: Tree) -> bool:
    "Return whether a Tree t is a leaf with no branches."
    return not t.branches
```

A [classe Tree](https://composingprograms.com/3ed/examples/#tree-py) completa aparece no apêndice de exemplos.

O exemplo abaixo constrói uma árvore que representa a avaliação da expressão `((2 * 3) + 4)`.

```python
>>> expr = Tree(10, [Tree(6, [Tree(2), Tree('*'), Tree(3)]), Tree('+'), Tree(4)])
>>> print(expr)
10
  6
    2
    *
    3
  +
  4
```

### A Abstração de Árvore {#the-tree-abstraction}

Árvores são usadas para representar uma variedade de estruturas hierárquicas, como os organogramas de instituições, a estrutura de páginas da web e até código Python. Há duas maneiras complementares e compatíveis de ver uma árvore. A descrição recursiva corresponde à nossa classe `Tree` e usa a terminologia arbórea: árvores têm ramos e folhas.

Uma árvore também pode ser descrita como uma coleção de *nós* (*nodes*), que são os objetos `Tree`. Cada nó tem um rótulo e relações com outros nós. A terminologia genealógica se aplica a essa descrição: o pai (*parent*) de um nó é a `Tree` que o contém como ramo, e os filhos (*children*) de um nó são os objetos `Tree` de sua lista de ramos. Os ancestrais (*ancestors*) de um nó incluem seu pai e o pai de qualquer ancestral. Os descendentes (*descendants*) de um nó incluem seus filhos e quaisquer filhos de seus descendentes.

As duas formas de descrever uma árvore usam o termo *raiz* (*root*) para designar o objeto `Tree` que contém a árvore inteira, e o *rótulo da raiz* é o rótulo desse objeto.

Em geral, visualiza-se uma árvore colocando cada rótulo em um nó e desenhando uma seta até cada nó filho. O nó raiz fica no topo.

![Diagrama da árvore Tree(label=10, branches=[Tree(label=6, branches=[Tree(label=2, branches=[]), Tree(label='*', branches=[]), Tree(label=3, branches=[])]), Tree(label='+', branches=[]), Tree(label=4, branches=[])])](/img/bb0b6c19cad459b01dd2e422f29ec3b5.svg)

### Funções com Recursão em Árvore {#tree-recursive-functions}

Funções com recursão em árvore (*tree-recursive functions*) podem ser usadas para construir árvores. Por exemplo, a n-ésima árvore de Fibonacci tem como rótulo da raiz o n-ésimo número de Fibonacci e, para `n > 1`, dois ramos que também são árvores de Fibonacci. Uma árvore de Fibonacci ilustra a computação de um número de Fibonacci por recursão em árvore.

```python
>>> def fib_tree(n: int) -> Tree[int]:
        if n == 0 or n == 1:
            return Tree(n)
        else:
            left, right = fib_tree(n-2), fib_tree(n-1)
            fib_n = left.label + right.label
            return Tree(fib_n, [left, right])
>>> print(fib_tree(5))
5
  2
    1
    1
      0
      1
  3
    1
      0
      1
    2
      1
      1
        0
        1
```

Esse objeto `fib_tree(5)` pode ser descrito recursivamente: uma árvore de Fibonacci tem um número de Fibonacci como rótulo e duas árvores de Fibonacci como ramos. Seu conteúdo também pode ser descrito em termos das relações entre os nós: o rótulo de cada nó de uma árvore de Fibonacci é a soma dos rótulos de seus filhos.

Funções com recursão em árvore também são usadas para processar árvores. Por exemplo, a função `sum_leaves` soma os rótulos das folhas de uma árvore.

```python
>>> def sum_leaves(t: Tree) -> int:
        if is_leaf(t):
            return t.label
        else:
            branch_sums = [sum_leaves(b) for b in t.branches]
            return sum(branch_sums)
>>> sum_leaves(Tree(5, [Tree(100), Tree(1000, [Tree(3), Tree(20)])]))
123
>>> sum_leaves(fib_tree(5))
5
>>> sum_leaves(fib_tree(6))
8
```

[^repr]: A sintaxe `f'{p!r} ...'` instrui a *f-string* a usar a representação embutida de uma `Position`, em vez da definida por `format_pos`. Essa instrução garante que gerar a mensagem de erro dentro de `format_pos` não provoque outra chamada a `format_pos` depois que instalarmos `format_pos` como a função que gera a saída ao chamar `str` ou `print` sobre uma `Position`.
