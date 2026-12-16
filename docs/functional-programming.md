---
title: "3.2 Programação Funcional"
upstream_sha256: "c5f051081d90f955015f011c9c99dc03aafe7a90d83ab5f8cb0ca30988fe64c4"
---

# 3.2 Programação Funcional

O software que roda em qualquer computador moderno é escrito em diversas linguagens de programação. Há linguagens de máquina (*machine languages*), executadas diretamente pelo hardware de um computador específico. Elas tratam a representação de dados e de controle em termos de bits individuais de armazenamento e de instruções primitivas da máquina. As linguagens de alto nível (*high-level languages*), que precisam ser traduzidas para linguagens de máquina ou executadas por elas, escondem a preocupação de representar dados como coleções de bits e programas como sequências de instruções primitivas. Essas linguagens têm meios de combinação e de abstração, como a definição de funções, adequados à tarefa de desenvolver software complexo.

Nesta seção, apresentamos uma linguagem de programação *funcional* de alto nível chamada [Gleam](https://gleam.run). Ela usa um modelo de computação muito parecido com o do Python, em termos de funções, nomes e ambientes, mas com apenas um pequeno conjunto de recursos da linguagem.

O Gleam é uma linguagem relativamente nova, que chegou à versão v1.0.0 em 2024 e combina características de linguagens mais estabelecidas, em especial o sistema de inferência de tipos da [ML](https://en.wikipedia.org/wiki/ML_(programming_language)) (*Meta Language*) e muitas das convenções sintáticas da [C](https://en.wikipedia.org/wiki/C_(programming_language)). Talvez a sua característica mais importante para os fins deste texto seja a simplicidade. A linguagem consiste basicamente em definições de funções, definições de dados, expressões condicionais e pouco mais. Por isso, é uma linguagem que se aprende rápido.

Para testar os exemplos enquanto lê, use o [Gleam Playground](https://playground.gleam.run/).

## Funções {#functions}

Esta seção dá uma visão geral das funções em Gleam. Para uma descrição mais completa, leia cada seção deste apêndice sobre [funções e controle em Gleam](/gleam-functions-and-control). Este apêndice é um subconjunto do [tour completo da linguagem Gleam](https://tour.gleam.run), que também cobre recursos da linguagem que não aparecem neste texto.

Cada definição de função em Gleam fica em um arquivo de [módulo](/gleam-functions-and-control#modules) `.gleam`, como este [`examples.gleam`](https://composingprograms.com/3ed/examples/functional-programming/examples.gleam), que contém todos os exemplos desta seção. As [funções](/gleam-functions-and-control#functions) são introduzidas com `fn` e podem ser marcadas com `pub` para indicar que são *públicas*, ou seja, que podem ser importadas por outros módulos. Os comentários em Gleam começam com `//`, e as *docstrings* das funções começam com `///`.

```gleam
/// Triplica um inteiro
pub fn triple(x: Int) -> Int {
  3 * x
}
```

Como nas dicas de tipo (*type hints*) do Python, cada parâmetro formal e o valor de retorno podem ser [anotados com um tipo](/gleam-functions-and-control#type-annotations). Os tipos específicos sempre começam com letra maiúscula, e `Int` é o [tipo inteiro](/gleam-functions-and-control#ints) embutido do Gleam.

Ao contrário do Python, não existe uma palavra-chave `return` nem uma instrução equivalente. Em vez disso, o corpo de uma função termina com uma expressão que determina o valor de retorno.

Também ao contrário do Python, esta função `triple` só pode ser chamada com um valor `Int` e deve retornar um `Int`. Um programa em Gleam não executa sem antes confirmar que todas as [anotações de tipo, implícitas e explícitas, são respeitadas](/gleam-functions-and-control#type-checking).

**Let.** Um [`let`](/gleam-functions-and-control#assignments) vincula (*bind*) um nome ao valor de uma expressão, como a instrução de atribuição do Python.

```gleam
/// Soma os quadrados de x e y.
pub fn sum_squares(x: Int, y: Int) -> Int {
  let x2 = x * x
  let y2 = y * y
  x2 + y2
}
```

**Blocos.** O Gleam usa chaves para criar [*blocos*](/gleam-functions-and-control#blocks) de código, que terminam em uma expressão que fornece o valor do bloco.

```gleam
/// Calcula a*x*x + b*x + c
pub fn quadratic(x: Int, a: Int, b: Int, c: Int) -> Int {
  let ax2 = {
    let x2 = x * x
    a * x2
  }

  // ax2 está no escopo aqui, mas x2 não
  ax2 + b * x + c
}
```

Os blocos são usados no lugar de parênteses para expressar a ordem das operações em uma expressão aritmética complexa. Assim, os parênteses ficam reservados para outros usos, como definir e chamar funções.

```gleam
/// O dobro de x + 1
pub fn add_one_and_double(x: Int) -> Int {
  { x + 1 } * 2
}
```

Um nome atribuído dentro de um bloco com `let` não pode ser acessado fora desse bloco.

### Strings e Saída {#strings-and-output}

Os literais de [*string*](/sequences#strings) do Gleam são textos entre aspas duplas. Duas *strings* podem ser concatenadas com o operador `<>`, e o módulo [`gleam/string`](https://hexdocs.pm/gleam_stdlib/gleam/string.html) oferece diversas funções para manipular *strings*. Para imprimir *strings*, é preciso importar o módulo [`gleam/io`](https://hexdocs.pm/gleam_stdlib/gleam/io.html) e chamar [`io.println`](https://hexdocs.pm/gleam_stdlib/gleam/io.html#println), que exibe uma *string* em uma linha própria.

```gleam
import gleam/io
import gleam/string

pub fn print_thrice(s: String) {
  io.println(s)
  io.println(s)
  io.println(s)
}

/// cheer("bears") imprime
/// Go BEARS!
/// Go BEARS!
/// Go BEARS!
pub fn cheer(mascot: String) {
  print_thrice("Go " <> string.uppercase(mascot) <> "!")
}
```

Para imprimir um valor que não é uma *string*, converta-o em *string*. Por exemplo, depois de `import gleam/int`, a expressão `io.println(int.to_string(12))` imprime 12 com o uso de [`int.to_string`](https://hexdocs.pm/gleam_stdlib/gleam/int.html#to_string). Todos esses módulos fazem parte da [biblioteca padrão](https://hexdocs.pm/gleam_stdlib/) (*standard library*) do Gleam.

Como alternativa, uma expressão `echo` exibe qualquer valor junto com o número da linha no programa e é avaliada como o valor que foi exibido. O uso pretendido de `echo` é exibir valores intermediários durante a depuração.

### Funções de Ordem Superior {#higher-order-functions}

Funções são valores e, portanto, têm tipos. O tipo de uma função em Gleam especifica quantos argumentos ela recebe, os tipos deles e o tipo do valor que ela retorna. Para descrever o tipo de uma função que é passada a outra função ou retornada por ela, podemos escrever um [tipo de função](/sequences#higher-order-functions), que também começa com `fn`, mas não tem nome. Por exemplo, `fn(Int, Int) -> Int` é o tipo de uma função que recebe dois inteiros e retorna um.

```gleam
/// Combina x, y e z chamando f com x e y e depois com z.
pub fn combine(x: Int, y: Int, z: Int, f: fn(Int, Int) -> Int) -> Int {
  f(f(x, y), z)
}
```

As [funções anônimas](/gleam-functions-and-control#anonymous-functions) também usam a palavra-chave `fn` e se comportam de modo semelhante às expressões `lambda` do Python. Por exemplo, `fn(x, y) { x + y }` define uma função que soma dois inteiros. A função `twelve` usa `combine` para somar 3, 4 e 5.

```gleam
/// 3 + 4 + 5
pub fn twelve() -> Int {
  combine(3, 4, 5, fn(x, y) { x + y })
}
```

O corpo de uma função anônima pode se referir a nomes do escopo que a contém. No entanto, ao contrário do Python, vincular o mesmo nome de novo com `let` depois que a função foi criada não afeta essa função.

```gleam
/// Chamar three() retorna 3, não 4.
pub fn three() -> Int {
  let x = 3
  let f = fn() { x }
  let x = 4
  f()
}
```

**Funções genéricas.** Um nome de tipo em minúsculas serve para expressar que o mesmo tipo aparece várias vezes na assinatura de uma função, mas pode ser qualquer tipo, o que torna a função [genérica](/gleam-functions-and-control#generic-functions). Por exemplo, esta função `twice` pode receber qualquer função que receba e retorne o mesmo tipo. O nome `t` se refere a esse tipo cada vez que aparece. A função retorna um valor desse mesmo tipo. Ela pode ser usada com funções que recebem e retornam inteiros ou *strings*.

```gleam
/// Aplica a função f duas vezes a x.
fn twice(f: fn(t) -> t, x: t) -> t {
  f(f(x))
}

/// Exibe 12 e depois "Hello!!", cada um após o número da sua linha.
pub fn test_twice() {
  let add_one = fn(x) { x + 1 }
  let exclaim = fn(x) { x <> "!" }

  echo twice(add_one, 10)
  echo twice(exclaim, "Hello")
}
```

### Controle {#control}

Um meio de controle em uma linguagem de programação determina quais expressões são avaliadas e quando. Definir e chamar funções é a forma mais comum de controlar o fluxo de execução de um programa, e algum tipo de instrução ou expressão `if`, chamada de *condicional*, é o segundo meio de controle mais comum. O Gleam tem a [expressão `case`](/gleam-functions-and-control#case-expressions), que compara o valor de uma expressão de cabeçalho com padrões e é avaliada como o valor de uma entre várias alternativas: a do primeiro padrão que combina com o valor da expressão de cabeçalho.

O `case` mais simples tem um cabeçalho que é avaliado como [`True` ou `False`](/gleam-functions-and-control#bools).

```gleam
/// Divide n por d se d divide n exatamente; caso contrário, retorna n.
pub fn attempt_to_divide(n: Int, d: Int) -> Int {
  case n % d == 0 {
    True -> n / d
    False -> n
  }
}
```

O cabeçalho pode ser avaliado como qualquer tipo de valor, e os padrões podem combinar com valores específicos ou com [alternativas](/gleam-functions-and-control#alternative-patterns). O [padrão de descarte](/gleam-functions-and-control#discard-patterns) `_` combina com qualquer valor. Neste exemplo, `"Few"` é retornado para as entradas 2, 3 e 4.

```gleam
pub fn describe_positive(n: Int) -> String {
  case n {
    1 -> "One"
    2 | 3 | 4 -> "Few"
    _ -> "Many"
  }
}
```

Uma [guarda](/gleam-lists-and-data#guards) (*guard*) é um `if` depois de um padrão, que especifica uma condição para o padrão combinar. Se a condição da guarda não é satisfeita, a avaliação continua no padrão seguinte, em busca de uma combinação. Por exemplo, `"Negative"` é retornado apenas para entradas negativas, embora o padrão `_` combine com qualquer número.

```gleam
pub fn describe(n: Int) -> String {
  case n {
    _ if n < 0 -> "Negative"
    0 -> "None"
    1 -> "One"
    2 | 3 | 4 -> "Few"
    _ -> "Many"
  }
}
```

Duas ou mais expressões, separadas por vírgulas, podem aparecer no cabeçalho de uma expressão `case`. Elas são chamadas de [múltiplos sujeitos](/gleam-functions-and-control#multiple-subjects). Cada padrão então tem uma parte, separada por vírgulas, para cada sujeito, e cada parte é comparada com o valor do sujeito correspondente.

```gleam
/// Retorna True se a ou b é True, mas não ambos; caso contrário, retorna False.
pub fn exclusive_or(a: Bool, b: Bool) -> Bool {
  case a, b {
    True, False -> True
    False, True -> True
    _, _ -> False
  }
}
```

Os valores booleanos `a` e `b` podem ser combinados com `a && b`, que é `True` se ambos forem `True`, ou com `a || b`, que é `True` se pelo menos um deles for `True`. Se `a` é `True`, então `!a` é `False`, e vice-versa. O módulo [`gleam/bool`](https://hexdocs.pm/gleam_stdlib/gleam/bool.html) oferece outras funções sobre booleanos.

### Iteração {#iteration}

O Gleam não tem `for` nem `while`, e por isso a iteração precisa ser expressa com [recursão](/gleam-functions-and-control#recursion). Por exemplo, aqui está uma função que calcula o fatorial de `n`, para `n` não negativo.

```gleam
/// n * (n-1) * (n-2) * ... * 1
pub fn factorial(n: Int) -> Int {
  case n {
    _ if n <= 0 -> 1
    _ -> n * factorial(n - 1)
  }
}
```

Quando uma função é implementada com uma função auxiliar recursiva, a função auxiliar é definida no nível superior, e não dentro do corpo de outra função. Se uma função auxiliar serve principalmente como parte da implementação de outra função, e não para fins gerais, ela não é marcada com `pub`.

```gleam
/// Retorna o número de sequências não decrescentes de inteiros positivos cuja soma é n.
/// Por exemplo, count_all_partitions(5) conta 5, 1+4, 2+3, 1+1+3, 1+2+2, 1+1+1+2 e 1+1+1+1+1.
pub fn count_all_partitions(n: Int) -> Int {
  count_partitions(n, n)
}

/// Conta as maneiras de somar n usando partes de até m, para implementar count_all_partitions.
fn count_partitions(n: Int, m: Int) -> Int {
  case n {
    0 -> 1
    _ if n < 0 || m == 0 -> 0
    _ -> count_partitions(n - m, m) + count_partitions(n, m - 1)
  }
}
```

## Dados {#data}

Como o Python, o Gleam tem tipos contêiner para sequências e dicionários e também permite [tipos definidos pelo usuário](/gleam-lists-and-data#custom-types). Ao contrário do Python, o Gleam não inclui nenhuma operação de mutação de valores para nenhum de seus tipos, e os tipos definidos pelo usuário também são imutáveis.

### Listas {#lists}

O [tipo `List`](/sequences#lists) embutido do Gleam é uma lista encadeada de itens que têm todos o mesmo tipo. Uma lista pode ser criada com um literal de lista: uma expressão que começa e termina com colchetes e contém expressões. Duas listas são iguais se têm o mesmo comprimento e todos os elementos correspondentes são iguais.

```gleam
let s = [1, 2, 2 + 1]
assert s == [1, 2, 3]
```

Um literal de lista pode conter uma expressão para o restante da lista, depois de `..` e logo antes do colchete de fechamento. Só pode haver um `..` em um literal de lista, mas a expressão depois de `..` pode ser outro literal de lista ou qualquer outra expressão que seja avaliada como uma lista.

```gleam
let t = [4, 5, ..s]
let u = [3 + 3, ..[7, ..t]]
assert u == [6, 7, 4, 5, 1, 2, 3]
```

Os itens de uma lista não podem ser acessados sem antes verificar que eles existem, em geral com uma expressão `case`. Os padrões da expressão `case` devem, juntos, descrever todas as listas possíveis. Como consequência, todo programa que tenta acessar um item em um índice específico também precisa descrever o que fazer caso a lista não tenha elementos suficientes para ter um item nesse índice.

Os [padrões de lista](/gleam-lists-and-data#list-patterns) usam a mesma sintaxe dos literais de lista, mas têm a finalidade oposta: um literal de lista cria uma lista a partir de itens e (opcionalmente) do restante da lista, enquanto um padrão de lista dá nomes aos itens e (opcionalmente) ao restante de listas que já existem. No exemplo `last_two` abaixo, `[a, b]` combina com qualquer lista de exatamente dois itens e dá o nome `a` ao primeiro item e `b` ao segundo. O padrão `[a]` combina com listas de exatamente um item e dá o nome `a` ao primeiro (e único) item. O padrão `[_, ..rest]` dá o nome `rest` ao restante da lista depois do primeiro item, que não recebe nome.

```gleam
/// Retorna a soma dos dois últimos itens de uma lista de inteiros.
/// Se algum desses itens não existir, usa default no lugar dele.
fn last_two(s: List(Int), default: Int) -> Int {
  case s {
    [a, b] -> a + b
    [a] -> a + default
    [] -> default + default
    [_, ..rest] -> last_two(rest, default)
  }
}
```

O nome do restante da lista depois de `..` pode ser omitido. O padrão `[a, b, ..]` na função `first_two` abaixo combina com qualquer lista de pelo menos dois itens.

```gleam
/// Retorna a soma dos dois primeiros itens de uma lista de inteiros.
/// Se algum desses itens não existir, usa default no lugar dele.
fn first_two(s: List(Int), default: Int) -> Int {
  case s {
    [a, b, ..] -> a + b
    [a] -> a + default
    [] -> default + default
  }
}
```

A biblioteca padrão do Gleam contém [muitas funções de lista](https://hexdocs.pm/gleam_stdlib/gleam/list.html), inclusive algumas que correspondem a funções embutidas do Python: [`map`](https://hexdocs.pm/gleam_stdlib/gleam/list.html#map), [`filter`](https://hexdocs.pm/gleam_stdlib/gleam/list.html#filter), [`all`](https://hexdocs.pm/gleam_stdlib/gleam/list.html#all), [`any`](https://hexdocs.pm/gleam_stdlib/gleam/list.html#any) e [`length`](https://hexdocs.pm/gleam_stdlib/gleam/list.html#length). As funções `map` e `filter` do Gleam recebem uma lista como primeiro argumento e uma função como segundo.

```gleam
import gleam/list

/// Retorna uma lista com o dobro de cada item ímpar de s.
fn double_each_odd(s: List(Int)) -> List(Int) {
  list.map(list.filter(s, fn(n) { n % 2 != 0 }), fn(n) { 2 * n })
}
```

**Operador *pipe*.** As funções da biblioteca padrão do Gleam costumam receber como primeiro argumento o tipo de dado ao qual estão associadas, de modo que as funções de lista recebem primeiro uma lista. O [operador *pipe*](/gleam-lists-and-data#pipelines) `|>` foi projetado para que uma sequência dessas operações possa ser escrita na ordem em que é aplicada. Uma expressão com *pipe* avalia a expressão à direita do *pipe* depois de inserir a expressão à esquerda dele como primeiro operando.[^pipe] A função [`drop`](https://hexdocs.pm/gleam_stdlib/gleam/list.html#drop) retorna uma lista que é a lista dada sem até o número dado de elementos do início.

```gleam
import gleam/list

/// Retorna uma lista com o triplo dos itens pares de s depois dos k primeiros.
fn triple_each_even_after(s: List(Int), k: Int) -> List(Int) {
  s
  |> list.drop(k)
  |> list.filter(fn(n) { n % 2 == 0 })
  |> list.map(fn(n) { 3 * n })
}
```

**Listas genéricas.** Usar uma [variável de tipo](/gleam-functions-and-control#generic-functions) (*type variable*) em minúsculas para o tipo dos itens de uma lista permite escrever funções que operam sobre qualquer tipo de lista. Por exemplo, a função `alternating` abaixo retorna se uma lista contém apenas dois valores alternados: `[x, y, x, y, x, y, x, ...]` para alguns valores `x` e `y`.

```gleam
fn alternating(s: List(a)) -> Bool {
  case s {
    [] -> True
    [x, _, z, ..] if x != z -> False
    [_, ..rest] -> alternating(rest)
  }
}
```

### Tuplas {#tuples}

Uma [tupla](/sequences#tuples) (*tuple*) combina um número fixo de itens, que podem ter tipos diferentes. Um literal de tupla é uma expressão que começa com `#(` e termina com `)` e contém expressões separadas por vírgulas. Os itens de uma tupla podem ser acessados por posição: `.0` para o primeiro item, `.1` para o segundo, e assim por diante.

```gleam
fn sum_squares(x: Int, y: Int) -> Int {
  let squares = #(x * x, y * y)
  squares.0 + squares.1
}
```

Uma instrução `let` pode dar novos nomes aos itens de uma tupla com um padrão de tupla, que tem a mesma sintaxe de um literal de tupla.

```gleam
fn sum_squares(x: Int, y: Int) -> Int {
  let squares = #(x * x, y * y)
  let #(x2, y2) = squares
  x2 + y2
}
```

Um padrão de `case` também pode dar nome a valores dentro de uma tupla. O tipo de uma tupla lista os tipos de seus itens, de modo que `#(Int, Int)` é o tipo de uma tupla com dois inteiros. No exemplo `show_fraction` abaixo, uma fração é representada como uma tupla com um numerador e um denominador.

```gleam
import gleam/int

/// Converte uma fração (numerador, denominador) em uma string.
fn show_fraction(f: #(Int, Int)) -> String {
  case f {
    #(_, 0) -> "undefined"
    #(n, 1) -> int.to_string(n)
    #(n, d) -> int.to_string(n) <> "/" <> int.to_string(d)
  }
}

pub fn show_example() {
  assert show_fraction(#(3, 4)) == "3/4"
  assert show_fraction(#(5, 1)) == "5"
  assert show_fraction(#(2, 0)) == "undefined"
}
```

### Resultados {#results}

O [tipo `Result`](/gleam-lists-and-data#results) embutido tem duas variantes (*variants*): `Ok` e `Error`. Ele representa o resultado de um processo que pode produzir um valor (a variante `Ok`) ou pode falhar em produzi-lo (a variante `Error`). As variantes `Ok` e `Error` têm, cada uma, um campo: o valor resultante ou um valor que representa o erro ocorrido. Se não há dados associados ao erro, o campo dele tem o tipo [`Nil`](/gleam-lists-and-data#nil).

Muitas funções da biblioteca padrão retornam um resultado. Por exemplo, a função [`list.first`](https://hexdocs.pm/gleam_stdlib/gleam/list.html#first) retorna o primeiro item de uma lista, mas, como a lista pode estar vazia, ela retorna um `Result`.

```gleam
pub fn first(list: List(a)) -> Result(a, Nil)
```

Uma expressão `case` pode usar casamento de padrões (*pattern matching*) nas duas variantes desse `Result`, determinando o que fazer quando há um primeiro elemento e quando não há.

```gleam
/// Retorna o valor em result, se houver um; caso contrário, retorna default.
fn value_or(result: Result(Int, Nil), default: Int) -> Int {
  case result {
    Ok(value) -> value
    Error(Nil) -> default
  }
}
```

A função `first_two` vista acima pode ser escrita com `value_or` para fornecer o valor padrão de cada um dos dois primeiros itens, que são o primeiro item de `s` e o primeiro item depois de descartar um item de `s`.

```gleam
fn first_two(s: List(Int), default: Int) -> Int {
  let a = s |> list.first |> value_or(default)
  let b = s |> list.drop(1) |> list.first |> value_or(default)
  a + b
}
```

A função [`result.unwrap`](https://hexdocs.pm/gleam_stdlib/gleam/result.html#unwrap) da biblioteca padrão se comporta exatamente como `value_or`, mas funciona para qualquer `Result`.

Retornar valores `Result` em toda função que pode não ter sucesso é a forma como o Gleam implementa uma abordagem geral de programação chamada tratamento de erros baseado em valores, que também é prática padrão em Go, Rust e muitas outras linguagens. Ela contrasta com o tratamento de erros baseado em exceções do Python, que permite operações que podem falhar, como `s[0]` (já que `s` pode estar vazia), e não exige tratamento de erros.

### Dicts {#dicts}

Um dicionário guarda pares chave-valor. O [tipo `Dict`](https://hexdocs.pm/gleam_stdlib/gleam/dict.html) do Gleam os guarda em uma ordem imprevisível, mas permite recuperar de modo eficiente o valor de uma chave.

Um dicionário vazio é criado por [`dict.new`](https://hexdocs.pm/gleam_stdlib/gleam/dict.html#new) e pode ser estendido com [`dict.insert`](https://hexdocs.pm/gleam_stdlib/gleam/dict.html#insert). Um dicionário não vazio é criado a partir de uma lista de tuplas chave-valor com [`dict.from_list`](https://hexdocs.pm/gleam_stdlib/gleam/dict.html#from_list). O valor de uma chave é recuperado com [`dict.get`](https://hexdocs.pm/gleam_stdlib/gleam/dict.html#get), que retorna um `Result`.

```gleam
pub fn from_list(list: List(#(k, v))) -> Dict(k, v)

pub fn get(from: Dict(k, v), get: k) -> Result(v, Nil)
```

A função `invert` abaixo constrói um dicionário que leva cada saída de `f` à sua entrada e depois retorna uma função que procura a entrada correspondente a uma saída. O resultado é um `Error` para uma saída que `f` nunca produziu a partir de `inputs`.

```gleam
import gleam/dict
import gleam/list

/// Retorna a inversa de f para as saídas de f em inputs:
/// invert(f, inputs)(f(x)) == Ok(x) para cada x em inputs.
pub fn invert(f: fn(a) -> b, inputs: List(a)) -> fn(b) -> Result(a, Nil) {
  let inverse = dict.from_list(list.map(inputs, fn(x) { #(f(x), x) }))
  fn(y) { dict.get(inverse, y) }
}

pub fn invert_example() {
  let sqrt = invert(fn(x) { x * x }, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
  assert sqrt(49) == Ok(7)
  assert sqrt(50) == Error(Nil)
}
```

### Tipos de Dado Algébricos {#algebraic-data-types}

Um *tipo produto* (*product type*) constrói um novo tipo combinando valores de outros tipos. Um tipo tupla como `#(Int, Int)` é um tipo produto: cada um de seus valores contém um inteiro e outro inteiro. Um *tipo soma* (*sum type*) constrói um novo tipo escolhendo entre alternativas. `Result` é um tipo soma: cada um de seus valores é um `Ok` ou um `Error`. Um *tipo de dado algébrico* (*algebraic data type*) é um tipo formado com esses dois métodos.

Um [tipo definido pelo usuário](/gleam-lists-and-data#custom-types) é criado por uma instrução `type` que lista uma ou mais variantes. Cada variante tem um nome que começa com letra maiúscula e (opcionalmente) campos, cada um com um tipo e, opcionalmente, um nome. Um *campo* (*field*) em Gleam é parecido com um *atributo de instância* (*instance attribute*) no Python. O nome de uma variante também é um construtor: uma função que recebe os campos como argumentos e retorna um valor do tipo. Cada valor de um tipo definido pelo usuário é chamado de [registro](/gleam-lists-and-data#records) (*record*).

Por exemplo, digamos que o usuário de um sistema precise ter um endereço de e-mail ou um número de telefone (ou ambos). O tipo `User` abaixo descreve um usuário com nome, endereço de e-mail e número de telefone. O [tipo `Option`](https://hexdocs.pm/gleam_stdlib/gleam/option.html) da biblioteca padrão é um tipo soma com duas variantes: `Some(value)`, quando há um valor, e `None`, quando não há.

```gleam
import gleam/option.{type Option}

pub type User {
  User(name: String, email: Option(String), phone: Option(Int))
}
```

No entanto, esse tipo não impõe a restrição de que um usuário tenha um endereço de e-mail ou um número de telefone (ou ambos). A expressão `User("Oski", None, None)` cria um usuário sem nenhum dos dois.

Usar tipos produto e tipos soma juntos faz com que um usuário sem e-mail nem telefone seja uma violação da verificação de tipos: um erro que é detectado antes de o programa executar. Abaixo, `Contact` é um tipo soma com três variantes, e cada variante é um produto de seus campos. Um `User` combina um nome e um `Contact`, e todo `Contact` inclui um endereço de e-mail, um número de telefone ou ambos.

```gleam
pub type Contact {
  EmailOnly(email: String)
  PhoneOnly(phone: Int)
  Both(email: String, phone: Int)
}

pub type User {
  User(name: String, contact: Contact)
}
```

Os campos de um tipo com apenas uma variante podem ser acessados com [expressões de ponto](/gleam-lists-and-data#record-accessors). Por exemplo, `user.contact` é o `Contact` de um `User` chamado `user`. Um padrão de `case` [dá nomes locais](/gleam-lists-and-data#record-pattern-matching) aos campos (semelhantes aos *atributos* do Python) de cada variante. Na função `contact` abaixo, o [padrão alternativo](/gleam-functions-and-control#alternative-patterns) `EmailOnly(e) | Both(e, _)` dá o nome `e` ao endereço de e-mail de um contato `EmailOnly` ou `Both`.

```gleam
import gleam/int

/// Retorna um link que pode ser usado para entrar em contato com um usuário.
pub fn contact(user: User) -> String {
  case user.contact {
    EmailOnly(e) | Both(e, _) -> "mailto:" <> e
    PhoneOnly(n) -> "tel:" <> int.to_string(n)
  }
}

pub fn contact_example() {
  let oski = User("Oski", EmailOnly("oski@berkeley.edu"))
  assert contact(oski) == "mailto:oski@berkeley.edu"
}
```

Os campos também podem ser acessados por expressões de ponto. Se o campo existe em todas as variantes, ele pode ser acessado em qualquer registro desse tipo. No entanto, se um campo existe apenas em algumas variantes (como `email: String` neste exemplo), a expressão de ponto precisa estar dentro de um `case` que combine com a variante que tem esse campo. O padrão `EmailOnly(..)` combina com qualquer valor `EmailOnly` sem nomear seus campos, e [`as c`](/gleam-lists-and-data#pattern-aliases) dá o nome `c` ao valor inteiro que foi combinado. Nos ramos `EmailOnly` e `Both`, `c.email` é um endereço de e-mail. No ramo `PhoneOnly`, `c.phone` é um número de telefone, mas `c.email` seria uma violação da verificação de tipos.

```gleam
pub fn contact(user: User) -> String {
  case user.contact {
    EmailOnly(..) as c -> "mailto:" <> c.email
    Both(..) as c -> "mailto:" <> c.email
    PhoneOnly(..) as c -> "tel:" <> int.to_string(c.phone)
  }
}
```

**Variáveis de tipo**. Um `type` pode usar uma palavra em minúsculas (em geral só uma letra) como variável de tipo, que representa qualquer tipo e indica que o mesmo tipo aparece em vários lugares. Por exemplo, uma árvore é um rótulo e uma lista de ramos, e uma folha é uma árvore com uma lista de ramos vazia. Todos os rótulos devem ter o mesmo tipo, mas esse tipo pode ser qualquer um. Essa definição é expressa por este tipo `Tree`:

```gleam
pub type Tree(a) {
  Tree(label: a, branches: List(Tree(a)))
}
```

Por conveniência, podemos introduzir uma função `leaf` que retorna um `Tree` sem ramos. De novo, usamos uma variável de tipo para indicar que o tipo do rótulo de entrada determina o tipo do rótulo da árvore resultante.

```gleam
pub fn leaf(label: a) -> Tree(a) {
  Tree(label, [])
}
```

Então um `Tree` com a estrutura abaixo pode ser construído como `Tree(1, [Tree(2, [leaf(3), leaf(4)]), Tree(5, [leaf(6)])])`.

![Diagrama da árvore Tree(1, [Tree(2, [Tree(3, []), Tree(4, [])]), Tree(5, [Tree(6, [])])])](/img/ca7bc152fc7c9276bdfd987bc75dda86.svg)

A função `sum_labels` retorna a soma dos rótulos de um `Tree` de inteiros.

```gleam
import gleam/int
import gleam/list

/// Retorna a soma dos rótulos de uma árvore de inteiros.
pub fn sum_labels(t: Tree(Int)) -> Int {
  t.label + int.sum(list.map(t.branches, sum_labels))
}
```

A função `remove_leaf` retorna um `Tree` sem a sua folha mais à esquerda, se ele tiver mais de um nó.

```gleam
/// Uma nova árvore sem a sua folha mais à esquerda; uma árvore que é uma folha não muda.
pub fn remove_leaf(tree: Tree(a)) -> Tree(a) {
  case tree {
    Tree(label, [Tree(_, []), ..rest]) -> Tree(label, rest)
    Tree(label, [first, ..rest]) -> Tree(label, [remove_leaf(first), ..rest])
    Tree(_, []) -> tree
  }
}
```

O padrão `[Tree(_, []), ..rest]` aninha um padrão de registro dentro de um padrão de lista: ele combina com uma lista cujo primeiro item é uma folha e dá o nome `rest` aos ramos que vêm depois dela. As cláusulas de um `case` são tentadas em ordem, de modo que a segunda cláusula só é alcançada quando o primeiro ramo não é uma folha, e então `remove_leaf` remove a folha mais à esquerda desse primeiro ramo. Uma árvore sem ramos não combina com nenhuma das duas primeiras cláusulas e é retornada sem alteração.

Aplicar `remove_leaf` à árvore acima remove a folha de rótulo 3 e resulta em `Tree(1, [Tree(2, [leaf(4)]), Tree(5, [leaf(6)])])`.

![Diagrama da árvore Tree(1, [Tree(2, [Tree(4, [])]), Tree(5, [Tree(6, [])])])](/img/20a6f14f7c8b7cf6fd99eb4efbaf98d5.svg)

[^pipe]: Para inserir o lado esquerdo em outro lugar que não o primeiro operando, use um sublinhado como [marcador de posição](https://tour.gleam.run/functions/function-captures/) dele no lado direito. Por exemplo, `2 |> int.subtract(10, _)` é avaliado como `int.subtract(10, 2)`, que é 8, enquanto `2 |> int.subtract(10)` é avaliado como `int.subtract(2, 10)`, que é -8.
