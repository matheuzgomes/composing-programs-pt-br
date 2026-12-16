---
title: "2.4 Dados Mutáveis"
upstream_sha256: "258770609689fc5fb80fd95bddfba86148109c2b28e4212e6f80a4825a9f7300"
---

# 2.4 Dados Mutáveis

Vimos como a abstração é essencial para lidarmos com a complexidade de sistemas grandes. Programar bem também exige princípios de organização que nos orientem na hora de formular o projeto geral de um programa. Em particular, precisamos de estratégias que ajudem a estruturar sistemas grandes de forma modular, ou seja, de modo que eles se dividam naturalmente em partes coerentes, que podem ser desenvolvidas e mantidas separadamente.

Uma técnica poderosa para criar programas modulares é incorporar dados que podem mudar de estado ao longo do tempo. Assim, um único objeto de dados pode representar algo que evolui independentemente do resto do programa. O comportamento de um objeto que muda pode ser influenciado pelo seu histórico, como acontece com uma entidade do mundo real. Acrescentar estado aos dados é um ingrediente central de um paradigma chamado programação orientada a objetos (*object-oriented programming*).

## Contêineres Mutáveis {#mutable-containers}

Instâncias de valores embutidos primitivos, como os números, são *imutáveis* (*immutable*). Os valores em si não podem mudar durante a execução do programa. Já as listas e os dicionários são *mutáveis* (*mutable*).

Objetos mutáveis podem representar valores que mudam com o tempo. Uma pessoa continua sendo a mesma de um dia para o outro, ainda que tenha envelhecido, cortado o cabelo ou mudado de alguma outra forma. De modo parecido, um objeto pode ter propriedades que mudam por causa de operações de *mutação* (*mutation*). Por exemplo, é possível mudar o conteúdo de uma lista. A maioria das mudanças é feita chamando métodos em objetos lista.

Podemos apresentar várias operações de modificação de listas por meio de um exemplo que ilustra a história das cartas de baralho (drasticamente simplificada). Os comentários nos exemplos descrevem o efeito de cada chamada de método.

As cartas de baralho foram inventadas na China, talvez por volta do século IX. Um baralho antigo tinha três naipes, que correspondiam a denominações de dinheiro.

```python
>>> chinese = ['coin', 'string', 'myriad']  # Um literal de lista
>>> suits = chinese                         # Dois nomes se referem à mesma lista
```

Quando as cartas migraram para a Europa (talvez pelo Egito), apenas o naipe de moedas permaneceu nos baralhos espanhóis (*oro*).

```python
>>> suits.pop()             # Remove e retorna o último item
'myriad'
>>> suits.remove('string')  # Remove o primeiro item igual ao argumento
```

Mais três naipes foram acrescentados (eles evoluíram em nome e desenho ao longo do tempo),

```python
>>> suits.append('cup')              # Adiciona um item ao final
>>> suits.extend(['sword', 'club'])  # Adiciona todos os itens de uma sequência ao final
```

e os italianos chamaram as espadas de *spades*.

```python
>>> suits[2] = 'spade'  # Substitui um item
```

o que deu os naipes de um baralho italiano tradicional.

```python
>>> suits
['coin', 'cup', 'spade', 'club']
```

A variante francesa usada hoje nos EUA muda os dois primeiros naipes:

```python
>>> suits[0:2] = ['heart', 'diamond']  # Substitui uma fatia
>>> suits
['heart', 'diamond', 'spade', 'club']
```

Também existem métodos para inserir, ordenar e inverter listas. Todas essas operações de mutação mudam o valor da lista; nenhuma delas cria novos objetos lista.

**Compartilhamento e Identidade.** Como estivemos mudando uma única lista em vez de criar listas novas, o objeto vinculado ao nome `chinese` também mudou, pois é o mesmo objeto lista que estava vinculado a `suits`!

```python
>>> chinese  # Este nome e "suits" se referem à mesma lista, que muda
['heart', 'diamond', 'spade', 'club']
```

