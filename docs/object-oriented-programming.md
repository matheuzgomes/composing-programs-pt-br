---
title: "2.5 Programação Orientada a Objetos"
upstream_sha256: "2539f1ed1944df294d2655bf8a98a349201b5215f0dcc5de30a50c48ca5571e8"
---

# 2.5 Programação Orientada a Objetos

A programação orientada a objetos (*object-oriented programming*, ou OOP) é um método de organização de programas que reúne várias das ideias apresentadas neste capítulo. Os objetos têm tipos que determinam o seu comportamento (Seção 2.1), os objetos podem conter outros objetos (Seção 2.2), as instruções `class` podem introduzir novos tipos que agrupam dados e comportamento (Seção 2.3) e os objetos têm estado local mutável (Seção 2.4). Faltam dois componentes finais da OOP: personalizar o comportamento dos objetos e compartilhar comportamento entre tipos relacionados. Juntas, essas ideias permitem organizar programas em torno da criação e da manipulação de objetos e tipos. O Python oferece uma sintaxe conveniente para promover o uso dessas técnicas, e boa parte dessa sintaxe é compartilhada com outras linguagens orientadas a objetos.

A sintaxe de objetos oferece mais do que conveniência. Ela viabiliza uma nova metáfora para projetar programas, na qual vários componentes independentes interagem dentro do computador. Os objetos reúnem estado local e comportamento de um jeito que fornece uma abstração sobre os detalhes de como o hardware do computador ou o interpretador da linguagem armazena e manipula dados. Os objetos se comunicam entre si, e resultados úteis são calculados como consequência dessa interação. Os objetos também podem compartilhar comportamento com outros objetos do mesmo tipo e herdar comportamento de tipos relacionados.

## Objetos e Classes {#objects-and-classes}

Uma classe (*class*) serve como modelo para todos os objetos cujo tipo é essa classe. Todo objeto é uma instância (*instance*) de alguma classe. Classes definidas pelo usuário podem personalizar muitos detalhes do comportamento de suas instâncias. O decorador `@dataclass` fornece um comportamento padrão razoável para os objetos de uma classe, mas agora vamos passar a definir cada aspecto de uma classe por conta própria. Uma definição de classe especifica os atributos e os métodos compartilhados pelos objetos dessa classe. Podemos começar a estudar os detalhes da definição de classes revisitando o exemplo da conta bancária.

Ao introduzir o estado local, vimos que contas bancárias são modeladas naturalmente como valores mutáveis que têm um `balance` (saldo). Um objeto de conta bancária deve ter um método `withdraw` (saque) que atualiza o saldo da conta e retorna o valor solicitado, se ele estiver disponível. Para completar a abstração, uma conta bancária deve ser capaz de retornar o seu `balance` atual, retornar o nome do titular da conta (`holder`) e receber um valor para depósito (`deposit`).

Uma classe `Account` nos permite criar várias instâncias de contas bancárias. O ato de criar uma nova instância de objeto se chama *instanciar* (*instantiating*) a classe. A sintaxe do Python para instanciar uma classe é idêntica à de chamar uma função. Neste caso, chamamos `Account` com o argumento `'Kirk'`, o nome do titular da conta.

```python
>>> a = Account('Kirk')
```

Um *atributo* (*attribute*) de um objeto é um par nome-valor associado ao objeto e acessível por meio da notação de ponto (*dot notation*). Os atributos específicos de um objeto em particular, em oposição aos de todos os objetos de uma classe, são chamados de *atributos de instância* (*instance attributes*). Cada `Account` tem o seu próprio saldo e o seu próprio nome de titular, que são exemplos de atributos de instância. Na comunidade de programação em geral, os atributos de instância também podem ser chamados de *campos* (*fields*), *variáveis-membro* (*member variables*) ou *variáveis de instância* (*instance variables*).

```python
>>> a.holder
'Kirk'
>>> a.balance
0
```

As funções que operam sobre o objeto ou que fazem cálculos específicos dele são chamadas de métodos (*methods*). Os valores de retorno e os efeitos colaterais de um método podem depender de outros atributos do objeto e modificá-los. Por exemplo, `deposit` é um método do nosso objeto `Account` chamado `a`. Ele recebe um argumento, o valor a depositar, altera o atributo `balance` do objeto e retorna o saldo resultante.

