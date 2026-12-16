---
title: "2.1 Introdução"
upstream_sha256: "c648c608bfd859065fb2465d7bc29cf30eb93dd1565897136ed19da84e8278fb"
---

# 2.1 Introdução

No Capítulo 1, concentramos a atenção nos processos computacionais e no papel das funções no projeto de programas. Vimos como usar dados primitivos (números) e operações primitivas (aritmética), como formar funções compostas por meio de composição e controle (*control*) e como criar abstrações funcionais (*functional abstractions*) dando nomes a processos. Vimos também que as funções de ordem superior (*higher-order functions*) aumentam a expressividade de uma linguagem, porque nos permitem manipular métodos gerais de computação e, assim, raciocinar em termos deles. Isso é boa parte da essência da programação.

Este capítulo trata de dados. As técnicas que investigamos aqui nos permitirão representar e manipular informações sobre muitos domínios (*domains*) diferentes. Com o crescimento explosivo da Internet, uma quantidade enorme de informação estruturada está disponível gratuitamente para todos nós, e a computação pode ser aplicada a uma ampla variedade de problemas. O uso eficaz de tipos de dado (*data types*) embutidos e definidos pelo usuário é fundamental para as aplicações de processamento de dados.

## Tipos de Dado Nativos {#native-data-types}

Todo valor em Python tem uma *classe* (*class*) que determina que tipo de valor ele é. Valores que compartilham uma classe também compartilham comportamento. Por exemplo, os inteiros `1` e `2` são ambos instâncias (*instances*) da classe `int`, e por isso podem ser tratados de maneira parecida: os dois podem ser negados ou somados a outro inteiro. A função embutida `type` nos permite inspecionar a classe de qualquer valor.

```python
>>> type(2)
<class 'int'>
```

Os valores que usamos até aqui são instâncias de um pequeno número de tipos de dado *nativos* (*native*), que fazem parte da própria linguagem Python. Os tipos de dado nativos têm as seguintes propriedades:

1. Há expressões que são avaliadas como valores de tipos nativos, chamadas de *literais* (*literals*).
2. Há funções embutidas e operadores para manipular valores de tipos nativos.

A classe `int` é o tipo de dado nativo usado para representar inteiros. Literais inteiros (sequências de algarismos adjacentes) são avaliados como valores `int`, e operadores matemáticos manipulam esses valores.

```python
>>> 12 + 3000000000000000000000000
3000000000000000000000012
```

O Python inclui três tipos numéricos nativos: inteiros (`int`), números reais (`float`) e números complexos (`complex`).

```python
>>> type(1.5)
<class 'float'>
>>> type(1+1j)
<class 'complex'>
```

### Números de Ponto Flutuante {#floats}

O nome `float` vem da maneira como os números reais são representados em Python e em muitas outras linguagens de programação: uma representação em “ponto flutuante” (*floating point*). Os detalhes dessa representação não são tema deste texto, mas é importante conhecer algumas diferenças gerais entre os objetos `int` e `float`. Em particular, os objetos `int` representam inteiros com exatidão, sem nenhuma aproximação e sem limite de tamanho. Já os objetos `float` conseguem representar uma ampla faixa de números fracionários, mas nem todos os números podem ser representados com exatidão, e existem valores mínimo e máximo. Por isso, valores `float` devem ser tratados como aproximações dos valores reais. Essas aproximações têm apenas uma quantidade finita de precisão. Combinar valores `float` pode levar a erros de aproximação: sem a aproximação, as duas expressões a seguir seriam avaliadas como `7`.

```python
>>> 7 / 3 * 3
7.0

>>> 1 / 3 * 7 * 3
6.999999999999999
```

Embora os valores combinados acima sejam `int`, dividir um `int` por outro produz um valor `float`, que é uma aproximação finita e truncada da razão real entre os dois inteiros.

```python
>>> type(1/3)
<class 'float'>
>>> 1/3
0.3333333333333333
```

