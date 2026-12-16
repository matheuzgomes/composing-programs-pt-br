---
title: "Apêndice: Exemplos"
upstream_sha256: "2260582753c5d0b06b3907fed17c1ef059066134c2464f1251db29e453ac32c0"
---

# Apêndice: Exemplos

Código que acompanha o texto. Cada arquivo Python pode ser baixado e executado
sozinho; suas *docstrings* incluem *doctests* (`python3 -m doctest -v link.py`).

## Hog de Duas Maneiras {#hog-two-ways}

[Hog de Duas Maneiras](https://composingprograms.com/3ed/dice-example/) é um projeto em Gleam que substitui as funções
mutáveis de lançamento de dados (*dice*) de um jogo Hog em Python por tratamento explícito
de estado e por passagem de estado. Baixe o projeto inteiro em
[dice.zip](https://composingprograms.com/3ed/examples/dice/dice.zip).

## link.py {#link-py}

A classe de dados `Link`, para listas encadeadas, da
[Seção 2.3](/compound-data#linked-lists), com um método `__str__` que
formata uma lista encadeada como seus itens entre parênteses.

Código-fonte: [link.py](https://composingprograms.com/3ed/examples/link.py)

Para ver uma lista encadeada como um diagrama de caixas e ponteiros, cole o repr ou o str
dela na [ferramenta de desenho](https://composingprograms.com/3ed/draw/).

```python
from __future__ import annotations
from dataclasses import dataclass

type LinkedList[T] = Link[T] | tuple[()]

@dataclass
class Link[T]:
    """Um Link tem um primeiro valor (first) do tipo T e o resto (rest) da lista encadeada.

    O resto é outro Link ou a tupla vazia.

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
    >>> print(s)
    (3 4 5)
    """
    first: T
    rest: LinkedList[T] = ()  # por padrão, rest é uma lista encadeada vazia

    def __str__(self):
        return format_link(self)

def format_link(s: Link):
    """Retorna um Link s formatado como itens entre parênteses."""
    string = '(' + str(s.first)
    remaining = s.rest
    while isinstance(remaining, Link):
        string += ' ' + str(remaining.first)
        remaining = remaining.rest
    assert remaining == (), f'{s!r} is not a LinkedList'
    return string + ')'
```

## tree.py {#tree-py}

A classe de dados `Tree` da [Seção 2.3](/compound-data#trees), com um
método `__str__` que imprime cada ramo com recuo, abaixo do seu rótulo.

Código-fonte: [tree.py](https://composingprograms.com/3ed/examples/tree.py)

A [ferramenta de desenho](https://composingprograms.com/3ed/draw/) desenha uma árvore a partir do repr ou do str dela.

```python
from __future__ import annotations
from dataclasses import dataclass, field

@dataclass
class Tree[T]:
    """Uma Tree tem um rótulo (label) do tipo T e uma lista de ramos (branches), que são árvores.

    >>> t = Tree(3, [Tree(1, []), Tree(2, [Tree(1, []), Tree(1, [])])])
    >>> t.branches[0]
    Tree(label=1, branches=[])
    >>> len(t.branches)
    2
    >>> t.branches[1].label
    2
    >>> len(t.branches[1].branches)
    2
    >>> expr = Tree(10, [Tree(6, [Tree(2), Tree('*'), Tree(3)]), Tree('+'), Tree(4)])
    >>> print(expr)
    10
      6
        2
        *
        3
      +
      4
    """
    label: T
    branches: list[Tree[T]] = field(default_factory=list)  # por padrão, branches é []

    def __str__(self):
        return format_tree(self)

def format_tree(t: Tree, indent='') -> str:
    "Format a tree with each branch indented below its label."
    assert isinstance(t, Tree), f'{t!r} is not a Tree'
    assert isinstance(t.branches, list), f'branches of {t!r} is not a list'
    string = indent + str(t.label)
    for b in t.branches:
        string += '\n' + format_tree(b, indent + '  ')
    return string

def is_leaf(t: Tree) -> bool:
    "Return whether a Tree t is a leaf with no branches."
    return not t.branches
```