```python
>>> a.deposit(15)
15
```

Dizemos que os métodos são *invocados* (*invoked*) em um objeto específico. Como resultado da invocação do método `withdraw`, ou o saque é aprovado e o valor é debitado, ou o pedido é recusado e o método retorna uma mensagem de erro.

```python
>>> a.withdraw(10)  # O método withdraw retorna o saldo após o saque
5
>>> a.balance       # O atributo balance mudou
5
>>> a.withdraw(10)
'Insufficient funds'
```

Como ilustrado acima, o comportamento de um método pode depender dos atributos do objeto, que mudam ao longo do tempo. Duas chamadas a `withdraw` com o mesmo argumento retornam resultados diferentes.

## Definindo Classes {#defining-classes}

As classes definidas pelo usuário são criadas por instruções `class`, que definem o nome da classe e depois incluem um bloco (*suite*) de instruções para definir os atributos e os métodos da classe:

```
class <name>:
    <suite>
```

Quando uma instrução `class` é executada, uma nova classe é criada e vinculada (*bound*) a `<name>` no primeiro quadro (*frame*) do ambiente (*environment*) atual. Em seguida, o bloco é executado. Todos os nomes vinculados dentro do `<suite>` de uma instrução `class`, por meio de instruções `def` ou de atribuição, criam ou modificam atributos da classe.

Em geral, as classes se organizam em torno da manipulação de atributos de instância, que são os pares nome-valor associados a cada instância da classe. A classe especifica os atributos de instância de seus objetos definindo um método para inicializar novos objetos. Por exemplo, parte da inicialização de um objeto da classe `Account` é atribuir a ele um saldo inicial igual a 0.

O `<suite>` de uma instrução `class` contém instruções `def` que definem novos métodos para os objetos dessa classe. O método que inicializa os objetos tem um nome especial em Python, `__init__` (dois sublinhados de cada lado da palavra “init”), e é chamado de *construtor* (*constructor*) da classe.

```python
>>> class Account:
        def __init__(self, account_holder):
            self.balance = 0
            self.holder = account_holder
```

O método `__init__` de `Account` tem dois parâmetros formais (*formal parameters*). O primeiro, `self`, é vinculado ao objeto `Account` recém-criado. O segundo parâmetro, `account_holder`, é vinculado ao argumento passado à classe quando ela é chamada para ser instanciada.

O construtor vincula o nome de atributo de instância `balance` a 0. Ele também vincula o nome de atributo `holder` ao argumento chamado `account_holder`. O parâmetro formal `account_holder` é um nome local no método `__init__`. Já o nome `holder`, vinculado pela última instrução de atribuição, persiste, porque é armazenado como atributo de `self` por meio da notação de ponto.

Depois de definir a classe `Account`, podemos instanciá-la.

```python
>>> a = Account('Kirk')
```

Essa “chamada” à classe `Account` cria um novo objeto, que é uma instância de `Account`, e depois chama a função construtora `__init__` com dois argumentos: o objeto recém-criado e a *string* `'Kirk'`. Por convenção, usamos o nome de parâmetro `self` para o primeiro argumento de um construtor, porque ele é sempre vinculado ao objeto que está sendo instanciado. Essa convenção é adotada em praticamente todo o código Python.

Agora podemos acessar o `balance` e o `holder` do objeto usando a notação de ponto.

```python
>>> a.balance
0
>>> a.holder
'Kirk'
```

Ao contrário de uma classe decorada com `@dataclass`, uma instrução `class` comum não contém uma lista fixa de atributos de instância. Cabe ao `__init__` adicionar atributos de instância a um objeto recém-construído, e instâncias diferentes da mesma classe podem ter atributos de instância diferentes, embora o mais comum seja o `__init__` adicionar os mesmos atributos a toda instância da classe.

**Identidade.** Cada nova instância de conta tem o seu próprio atributo de saldo, cujo valor é independente dos outros objetos da mesma classe.

```python
>>> b = Account('Spock')
>>> b.balance = 200
>>> [acc.balance for acc in (a, b)]
[0, 200]
```

Para garantir essa separação, todo objeto que é instância de uma classe definida pelo usuário tem uma identidade (*identity*) única. A identidade dos objetos é comparada com os operadores `is` e `is not`.