Esse comportamento é novo. Até aqui, se um nome não aparecia em uma instrução, o valor dele não era afetado por ela. Com dados mutáveis, os métodos chamados a partir de um nome podem afetar outro nome ao mesmo tempo.

O diagrama de ambiente (*environment diagram*) deste exemplo mostra como o valor vinculado a `chinese` é alterado por instruções que envolvem apenas `suits`. Percorra cada linha do exemplo a seguir, passo a passo, para observar essas mudanças.

<EnvDiagram src="/diagrams/dfc9fdb41d99aa8dd93b484c0908ebd0.html" />

Listas podem ser copiadas com a função construtora `list`. Mudanças em uma lista não afetam outra, a menos que elas compartilhem estrutura.

```python
>>> nest = list(suits)  # Vincula "nest" a uma segunda lista com os mesmos itens
>>> nest[0] = suits     # Cria uma lista aninhada
```

De acordo com esse ambiente, mudar a lista referenciada por `suits` afetará a lista aninhada que é o primeiro item de `nest`, mas não os demais itens.

```python
>>> suits.insert(2, 'Joker')  # Insere um item no índice 2, deslocando os demais
>>> nest
[['heart', 'diamond', 'Joker', 'spade', 'club'], 'diamond', 'spade', 'club']
```

Da mesma forma, desfazer essa mudança no primeiro item de `nest` também mudará `suits`.

```python
>>> nest[0].pop(2)
'Joker'
>>> suits
['heart', 'diamond', 'spade', 'club']
```

Percorrer este exemplo linha por linha mostrará a representação de uma lista aninhada.

<EnvDiagram src="/diagrams/ebb3622ef7bb70d3513b15f8c13c14f0.html" />

Duas listas podem ter o mesmo conteúdo e, ainda assim, ser listas diferentes. Por isso, precisamos de um meio de testar se dois objetos são o mesmo. O Python tem dois operadores de comparação, `is` e `is not`, que testam se duas expressões de fato são avaliadas como o mesmo objeto. Dois objetos são idênticos se são iguais no seu valor atual e qualquer mudança em um deles sempre se refletirá no outro. A identidade (*identity*) é uma condição mais forte que a igualdade.

```python
>>> suits is nest[0]
True
>>> suits is ['heart', 'diamond', 'spade', 'club']
False
>>> suits == ['heart', 'diamond', 'spade', 'club']
True
```

As duas últimas comparações ilustram a diferença entre `is` e `==`. O primeiro verifica a identidade, enquanto o segundo verifica a igualdade de conteúdo.

**Compreensões de lista.** Uma compreensão de lista (*list comprehension*) sempre cria uma lista nova. Por exemplo, o módulo `unicodedata` registra os nomes oficiais de todos os caracteres do alfabeto Unicode. Podemos buscar os caracteres que correspondem a esses nomes, inclusive os dos naipes das cartas.

```python
>>> from unicodedata import lookup
>>> [lookup('WHITE ' + s.upper() + ' SUIT') for s in suits]
['♡', '♢', '♤', '♧']
```

A lista resultante não compartilha nenhum de seus conteúdos com `suits`, e avaliar a compreensão de lista não modifica a lista `suits`.

