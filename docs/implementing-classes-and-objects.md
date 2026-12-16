---
title: "2.6 Implementando Classes e Objetos"
upstream_sha256: "6cd7df16f6f8beea25163db38480e0b547995a2bcaaf93c3d60e7c99cea2363e"
---

# 2.6 Implementando Classes e Objetos

No paradigma da programação orientada a objetos (*object-oriented programming*), usamos a metáfora do objeto para guiar a organização dos nossos programas. A maior parte da lógica de como representar e manipular dados é expressa dentro das declarações de classe. Nesta seção, veremos que classes e objetos podem ser representados usando apenas funções e dicionários. O objetivo de implementar um sistema de objetos dessa maneira é mostrar que usar a metáfora do objeto não exige uma linguagem de programação especial. Programas podem ser orientados a objetos mesmo em linguagens de programação que não têm um sistema de objetos embutido.

Para implementar objetos, abriremos mão da notação de ponto (que exige suporte embutido na linguagem), mas criaremos dicionários que se comportam quase da mesma forma que as classes e instâncias embutidas. Imitando o sistema de objetos embutido do Python, enviaremos mensagens entre instâncias, classes e classes base. Na nossa implementação, as mensagens são *strings* em vez de nomes de atributos, e os próprios atributos ficam armazenados em dicionários.

Nossa implementação não pretende seguir todos os detalhes do sistema de tipos do Python. A intenção é capturar a funcionalidade central que dá suporte à programação orientada a objetos.

## Dicionários de Despacho {#dispatch-dictionaries}

Nossa implementação será projetada em torno de *dicionários de despacho* (*dispatch dictionaries*), que são dicionários com chaves do tipo *string* e valores que são funções, usados para responder a mensagens. Abaixo há um exemplo de dicionário de despacho. Este responde às mensagens `"add"` e `"subtract"`, que manipulam uma contagem armazenada como o único item de uma lista.

```python
>>> def counter():
        state = [0]
        def add(k):
            state[0] += k
            return state[0]
        def subtract(k):
            state[0] -= k
            return state[0]
        return {"add": add, "subtract": subtract}
>>> first = counter()
>>> first["add"](3)
3
>>> first["add"](3)
6
>>> first["subtract"](2)
4
>>> second = counter()
>>> second["add"](5)
5
>>> second["add"](5)
10
>>> first["subtract"](2)
2
>>> second["subtract"](3)
7
```

## Instâncias {#instances}

Começamos pelas instâncias. Uma instância tem atributos nomeados, como o saldo de uma conta, que podem ser definidos e recuperados. Implementamos uma instância com um dicionário de despacho que responde a mensagens que “obtêm” (*get*) e “definem” (*set*) valores de atributos. Os atributos em si ficam armazenados em um dicionário local chamado `attributes`.

Para começar nossa implementação, supomos que temos uma implementação de classe capaz de procurar qualquer nome que não faça parte da instância. Passamos uma classe para `make_instance` como o parâmetro `cls`.

```python
>>> def make_instance(cls):
        """Retorna uma nova instância de objeto, que é um dicionário de despacho."""
        def get_value(name):
            if name in attributes:
                return attributes[name]
            else:
                value = cls['get'](name)
                return bind_method(value, instance)
        def set_value(name, value):
            attributes[name] = value
        attributes = {}
        instance = {'get': get_value, 'set': set_value}
        return instance
```

A `instance` é um dicionário de despacho que responde às mensagens `get` e `set`. A mensagem `set` corresponde à atribuição de atributos no sistema de objetos do Python: todos os atributos atribuídos são armazenados diretamente no dicionário local de atributos do objeto. Em `get`, se `name` não aparece no dicionário local `attributes`, o nome é procurado na classe. Se o `value` retornado por `cls` for uma função, ele precisa ser vinculado à instância.

**Valores de método vinculado.** A função `get_value` de `make_instance` encontra um atributo nomeado em sua classe com `get` e depois chama `bind_method`. A vinculação de um método se aplica somente a valores que são funções e cria um valor de método vinculado (*bound method*) a partir de um valor de função, inserindo a instância como primeiro argumento:

```python
>>> def bind_method(value, instance):
        """Retorna um método vinculado se value pode ser chamado; caso contrário, retorna value."""
        if callable(value):
            def method(*args):
                return value(instance, *args)
            return method
        else:
            return value
```

A sintaxe `def method(*args)` permite que `method` receba qualquer número de argumentos e vincula o nome `args` a uma tupla que contém todos os argumentos recebidos. Da mesma forma, a sintaxe `value(instance, *args)` chama `value` com vários argumentos, incluindo `instance` como primeiro argumento e cada item de `args` como argumento adicional. A função embutida `callable` retorna se seu argumento pode ser chamado.

Quando um método é chamado, o primeiro parâmetro, `self`, será vinculado ao valor de `instance` por essa definição.

## Classes {#classes}

Uma classe também é um objeto, tanto no sistema de objetos do Python quanto no sistema que estamos implementando aqui. Para simplificar, dizemos que as classes não têm, elas próprias, uma classe. (No Python, as classes têm classes; quase todas compartilham a mesma classe, chamada `type`.) Uma classe pode responder às mensagens `get` e `set`, assim como à mensagem `new`:

```python
>>> def make_class(attributes, base_class=None):
        """Retorna uma nova classe, que é um dicionário de despacho."""
        def get_value(name):
            if name in attributes:
                return attributes[name]
            elif base_class is not None:
                return base_class['get'](name)
        def set_value(name, value):
            attributes[name] = value
        def new(*args):
            return init_instance(cls, *args)
        cls = {'get': get_value, 'set': set_value, 'new': new}
        return cls
```