```python
>>> a is a
True
>>> a is not b
True
```

Vincular um objeto a um novo nome por atribuição não cria um novo objeto. Em vez disso, dá um nome adicional a um objeto existente no ambiente atual.

```python
>>> c = a
>>> c is a
True
```

Para criar outra instância de `Account`, seria preciso chamar `Account`.

**Métodos.** Os métodos de um objeto também são definidos por uma instrução `def` no bloco de uma instrução `class`. Abaixo, `deposit` e `withdraw` são definidos como métodos dos objetos da classe `Account`.

```python
>>> class Account:
        def __init__(self, account_holder):
            self.balance = 0
            self.holder = account_holder
        def deposit(self, amount):
            self.balance = self.balance + amount
            return self.balance
        def withdraw(self, amount):
            if amount > self.balance:
                return 'Insufficient funds'
            self.balance = self.balance - amount
            return self.balance
```

Embora as definições de método não difiram das definições de função comuns na forma de serem declaradas, o fato de aparecerem dentro de uma instrução `class` faz com que elas se tornem métodos da classe. Os métodos podem então ser invocados em uma instância da classe usando a notação de ponto.

Cada definição de método inclui, de novo, um primeiro parâmetro especial `self`, vinculado ao objeto no qual o método é invocado. Por exemplo, suponha que `deposit` seja invocado em um objeto `Account` específico e receba um único argumento `int`: o valor depositado. O próprio objeto é vinculado a `self`, enquanto o argumento é vinculado a `amount`. Todos os métodos invocados têm acesso ao objeto por meio do parâmetro `self`, e por isso todos podem acessar e manipular o estado do objeto.

Para invocar esses métodos, usamos mais uma vez a notação de ponto, como ilustrado abaixo.

```python
>>> spock_account = Account('Spock')
>>> spock_account.deposit(100)
100
>>> spock_account.withdraw(90)
10
>>> spock_account.withdraw(90)
'Insufficient funds'
>>> spock_account.holder
'Spock'
```

Quando um método é invocado por notação de ponto, o próprio objeto (vinculado a `spock_account`, neste caso) tem um papel duplo. Primeiro, ele determina o que o nome `withdraw` significa: `withdraw` não é um nome no ambiente, e sim um nome local à classe `Account`. Segundo, ele é vinculado ao primeiro parâmetro `self` quando o método `withdraw` é chamado.

## Passagem de Mensagens e Expressões de Ponto {#message-passing-and-dot-expressions}

Os métodos, que são definidos nas classes, e os atributos de instância, que costumam ser inicializados nos construtores, são os elementos fundamentais da programação orientada a objetos. Uma metáfora útil é que invocar um método equivale a enviar uma mensagem ao objeto, e o valor de retorno é a sua resposta. As classes definem quais mensagens suas instâncias podem receber (quais métodos estão disponíveis). A ideia central dessa metáfora de passagem de mensagens (*message passing*) é que os objetos devem ter comportamento respondendo a mensagens que sejam relevantes para o tipo abstrato que representam.

**Expressões de ponto.** O fragmento de código `spock_account.deposit` é chamado de *expressão de ponto* (*dot expression*). Uma expressão de ponto consiste em uma expressão, um ponto e um nome:

```
<expression> . <name>
```

A `<expression>` pode ser qualquer expressão Python válida, mas o `<name>` precisa ser um nome simples (não uma expressão cujo valor é um nome). Uma expressão de ponto é avaliada como o valor do atributo com o `<name>` dado, no objeto que é o valor da `<expression>`.

A função embutida `getattr` também retorna um atributo de um objeto a partir do nome. Ela é o equivalente em forma de função da notação de ponto. Com `getattr`, podemos buscar um atributo usando uma *string*.

```python
>>> getattr(spock_account, 'balance')
10
```

Também podemos testar se um objeto tem um atributo com determinado nome usando `hasattr`.

```python
>>> hasattr(spock_account, 'deposit')
True
```

Os atributos de um objeto incluem todos os seus atributos de instância, além de todos os atributos (inclusive métodos) definidos em sua classe. Os métodos são atributos da classe que exigem tratamento especial.

**Métodos e funções.** Quando um método é invocado em um objeto, esse objeto é passado implicitamente como primeiro argumento do método. Ou seja, o objeto que é o valor da `<expression>` à esquerda do ponto é passado automaticamente como primeiro argumento do método nomeado à direita do ponto na expressão. Como resultado, o objeto é vinculado ao parâmetro `self`.

