---
title: "1.1 Primeiros Passos"
upstream_sha256: "f1afae3445e98ad7eb2cd6a71e4da75f83168b9a20a35e4aa966cd2feccf1d54"
---

# 1.1 Primeiros Passos

A ciência da computação é uma disciplina acadêmica ampla. Sistemas distribuídos globalmente, teoria, robótica, computação gráfica, segurança, arquitetura de computadores e dezenas de subáreas emergentes ganham novas técnicas e descobertas a cada ano. O rápido progresso da ciência da computação deixou poucos aspectos da vida humana intocados, e os avanços da inteligência artificial estão acelerando ainda mais as mudanças. Comércio, comunicação, ciência, arte, lazer e política tornaram-se domínios computacionais.

O enorme impacto da ciência da computação se deve, em grande parte, a um conjunto elegante e poderoso de ideias fundamentais: toda computação começa por representar informações, especificar a lógica de resolução de problemas que as processa e criar abstrações que dominam a complexidade dessa lógica. Uma linguagem de programação, uma das invenções mais engenhosas e flexíveis da humanidade, é o meio pelo qual essas ideias se expressam. Entender como os programas de computador são escritos e organizados, e como os computadores os executam para realizar processos computacionais, fornece a base necessária para criar novos programas e ampliar ainda mais o impacto da ciência da computação.