Os problemas dessa aproximação aparecem quando fazemos testes de igualdade.

```python
>>> 1/3 == 0.333333333333333312345  # Cuidado com a aproximação de float
True
```

Essas diferenças sutis entre as classes `int` e `float` têm consequências amplas para a escrita de programas, e por isso são detalhes que quem programa precisa memorizar. Felizmente, existem apenas alguns poucos tipos de dado nativos, o que limita a quantidade de memorização necessária para se tornar proficiente em uma linguagem de programação. Além disso, esses mesmos detalhes são consistentes em muitas linguagens, e são impostos por diretrizes da comunidade como o [padrão IEEE 754 de ponto flutuante](https://en.wikipedia.org/wiki/IEEE_floating_point).

### Tipos Não Numéricos {#non-numeric-types}

Valores podem representar muitos outros tipos de dado, como sons, imagens, localizações, endereços web, conexões de rede e mais. Alguns são representados por tipos de dado nativos, como a classe `bool`, para os valores `True` e `False`, e a classe `str`, para valores de texto como `'Hello, World!'`. O tipo de muitos outros valores precisa ser definido por quem programa, usando os meios de combinação (*means of combination*) e de abstração (*means of abstraction*) que desenvolveremos neste capítulo.

Este capítulo apresenta muitos dos tipos de dado nativos do Python, além de novos tipos que nós mesmos criaremos. Para quem quiser mais detalhes, um capítulo sobre [tipos de dado nativos](https://diveintopython3.net/native-datatypes.html) no livro online *Dive Into Python 3* oferece uma visão pragmática de todos os tipos de dado nativos do Python e de como manipulá-los, com vários exemplos de uso e dicas práticas.

## Trabalhando com Tipos {#working-with-types}

As linguagens de programação variam no tratamento que dão aos tipos de dado. O Python é organizado em torno de tipos, mas não exige que eles sejam escritos explicitamente no código. Valores de tipos parecidos podem, em muitos casos, ser usados de forma intercambiável pelas mesmas funções (como os valores `int` e `float`). No entanto, há casos em que é útil examinar o tipo de um valor, anotá-lo ou usá-lo como condição.

### Inspeção de Tipo {#type-inspection}

A função embutida `isinstance` recebe um valor e uma classe. Ela retorna verdadeiro se o valor for uma instância da classe. Por exemplo, `show` arredonda valores `float` antes de exibi-los, mas exibe todos os outros valores como são.

```python
>>> def show(n):
        if isinstance(n, float):
            print(round(n, 2))
        else:
            print(n)
>>> show(100 / 3)
33.33
>>> show(100 > 5)
True
```

### Coerção de Tipo {#type-coercion}

O processo de converter um valor de um tipo em um valor equivalente de outro tipo se chama *coerção de tipo* (*type coercion*). Um valor de um tipo nativo pode, em certas circunstâncias, ser convertido em outro. Todos os valores podem ser convertidos em `str`. Uma *string* que contém apenas um número pode ser convertida em `int` (se não houver parte decimal) ou em `float`. Para fazer a conversão, chame o tipo sobre o valor.

```python
>>> str(12)
'12'
>>> float('34.56')
34.56
>>> int(78.0)
78
>>> int('9')
9
```

### Dicas de Tipo {#type-hints}

A maioria das funções é projetada para ser chamada com valores de um tipo específico. Uma função pode ser anotada com os tipos pretendidos de seus parâmetros formais (*formal parameters*, os nomes de seus argumentos), assim como do seu valor de retorno, depois do símbolo `->`. Em Python, essas anotações se chamam *dicas de tipo* (*type hints*). No exemplo abaixo, o parâmetro formal `x` e o valor de retorno são anotados como valores `int`.

```python
>>> def square(x: int) -> int:
        return x * x
>>> square(5)
25
```

As dicas de tipo não restringem o que a função pode receber e retornar. Elas são uma documentação do uso pretendido da função. Esta função `square` poderia receber e retornar valores `float`, apesar das dicas de tipo, e retornaria com sucesso.

```python
>>> square(1.4142)
1.9999616399999998
```

A função `square` também poderia ser chamada com argumentos `str`, como `square('three')`, o que causaria um `TypeError`, mas não por causa das dicas de tipo. A chamada a `square` seria permitida, e o erro ocorreria depois, quando o interpretador (*interpreter*) do Python tentasse avaliar `x * x` com `x` vinculado a um valor `str`.

**Tipos união.** Uma função que pode receber um `str` ou um `float` pode ser anotada com o tipo união (*union type*) `str | float`. Esta função `double` dobra um número, convertendo um argumento `str` em `float` e depois de volta.

```python
>>> def double(x: str | float) -> str | float:
        if isinstance(x, str):
            return str(2 * float(x))
        else:
            return 2 * x
>>> double('3')
'6.0'
>>> double(3.5)
7.0
```

**Apelidos de tipo.** Uma forma de dar um nome a um tipo é usar uma instrução `type`. Por convenção, tipos definidos pelo usuário começam com letra maiúscula. Depois que um novo nome de tipo é introduzido, ele pode ser usado em dicas de tipo.

```python
type Quantity = str | float

def double(x: Quantity) -> Quantity:
    if isinstance(x, str):
        return str(2 * float(x))
    else:
        return 2 * x
```

**Variáveis de tipo.** Uma variável de tipo (*type variable*) serve para descrever uma função que recebe e retorna tipos relacionados. Um nome, geralmente `T`, indica que o mesmo tipo aparece em dois ou mais parâmetros formais ou valores de retorno. Por exemplo, a função `identity` recebe um argumento de qualquer tipo e o retorna.

```python
def identity[T](x: T) -> T:
    return x
```

Além disso, uma variável de tipo pode ser restringida a pertencer a uma coleção de outros tipos. Esta dica para a função `square` indica que ela pode receber um valor `int` ou `float`, e que o seu valor de retorno tem o mesmo tipo que o argumento.

```python
def square[T: (int, float)](x: T) -> T:
    return x * x
```

Essa sintaxe para variáveis de tipo e apelidos de tipo foi introduzida há pouco tempo, no Python 3.12, lançado em 2023. Se você testar estes exemplos e vir um `SyntaxError`, atualize para uma versão mais recente do Python.

**Verificadores de tipos.** As dicas de tipo podem ser *verificadas quanto aos tipos* (*type checked*). Esse processo inspeciona o código de um arquivo Python, sem executá-lo, para determinar se os nomes anotados com um tipo serão vinculados a valores compatíveis. Da mesma forma, ele verifica se todos os valores de retorno de uma função serão compatíveis com o tipo de retorno anotado para ela. O editor Visual Studio Code, com a extensão Microsoft Python instalada, consegue detectar incompatibilidades de tipo enquanto você edita um arquivo-fonte Python, mas essa verificação vem desligada por padrão. Para ligá-la, selecione *Settings* no menu *Code* (Mac) ou *Preferences* no menu *File* (Windows) e mude a configuração chamada *Python › Analysis: Type Checking Mode* de `off` para `standard`. Procure por “type checking mode” para encontrar a configuração. Depois disso, as incompatibilidades de tipo aparecerão sublinhadas como erros. A verificação de tipos em Python não se limita ao VS Code e pode ser configurada em muitos editores.

As dicas de tipo são opcionais e, em alguns casos, podem tornar os programas mais difíceis de ler. Os verificadores de tipos muitas vezes conseguem inferir os tipos dos parâmetros formais e dos valores de retorno mesmo sem dicas de tipo. As dicas de tipo estão se tornando cada vez mais comuns em programas Python grandes, mas lembre-se de que anotar uma função com tipos não muda o seu comportamento.