Para conseguir essa vinculação automática de `self`, o Python distingue entre *funções* (*functions*), que criamos desde o início do texto, e *métodos vinculados* (*bound methods*), que unem uma função ao objeto no qual o método será invocado. Um valor de método vinculado já está associado ao seu primeiro argumento, a instância na qual ele foi invocado, que se chamará `self` quando o método for chamado.

Podemos ver a diferença no interpretador interativo chamando `type` sobre os valores retornados por expressões de ponto. Como atributo de uma classe, um método é apenas uma função, mas, como atributo de uma instância, ele é um método vinculado:

```python
>>> type(Account.deposit)
<class 'function'>
>>> type(spock_account.deposit)
<class 'method'>
```

Esses dois resultados diferem apenas porque o primeiro é uma função comum de dois argumentos, com parâmetros `self` e `amount`. O segundo é um método de um argumento, em que o nome `self` será vinculado automaticamente ao objeto chamado `spock_account` quando o método for chamado, enquanto o parâmetro `amount` será vinculado ao argumento passado ao método. Os dois valores, sejam valores de função ou de método vinculado, estão associados ao mesmo corpo da função `deposit`.

Podemos chamar `deposit` de duas maneiras: como função e como método vinculado. No primeiro caso, precisamos fornecer explicitamente um argumento para o parâmetro `self`. No segundo, o parâmetro `self` é vinculado automaticamente.

```python
>>> Account.deposit(spock_account, 1001)  # A função deposit recebe 2 argumentos
1011
>>> spock_account.deposit(1000)           # O método deposit recebe 1 argumento
2011
```

A função `getattr` se comporta exatamente como a notação de ponto: se o primeiro argumento é um objeto, mas o nome é um método definido na classe, então `getattr` retorna um valor de método vinculado. Por outro lado, se o primeiro argumento é uma classe, então `getattr` retorna diretamente o valor do atributo, que é uma função simples.

**Convenções de nomes.** Os nomes de classe são escritos, por convenção, no estilo CapWords (também chamado de CamelCase, porque as letras maiúsculas no meio de um nome parecem corcovas). Os nomes de método seguem a convenção padrão de nomear funções com palavras em minúsculas separadas por sublinhados.

Em alguns casos, há atributos de instância e métodos ligados à manutenção e à consistência de um objeto que não queremos que os usuários do objeto vejam ou usem. Eles não fazem parte da abstração definida por uma classe, e sim da implementação. A convenção do Python determina que, se o nome de um atributo começa com um sublinhado, ele só deve ser acessado dentro dos métodos da própria classe, e não pelos usuários da classe.

