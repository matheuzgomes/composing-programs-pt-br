---
title: "2.2 Sequências"
upstream_sha256: "419a3c8f6422934dbb5909d80616e7d9998fb338c5b717c08e03b8d9e8dabc12"
---

# 2.2 Sequências

Uma sequência (*sequence*) é uma coleção ordenada de valores. Em Python, uma sequência não é a instância de um tipo embutido específico. Ela é uma abstração: um conjunto de comportamentos.

**Comprimento.** Uma sequência tem comprimento (*length*) finito. Uma sequência vazia tem comprimento 0.

**Seleção de item.** Uma sequência tem um item para cada índice (*index*) inteiro não negativo menor que o seu comprimento, começando em 0 para o primeiro item.

As sequências são coleções de itens, que são valores, mas cada sequência também é, ela mesma, um valor. Ou seja, uma sequência pode receber um nome, ser passada como argumento ou ser retornada por uma função.

Esses comportamentos são compartilhados por vários tipos de dado diferentes, e o mais importante deles é a `list`.

## Listas {#lists}

Uma lista (*list*) pode ser construída colocando-se expressões entre colchetes, separadas por vírgulas. Uma expressão desse tipo se chama literal de lista.

```python
>>> [10, 20]
[10, 20]
```

Os itens de uma lista podem ser acessados de duas maneiras. A primeira é o nosso conhecido método da atribuição múltipla, que desempacota uma lista em seus itens e vincula cada item a um nome diferente.

```python
>>> pair = [10, 20]
>>> pair
[10, 20]
>>> x, y = pair
>>> x
10
>>> y
20
```

A segunda maneira de acessar os itens de uma lista é o operador de seleção de item, que também usa colchetes. Diferentemente de um literal de lista, uma expressão com colchetes logo após outra expressão não é avaliada como um valor `list`: ela seleciona um item do valor da expressão anterior.

```python
>>> pair[0]
10
>>> pair[1]
20
```

As listas em Python (e as sequências na maioria das outras linguagens de programação) são indexadas a partir de 0: o índice 0 seleciona o primeiro item, o índice 1 seleciona o segundo, e assim por diante. Uma intuição que apoia essa convenção é que o índice representa a distância entre o item e o início da lista.

A função equivalente ao operador de seleção de item se chama `getitem`, e ela também usa posições indexadas a partir de 0 para selecionar itens de uma lista.

```python
>>> from operator import getitem
>>> getitem(pair, 0)
10
>>> getitem(pair, 1)
20
```

Uma `list` pode ter qualquer comprimento finito, e os computadores modernos conseguem trabalhar com listas que contêm milhões de itens.

A função embutida `len` retorna o comprimento de uma sequência. Abaixo, `digits` é uma lista com quatro itens. O item no índice 3 é 8.

```python
>>> digits = [1, 8, 2, 8]
>>> len(digits)
4
>>> digits[len(digits) - 1]
8
```

Listas podem ser somadas e multiplicadas por inteiros. Para sequências, a adição e a multiplicação não somam nem multiplicam os itens: elas combinam e replicam as próprias sequências. Ou seja, o operador `+` (e a função `add` do módulo `operator`) retorna uma lista que é a concatenação das listas somadas. O operador `*` (e a função `mul` de `operator`) pode receber uma lista e um inteiro `k` e retornar a lista formada por `k` repetições da lista original.

```python
>>> [2, 7] + digits * 2
[2, 7, 1, 8, 2, 8, 1, 8, 2, 8]
```

Uma lista pode incluir quaisquer valores, inclusive outra lista. A seleção de item pode ser aplicada várias vezes, para selecionar um item bem aninhado em uma lista que contém listas.

```python
>>> pairs = [[10, 20], [30, 40]]
>>> pairs[1]
[30, 40]
>>> pairs[1][0]
30
```

Permitir que listas contenham outras listas nos deixa criar estruturas hierárquicas: estruturas formadas por partes que, por sua vez, são formadas por partes, e assim por diante.

```python
>>> dog = [['head', ['face', ['nose', 'eyes']], ['ears']], ['body', ['legs', ['paws']]], 'tail']
>>> dog[0]
['head', ['face', ['nose', 'eyes']], ['ears']]
```