Você pode ler mais sobre o padrão Unicode para representação de texto na [seção sobre Unicode](https://diveintopython3.net/strings.html#one-ring-to-rule-them-all) do *Dive into Python 3*.

**Tuplas.** Tuplas (*tuples*) são sequências imutáveis. É possível criar uma tupla nova a partir de uma existente, mas não se pode alterar o comprimento de uma tupla existente nem a identidade dos itens que ela contém.

Embora não seja possível mudar quais itens estão em uma tupla, é possível mudar o valor de um item mutável contido nela.

<EnvDiagram src="/diagrams/50055d9c5b6ac710ef5561a045e2c231.html" />

As tuplas são usadas de forma implícita na atribuição múltipla. Uma atribuição de dois valores a dois nomes cria uma tupla de dois itens e depois a desempacota.

**Dicionários.** Os dicionários são mutáveis. Tanto adicionar novos pares chave-valor quanto mudar o valor existente de uma chave podem ser feitos com instruções de atribuição.

```python
>>> numerals = {'I': 'one', 'V': 5, 'X': 10}
>>> numerals['I'] = 1
>>> numerals['L'] = 50
>>> numerals
{'I': 1, 'V': 5, 'X': 10, 'L': 50}
>>> numerals.pop('X')
10
>>> numerals
{'I': 1, 'V': 5, 'L': 50}
```

Observe que `'I'` manteve a sua posição na saída acima, mesmo com a mudança de valor, enquanto a nova chave `'L'` foi adicionada ao final. Os dicionários preservam a ordem de inserção: ao exibir um dicionário, as chaves aparecem na ordem em que foram adicionadas pela primeira vez, e atribuir um novo valor a uma chave existente não muda a posição dela.

## Estado Local {#local-state}

Listas e dicionários têm *estado local* (*local state*): são valores que mudam e que têm um conteúdo específico em cada ponto da execução de um programa. A palavra “estado” sugere um processo em evolução, no qual esse estado pode mudar.

Funções também podem ter estado local, que fica armazenado no quadro pai (*parent frame*) delas. Por exemplo, vamos definir uma função que modela o processo de sacar dinheiro de uma conta bancária. Criaremos uma função chamada `withdraw`, que recebe como argumento um valor a ser sacado. Se houver dinheiro suficiente na conta para o saque, `withdraw` retornará o saldo restante depois da retirada. Caso contrário, `withdraw` retornará a mensagem `'Insufficient funds'`. Por exemplo, se começarmos com \$100 na conta, queremos obter a seguinte sequência de valores de retorno ao chamar withdraw:

```python
>>> withdraw(25)
75
>>> withdraw(25)
50
>>> withdraw(60)
'Insufficient funds'
>>> withdraw(15)
35
```

Acima, a expressão `withdraw(25)`, avaliada duas vezes, produz valores diferentes. Portanto, essa função definida pelo usuário é não pura. Chamar a função não só retorna um valor, mas também tem o efeito colateral de mudar a função de alguma maneira, de modo que a próxima chamada com o mesmo argumento retornará um resultado diferente. Esse efeito colateral decorre de `withdraw` mudar o conteúdo de uma lista vinculada a um nome fora do quadro atual.

Para que `withdraw` faça sentido, ela precisa ser criada com um saldo inicial na conta. A função `make_withdraw` é uma função de ordem superior que recebe um saldo inicial como argumento. A função `withdraw` é o seu valor de retorno.

```python
>>> withdraw = make_withdraw(100)
```

A implementação de `make_withdraw` abaixo usa uma lista mutável de um elemento, chamada `state`, para guardar o estado de `withdraw`. Quando chamamos `make_withdraw`, colocamos `initial_balance` na lista `state`. Em seguida, definimos e retornamos uma função local, `withdraw`, que atualiza e retorna o conteúdo de `state` quando é chamada.

```python
>>> def make_withdraw(initial_balance):
        """Retorna uma função withdraw cujo estado começa em initial_balance e diminui a cada chamada."""
        state = [initial_balance]
        def withdraw(amount):
            if amount > state[0]:
                return 'Insufficient funds'
            state[0] = state[0] - amount
            return state[0]
        return withdraw
```

Os diagramas de ambiente a seguir ilustram os efeitos de várias chamadas a uma função criada por `make_withdraw`.

<EnvDiagram src="/diagrams/26545e798d380213139ad1d6bc6f4657.html" />

A primeira instrução def tem o efeito de sempre: cria uma nova função definida pelo usuário e vincula o nome `make_withdraw` a essa função no quadro global. A chamada seguinte a `make_withdraw` cria e retorna uma função `withdraw` definida localmente, que é vinculada ao nome `wd` no quadro global. No quadro de `make_withdraw`, o nome `state` está vinculado a uma lista que contém o saldo inicial 20. É crucial notar que só haverá esse único vínculo para o nome `state` durante o resto deste exemplo.

Em seguida, avaliamos uma expressão que chama essa função, vinculada ao nome `wd`, com o valor 5. O corpo de `withdraw` é executado em um novo ambiente que estende o ambiente em que `withdraw` foi definida.

<EnvDiagram src="/diagrams/c2887bf09e9b428bfdf20e0ec925464b.html" />

Em vez de usar `initial_balance`, a função `withdraw` usa e atualiza `state[0]`. Uma instrução de atribuição com `state[0]` à esquerda do `=` não vincula o nome `state`. Em vez disso, ela procura `state` no ambiente atual, encontra esse nome no quadro de `make_withdraw` e muda o conteúdo da lista. Atualizar um item de uma lista é permitido mesmo que o nome da lista não apareça no quadro local, e sim em algum quadro não local ou global do ambiente atual.

Ao mudar o conteúdo de `state`, também mudamos a função `withdraw`. Na próxima vez que ela for chamada, `state[0]` será avaliado como 15, e não como 20. Por isso, quando chamamos `withdraw` pela segunda vez, vemos que o valor de retorno é 12, e não 17. A mudança em `state` feita pela primeira chamada afeta o resultado da segunda.

<EnvDiagram src="/diagrams/a5b075f4508eb1cc261b95ece25d7689.html" />

A segunda chamada a `withdraw` cria, sim, um segundo quadro local, como de costume. No entanto, os dois quadros de `withdraw` têm o mesmo pai. Ou seja, ambos estendem o ambiente de `make_withdraw`, que contém o vínculo de `state`. Por isso, eles compartilham o conteúdo dessa lista. Chamar `withdraw` tem o efeito colateral de alterar o ambiente que será estendido pelas chamadas futuras a `withdraw`. Usar um valor mutável no pai permite que `withdraw` mude o seu comportamento futuro.

**Particularidades do Python.** O Python tem uma restrição incomum quanto à busca de nomes: dentro do corpo de uma função, todas as ocorrências de um nome devem se referir ao mesmo quadro. Como consequência, o Python não pode buscar o valor de um nome em um quadro não local e depois vincular esse mesmo nome no quadro local, pois o mesmo nome seria acessado em dois quadros diferentes na mesma função. Essa restrição permite que o Python calcule de antemão qual quadro contém cada nome, antes de executar o corpo de uma função. Quando a restrição é violada, o resultado é uma mensagem de erro confusa. Para demonstrar, o exemplo `make_withdraw` é repetido abaixo sem a lista `state`.

<EnvDiagram src="/diagrams/9814ed38392efbef77067c70265b8536.html" />

Esse `UnboundLocalError` aparece porque `balance` é atribuído localmente na linha 6, e por isso o Python presume que todas as referências a `balance` também devem aparecer no quadro local. O erro ocorre *antes* de a linha 6 ser executada, o que indica que o Python considerou a linha 6 de alguma forma antes de executar a linha 4. Guardar o saldo em uma lista `state` evita esse erro, porque `withdraw` nunca muda a qual objeto `state` se refere; ela só muda o conteúdo desse objeto.

## Os Benefícios da Mutação {#the-benefits-of-mutation}

Escrever uma função que atualiza o próprio estado é um primeiro passo para enxergar um programa complexo como uma coleção de *objetos* independentes e autônomos, que interagem entre si, mas cada um administra o seu estado interno.

A mutação de listas nos deu a capacidade de manter um estado que é local a uma função, mas evolui ao longo de chamadas sucessivas a ela. O `state` associado a uma função withdraw específica é compartilhado por todas as chamadas a essa função. No entanto, o estado associado a uma determinada função `withdraw` é inacessível para o resto do programa. Somente `wd` está associado ao quadro de `make_withdraw` em que foi definida. Se `make_withdraw` for chamada de novo, ela criará um quadro separado, com um vínculo separado para `state`.

Podemos estender o nosso exemplo para ilustrar esse ponto. Uma segunda chamada a `make_withdraw` retorna uma segunda função `withdraw`, que tem um pai diferente. Vinculamos essa segunda função ao nome `wd2` no quadro global.

<EnvDiagram src="/diagrams/793ef9fdfe0a93df4c8ddd8067d0af7e.html" />

Agora vemos que há, de fato, dois vínculos para o nome `state` em dois quadros diferentes, e que cada função `withdraw` tem um pai diferente. O nome `wd` está vinculado a uma função cuja lista `state` contém 20, enquanto `wd2` está vinculado a outra função, cuja lista `state` contém 7.

Chamar `wd2` muda o conteúdo da lista `state` no quadro pai dela, mas não afeta a função vinculada ao nome `wd`. Por isso, chamar `wd` usa uma lista `state` que ainda contém 20.

<EnvDiagram src="/diagrams/2a2ac011e49f813b1d47017ea41efd1f.html" />

Assim, cada instância de `withdraw` mantém o seu próprio estado, e esse estado é inacessível a qualquer outra função do programa. Olhando a situação de um nível mais alto, criamos a abstração de uma conta bancária que administra os seus próprios detalhes internos, mas se comporta como as contas do mundo real: ela muda ao longo do tempo de acordo com o seu próprio histórico de pedidos de saque.

## O Custo da Mutação {#the-cost-of-mutation}

O nosso modelo de ambiente para a computação se estende de forma limpa para explicar os efeitos da mutação. No entanto, a mutação introduz nuances importantes no modo como pensamos sobre nomes e valores.

Antes, os nossos valores não mudavam; só mudavam os nomes e os vínculos. Quando dois nomes `a` e `b` estavam vinculados ao valor 4, não importava se eles estavam vinculados ao mesmo 4 ou a 4 diferentes. Até onde conseguíamos perceber, havia apenas um objeto 4, que nunca mudava.

Funções com estado, porém, não se comportam assim. Quando dois nomes `wd` e `wd2` estão vinculados a uma função `withdraw`, importa, *sim*, se eles estão vinculados à mesma função ou a instâncias diferentes dela. Considere o exemplo a seguir, que contrasta com o que acabamos de analisar. Neste caso, chamar a função nomeada por `wd2` mudou, sim, o estado da função nomeada por `wd`, porque os dois nomes se referem à mesma função.

<EnvDiagram src="/diagrams/13b90f70e3ac2fcb18377a86aee8c14d.html" />

No mundo real, não é incomum que dois nomes se refiram ao mesmo valor, e o mesmo vale para os nossos programas. Mas, como os valores mudam com o tempo, precisamos ter muito cuidado para entender o efeito de uma mudança sobre os outros nomes que possam se referir a esses valores.

**Ser o mesmo e mudar.** Essas sutilezas surgem porque, ao introduzir funções não puras que mudam valores referenciados a partir dos seus quadros pai, mudamos a natureza das expressões. Uma expressão que contém apenas chamadas de funções puras é *referencialmente transparente* (*referentially transparent*): o seu valor não muda se substituirmos uma de suas subexpressões pelo valor dessa subexpressão.

As operações de mutação violam as condições da transparência referencial porque fazem mais do que retornar um valor: elas mudam o ambiente. Ao introduzir a mutação, nos deparamos com uma questão epistemológica espinhosa: o que significa dois valores serem o mesmo. No nosso modelo de ambiente para a computação, duas funções definidas separadamente não são a mesma, porque mudanças em uma delas podem não se refletir na outra.

Em geral, desde que nunca modifiquemos os objetos de dados, podemos considerar um objeto de dados composto como precisamente a totalidade das suas partes. Por exemplo, uma posição geográfica é determinada pela sua latitude e pela sua longitude. Mas essa visão deixa de valer quando há mudança, situação em que um objeto de dados composto tem uma “identidade” que é algo diferente das partes de que ele é composto. Uma conta bancária continua sendo “a mesma” conta bancária mesmo que mudemos o saldo ao fazer um saque; ao contrário, podemos ter duas contas bancárias que por acaso têm o mesmo saldo, mas são objetos diferentes.

Apesar das complicações que introduz, a mutação é uma ferramenta poderosa para criar programas modulares. Partes diferentes de um programa, que correspondem a quadros de ambiente diferentes, podem evoluir separadamente ao longo da execução.