**Acesso a atributos.** Em algumas linguagens de programação, acessar ou alterar valores de atributos diretamente (em vez de invocar métodos) é desencorajado ou proibido. O Python também admite esse estilo de programação, descrito na seção do Tutorial do Python sobre [variáveis privadas](https://docs.python.org/3/tutorial/classes.html#tut-private), no qual os atributos de instância não são acessados diretamente, e sim por meio de métodos. Mas os programas Python do mundo real costumam, sim, acessar e atualizar atributos diretamente.

## Atributos de Classe {#class-attributes}

Alguns valores de atributo são compartilhados por todas as instâncias de uma classe. Esses atributos ficam associados à própria classe, e não a uma instância individual dela. Por exemplo, suponha que um banco pague juros sobre o saldo das contas a uma taxa fixa. Essa taxa de juros pode mudar, mas é um único valor compartilhado por todas as contas.

Os atributos de classe são criados por instruções de atribuição no bloco de uma instrução `class`, fora de qualquer definição de método. Na comunidade de programação em geral, os atributos de classe também podem ser chamados de variáveis de classe ou campos estáticos. A instrução `class` a seguir cria um atributo de classe para `Account` com o nome `interest`.

```python
>>> class Account:
        interest = 0.02            # Um atributo de classe
        def __init__(self, account_holder):
            self.balance = 0
            self.holder = account_holder
        # Outros métodos seriam definidos aqui
```

Esse atributo continua acessível a partir de qualquer instância da classe.

```python
>>> spock_account = Account('Spock')
>>> kirk_account = Account('Kirk')
>>> spock_account.interest
0.02
>>> kirk_account.interest
0.02
```

No entanto, uma única instrução de atribuição a um atributo de classe muda o valor do atributo para todas as instâncias da classe.

```python
>>> Account.interest = 0.04
>>> spock_account.interest
0.04
>>> kirk_account.interest
0.04
```

Os métodos também são atributos de classe. São funções compartilhadas por todas as instâncias de uma classe. No entanto, o termo atributo de classe costuma ser usado para descrever atributos cujo valor não é uma função, e os atributos de classe cujo valor é uma função são chamados de métodos.

**Nomes de atributos.** Agora precisamos especificar como os nomes são resolvidos para atributos específicos, já que é fácil ter um atributo de classe e um atributo de instância com o mesmo nome.

Como vimos, uma expressão de ponto consiste em uma expressão, um ponto e um nome:

```
<expression> . <name>
```

Para avaliar uma expressão de ponto:

1. Avalie a `<expression>` à esquerda do ponto, o que produz o *objeto* da expressão de ponto.
2. O `<name>` é comparado com os atributos de instância desse objeto; se existir um atributo com esse nome, o seu valor é retornado.
3. Se o `<name>` não aparece entre os atributos de instância, então o `<name>` é procurado na classe, o que produz o valor de um atributo de classe.
4. Esse valor é retornado, a menos que seja uma função. Nesse caso, um método vinculado é retornado no lugar.

Nesse procedimento de avaliação, os atributos de instância são encontrados antes dos atributos de classe, assim como os nomes locais têm prioridade sobre os globais em um ambiente. Os métodos definidos dentro da classe são combinados com o objeto da expressão de ponto para formar um método vinculado durante o quarto passo desse procedimento de avaliação.

**Atribuição de atributos.** Todas as instruções de atribuição que contêm uma expressão de ponto do lado esquerdo afetam atributos do objeto dessa expressão de ponto. Se o objeto é uma instância, a atribuição define um atributo de instância. Se o objeto é uma classe, a atribuição define um atributo de classe. Como consequência dessa regra, a atribuição a um atributo de um objeto não pode afetar os atributos de sua classe. Os exemplos abaixo ilustram essa distinção.

Se atribuirmos ao atributo `interest` de uma instância de conta, criamos um novo atributo de instância com o mesmo nome do atributo de classe existente.

```python
>>> kirk_account.interest = 0.08
```

e o valor desse atributo será retornado por uma expressão de ponto.

```python
>>> kirk_account.interest
0.08
```

No entanto, o atributo de classe `interest` ainda mantém o seu valor original, que é retornado para todas as outras contas.

```python
>>> spock_account.interest
0.04
```

Mudanças no atributo de classe `interest` afetarão `spock_account`, mas o atributo de instância de `kirk_account` não será afetado.

```python
>>> Account.interest = 0.05  # mudar o atributo de classe
>>> spock_account.interest     # muda as instâncias sem atributo de instância de mesmo nome
0.05
>>> kirk_account.interest     # mas o atributo de instância existente não é afetado
0.08
```

## Herança {#inheritance}

Ao trabalhar no paradigma da programação orientada a objetos, muitas vezes descobrimos que tipos diferentes estão relacionados e devem compartilhar comportamento. Em particular, classes parecidas podem diferir no grau de especialização. Duas classes podem ter atributos semelhantes, mas uma delas representa um caso especial da outra.

Por exemplo, vejamos uma conta-corrente que é um pouco diferente de uma conta comum. Uma conta-corrente cobra \$1 a mais por saque e tem uma taxa de juros menor. Aqui, demonstramos o comportamento desejado.

```python
>>> ch = CheckingAccount('Spock')
>>> ch.interest     # Taxa de juros menor para contas correntes
0.01
>>> ch.deposit(20)  # Os depósitos são iguais
20
>>> ch.withdraw(5)  # os saques descontam do saldo uma taxa extra
14
```

Uma `CheckingAccount` é uma especialização de uma `Account`. Na terminologia da OOP, a conta genérica servirá como classe base (*base class*) de `CheckingAccount`, enquanto `CheckingAccount` será uma subclasse (*subclass*) de `Account`. (Os termos *classe pai* (*parent class*) e *superclasse* (*superclass*) também são usados para a classe base, e *classe filha* (*child class*) também é usado para a subclasse.)

Uma subclasse *herda* (*inherits*) os atributos de classe de sua classe base, mas pode *sobrescrever* (*override*) certos atributos, incluindo certos métodos. Com a herança (*inheritance*), especificamos apenas o que difere entre a subclasse e a classe base. Tudo que deixamos sem especificar na subclasse é assumido automaticamente como se comportando exatamente como na classe base.

A herança também tem um papel na nossa metáfora de objetos, além de ser um recurso útil de organização. A herança serve para representar relações *é um* (*is-a*) entre classes, que contrastam com as relações *tem um* (*has-a*). Uma conta-corrente *é um* (*is-a*) tipo específico de conta, então fazer `CheckingAccount` herdar de `Account` é um uso apropriado da herança. Por outro lado, um banco *tem um* (*has-a*) conjunto de contas bancárias que ele administra, e por isso nenhum dos dois deve herdar do outro. Em vez disso, uma lista de objetos de conta seria expressa naturalmente como um atributo de instância de um objeto de banco.

## Usando a Herança {#using-inheritance}

Primeiro, apresentamos uma implementação completa da classe `Account`, que inclui *docstrings* para a classe e para os seus métodos.

```python
>>> class Account:
        """Uma conta bancária com saldo não negativo."""
        interest = 0.02
        def __init__(self, account_holder):
            self.balance = 0
            self.holder = account_holder
        def deposit(self, amount):
            """Aumenta o saldo da conta em amount e retorna o novo saldo."""
            self.balance = self.balance + amount
            return self.balance
        def withdraw(self, amount):
            """Diminui o saldo da conta em amount e retorna o novo saldo."""
            if amount > self.balance:
                return 'Insufficient funds'
            self.balance = self.balance - amount
            return self.balance
```

Uma implementação completa de `CheckingAccount` aparece abaixo. Especificamos a herança colocando, entre parênteses depois do nome da classe, uma expressão cujo valor é a classe base.

```python
>>> class CheckingAccount(Account):
        """Uma conta bancária que cobra pelos saques."""
        withdraw_charge = 1
        interest = 0.01
        def withdraw(self, amount):
            return super().withdraw(amount + self.withdraw_charge)
```

Aqui, introduzimos um atributo de classe `withdraw_charge` que é específico da classe `CheckingAccount`. Atribuímos um valor menor ao atributo `interest`. Também definimos um novo método `withdraw` para sobrescrever o comportamento definido na classe `Account`. Sem mais nenhuma instrução no bloco da classe, todo o restante do comportamento é herdado da classe base `Account`.

```python
>>> checking = CheckingAccount('Sam')
>>> checking.deposit(10)
10
>>> checking.withdraw(5)
4
>>> checking.interest
0.01
```

O valor da expressão `checking.deposit` é um método vinculado que faz depósitos, que foi definido na classe `Account`. Quando o Python resolve, em uma expressão de ponto, um nome que não é atributo da instância, ele procura o nome na classe. Na verdade, o ato de “procurar” um nome em uma classe tenta encontrar esse nome em todas as classes base da cadeia de herança da classe do objeto original. Podemos definir esse procedimento de forma recursiva. Para procurar um nome em uma classe:

1. Se ele nomeia um atributo da classe, retorne o valor do atributo.
2. Caso contrário, procure o nome na classe base, se houver uma.

No caso de `deposit`, o Python teria procurado o nome primeiro na instância e depois na classe `CheckingAccount`. Por fim, procuraria na classe `Account`, onde `deposit` está definido. De acordo com a nossa regra de avaliação de expressões de ponto, como `deposit` é uma função procurada na classe da instância `checking`, o valor da expressão de ponto é um método vinculado. Esse método é invocado com o argumento 10, o que chama o método de depósito com `self` vinculado ao objeto `checking` e `amount` vinculado a 10.

A classe de um objeto permanece constante o tempo todo. Mesmo que o método `deposit` tenha sido encontrado na classe `Account`, `deposit` é chamado com `self` vinculado a uma instância de `CheckingAccount`, e não de `Account`.

**Chamando os ancestrais.** Os atributos que foram sobrescritos continuam acessíveis por meio de `super()`, que retorna uma variante de `self` que encontra atributos de classe nas classes ancestrais (*ancestor classes*), pulando a classe em que o método está definido. Por exemplo, implementamos o método `withdraw` de `CheckingAccount` chamando `super().withdraw`, cujo valor é um método vinculado da função `Account.withdraw`. Como `CheckingAccount` é uma subclasse de `Account`, chamar `super().withdraw(x)` dentro de um método de `CheckingAccount` equivale a chamar `Account.withdraw(self, x)`. A versão com `super()` é agora a sintaxe preferida em Python, porque não repete o nome da classe base e, em geral, não precisará ser atualizada quando os nomes das classes ou os padrões de herança mudarem.

**Extensibilidade.** Usamos `self.withdraw_charge` em vez do equivalente `CheckingAccount.withdraw_charge`. A vantagem da primeira forma sobre a segunda é que uma classe que herda de `CheckingAccount` pode sobrescrever a taxa de saque. Se for o caso, queremos que a nossa implementação de `withdraw` encontre esse novo valor em vez do antigo. Em geral, o melhor é procurar os atributos de classe por meio de `self`, para que uma subclasse possa sobrescrever depois o valor do atributo de classe sem precisar sobrescrever também os métodos que o usam.

**Interfaces.** É extremamente comum, em programas orientados a objetos, que tipos diferentes de objetos compartilhem os mesmos nomes de atributos. Uma *interface de objeto* (*object interface*) é um conjunto de atributos e de condições sobre esses atributos. Por exemplo, todas as contas devem ter métodos `deposit` e `withdraw` que recebem argumentos numéricos, além de um atributo `balance`. As classes `Account` e `CheckingAccount` implementam essa interface. A herança promove especificamente esse compartilhamento de nomes. Em algumas linguagens de programação, como Java, as implementações de interface precisam ser declaradas explicitamente. Em outras, como Python, Ruby e Go, qualquer objeto com os nomes apropriados implementa uma interface.

As partes do seu programa que usam objetos (em vez de implementá-los) ficam mais robustas diante de mudanças futuras se não fizerem suposições sobre os tipos dos objetos, apenas sobre os nomes de seus atributos. Ou seja, elas usam a abstração do objeto, em vez de assumir qualquer coisa sobre a sua implementação.

Por exemplo, suponha que fazemos um sorteio e queremos depositar \$5 em cada conta de uma lista de contas. A implementação a seguir não assume nada sobre os tipos dessas contas e, por isso, funciona igualmente bem com qualquer tipo de objeto que tenha um método `deposit`:

```python
>>> def deposit_all(winners, amount=5):
        for account in winners:
            account.deposit(amount)
```

A função `deposit_all` acima assume apenas que cada `account` satisfaz a abstração de objeto de conta e, por isso, funcionará com quaisquer outras classes de conta que também implementem essa interface. Assumir uma classe específica de conta violaria a barreira de abstração (*abstraction barrier*) da abstração de objeto de conta. Por exemplo, a implementação a seguir não funcionará necessariamente com novos tipos de conta:

```python
>>> def deposit_all(winners, amount=5):
        for account in winners:
            Account.deposit(account, amount)
```

## Herança Múltipla {#multiple-inheritance}

O Python admite o conceito de uma subclasse herdar atributos de várias classes base, um recurso da linguagem chamado *herança múltipla* (*multiple inheritance*).

Suponha que temos uma `SavingsAccount` (conta poupança) que herda de `Account`, mas cobra dos clientes uma pequena taxa a cada depósito.

```python
>>> class SavingsAccount(Account):
        deposit_charge = 2
        def deposit(self, amount):
            return super().deposit(amount - self.deposit_charge)
```

Então, um executivo engenhoso concebe uma conta `AsSeenOnTVAccount` com as melhores características de `CheckingAccount` e de `SavingsAccount`: taxas de saque, taxas de depósito e juros baixos. É uma conta-corrente e uma poupança ao mesmo tempo! “Se a gente criar”, raciocina o executivo, “alguém vai se inscrever e pagar todas essas taxas. A gente até dá um dólar de brinde.”

```python
>>> class AsSeenOnTVAccount(CheckingAccount, SavingsAccount):
        def __init__(self, account_holder):
            self.holder = account_holder
            self.balance = 1           # Um dólar de graça!
```

Na verdade, essa implementação está completa. Tanto os saques quanto os depósitos vão gerar taxas, usando as definições de função em `CheckingAccount` e em `SavingsAccount`, respectivamente.

```python
>>> such_a_deal = AsSeenOnTVAccount("John")
>>> such_a_deal.balance
1
>>> such_a_deal.deposit(20)            # taxa de $2 de SavingsAccount.deposit
19
>>> such_a_deal.withdraw(5)            # taxa de $1 de CheckingAccount.withdraw
13
```

As referências sem ambiguidade são resolvidas corretamente, como esperado:

```python
>>> such_a_deal.deposit_charge
2
>>> such_a_deal.withdraw_charge
1
```

Mas e quando a referência é ambígua, como a referência ao método `withdraw`, que é definido em `Account` e em `CheckingAccount`? A figura abaixo mostra um *grafo de herança* (*inheritance graph*) da classe `AsSeenOnTVAccount`. Cada seta aponta de uma subclasse para uma classe base.

![](/img/multiple_inheritance-13465a43989c6b2fdd71e283ca294899.png)

Para um “diamante” simples como este, o Python resolve os nomes da esquerda para a direita e depois para cima. Neste exemplo, o Python procura o nome de um atributo nas classes a seguir, em ordem, até encontrar um atributo com esse nome:

```
AsSeenOnTVAccount, CheckingAccount, SavingsAccount, Account, object
```

Não existe uma solução correta para o problema da ordenação na herança, pois há casos em que podemos preferir dar precedência a certas classes herdadas sobre outras. No entanto, qualquer linguagem de programação que admita herança múltipla precisa escolher alguma ordenação de forma consistente, para que os usuários da linguagem possam prever o comportamento de seus programas.

**Leitura adicional.** O Python resolve esse nome com um algoritmo recursivo chamado Ordem de Resolução de Métodos C3 (*C3 Method Resolution Ordering*). A ordem de resolução de métodos de qualquer classe pode ser consultada com o método `mro`, disponível em todas as classes.

```python
>>> [c.__name__ for c in AsSeenOnTVAccount.mro()]
['AsSeenOnTVAccount', 'CheckingAccount', 'SavingsAccount', 'Account', 'object']
```

O algoritmo preciso para encontrar ordens de resolução de métodos não é um tópico deste texto, mas é [descrito pelo principal autor do Python](https://python-history.blogspot.com/2010/06/method-resolution-order.html), com uma referência ao artigo original.

## O Papel dos Objetos {#the-role-of-objects}

O sistema de objetos do Python foi projetado para tornar a abstração de dados (*data abstraction*) e a passagem de mensagens ao mesmo tempo convenientes e flexíveis. A sintaxe especializada de classes, métodos, herança e expressões de ponto nos permite adotar a metáfora de objetos em nossos programas, o que melhora a nossa capacidade de organizar programas grandes.

Em particular, queremos que o nosso sistema de objetos promova uma *separação de responsabilidades* (*separation of concerns*) entre os diferentes aspectos do programa. Cada objeto em um programa encapsula e administra uma parte do estado do programa, e cada instrução `class` define as funções que implementam uma parte da lógica geral do programa.

A programação orientada a objetos é especialmente adequada a programas que modelam sistemas com partes separadas, mas que interagem. Por exemplo, usuários diferentes interagem em uma rede social, personagens diferentes interagem em um jogo e formas diferentes interagem em uma simulação física. Ao representar esses sistemas, os objetos de um programa muitas vezes correspondem naturalmente aos objetos do sistema modelado, e as classes representam os seus tipos e as suas relações.

Por outro lado, as classes podem não ser o melhor mecanismo para implementar certas abstrações. As abstrações funcionais fornecem uma metáfora mais natural para representar relações entre entradas e saídas. Ninguém deve se sentir obrigado a encaixar cada pedaço da lógica de um programa dentro de uma classe, principalmente quando definir funções independentes para manipular dados é mais natural. As funções também podem impor uma separação de responsabilidades.

Linguagens multiparadigma, como o Python, permitem que os programadores combinem paradigmas de organização com os problemas adequados. Aprender a identificar quando introduzir uma nova classe, em oposição a uma nova função, para simplificar ou modularizar um programa é uma habilidade importante de projeto na engenharia de software e merece atenção cuidadosa.