Podemos visualizar listas em diagramas de ambiente (*environment diagrams*) usando a notação de caixas e ponteiros (*box-and-pointer*). Uma lista é desenhada como caixas adjacentes que contêm os itens da lista. Valores primitivos, como números, *strings*, valores booleanos e `None`, aparecem dentro da caixa do item. Valores compostos, como valores de função e outras listas, são indicados por uma seta.

<EnvDiagram src="/diagrams/b08f4083c135026ff18e3b8c18d02b2e.html" />

## Iteração sobre Sequências {#sequence-iteration}

Em muitos casos, queremos percorrer os itens de uma sequência e fazer algum cálculo para cada item, um por vez. Esse padrão é tão comum que o Python tem uma instrução de controle a mais para processar dados sequenciais: a instrução `for`.

Considere o problema de contar quantas vezes um valor aparece em uma sequência. Podemos implementar uma função que calcula essa contagem com um laço `while`.

```python
>>> def count(s, value):
        """Conta o número de ocorrências de value na sequência s."""
        total, index = 0, 0
        while index < len(s):
            if s[index] == value:
                total = total + 1
            index = index + 1
        return total

>>> count(digits, 8)
2
```

A instrução `for` do Python pode simplificar o corpo dessa função, porque percorre diretamente os valores dos itens, sem precisar introduzir o nome `index`.

```python
>>> def count(s, value):
        """Conta o número de ocorrências de value na sequência s."""
        total = 0
        for item in s:
            if item == value:
                total = total + 1
        return total

>>> count(digits, 8)
2
```

Uma instrução `for` consiste em uma única cláusula (*clause*) com esta forma:

```
for <name> in <expression>:
    <suite>
```

Uma instrução `for` é executada pelo seguinte procedimento:

1. Avalie o cabeçalho `<expression>`, que deve produzir um valor iterável.
2. Para cada valor de item nesse valor iterável, em ordem:
   A.  Vincule `<name>` a esse valor no quadro atual.
   B.  Execute o `<suite>`.