Ao contrário de uma instância, a função `get` das classes não consulta a própria classe quando um atributo não é encontrado, e sim a sua `base_class`. Não é preciso vincular métodos nas classes.

**Inicialização.** A função `new` de `make_class` chama `init_instance`, que primeiro cria uma nova instância e depois invoca um método chamado `__init__`.

```python
>>> def init_instance(cls, *args):
        """Retorna um novo objeto do tipo cls, inicializado com args."""
        instance = make_instance(cls)
        init = cls['get']('__init__')
        if init:
            init(instance, *args)
        return instance
```

Essa última função completa o nosso sistema de objetos. Agora temos instâncias, que fazem `set` localmente, mas recorrem às suas classes no `get`. Depois que uma instância procura um nome em sua classe, ela se vincula aos valores que são funções para criar métodos. Por fim, as classes podem criar instâncias com `new` e aplicam sua função construtora `__init__` logo depois da criação da instância.

Nesse sistema de objetos, a única função que o usuário deve chamar é `make_class`. Toda a outra funcionalidade é habilitada por passagem de mensagens. Da mesma forma, o sistema de objetos do Python é invocado pela instrução `class`, e toda a sua outra funcionalidade é habilitada por expressões de ponto e por chamadas a classes.

## Usando Objetos Implementados {#using-implemented-objects}

Voltamos agora ao exemplo da conta bancária da seção anterior. Com o nosso sistema de objetos implementado, criaremos uma classe `Account`, uma subclasse `CheckingAccount` e uma instância de cada uma.

A classe `Account` é criada por uma função `make_account_class`, cuja estrutura é parecida com a de uma instrução `class` do Python, mas que termina com uma chamada a `make_class`.

```python
>>> def make_account_class():
        """Retorna a classe Account, que tem os métodos deposit e withdraw."""
        interest = 0.02
        def __init__(self, account_holder):
            self['set']('holder', account_holder)
            self['set']('balance', 0)
        def deposit(self, amount):
            """Aumenta o saldo da conta em amount e retorna o novo saldo."""
            new_balance = self['get']('balance') + amount
            self['set']('balance', new_balance)
            return self['get']('balance')
        def withdraw(self, amount):
            """Diminui o saldo da conta em amount e retorna o novo saldo."""
            balance = self['get']('balance')
            if amount > balance:
                return 'Insufficient funds'
            self['set']('balance', balance - amount)
            return self['get']('balance')
        return make_class(locals())
```

A chamada final a `locals` retorna um dicionário com chaves do tipo *string* que contém os vínculos entre nomes e valores do quadro local atual.

A classe `Account` é, por fim, instanciada por atribuição.

```python
>>> Account = make_account_class()
```

Em seguida, uma instância de conta é criada pela mensagem `new`, que exige um nome para acompanhar a conta recém-criada.

```python
>>> kirk_account = Account['new']('Kirk')
```

Depois, as mensagens `get` passadas a `kirk_account` recuperam propriedades e métodos. Os métodos podem ser chamados para atualizar o saldo da conta.

```python
>>> kirk_account['get']('holder')
'Kirk'
>>> kirk_account['get']('interest')
0.02
>>> kirk_account['get']('deposit')(20)
20
>>> kirk_account['get']('withdraw')(5)
15
```

Como no sistema de objetos do Python, definir um atributo de uma instância não altera o atributo correspondente de sua classe.

```python
>>> kirk_account['set']('interest', 0.04)
>>> Account['get']('interest')
0.02
```

**Herança.** Podemos criar uma subclasse `CheckingAccount` sobrescrevendo um subconjunto dos atributos da classe. Neste caso, mudamos o método `withdraw` para cobrar uma taxa e reduzimos a taxa de juros.

```python
>>> def make_checking_account_class():
        """Retorna a classe CheckingAccount, que cobra uma taxa de $1 por saque."""
        interest = 0.01
        withdraw_fee = 1
        def withdraw(self, amount):
            fee = self['get']('withdraw_fee')
            return Account['get']('withdraw')(self, amount + fee)
        return make_class(locals(), Account)
```

Nessa implementação, chamamos a função `withdraw` da classe base `Account` a partir da função `withdraw` da subclasse, como faríamos no sistema de objetos embutido do Python. Podemos criar a própria subclasse e uma instância, como antes.

```python
>>> CheckingAccount = make_checking_account_class()
>>> spock_acct = CheckingAccount['new']('Spock')
```

Os depósitos se comportam de forma idêntica, assim como a função construtora. Os saques cobram a taxa de \$1 do método `withdraw` especializado, e `interest` tem o novo valor mais baixo definido em `CheckingAccount`.

```python
>>> spock_acct['get']('interest')
0.01
>>> spock_acct['get']('deposit')(20)
20
>>> spock_acct['get']('withdraw')(5)
14
```

Nosso sistema de objetos construído sobre dicionários é bastante parecido, na implementação, com o sistema de objetos embutido do Python. No Python, uma instância de qualquer classe definida pelo usuário tem um atributo especial `__dict__`, que guarda em um dicionário os atributos locais daquele objeto, de modo muito semelhante ao nosso dicionário `attributes`. O Python se diferencia porque distingue certos métodos especiais que interagem com funções embutidas para garantir que essas funções se comportem corretamente com argumentos de muitos tipos diferentes. As funções que operam sobre tipos diferentes são o assunto da próxima seção.