Essas ideias fundamentais são ensinadas há muito tempo com o livro clássico *Structure and Interpretation of Computer Programs* ([SICP](https://mitpress.mit.edu/sicp)), de Harold Abelson e Gerald Jay Sussman com Julie Sussman, publicado pela primeira vez em 1984. Este texto se baseia em grande parte nesse livro, cujos autores gentilmente autorizaram a adaptação e a reutilização.

Esta terceira edição de Composing Programs trata de como usar ferramentas de inteligência artificial (IA) para escrever, ampliar e entender programas de computador. Não é preciso nenhuma habilidade humana para pedir a uma IA que escreva programas que já foram descritos de forma completa e precisa. No entanto, criar programas novos e úteis exige que alguém os invente e os descreva, e isso, hoje, muitas vezes requer o mesmo entendimento profundo de representação, lógica, abstração e linguagens de programação necessário para escrever programas do zero. Criar programas pode ser muito mais eficiente agora, já que a IA consegue gerar ou editar um programa grande a partir de uma descrição curta, mas a competência humana para imaginar o projeto de um programa, descrevê-lo com exatidão e aprimorar o resultado das ferramentas de IA continua central no processo de criação de programas. A hora certa de aprender a usar a IA de forma eficaz no desenvolvimento de programas é logo depois de construir esse entendimento básico, e por isso o assunto aparece no fim deste livro.

## Programando em Python {#programming-in-python}

> Uma língua não é algo que se aprende, e sim algo de que se passa a fazer parte.
>
> — [Arika Okrent](https://arikaokrent.com/)

Neste texto, trabalharemos principalmente com a linguagem [Python](https://docs.python.org/3/).

Python é uma linguagem de programação amplamente usada, que conquistou entusiastas de muitas profissões: programadores web, engenheiros de jogos, cientistas, acadêmicos e até projetistas de novas linguagens de programação. Ao aprender Python, você passa a fazer parte de uma comunidade de um milhão de desenvolvedores. As comunidades de desenvolvedores são instituições importantíssimas: seus membros ajudam uns aos outros a resolver problemas, compartilham projetos e experiências e desenvolvem software e ferramentas de forma coletiva. Membros dedicados costumam alcançar fama e grande estima por suas contribuições.

A própria linguagem Python é fruto de uma [grande comunidade de voluntários](https://www.python.org/psf/members/) que se orgulha da [diversidade](https://python.org/community/diversity/) de seus colaboradores. A linguagem foi concebida e implementada pela primeira vez por [Guido van Rossum](https://en.wikipedia.org/wiki/Guido_van_Rossum) no final da década de 1980. O primeiro capítulo de seu [Python 3 Tutorial](https://docs.python.org/3/tutorial/appetite.html) explica por que Python é tão popular entre as muitas linguagens disponíveis hoje.

Python se destaca como linguagem de ensino porque, ao longo de sua história, seus desenvolvedores deram ênfase à legibilidade do código Python para as pessoas, reforçada pelos princípios do [Zen of Python](https://www.python.org/dev/peps/pep-0020/): beleza, simplicidade e legibilidade. Python é particularmente adequada a este texto porque seu amplo conjunto de recursos comporta vários estilos de programação, que vamos explorar.

A melhor maneira de começar a programar em Python é interagir diretamente com o interpretador. Esta seção descreve como instalar o Python 3 e o editor Visual Studio Code, e depois como iniciar uma sessão interativa com o interpretador e começar a programar. Todo esse software é gratuito e usado regularmente por milhões de programadores.

## Instalando o Python 3 {#installing-python-3}

Instale o Python usando o instalador oficial do seu sistema operacional. Escolha sempre uma versão do Python marcada como **stable** que comece com 3, como a 3.14.7. Quanto maior o número da versão, melhor.

**Windows.** Baixe o *Windows installer (64-bit)* na [página de downloads para Windows](https://www.python.org/downloads/windows/) e execute-o. Na primeira tela do instalador, marque a caixa **Add python.exe to PATH** antes de clicar em *Install Now*.

**Mac.** Baixe o *macOS 64-bit universal2 installer* na [página de downloads para macOS](https://www.python.org/downloads/macos/), abra o arquivo `.pkg` baixado e siga as instruções do instalador.

## Instalando e Configurando o Visual Studio Code {#installing-and-configuring-visual-studio-code}

Editores são aplicativos usados para escrever e editar programas. O Visual Studio Code, chamado comumente de VS Code, é o editor mais popular do mundo.

Instale o Visual Studio Code usando o instalador oficial do seu sistema operacional, disponível na [página de download do Visual Studio Code](https://code.visualstudio.com/download).

**Windows.** Baixe o *Windows x64 User Installer* e execute-o.

**Mac.** Baixe o arquivo *Mac Universal*, abra-o e arraste o aplicativo *Visual Studio Code* para a pasta *Applications*.

Quando você abrir o VS Code pela primeira vez e ele pedir que você faça login para usar os recursos de IA do GitHub Copilot ou qualquer outra coisa, basta fechar a janela de login. Não é preciso fazer login no VS Code.

Ainda há dois passos importantes depois que o VS Code estiver instalado e aberto. Se você abrir qualquer um dos exercícios que acompanham esta edição do livro, como um laboratório, uma lista de exercícios ou um projeto de [cs61a.org](http://cs61a.org), esses passos devem acontecer automaticamente. Se, em vez disso, você só quer escrever seus próprios programas, siga estes dois passos:

1. Adicione suporte a Python clicando no ícone *Extensions* ![Ícone de extensões](/img/vscode_extension-6e48208a51b452571a78165ec368c39a.png) na barra lateral esquerda, pesquisando por `python` e instalando a extensão chamada [Python](https://marketplace.visualstudio.com/items?itemName=ms-python.python), publicada pela Microsoft. Ela deve ser a primeira opção e ter uma descrição que começa com “Python language support.”
2. Desative o GitHub Copilot pesquisando por `copilot` e clicando na extensão pré-instalada “GitHub Copilot Chat”. Perto do topo da página que se abre com a descrição da extensão, clique em “Disable AI Features” e feche a página da extensão.

## Sessões Interativas {#interactive-sessions}

Em uma sessão interativa (*interactive session*) de Python, você digita um pouco de *código* Python depois do *prompt*, `>>>`. O interpretador (*interpreter*) do Python lê e executa o que você digita, cumprindo os diversos comandos.

Para iniciar uma sessão interativa dentro do VS Code, primeiro escolha `New Terminal` no menu `Terminal` e depois inicie o interpretador do Python digitando `py` (Windows) ou `python3` (Mac/Linux).

Se você vir o *prompt* do Python, `>>>`, então iniciou a sessão interativa com sucesso. Experimente digitar `2 + 2` e pressionar enter (Windows) ou return (Mac/Linux). Você deve ver a resposta 4.

```python
>>> 2 + 2
4
```

No VS Code, o terminal que executa o interpretador do Python deve ficar mais ou menos assim:

![](/img/vscode_terminal-98f51557563a5065d45757cb3a2f9df1.png)

**Dica.** As setas para cima e para baixo percorrem o histórico do código Python que você escreveu.

## Erros {#errors}

O Python aguarda seus comandos. Incentivamos você a experimentar com a linguagem. No restante deste capítulo, digite as expressões sobre as quais você ler e modifique-as para ver o que acontece. Mas esteja preparado para erros. Embora as linguagens de programação sejam ferramentas poderosas, elas também são extremamente rígidas. Até as menores alterações de grafia e formatação causam erros e resultados inesperados.

Aprender a interpretar erros e diagnosticar a causa de erros inesperados chama-se *depuração* (*debugging*). Alguns princípios que orientam a depuração são:

1. **Teste de forma incremental**: todo programa bem escrito é composto de pequenos componentes modulares que podem ser testados individualmente. Em vez de começar por uma expressão longa e complicada, tente primeiro avaliar suas partes para garantir que o resultado seja o esperado. Essa abordagem ajuda a identificar problemas cedo e a ganhar confiança em seus componentes.
2. **Isole os erros**: um erro na saída de uma instrução costuma ser atribuível a um ponto específico do código. Ao diagnosticar um problema, localize o erro no menor trecho de código possível antes de tentar corrigi-lo.
3. **Verifique suas suposições**: os interpretadores executam suas instruções ao pé da letra, nem mais, nem menos. A saída é inesperada quando o comportamento de um código não corresponde ao que o programador acredita (ou supõe) que seja. Conheça suas suposições e concentre seu esforço de depuração em verificar se elas de fato valem.
4. **Consulte outras pessoas**: você não está sozinho! Se não entender uma mensagem de erro, pergunte a um colega, a um professor, a um mecanismo de busca ou a uma ferramenta de IA. Muito conhecimento valioso de programação é compartilhado ao discutir programas.

Teste incremental, projeto modular, suposições precisas e discussão são temas que se repetem ao longo deste texto. Esperamos que eles também se repitam ao longo da sua carreira em ciência da computação.
