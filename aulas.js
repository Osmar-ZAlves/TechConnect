// Aulas de cada curso. Formato de cada aula: [título, texto, código (opcional)]
// A chave de cada curso é o "id" usado em data.js.
const AULAS = {

logica: [
[`O que é um algoritmo`, `Algoritmo é uma sequência de passos que resolve um problema. Uma receita de bolo, a rota do GPS e a troca de um pneu são exemplos do dia a dia.
Todo programa começa como um algoritmo: antes de escrever código, descreva o que precisa ser feito, em ordem.`],
[`Variáveis e tipos de dados`, `Variável é um espaço na memória com um nome, onde guardamos um valor que pode mudar.
Os tipos mais comuns são inteiro, decimal, texto e lógico (verdadeiro ou falso).`, `nome = "Ana"
idade = 17
maiorDeIdade = falso`],
[`Operadores e expressões`, `Operadores aritméticos (+ - * /) fazem contas, os relacionais (> < ==) comparam valores e os lógicos (e, ou, não) combinam condições.
Uma expressão é qualquer combinação deles que resulta em um valor.`, `total = preco * quantidade
podeEntrar = idade >= 18 e temIngresso`],
[`Condicionais (se / senão)`, `A condicional faz o programa escolher um caminho: se a condição for verdadeira, executa um bloco; se não, executa outro.`, `se nota >= 7
    escreva("Aprovado")
senão
    escreva("Em recuperação")`],
[`Laços de repetição`, `Laços repetem um bloco de código. Use "para" quando souber quantas vezes repetir e "enquanto" quando a repetição depender de uma condição.`, `para i de 1 até 5
    escreva(i)`],
[`Vetores e funções`, `Um vetor guarda vários valores em uma única variável. Uma função é um bloco com nome que pode ser reutilizado quantas vezes você quiser.
Juntos, eles evitam repetir código e deixam o programa organizado.`, `notas = [8, 6, 9]

função media(a, b)
    retorne (a + b) / 2`]
],

python: [
[`Instalando o Python`, `Baixe o instalador em python.org e, no Windows, marque a opção "Add Python to PATH". Depois abra o terminal e confira se a instalação deu certo.`, `python --version`],
[`Entrada e saída de dados`, `print() mostra informações na tela e input() lê o que a pessoa digitar. Atenção: o input() sempre devolve texto; use int() para transformar em número.`, `nome = input("Qual é o seu nome? ")
print("Olá,", nome)`],
[`Listas e dicionários`, `Lista guarda itens em ordem. Dicionário guarda pares de chave e valor, como uma ficha de cadastro.`, `frutas = ["maçã", "uva"]
frutas.append("pera")

aluno = {"nome": "Ana", "idade": 17}
print(aluno["nome"])`],
[`Funções e módulos`, `Funções são criadas com def e devolvem valores com return. Módulos são arquivos com funções prontas, que você traz para o programa com import.`, `def dobro(n):
    return n * 2

import math
print(math.sqrt(dobro(8)))`],
[`Trabalhando com arquivos`, `Use open() para ler e gravar arquivos. O bloco with fecha o arquivo sozinho quando termina, evitando erros.`, `with open("notas.txt", "w") as f:
    f.write("Olá")

with open("notas.txt") as f:
    print(f.read())`],
[`Mini projeto: lista de tarefas`, `Hora de juntar tudo: uma lista, um laço, o input e, se quiser um desafio, o salvamento em arquivo. Tente depois acrescentar a opção de remover tarefas.`, `tarefas = []
while True:
    t = input("Nova tarefa (ou sair): ")
    if t == "sair":
        break
    tarefas.append(t)
print(tarefas)`]
],

"html-css": [
[`Estrutura de uma página`, `Toda página HTML tem um esqueleto: o head guarda informações como título e codificação, e o body guarda o que aparece na tela.`, `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Minha página</title>
</head>
<body>
  <h1>Olá, mundo!</h1>
</body>
</html>`],
[`Textos, links e imagens`, `Use h1 a h6 para títulos, p para parágrafos, a para links e img para imagens. Sempre preencha o alt da imagem: ele ajuda quem usa leitor de tela.`, `<p>Um parágrafo.</p>
<a href="https://exemplo.com">Link</a>
<img src="foto.jpg" alt="Descrição da foto">`],
[`Seletores e cores`, `O CSS escolhe elementos com seletores (por tag, por classe com ponto, por id com #) e muda o visual deles com propriedades como color e background-color.`, `h1 {
  color: #00b4ff;
}
.destaque {
  background-color: #fef3c7;
}`],
[`Flexbox e Grid`, `Flexbox organiza itens em uma linha ou coluna. Grid organiza em linhas e colunas ao mesmo tempo, ideal para galerias.`, `.linha {
  display: flex;
  gap: 16px;
}
.galeria {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}`],
[`Layout responsivo`, `Um site responsivo se adapta a qualquer tela. A ferramenta principal é a media query, que aplica regras só quando a tela atende a uma condição.`, `@media (max-width: 768px) {
  .linha {
    flex-direction: column;
  }
}`],
[`Projeto: página pessoal`, `Monte uma página com seu nome, uma foto, uma lista de hobbies e links para suas redes. Organize com flexbox e use uma media query para ela ficar boa no celular.`]
],

javascript: [
[`Variáveis e funções`, `Use let para valores que mudam e const para valores fixos. Funções agrupam um trecho de código para ser usado várias vezes.`, `let nome = "Ana";
const ano = 2026;

function saudar(pessoa) {
  return "Olá, " + pessoa;
}
console.log(saudar(nome));`],
[`Manipulando o DOM`, `O DOM é a página vista pelo JavaScript. Com querySelector você pega um elemento e pode mudar texto, estilo e classes dele.`, `const titulo = document.querySelector("h1");
titulo.textContent = "Novo título";`],
[`Eventos`, `Eventos são ações da pessoa: clique, digitação, rolagem. Com addEventListener você diz o que fazer quando eles acontecem.`, `botao.addEventListener("click", () => {
  alert("Você clicou!");
});`],
[`Arrays e objetos`, `Arrays guardam listas de valores. Objetos agrupam informações com nome, como uma ficha. Os métodos forEach, map e filter percorrem arrays.`, `const cursos = ["HTML", "CSS", "JS"];
cursos.forEach(c => console.log(c));

const aluno = { nome: "Ana", idade: 17 };`],
[`Consumindo APIs com fetch`, `Uma API entrega dados prontos pela internet, normalmente em formato JSON. O fetch faz o pedido e devolve uma promessa com a resposta.`, `fetch("https://api.exemplo.com/dados")
  .then(r => r.json())
  .then(dados => console.log(dados));`],
[`Projeto: carrossel e menu`, `Este site usa exatamente isso: classList.toggle para abrir e fechar o menu, e scrollBy para mover o carrossel de cursos. Tente refazer os dois do zero.`, `menu.classList.toggle("ativo");
lista.scrollBy({ left: 200, behavior: "smooth" });`]
],

git: [
[`O que é controle de versão`, `Controle de versão guarda o histórico de todas as mudanças do seu projeto. Você pode voltar no tempo, comparar versões e trabalhar em equipe sem sobrescrever o arquivo dos colegas.
O Git é a ferramenta mais usada para isso, e o GitHub é um site para guardar seus repositórios na nuvem.`],
[`add, commit e status`, `Um commit é uma "foto" do projeto. Primeiro você escolhe o que entra nela com add e depois a salva com commit, sempre com uma mensagem clara.`, `git init
git status
git add .
git commit -m "Primeiro commit"`],
[`Branches e merge`, `Branch é uma linha paralela de trabalho. Você cria uma nova funcionalidade sem mexer na versão principal e, quando estiver pronta, junta tudo com merge.`, `git branch nova-funcao
git switch nova-funcao
git switch main
git merge nova-funcao`],
[`Repositórios remotos`, `O repositório remoto fica no GitHub. Com push você envia seus commits para lá e com pull baixa as novidades.`, `git remote add origin URL_DO_REPOSITORIO
git push -u origin main
git pull`],
[`Pull requests`, `O pull request é um pedido para juntar sua branch à principal. A equipe revisa o código, comenta e só depois aprova o merge.
Escreva uma descrição clara do que mudou e por quê.`]
],

"banco-de-dados": [
[`Tabelas e chaves`, `Um banco de dados relacional organiza tudo em tabelas, com colunas (campos) e linhas (registros). A chave primária identifica cada linha de forma única.`, `CREATE TABLE alunos (
  id INT PRIMARY KEY,
  nome VARCHAR(80),
  idade INT
);`],
[`SELECT e filtros`, `O SELECT busca dados. Com WHERE você filtra os resultados e com ORDER BY define a ordem.`, `SELECT nome FROM alunos
WHERE idade >= 18
ORDER BY nome;`],
[`INSERT, UPDATE e DELETE`, `Esses três comandos inserem, alteram e apagam registros. Cuidado: um UPDATE ou DELETE sem WHERE afeta a tabela inteira!`, `INSERT INTO alunos VALUES (1, 'Ana', 17);
UPDATE alunos SET idade = 18 WHERE id = 1;
DELETE FROM alunos WHERE id = 1;`],
[`JOINs`, `O JOIN combina linhas de tabelas diferentes usando uma coluna em comum, como o id do aluno em uma tabela de matrículas.`, `SELECT alunos.nome, cursos.titulo
FROM matriculas
JOIN alunos ON alunos.id = matriculas.aluno_id
JOIN cursos ON cursos.id = matriculas.curso_id;`],
[`Modelagem de dados`, `Modelar é decidir quais tabelas existem e como se relacionam: um aluno faz vários cursos, e um curso tem vários alunos (relação muitos para muitos).
Um bom caminho: liste as entidades, defina os campos de cada uma e ligue tudo por chaves estrangeiras.`]
],

java: [
[`Sintaxe básica`, `Todo programa Java começa pelo método main, dentro de uma classe. Salve o arquivo com o mesmo nome da classe pública.`, `public class Main {
    public static void main(String[] args) {
        System.out.println("Olá, Java!");
    }
}`],
[`Classes e objetos`, `A classe é o molde e o objeto é a coisa criada a partir dele. O construtor define os valores iniciais.`, `class Pessoa {
    String nome;
    Pessoa(String nome) { this.nome = nome; }
}

Pessoa p = new Pessoa("Ana");`],
[`Herança e polimorfismo`, `Uma classe pode herdar de outra com extends e reescrever comportamentos com @Override. Assim, o mesmo método age de formas diferentes em cada classe.`, `class Animal {
    void som() { System.out.println("..."); }
}
class Cachorro extends Animal {
    @Override
    void som() { System.out.println("Au!"); }
}`],
[`Coleções`, `List guarda itens em ordem e Map guarda pares de chave e valor. São bem mais flexíveis que arrays comuns.`, `List<String> nomes = new ArrayList<>();
nomes.add("Ana");

Map<String, Integer> idades = new HashMap<>();
idades.put("Ana", 17);`],
[`Tratamento de erros`, `Erros em tempo de execução viram exceções. Com try e catch você trata o problema e o programa continua funcionando.`, `try {
    int r = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Divisão por zero!");
}`],
[`Projeto: sistema de cadastro`, `Crie as classes Aluno e Curso, guarde os alunos em uma List e faça um menu no console para cadastrar, listar e remover. Depois tente salvar os dados em um arquivo.`]
],

nodejs: [
[`Node e npm`, `Node.js executa JavaScript fora do navegador. O npm é o gerenciador de pacotes: com ele você instala bibliotecas prontas, como o Express.`, `node --version
npm init -y
npm install express`],
[`Criando um servidor`, `Um servidor recebe pedidos (requests) e devolve respostas (responses). Este é o menor servidor possível em Node.`, `const http = require("http");

http.createServer((req, res) => {
  res.end("Olá!");
}).listen(3000);`],
[`Rotas com Express`, `O Express simplifica a criação de rotas: cada endereço e método (GET, POST...) chama uma função que responde.`, `const express = require("express");
const app = express();

app.get("/cursos", (req, res) => {
  res.json([{ id: 1, titulo: "Python" }]);
});

app.listen(3000);`],
[`Conectando ao banco`, `Sua API busca e grava dados em um banco. Para começar, o SQLite é simples, pois fica em um único arquivo. Use sempre consultas preparadas para evitar ataques de SQL injection.`, `const db = require("better-sqlite3")("dados.db");
const cursos = db.prepare("SELECT * FROM cursos").all();`],
[`Autenticação básica`, `Nunca guarde senhas em texto puro: guarde o hash. O bcrypt gera e confere hashes com segurança, e depois do login você pode entregar um token ao usuário.`, `const hash = await bcrypt.hash(senha, 10);
const ok = await bcrypt.compare(senha, hash);`]
],

redes: [
[`O que é uma rede`, `Uma rede é um conjunto de dispositivos conectados para trocar informações. Ela pode ser pequena, como a de uma casa (LAN), ou enorme, como a internet (WAN).
Os dispositivos se comunicam seguindo regras chamadas protocolos.`],
[`IP, DNS e portas`, `O endereço IP identifica um dispositivo na rede. O DNS traduz nomes como "google.com" em endereços IP. As portas indicam qual serviço do dispositivo está sendo acessado: a 80 e a 443, por exemplo, são do site.`],
[`Modelo OSI e TCP/IP`, `Os modelos dividem a comunicação em camadas, cada uma com uma função: do cabo físico até o aplicativo. O TCP/IP, usado na internet, tem quatro: acesso à rede, internet, transporte e aplicação.`],
[`Roteadores e switches`, `O switch liga os dispositivos dentro da mesma rede. O roteador liga redes diferentes, por exemplo a sua casa à internet, e decide por qual caminho cada pacote deve seguir.`],
[`Montando uma rede doméstica`, `Conecte o roteador ao modem, troque a senha padrão, use criptografia WPA2 ou WPA3 no Wi-Fi e dê um nome fácil de identificar à rede. Para testar a conexão, use o comando ping no terminal.`, `ping google.com`]
],

seguranca: [
[`Senhas fortes e verificação em duas etapas`, `Prefira senhas longas e únicas para cada conta, como uma frase com várias palavras. Um gerenciador de senhas ajuda a guardar todas.
Ative a verificação em duas etapas: mesmo que descubram sua senha, ainda precisam do segundo fator.`],
[`Phishing e golpes`, `Phishing é a mensagem falsa que imita um banco, loja ou conhecido para roubar seus dados. Desconfie de urgência, erros de escrita e links estranhos, e confira o endereço antes de clicar.`],
[`Criptografia básica`, `Criptografar é embaralhar uma informação para que só quem tem a chave consiga ler. O cadeado do navegador (HTTPS) indica que a conexão com o site é criptografada.`],
[`Boas práticas no código`, `Nunca coloque senhas ou chaves direto no código nem as envie ao GitHub. Valide tudo que o usuário digitar, use consultas preparadas no banco e mantenha as bibliotecas atualizadas.`]
]
};