Esse procedimento de execução se refere a *valores iteráveis* (*iterable values*). Listas são um tipo de sequência, e sequências são valores iteráveis. Seus itens são considerados na ordem sequencial. O Python inclui outros tipos iteráveis, mas por ora vamos nos concentrar nas sequências. A definição geral do termo “iterável” aparece na [Seção 2.8](/lazy-evaluation#iterables).

Uma consequência importante desse procedimento de avaliação é que `<name>` ficará vinculado ao último item da sequência depois que a instrução `for` for executada (a menos que a sequência esteja vazia). O laço `for` introduz mais uma maneira de o ambiente ser atualizado por uma instrução.

### Desempacotamento de Sequências {#sequence-unpacking}

Um padrão comum em programas é ter uma sequência de itens que são, eles próprios, sequências, todas de comprimento fixo. Uma instrução `for` pode incluir vários nomes no cabeçalho para “desempacotar” cada sequência de itens em seus respectivos itens. Por exemplo, podemos ter uma lista de listas de dois itens.

```python
>>> pairs = [[1, 2], [2, 2], [2, 3], [4, 4]]
```

e querer descobrir quantos desses pares têm o primeiro e o segundo item iguais.

```python
>>> same_count = 0
```

A instrução `for` a seguir, com dois nomes no cabeçalho, vincula `x` ao primeiro item e `y` ao segundo item de cada par.

```python
>>> for x, y in pairs:
        if x == y:
            same_count = same_count + 1

>>> same_count
2
```

Esse padrão de vincular vários nomes a vários valores em uma sequência de comprimento fixo se chama *desempacotamento de sequências* (*sequence unpacking*). É o mesmo padrão que vemos nas instruções de atribuição que vinculam vários nomes a vários valores.

### Intervalos {#ranges}

Um `range` é outro tipo de sequência embutido no Python, que representa um intervalo (*range*) de inteiros. Os intervalos são criados com `range`, que recebe dois argumentos inteiros: o primeiro número da faixa desejada e o número seguinte ao último.

```python
>>> range(1, 10)  # Inclui 1, mas não 10
range(1, 10)
```

Chamar o construtor `list` sobre um intervalo produz uma lista com os mesmos itens, o que facilita inspecioná-los.

```python
>>> list(range(5, 8))
[5, 6, 7]
```

Se for dado apenas um argumento, ele é interpretado como o número seguinte ao último valor de um intervalo que começa em 0.

```python
>>> list(range(4))
[0, 1, 2, 3]
```

Os intervalos costumam aparecer como a expressão no cabeçalho de um `for`, para especificar quantas vezes o bloco deve ser executado. Uma convenção comum é usar um único caractere de sublinhado como nome no cabeçalho do `for` quando o nome não é usado no bloco.

```python
>>> for _ in range(3):
        print('Go Bears!')

Go Bears!
Go Bears!
Go Bears!
```

Para o interpretador, esse sublinhado é só mais um nome no ambiente. Entre programadores, porém, ele tem um significado convencional: indica que o nome não vai aparecer em nenhuma expressão posterior.

## Processamento de Sequências {#sequence-processing}

As sequências são uma forma tão comum de dados compostos que programas inteiros costumam ser organizados em torno dessa única abstração. Componentes modulares que têm sequências tanto como entrada quanto como saída podem ser combinados livremente para processar dados. Componentes complexos podem ser definidos encadeando uma linha de produção (*pipeline*) de operações de processamento de sequências, cada uma delas simples e focada.

### Compreensões de Lista {#list-comprehensions}

Muitas operações de processamento de sequências podem ser expressas avaliando uma expressão fixa para cada item de uma sequência e reunindo os valores resultantes em uma sequência de resultado. Em Python, uma *compreensão de lista* (*list comprehension*) é uma expressão que realiza esse cálculo.

```python
>>> odds = [1, 3, 5, 7, 9]
>>> [x+1 for x in odds]
[2, 4, 6, 8, 10]
```

A palavra-chave `for` acima não faz parte de uma instrução `for`. Ela faz parte de uma compreensão de lista, porque está entre colchetes. A subexpressão `x+1` é avaliada com `x` vinculado a cada item de `odds`, um por vez, e os valores resultantes são reunidos em uma lista.

Outra operação comum de processamento de sequências é selecionar o subconjunto de valores que satisfazem alguma condição. As compreensões de lista também podem expressar esse padrão, por exemplo selecionando todos os itens de `odds` que dividem `25` exatamente.

```python
>>> [x for x in odds if 25 % x == 0]
[1, 5]
```

A forma geral de uma compreensão de lista é:

```
[<map expression> for <name> in <sequence expression> if <filter expression>]
```

Para avaliar uma compreensão de lista, o Python avalia a `<sequence expression>`, que deve retornar um valor iterável. Em seguida, para cada item, em ordem, o valor do item é vinculado a `<name>`, a expressão de filtro é avaliada (se existir) e, se o resultado for um valor verdadeiro (ou se não houver filtro), a expressão de mapeamento é avaliada. Os valores da expressão de mapeamento são reunidos em uma lista.

### Agregação {#aggregation}

Um terceiro padrão comum no processamento de sequências é agregar (*aggregation*) todos os valores de uma sequência em um único valor. As funções embutidas `sum`, `min` e `max` são todas exemplos de funções de agregação.

Combinando os padrões de avaliar uma expressão para cada item, selecionar um subconjunto de itens e agregar itens, podemos resolver problemas com uma abordagem de processamento de sequências.

Um número perfeito é um inteiro positivo igual à soma de seus divisores. Os divisores de `n` são os inteiros positivos menores que `n` que dividem `n` exatamente. Listar os divisores de `n` pode ser expresso com uma compreensão de lista.

```python
>>> def divisors(n):
        return [1] + [x for x in range(2, n) if n % x == 0]

>>> divisors(4)
[1, 2]
>>> divisors(12)
[1, 2, 3, 4, 6]
```

Com `divisors`, podemos calcular todos os números perfeitos até 1000 usando outra compreensão de lista. (O intervalo começa em 2 porque `divisors(1)` é `[1]`, cuja soma é 1, mas 1 não é um número perfeito.)

```python
>>> [n for n in range(2, 1000) if sum(divisors(n)) == n]
[6, 28, 496]
```

Podemos reutilizar a nossa definição de `divisors` para resolver outro problema: encontrar o menor perímetro de um retângulo com lados de comprimento inteiro, dada a sua área. A área de um retângulo é a altura vezes a largura. Portanto, dadas a área e a altura, podemos calcular a largura. Podemos afirmar (*assert*) que a altura divide a área exatamente, o que garante que os comprimentos dos lados sejam inteiros.

```python
>>> def width(area, height):
        assert area % height == 0
        return area // height
```

O perímetro de um retângulo é a soma dos comprimentos de seus lados.

```python
>>> def perimeter(width, height):
        return 2 * width + 2 * height
```

A altura de um retângulo com lados de comprimento inteiro precisa ser um divisor da sua área. Podemos calcular o menor perímetro considerando todas as alturas possíveis.

```python
>>> def minimum_perimeter(area):
        heights = divisors(area)
        perimeters = [perimeter(width(area, h), h) for h in heights]
        return min(perimeters)

>>> area = 80
>>> width(area, 5)
16
>>> perimeter(16, 5)
42
>>> perimeter(10, 8)
36
>>> minimum_perimeter(area)
36
>>> [minimum_perimeter(n) for n in range(1, 10)]
[4, 6, 8, 8, 12, 10, 16, 12, 12]
```

**Dicas de tipo.** É possível indicar que um parâmetro formal ou um valor de retorno é uma `list` e também que é uma lista cujos itens têm todos um tipo em comum. Por exemplo, a dica de tipo `list[int]` indica que um nome deve ser usado para uma lista de inteiros.

Uma dica de tipo para `[[1, 2], [3, 4], [5, 6]]` seria `list[list[int]]`, já que é uma lista que contém listas de inteiros. O fato de cada item da lista conter exatamente dois inteiros não é algo que uma dica de tipo de lista consiga especificar em Python.

```python
>>> def divisible_by(s: list[int], k: int) -> list[int]:
        "The items in s that are divisible by k."
        return [n for n in s if n % k == 0]

>>> divisible_by([3, 4, 5, 6, 7, 8], 4)
[4, 8]
```

### Funções de Ordem Superior {#higher-order-functions}

Os padrões comuns que observamos no processamento de sequências podem ser expressos com funções de ordem superior. Primeiro, avaliar uma expressão para cada item de uma sequência pode ser expresso aplicando uma função a cada item.

```python
>>> def apply_to_all(map_fn, s):
        return [map_fn(x) for x in s]
```

Selecionar apenas os itens para os quais alguma expressão é verdadeira pode ser expresso aplicando uma função a cada item.

```python
>>> def keep_if(filter_fn, s):
        return [x for x in s if filter_fn(x)]
```

Por fim, muitas formas de agregação podem ser expressas aplicando repetidamente uma função de dois argumentos ao valor `reduced` até o momento e a cada item, em ordem.

```python
>>> def reduce(reduce_fn, s, initial):
        reduced = initial
        for x in s:
            reduced = reduce_fn(reduced, x)
        return reduced
```

Usando `mul` como `reduce_fn` e 1 como valor `initial`, `reduce` pode ser usada para multiplicar entre si uma sequência de números.

```python
>>> from operator import mul
>>> reduce(mul, [2, 4, 8], 1)
64
```

Também podemos encontrar números perfeitos usando essas funções de ordem superior.

```python
>>> def divisors_of(n):
        divides_n = lambda x: n % x == 0
        return [1] + keep_if(divides_n, range(2, n))

>>> divisors_of(12)
[1, 2, 3, 4, 6]
>>> from operator import add
>>> def sum_of_divisors(n):
        return reduce(add, divisors_of(n), 0)

>>> def perfect(n):
        return sum_of_divisors(n) == n

>>> keep_if(perfect, range(2, 1000))
[6, 28, 496]
```

**Nomes convencionais.** Na comunidade de ciência da computação, o nome mais comum para `apply_to_all` é `map`, e o nome mais comum para `keep_if` é `filter`. Em Python, as funções embutidas `map` e `filter` são generalizações dessas funções que não retornam listas. Elas são discutidas na [Seção 2.8](/lazy-evaluation#built-in-iterators). As funções `apply_to_all` e `keep_if` acima equivalem a aplicar o construtor `list` ao resultado de chamadas às funções embutidas `map` e `filter`.

```python
>>> apply_to_all = lambda map_fn, s: list(map(map_fn, s))
>>> keep_if = lambda filter_fn, s: list(filter(filter_fn, s))
```

A função `reduce` está embutida no módulo `functools` da biblioteca padrão do Python. Nessa versão, o argumento `initial` é opcional.

```python
>>> from functools import reduce
>>> from operator import mul
>>> def product(s):
        return reduce(mul, s)

>>> product([1, 2, 3, 4, 5])
120
```

Em programas Python, é mais comum usar compreensões de lista diretamente do que funções de ordem superior, mas as duas abordagens de processamento de sequências são muito usadas.

## Abstração de Sequências {#sequence-abstraction}

Apresentamos dois tipos de dado nativos que satisfazem as condições com as quais começamos esta seção: comprimento e seleção de item. O Python inclui mais dois comportamentos dos tipos de sequência, que ampliam a abstração de sequência.

**Pertinência.** Podemos testar a pertinência (*membership*) de um valor em uma sequência. O Python tem dois operadores, `in` e `not in`, que são avaliados como `True` ou `False` conforme um item apareça ou não em uma sequência.

```python
>>> digits
[1, 8, 2, 8]
>>> 2 in digits
True
>>> 1828 not in digits
True
```

**Fatiamento.** As sequências contêm sequências menores dentro delas. Uma *fatia* (*slice*) de uma sequência é qualquer trecho contíguo da sequência original, designado por um par de inteiros. Como no construtor `range`, o primeiro inteiro indica o índice inicial da fatia e o segundo indica o índice seguinte ao último.

Em Python, o fatiamento (*slicing*) de sequências é expresso de forma parecida com a seleção de item, usando colchetes. Dois-pontos separam os índices inicial e final. Qualquer limite omitido é assumido como um valor extremo: 0 para o índice inicial e o comprimento da sequência para o índice final.

```python
>>> digits[0:2]
[1, 8]
>>> digits[1:]
[8, 2, 8]
```

Enumerar esses comportamentos adicionais da abstração de sequência do Python nos dá a oportunidade de refletir sobre o que constitui, em geral, uma abstração de dados útil. A riqueza de uma abstração (isto é, quantos comportamentos ela inclui) tem consequências. Para quem usa uma abstração, comportamentos adicionais podem ajudar. Por outro lado, abstrações complicadas levam mais tempo para ser aprendidas.

As sequências têm uma abstração rica (com comprimento, seleção de item, pertinência e fatiamento) porque são tão onipresentes na computação que vale a pena aprender alguns comportamentos complexos. Em geral, a maioria das abstrações definidas pelo usuário deve ser mantida o mais simples possível.

**Leitura complementar.** A notação de fatias admite vários casos especiais, como valores iniciais negativos, valores finais negativos e tamanhos de passo. Uma descrição completa aparece na subseção chamada [slicing a list](https://diveintopython3.net/native-datatypes.html#slicinglists) do *Dive Into Python 3*. Neste capítulo, usaremos apenas os recursos básicos descritos acima.

## Strings {#strings}

Valores de texto são talvez ainda mais fundamentais para a ciência da computação do que os números. Os programas em Python são escritos e armazenados como texto. O tipo de dado nativo para texto em Python se chama *string* e corresponde ao construtor `str`.

Há muitos detalhes sobre como as *strings* são representadas, expressas e manipuladas em Python. As *strings* são outro exemplo de abstração rica, que exige um empenho considerável de quem programa para ser dominada. Esta seção funciona como uma introdução condensada aos comportamentos essenciais das *strings*.

Literais de *string* podem expressar texto arbitrário, delimitado por aspas simples ou duplas.

```python
>>> 'I am string!'
'I am string!'
>>> "I've got an apostrophe"
"I've got an apostrophe"
>>> '您好'
'您好'
```

Já vimos *strings* no nosso código, como *docstrings*, em chamadas a `print` e como mensagens de erro em instruções `assert`.

As *strings* satisfazem as duas condições básicas de uma sequência que apresentamos no início desta seção: elas têm um comprimento e aceitam seleção de item.

```python
>>> city = 'Berkeley'
>>> len(city)
8
>>> city[3]
'k'
```

Os itens de uma *string* são, eles próprios, *strings* de um único caractere. Um caractere é qualquer letra do alfabeto, sinal de pontuação ou outro símbolo. Diferentemente de muitas outras linguagens de programação, o Python não tem um tipo separado para caractere: todo texto é uma *string*, e as *strings* que representam um único caractere têm comprimento 1.

Como as listas, as *strings* também podem ser combinadas por adição e multiplicação.

```python
>>> 'Berkeley' + ', CA'
'Berkeley, CA'
>>> 'Shabu ' * 2
'Shabu Shabu '
```

**Pertinência.** O comportamento das *strings* diverge do de outros tipos de sequência em Python. A abstração de *string* não se conforma à abstração completa de sequência que descrevemos para listas e intervalos. Em particular, o operador de pertinência `in` se aplica a *strings*, mas tem um comportamento totalmente diferente do que tem quando aplicado a outras sequências: ele procura subsequências de texto (*substrings*) em vez de itens.

```python
>>> 'here' in "Where's Waldo?"
True
```

**Literais de várias linhas.** As *strings* não se limitam a uma única linha. Aspas triplas delimitam literais de *string* que ocupam várias linhas. Já usamos bastante essas aspas triplas nas *docstrings*.

```python
>>> """The Zen of Python
claims, "Readability counts."
Read more: import this."""
'The Zen of Python\nclaims, "Readability counts."\nRead more: import this.'
```

No resultado impresso acima, o `\n` (pronunciado “*backslash en*”) é um único item que representa uma nova linha. Embora apareça como dois caracteres (a barra invertida e o “n”), ele é considerado um único caractere para efeitos de comprimento e seleção de item.

**Coerção de *strings*.** Podemos criar uma *string* a partir de qualquer objeto em Python chamando a função construtora `str` com o valor de um objeto como argumento. Esse recurso das *strings* é útil para construir *strings* descritivas a partir de objetos de vários tipos.

```python
>>> str(1 + 1) + ' is an item of ' + str(digits)
'2 is an item of [1, 8, 2, 8]'
```

**Interpolação de *strings*.** Também podemos criar uma *string* inserindo a representação em *string* dos valores de expressões dentro de um modelo maior, chamado de *f-string* ou *literal de string formatada* (*formatted string literal*). Colocar a letra f antes de um literal de *string* instrui o Python a avaliar todas as expressões contidas entre chaves e a incluir as representações em *string* de seus valores.

```python
>>> f'{1 + 1} is an item of {digits}'
'2 is an item of [1, 8, 2, 8]'
```

**Leitura complementar.** Codificar texto em computadores é um tema complexo. Neste capítulo, vamos abstrair os detalhes de como as *strings* são representadas. No entanto, para muitas aplicações, os detalhes de como os computadores codificam as *strings* são conhecimento essencial. [O capítulo sobre *strings* do Dive Into Python 3](https://diveintopython3.net/strings.html) descreve as codificações de caracteres e o Unicode. A [seção do tutorial do Python sobre f-strings](https://docs.python.org/3/tutorial/inputoutput.html#formatted-string-literals) descreve as muitas maneiras de especificar o formato dos valores.

## Dicionários {#dictionaries}

Os dicionários (*dictionaries*) são o tipo de dado embutido do Python para armazenar e manipular relações de correspondência. Um dicionário é uma coleção ordenada de pares chave-valor. O propósito de um dicionário é oferecer uma abstração para armazenar e recuperar valores que são buscados não por inteiros consecutivos, mas por chaves descritivas.

*Strings* costumam servir como chaves, porque são a nossa representação convencional para nomes de coisas. Este literal de dicionário dá os valores de alguns numerais romanos.

```python
>>> numerals = {'I': 1, 'V': 5, 'X': 10}
>>> numerals
{'I': 1, 'V': 5, 'X': 10}
>>> len(numerals)
3
```

Buscar valores por suas chaves usa o operador de seleção de item que aplicamos antes a sequências.

```python
>>> numerals['X']
10
```

Um dicionário pode ter no máximo um valor para cada chave. A ordem dos pares chave-valor é determinada pela ordem em que as chaves aparecem pela primeira vez, mas só o último valor é mantido.

```python
>>> {'X': 11, 'V': 5, 'X': 10}
{'X': 10, 'V': 5}
```

A chave de um dicionário não pode ser uma lista nem outro dicionário (ou, de forma mais geral, qualquer outro valor [não hasheável](https://docs.python.org/3/glossary.html#term-hashable)). Essa restrição está ligada à implementação subjacente dos [dicionários em Python](https://docs.python.org/3/library/stdtypes.html#dict).

Os dicionários também oferecem maneiras de percorrer os pares chave-valor. A abordagem mais simples percorre as chaves com uma instrução `for`.

```python
>>> for k in numerals:
        print('key:', k, 'value:', numerals[k])
key: I value: 1
key: V value: 5
key: X value: 10
```

Da mesma forma, é possível criar uma lista com as chaves de um dicionário.

```python
>>> list(numerals)
['I', 'V', 'X']
```

Dicionários também podem aparecer em diagramas de ambiente.

<EnvDiagram src="/diagrams/653af80ef7714e745138d48ea856ab60.html" />

A dica de tipo para um dicionário pode ser apenas `dict` ou especificar um tipo para as chaves e um tipo para os valores. Por exemplo, a dica de tipo que descreve o dicionário `numerals` seria `dict[str, int]`.

### Notação de Ponto {#dot-notation}

Usando uma *expressão de ponto* (*dot expression*), também é possível percorrer os valores ou os pares chave-valor de um dicionário. Uma expressão de ponto é uma maneira de acessar partes de dados compostos ou um comportamento específico do tipo do valor. Os muitos detalhes da notação de ponto (*dot notation*) são discutidos na seção 2.5, sobre programação orientada a objetos. Por ora, basta saber que `.values()` acessa os valores de um dicionário e `.items()` acessa os pares chave-valor. Eles se chamam *métodos* (*methods*) do dicionário.

```python
>>> for v in numerals.values():
        print(v)
1
5
10
>>> for k, v in numerals.items():
        print(k, v)
I 1
V 5
X 10
```

Outro método útil dos dicionários é `get`, que retorna o valor de uma chave, se ela estiver presente, ou um valor padrão. Os argumentos de `get` são a chave e o valor padrão.

```python
>>> numerals.get('A', 0)
0
>>> numerals.get('V', 0)
5
```

Uma lista de pares chave-valor pode ser convertida em dicionário chamando `dict`.

```python
>>> dict([[3, 9], [4, 16], [5, 25]])
{3: 9, 4: 16, 5: 25}
```

Os dicionários também têm uma sintaxe de *comprehension* análoga à das listas. Uma expressão de chave e uma expressão de valor são separadas por dois-pontos. Avaliar uma *dictionary comprehension* cria um novo objeto dicionário.

```python
>>> {x: x*x for x in range(3,6)}
{3: 9, 4: 16, 5: 25}
```

## Tuplas {#tuples}

Uma tupla (*tuple*) é uma sequência que pode ser a chave de um dicionário (desde que não contenha valores proibidos, como listas ou dicionários). Ela é criada com um literal de tupla, que separa as expressões dos itens por vírgulas. Os parênteses são opcionais, mas quase sempre são incluídos na prática. Quaisquer valores podem ser colocados dentro de tuplas.

```python
>>> 1, 2 + 3
(1, 5)
>>> ("the", 1, ("and", "only"))
('the', 1, ('and', 'only'))
>>> type( (10, 20) )
<class 'tuple'>
```

Tuplas vazias e de um único item têm sintaxe literal especial.

```python
>>> ()    # 0 itens
()
>>> (10,) # 1 item
(10,)
```

Como as listas, as tuplas têm comprimento finito e aceitam seleção de item, fatiamento e pertinência. Seus itens também podem ser desempacotados por atribuição.

```python
>>> code = ('up', 'up', 'down', 'down') + ('left', 'right') * 2
>>> len(code)
8
>>> code[3]
'down'
>>> 'left' in code
True
>>> code[1:3]
('up', 'down')
>>> u, d = code[1:3]
>>> u
'up'
>>> d
'down'
```

A dica de tipo para uma tupla pode especificar o tipo do valor em cada posição, já que as tuplas costumam ser usadas para guardar valores de vários tipos. O exemplo abaixo contém a dica de tipo `tuple[str, int]` para uma tupla de dois itens que guarda um `str` e depois um `int`. Esse formato de dica de tipo difere das dicas de tipo de lista, que especificam apenas um tipo compartilhado por todos os itens da lista. Em consequência, a dica de tipo de uma tupla pode especificar o comprimento da tupla, enquanto a de uma lista não pode.

```python
>>> def display_age(person: tuple[str, int], year: int) -> None:
        name, year_born = person
        print(name, 'was', year - year_born, 'years old in', year)

>>> keanu = ("Keanu Reeves", 1964)
>>> display_age(keanu, 1999)
Keanu Reeves was 35 years old in 1999
```

Se um dicionário precisa de chaves compostas, as tuplas são uma escolha comum. Este dicionário distingue Michael Jordan, o jogador de basquete, de Michael B. Jordan, o ator, associando a cada um o seu ano de nascimento.

```python
>>> top_movies = {
        ('Michael Jordan', 1963): 'Space Jam',
        ('Michael Jordan', 1987): 'Black Panther',
    }
>>> top_movies[('Michael Jordan', 1963)]
'Space Jam'
```

Uma dica de tipo precisa para o dicionário `top_movies` seria `dict[tuple[str, int], str]`, que descreve que as chaves são tuplas de dois elementos e os valores são *strings*.
