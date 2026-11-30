/* =====================================================
   script.js - LÓGICA PRINCIPAL DO SITE TECHCONNECT
   Este arquivo roda em TODAS as páginas.

   Ordem do arquivo (siga esta ordem para explicar):
     1. Tema e versão (computador / celular)
     2. Funções auxiliares (textos, progresso, links de vídeo e Instagram)
     3. Cabeçalho, menu e rodapé
     4. Login e cadastro (objeto Conta)
     5. Páginas: carrossel, lista de cursos, curso, aula e contato
     6. Acabamento (voltar ao topo, animações, certificado)
     7. Inicialização (liga tudo)

   Os dados vêm de outros arquivos carregados antes deste:
     data.js   -> CURSOS, TRILHAS, EQUIPE, REDES
     aulas.js  -> AULAS (conteúdo de cada aula)
     videos.js -> VIDEOS (link da videoaula de cada aula)
   ===================================================== */


/* =====================================================
   1. TEMA E VERSÃO (computador / celular)
   ===================================================== */

const dentroDoQuadro = window.self !== window.top;    // true quando a página está dentro da "moldura de celular"
const visaoSalva = localStorage.getItem("tc_visao");  // "computador", "celular" ou nada (automático)
const telaPequena = window.innerWidth <= 768;

// Qual versão está valendo agora (usado para marcar o botão no menu).
const visaoAtual = dentroDoQuadro || visaoSalva === "celular" || (telaPequena && visaoSalva !== "computador")
    ? "celular"
    : "computador";

// Em tela grande, a "versão celular" mostra o site dentro de uma moldura de celular.
const MODO_CELULAR = !dentroDoQuadro && visaoSalva === "celular" && !telaPequena;

// Troca o tema (claro/escuro) e guarda a escolha no navegador.
function aplicarTema(tema) {
    document.documentElement.dataset.tema = tema;
    localStorage.setItem("tc_tema", tema);
    if (dentroDoQuadro) parent.postMessage("tc-" + tema, "*");  // avisa a página de fora da moldura
}

// Troca entre versão computador e celular (recarrega a página).
function mudarVisao(visao) {
    if (dentroDoQuadro) {
        if (visao === "computador") parent.postMessage("tc-computador", "*");
        return;
    }
    localStorage.setItem("tc_visao", visao);
    location.reload();
}

// Monta a moldura de celular: o site é aberto de novo dentro de um iframe.
function montarQuadroCelular() {
    document.body.className = "palco";
    document.body.innerHTML = `
        <div class="celular"><iframe src="${location.href}" title="Versão celular do site"></iframe></div>
        <button type="button" class="btn-contorno" id="voltar-pc">Voltar para a versão computador</button>`;

    const quadro = document.querySelector(".celular iframe");

    document.getElementById("voltar-pc").addEventListener("click", () => mudarVisao("computador"));

    // Mensagens vindas da página que está dentro da moldura.
    window.addEventListener("message", e => {
        if (e.source !== quadro.contentWindow) return;
        if (e.data === "tc-computador") mudarVisao("computador");
        if (e.data === "tc-claro" || e.data === "tc-escuro") document.documentElement.dataset.tema = e.data.slice(3);
    });
}

// Num celular de verdade, "computador" abre o site com a largura de um PC.
if (!dentroDoQuadro && telaPequena && visaoSalva === "computador") {
    document.querySelector('meta[name="viewport"]').setAttribute("content", "width=1200");
}

if (MODO_CELULAR) {
    montarQuadroCelular();
}

// O número de aulas de cada curso vem do arquivo aulas.js
CURSOS.forEach(c => { c.aulas = AULAS[c.id].length; });


/* =====================================================
   O RESTO DO SITE
   Tudo abaixo fica dentro desta função, que só é chamada
   no final do arquivo (e não roda na página de fora da moldura).
   ===================================================== */

async function iniciarSite() {

    // Nome do arquivo da página atual (ex.: "cursos.html"). Serve para marcar o menu.
    const paginaAtual = location.pathname.split("/").pop() || "index.html";

    // Parâmetros do endereço (ex.: curso.html?id=python -> parametros.get("id") = "python").
    const parametros = new URLSearchParams(location.search);


    /* =====================================================
       2. FUNÇÕES AUXILIARES
       ===================================================== */

    // Tira acentos e deixa em minúsculas, para a busca achar "logica" em "Lógica".
    function normalizar(texto) {
        return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    // Troca < > & por códigos HTML, para que um texto digitado nunca vire código na página.
    function escaparHtml(texto) {
        return texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    // Monta o link do Instagram de uma pessoa da equipe.
    // Sem usuário cadastrado no data.js, abre a página inicial do Instagram.
    function linkInstagram(usuario) {
        const limpo = (usuario || "").trim().replace(/^@/, "");
        return limpo ? "https://www.instagram.com/" + encodeURIComponent(limpo) + "/" : "https://www.instagram.com/";
    }

    // Devolve o link da videoaula de uma aula.
    // 1) Se existe um link em videos.js, usa ele.
    // 2) Se não existe, abre uma busca no YouTube com o nome do curso + da aula.
    function linkVideoaula(curso, indice) {
        const linkSalvo = (VIDEOS[curso.id] || [])[indice];
        if (linkSalvo) return linkSalvo;

        const tituloDaAula = AULAS[curso.id][indice][0];
        const busca = `${curso.titulo} ${tituloDaAula} aula`;
        return "https://www.youtube.com/results?search_query=" + encodeURIComponent(busca);
    }

    // HTML do botão "Assistir aula" (usado na página do curso e na página da aula).
    function botaoAssistir(curso, indice) {
        return `<a class="btn-video" href="${linkVideoaula(curso, indice)}" target="_blank" rel="noopener">
                    <span class="material-symbols-outlined icon-xs">play_circle</span>Assistir aula
                </a>`;
    }

    // HTML dos ícones de redes sociais (rodapé e contato). Os links vêm de REDES (data.js).
    function htmlRedesSociais() {
        return `
            <a href="${REDES.instagram}" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
            <a href="${REDES.github}" target="_blank" rel="noopener" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>`;
    }


    /* =====================================================
       3. CABEÇALHO, MENU E RODAPÉ
       (repetidos em todas as páginas)
       ===================================================== */

    // Logo em SVG + texto (usado no cabeçalho e no rodapé).
    const LOGO = `
        <svg class="logo-icon" width="28" height="28" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="5" cy="12" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="19" cy="19" r="2"/>
            <line x1="7" y1="12" x2="17" y2="6"/><line x1="7" y1="12" x2="17" y2="18"/>
        </svg>
        <span class="logo-text">Tech<span class="logo-highlight">Connect</span></span>`;

    // Devolve " active" se o link é da página atual (deixa o item do menu destacado).
    function classeAtiva(arquivo) {
        const naPaginaDeCurso = arquivo === "cursos.html" && paginaAtual === "curso.html";
        return paginaAtual === arquivo || naPaginaDeCurso ? " active" : "";
    }

    function montarCabecalho() {
        document.getElementById("site-header").outerHTML = `
        <header class="header">
            <div class="header-container">
                <a href="index.html" class="logo">${LOGO}</a>

                <nav class="main-nav">
                    <ul class="nav-list">
                        <li><a href="index.html" class="nav-link${classeAtiva("index.html")}">Início</a></li>
                        <li><a href="cursos.html" class="nav-link${classeAtiva("cursos.html")}">Cursos</a></li>
                        <li><a href="index.html#por-que" class="nav-link">Como funciona</a></li>
                        <li><a href="index.html#contato" class="nav-link">Contato</a></li>
                    </ul>
                </nav>

                <div class="header-actions">
                    <form class="search-box" id="form-busca" action="cursos.html" role="search">
                        <input type="search" name="q" id="busca" class="search-input"
                               placeholder="Buscar cursos" aria-label="Buscar cursos" autocomplete="off">
                        <span class="material-symbols-outlined search-icon icon-xs" aria-hidden="true">search</span>
                    </form>
                    <div class="conta-area" id="conta-area"></div>
                </div>

                <button type="button" class="btn-hamb" id="btn-hamb" aria-label="Abrir menu" aria-expanded="false">
                    <span></span><span></span><span></span>
                </button>
                ${htmlPainel()}
            </div>
        </header>`;
    }

    function montarRodape() {
        // Um link para cada trilha, criado a partir da lista TRILHAS (data.js).
        const links = TRILHAS.map(t => `<li><a href="cursos.html?trilha=${t}">${t}</a></li>`).join("");

        document.getElementById("site-footer").outerHTML = `
        <footer class="footer">
            <div class="container footer-container">
                <div class="footer-brand">
                    <a href="index.html" class="logo">${LOGO}</a>
                    <p class="footer-slogan">Programação e informática, de graça e no seu ritmo.</p>
                </div>
                <div class="footer-column">
                    <h4>Navegação</h4>
                    <ul>
                        <li><a href="index.html">Início</a></li>
                        <li><a href="cursos.html">Cursos</a></li>
                        <li><a href="index.html#contato">Contato</a></li>
                    </ul>
                </div>
                <div class="footer-column">
                    <h4>Trilhas</h4>
                    <ul>${links}</ul>
                </div>
                <div class="footer-column">
                    <h4>Redes sociais</h4>
                    <div class="social-links">${htmlRedesSociais()}</div>
                </div>
            </div>
            <p class="footer-copy">&copy; ${new Date().getFullYear()} TechConnect. Todos os direitos reservados.</p>
        </footer>`;
    }

    // Painel que abre nas 3 barrinhas: links (no celular), tema e versão do site.
    function htmlPainel() {
        return `
        <div class="painel" id="painel" hidden>
            <ul class="painel-nav">
                <li><a href="index.html">Início</a></li>
                <li><a href="cursos.html">Cursos</a></li>
                <li><a href="index.html#por-que">Como funciona</a></li>
                <li><a href="index.html#contato">Contato</a></li>
            </ul>

            <p class="painel-titulo">Tema</p>
            <div class="opcoes" data-grupo="tema">
                <button type="button" data-valor="escuro"><span class="material-symbols-outlined icon-xs">dark_mode</span>Escuro</button>
                <button type="button" data-valor="claro"><span class="material-symbols-outlined icon-xs">light_mode</span>Claro</button>
            </div>

            <p class="painel-titulo">Versão do site</p>
            <div class="opcoes" data-grupo="visao">
                <button type="button" data-valor="computador"><span class="material-symbols-outlined icon-xs">computer</span>Computador</button>
                <button type="button" data-valor="celular"><span class="material-symbols-outlined icon-xs">smartphone</span>Celular</button>
            </div>
        </div>`;
    }

    // Faz o botão das 3 barrinhas abrir/fechar o painel e trata as opções de tema e versão.
    function ativarMenu() {
        const botao = document.getElementById("btn-hamb");
        const painel = document.getElementById("painel");

        function alternar(abrir) {
            painel.hidden = !abrir;
            botao.setAttribute("aria-expanded", abrir);
        }

        // Destaca a opção que está valendo agora em cada grupo.
        function marcarOpcoes() {
            painel.querySelectorAll(".opcoes").forEach(grupo => {
                const atual = grupo.dataset.grupo === "tema" ? document.documentElement.dataset.tema : visaoAtual;
                grupo.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.valor === atual));
            });
        }

        botao.addEventListener("click", () => alternar(painel.hidden));
        document.addEventListener("keydown", e => { if (e.key === "Escape") alternar(false); });  // ESC fecha
        document.addEventListener("click", e => {                                                  // clicar fora fecha
            if (!e.target.closest(".header-container")) alternar(false);
        });

        painel.addEventListener("click", e => {
            const opcao = e.target.closest("button[data-valor]");
            if (!opcao) return;

            if (opcao.parentElement.dataset.grupo === "tema") {
                aplicarTema(opcao.dataset.valor);
                marcarOpcoes();
            } else {
                mudarVisao(opcao.dataset.valor);
            }
        });

        marcarOpcoes();
    }


    /* =====================================================
       4. LOGIN E CADASTRO (objeto Conta)
       O Supabase guarda as contas e mantém a sessão do usuário.
       O nome fica nos metadados da conta, junto à autenticação.
       ===================================================== */

    const Conta = (() => {
        let usuarioAtual = null;

        // Janela com as abas Entrar e Criar conta.
        const modal = document.createElement("dialog");
        modal.className = "modal";
        modal.innerHTML = `
            <button type="button" class="modal-fechar" aria-label="Fechar">✕</button>
            <div class="abas">
                <button type="button" class="aba" data-aba="entrar">Entrar</button>
                <button type="button" class="aba" data-aba="cadastro">Criar conta</button>
            </div>
            <form id="form-entrar" class="form-conta">
                <label>E-mail <input type="email" name="email" required autocomplete="email"></label>
                <label>Senha <input type="password" name="senha" required autocomplete="current-password"></label>
                <p class="erro" role="alert"></p>
                <button type="submit" class="btn-hero">Entrar</button>
            </form>
            <form id="form-cadastro" class="form-conta">
                <label>Nome <input type="text" name="nome" required minlength="2" autocomplete="name"></label>
                <label>E-mail <input type="email" name="email" required autocomplete="email"></label>
                <label>Senha <input type="password" name="senha" required minlength="6" autocomplete="new-password"></label>
                <label>Confirmar senha <input type="password" name="confirmar" required autocomplete="new-password"></label>
                <p class="erro" role="alert"></p>
                <button type="submit" class="btn-hero">Criar conta</button>
            </form>`;
        document.body.appendChild(modal);

        const formEntrar = modal.querySelector("#form-entrar");
        const formCadastro = modal.querySelector("#form-cadastro");

        // Converte o usuário do Supabase para o formato usado pelo restante do site.
        function converterUsuario(user) {
            if (!user) return null;
            return {
                id: user.id,
                email: user.email,
                nome: user.user_metadata?.nome || user.user_metadata?.name || user.email?.split("@")[0] || "Aluno"
            };
        }

        // Recupera a sessão salva pelo Supabase quando a página abre.
        async function inicializar() {
            const { data, error } = await window.supabaseClient.auth.getSession();
            if (error) console.error("Não foi possível recuperar a sessão:", error.message);
            usuarioAtual = converterUsuario(data?.session?.user);
            window.supabaseClient.auth.onAuthStateChange((_evento, session) => {
                usuarioAtual = converterUsuario(session?.user);
                atualizarCabecalho();
            });
        }

        function usuarioLogado() {
            return usuarioAtual;
        }

        function traduzirErro(erro, contexto) {
            const mensagem = (erro?.message || "").toLowerCase();
            if (mensagem.includes("already registered") || mensagem.includes("already been registered") || mensagem.includes("user already exists")) return "Este e-mail já está cadastrado. Entre com sua conta.";
            if (mensagem.includes("invalid login credentials") || mensagem.includes("invalid credentials")) return "E-mail ou senha incorretos.";
            if (mensagem.includes("password should be at least") || mensagem.includes("weak_password")) return "A senha precisa ter pelo menos 6 caracteres.";
            if (mensagem.includes("email not confirmed")) return "Confirme seu e-mail para continuar.";
            if (mensagem.includes("rate limit")) return "Muitas tentativas. Aguarde um pouco e tente novamente.";
            if (mensagem.includes("network") || mensagem.includes("fetch")) return "Não foi possível conectar. Verifique sua internet e tente novamente.";
            return contexto === "cadastro" ? "Não foi possível criar a conta. Confira os dados e tente novamente." : "Não foi possível entrar. Confira os dados e tente novamente.";
        }

        function mostrarErro(form, mensagem) {
            form.querySelector(".erro").textContent = mensagem;
        }

        function abrir(aba = "entrar") {
            formEntrar.hidden = aba !== "entrar";
            formCadastro.hidden = aba !== "cadastro";
            modal.querySelectorAll(".aba").forEach(b => b.classList.toggle("on", b.dataset.aba === aba));
            modal.querySelectorAll(".erro").forEach(p => (p.textContent = ""));
            if (!modal.open) modal.showModal();
        }

        function atualizarCabecalho() {
            const area = document.getElementById("conta-area");
            if (!area) return;
            if (usuarioAtual) {
                const primeiroNome = usuarioAtual.nome.split(" ")[0];
                area.innerHTML = `<span class="saudacao">Olá, ${escaparHtml(primeiroNome)}</span>
                    <button type="button" class="btn-contorno" data-sair>Sair</button>`;
            } else {
                area.innerHTML = `<button type="button" class="btn-contorno" data-abrir="entrar">Entrar</button>
                    <button type="button" class="btn-login" data-abrir="cadastro">Criar conta</button>`;
            }
        }

        async function entrar(evento) {
            evento.preventDefault();
            const email = formEntrar.email.value.trim().toLowerCase();
            const senha = formEntrar.senha.value;
            const { data, error } = await window.supabaseClient.auth.signInWithPassword({ email, password: senha });
            if (error) return mostrarErro(formEntrar, traduzirErro(error, "login"));
            usuarioAtual = converterUsuario(data.user);
            concluir(formEntrar);
        }

        async function cadastrar(evento) {
            evento.preventDefault();
            const nome = formCadastro.nome.value.trim();
            const email = formCadastro.email.value.trim().toLowerCase();
            const senha = formCadastro.senha.value;
            if (nome.length < 2) return mostrarErro(formCadastro, "Digite seu nome completo ou pelo menos dois caracteres.");
            if (senha.length < 6) return mostrarErro(formCadastro, "A senha precisa ter pelo menos 6 caracteres.");
            if (senha !== formCadastro.confirmar.value) return mostrarErro(formCadastro, "As senhas não são iguais.");

            const { data, error } = await window.supabaseClient.auth.signUp({
                email,
                password: senha,
                options: { data: { nome } }
            });
            if (error) return mostrarErro(formCadastro, traduzirErro(error, "cadastro"));
            if (!data.session) {
                return mostrarErro(formCadastro, "Conta criada! Se necessário, confirme seu e-mail antes de entrar. Verifique se Confirm email está desligado no Supabase.");
            }
            usuarioAtual = converterUsuario(data.user);
            concluir(formCadastro);
        }

        function concluir(form) {
            form.reset();
            modal.close();
            atualizarCabecalho();
            recarregarSeForPaginaDeCurso();
        }

        async function sair() {
            const { error } = await window.supabaseClient.auth.signOut();
            if (error) console.error("Erro ao sair:", error.message);
            usuarioAtual = null;
            atualizarCabecalho();
            recarregarSeForPaginaDeCurso();
        }

        function recarregarSeForPaginaDeCurso() {
            if (document.getElementById("aula") || document.getElementById("curso")) location.reload();
        }

        formEntrar.addEventListener("submit", entrar);
        formCadastro.addEventListener("submit", cadastrar);
        modal.querySelector(".modal-fechar").addEventListener("click", () => modal.close());
        modal.querySelectorAll(".aba").forEach(b => b.addEventListener("click", () => abrir(b.dataset.aba)));
        modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
        document.addEventListener("click", e => {
            const botaoAbrir = e.target.closest("[data-abrir]");
            if (botaoAbrir) abrir(botaoAbrir.dataset.abrir);
            if (e.target.closest("[data-sair]")) sair();
        });

        return { abrir, usuarioLogado, atualizarCabecalho, inicializar };
    })();

    /* =====================================================
       5. PÁGINAS
       ===================================================== */

    // ---------- 5.1 Progresso do aluno (salvo no navegador, por e-mail) ----------

    function chaveProgresso() {
        const usuario = Conta.usuarioLogado();
        return usuario ? "tc_progresso_" + usuario.email : null;
    }

    // Lista os números das aulas já concluídas de um curso, ex.: [1, 2, 3].
    function lerProgresso(cursoId) {
        const chave = chaveProgresso();
        if (!chave) return [];
        try {
            return (JSON.parse(localStorage.getItem(chave)) || {})[cursoId] || [];
        } catch {
            return [];
        }
    }

    function concluirAula(cursoId, numero) {
        const chave = chaveProgresso();
        const todos = JSON.parse(localStorage.getItem(chave) || "{}");
        const lista = todos[cursoId] || [];
        if (!lista.includes(numero)) lista.push(numero);
        todos[cursoId] = lista;
        localStorage.setItem(chave, JSON.stringify(todos));
    }

    // ---------- 5.2 Card de curso (usado no carrossel, na lista e nos relacionados) ----------

    function criarCard(curso) {
        return `
            <a class="course-card" href="curso.html?id=${curso.id}">
                <div class="course-icon icon-${curso.cor}">
                    <span class="material-symbols-outlined">${curso.icone}</span>
                </div>
                <h3 class="course-title">${curso.titulo}</h3>
                <p class="course-text">${curso.descricao}</p>
                <div class="course-info">
                    <span class="course-level">
                        <span class="material-symbols-outlined icon-xs">signal_cellular_alt</span>${curso.nivel}
                    </span>
                    <span class="course-lessons">
                        <span class="material-symbols-outlined icon-xs">play_circle</span>${curso.aulas} aulas
                    </span>
                </div>
            </a>`;
    }

    // ---------- 5.3 Carrossel da página inicial ----------

    function iniciarCarrossel() {
        const lista = document.getElementById("course-list");
        if (!lista) return;  // esta página não tem carrossel

        const btnAvancar = document.getElementById("btn-next");
        const btnVoltar = document.getElementById("btn-prev");

        lista.innerHTML = CURSOS.map(criarCard).join("");

        // Quanto o carrossel anda a cada clique: a largura de um card + o espaço entre eles.
        const tamanhoDoPasso = () => lista.querySelector(".course-card").offsetWidth + 16;

        // A seta de voltar só aparece depois que a lista andou para a direita.
        function atualizarSetaVoltar() {
            btnVoltar.classList.toggle("oculto", lista.scrollLeft < 10);
        }

        btnAvancar.addEventListener("click", () => {
            const chegouNoFim = lista.scrollLeft + lista.clientWidth >= lista.scrollWidth - 10;
            if (chegouNoFim) {
                lista.scrollTo({ left: 0, behavior: "smooth" });  // no fim, volta para o começo
            } else {
                lista.scrollBy({ left: tamanhoDoPasso(), behavior: "smooth" });
            }
        });

        btnVoltar.addEventListener("click", () => {
            lista.scrollBy({ left: -tamanhoDoPasso(), behavior: "smooth" });
        });

        lista.addEventListener("scroll", atualizarSetaVoltar);
        atualizarSetaVoltar();
    }

    // ---------- 5.4 Página "Cursos" (lista, filtro por trilha, busca e ordenação) ----------

    function iniciarListaDeCursos() {
        const grade = document.getElementById("grid");
        if (!grade) return;  // esta página não é a lista de cursos

        const campoBusca = document.getElementById("busca");
        const filtros = document.getElementById("chips");
        const contagem = document.getElementById("contagem");
        const aviso = document.getElementById("vazio");
        const trilhas = ["Todos", ...TRILHAS];

        // A trilha e a busca podem vir do endereço (cursos.html?trilha=Web&q=python).
        let trilhaEscolhida = parametros.get("trilha") || "Todos";
        campoBusca.value = parametros.get("q") || "";

        // Refaz a lista toda vez que o filtro, a busca ou a ordem mudam.
        function mostrar() {
            const termo = normalizar(campoBusca.value.trim());

            // 1) Filtra por trilha e por texto digitado.
            const resultado = CURSOS.filter(curso => {
                const daTrilha = trilhaEscolhida === "Todos" || curso.trilha === trilhaEscolhida;
                const texto = normalizar(`${curso.titulo} ${curso.descricao} ${curso.trilha}`);
                return daTrilha && texto.includes(termo);
            });

            // 2) Ordena conforme a opção escolhida.
            const ordem = document.getElementById("ordem").value;
            const pesoNivel = { "Iniciante": 1, "Intermediário": 2, "Avançado": 3 };
            if (ordem === "nome")  resultado.sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"));
            if (ordem === "nivel") resultado.sort((a, b) => pesoNivel[a.nivel] - pesoNivel[b.nivel]);
            if (ordem === "aulas") resultado.sort((a, b) => b.aulas - a.aulas);

            // 3) Desenha os cards, a contagem e os botões de trilha.
            grade.innerHTML = resultado.map(criarCard).join("");
            contagem.textContent = resultado.length === 1 ? "1 curso encontrado" : `${resultado.length} cursos encontrados`;
            aviso.hidden = resultado.length > 0;

            filtros.innerHTML = trilhas
                .map(t => `<button class="chip${t === trilhaEscolhida ? " on" : ""}" data-trilha="${t}">${t}</button>`)
                .join("");
        }

        filtros.addEventListener("click", e => {
            if (!e.target.dataset.trilha) return;
            trilhaEscolhida = e.target.dataset.trilha;
            mostrar();
        });

        campoBusca.addEventListener("input", mostrar);
        document.getElementById("ordem").addEventListener("change", mostrar);
        document.getElementById("form-busca").addEventListener("submit", e => {
            e.preventDefault();  // não recarrega a página: só atualiza a lista
            mostrar();
        });

        mostrar();
    }

    // ---------- 5.5 Página de um curso (curso.html?id=python) ----------

    function iniciarPaginaDoCurso() {
        const area = document.getElementById("curso");
        if (!area) return;  // esta página não é a de um curso

        const curso = CURSOS.find(c => c.id === parametros.get("id"));

        if (!curso) {
            area.innerHTML = `<div class="container"><p class="empty">Curso não encontrado. <a class="crumb" href="cursos.html">Ver todos os cursos</a></p></div>`;
            return;
        }

        document.title = `${curso.titulo} - TechConnect`;

        // Até 3 outros cursos da mesma trilha.
        const relacionados = CURSOS
            .filter(c => c.trilha === curso.trilha && c.id !== curso.id)
            .slice(0, 3);

        // Aulas concluídas e a próxima aula a fazer (a primeira que ainda não foi feita).
        const feitas = lerProgresso(curso.id);
        const proxima = AULAS[curso.id].findIndex((_, i) => !feitas.includes(i + 1)) + 1 || 1;

        // Uma linha para cada aula (parte do curso). Cada linha tem DOIS links:
        //   - o título, que abre a aula escrita (aula.html)
        //   - o botão "Assistir aula", que abre a videoaula daquela parte
        const modulos = AULAS[curso.id].map((aula, i) => `
            <div class="module${feitas.includes(i + 1) ? " feito" : ""}">
                <a class="module-link" href="aula.html?curso=${curso.id}&aula=${i + 1}">
                    <b>${feitas.includes(i + 1) ? "✓" : i + 1}</b><span>${aula[0]}</span>
                </a>
                ${botaoAssistir(curso, i)}
            </div>`).join("");

        const blocoRelacionados = relacionados.length === 0 ? "" : `
            <h2 class="section-title sub">Cursos relacionados</h2>
            <div class="grid grid-sem-margem">${relacionados.map(criarCard).join("")}</div>`;

        area.innerHTML = `
            <div class="page-head">
                <div class="container">
                    <a class="crumb" href="cursos.html">← Todos os cursos</a>
                    <div class="course-hero">
                        <div class="course-icon icon-${curso.cor}">
                            <span class="material-symbols-outlined">${curso.icone}</span>
                        </div>
                        <div>
                            <h1 class="titulo-curso">${curso.titulo}</h1>
                            <p>${curso.descricao}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="container course-layout">
                <div>
                    <h2 class="section-title">O que você vai aprender</h2>
                    <div class="sub">${modulos}</div>
                    ${blocoRelacionados}
                </div>

                <aside class="side">
                    <ul>
                        <li>Nível <b>${curso.nivel}</b></li>
                        <li>Aulas <b>${curso.aulas}</b></li>
                        <li>Duração <b>${curso.duracao}</b></li>
                        <li>Trilha <b>${curso.trilha}</b></li>
                        <li>Progresso <b>${feitas.length}/${curso.aulas}</b></li>
                        <li>Preço <b>Gratuito</b></li>
                    </ul>
                    <a href="aula.html?curso=${curso.id}&aula=${proxima}" class="btn-hero" id="btn-comecar">${feitas.length ? "Continuar curso" : "Começar curso"}</a>
                    ${feitas.length === curso.aulas ? '<button type="button" class="btn-contorno btn-certificado" id="btn-certificado">Ver certificado</button>' : ""}
                </aside>
            </div>`;

        // Quem ainda não tem conta é levado para o cadastro.
        document.getElementById("btn-comecar").addEventListener("click", e => {
            if (!Conta.usuarioLogado()) {
                e.preventDefault();
                Conta.abrir("cadastro");
            }
        });
    }

    // ---------- 5.6 Página de uma aula (aula.html?curso=python&aula=2) ----------

    function iniciarPaginaDeAula() {
        const area = document.getElementById("aula");
        if (!area) return;  // esta página não é a de uma aula

        const curso = CURSOS.find(c => c.id === parametros.get("curso"));
        const numero = Number(parametros.get("aula")) || 1;
        const aulas = curso ? AULAS[curso.id] : null;

        // Endereço inválido.
        if (!aulas || !aulas[numero - 1]) {
            area.innerHTML = `<div class="container"><p class="empty">Aula não encontrada. <a class="crumb" href="cursos.html">Ver todos os cursos</a></p></div>`;
            return;
        }

        // Para ver a aula é preciso estar logado.
        if (!Conta.usuarioLogado()) {
            area.innerHTML = `
                <div class="container aviso-login">
                    <h1 class="section-title">Entre para assistir</h1>
                    <p>Crie uma conta gratuita ou entre para acessar as aulas e salvar o seu progresso.</p>
                    <div class="aviso-botoes">
                        <button type="button" class="btn-hero" data-abrir="cadastro">Criar conta</button>
                        <button type="button" class="btn-contorno" data-abrir="entrar">Entrar</button>
                    </div>
                </div>`;
            Conta.abrir("entrar"); // envia o visitante diretamente para a tela de login
            return;
        }

        // Cada aula em aulas.js é: [título, texto, código (opcional)]
        const [titulo, texto, codigo] = aulas[numero - 1];
        const feitas = lerProgresso(curso.id);
        document.title = `${titulo} - ${curso.titulo}`;

        // Lista de aulas na lateral (a atual fica destacada, as feitas ganham um ✓).
        const lateral = aulas.map((aula, i) => {
            const feita = feitas.includes(i + 1);
            return `<a class="item-aula${i + 1 === numero ? " atual" : ""}" href="aula.html?curso=${curso.id}&aula=${i + 1}">
                <span class="material-symbols-outlined icon-xs">${feita ? "check_circle" : "radio_button_unchecked"}</span>${aula[0]}</a>`;
        }).join("");

        // Cada linha do texto vira um parágrafo; o código (se houver) vai num bloco à parte.
        const paragrafos = texto.split("\n").map(p => `<p>${p}</p>`).join("");
        const blocoCodigo = codigo ? `<pre class="codigo">${escaparHtml(codigo)}</pre>` : "";

        // Botões de navegação: na última aula, "Concluir" volta para a página do curso.
        const ultima = numero === aulas.length;
        const destino = ultima ? `curso.html?id=${curso.id}` : `aula.html?curso=${curso.id}&aula=${numero + 1}`;
        const anterior = numero > 1 ? `<a class="btn-contorno" href="aula.html?curso=${curso.id}&aula=${numero - 1}">← Anterior</a>` : "<span></span>";

        area.innerHTML = `
            <div class="container aula-layout">
                <aside class="side lateral">
                    <a class="crumb" href="curso.html?id=${curso.id}">← ${curso.titulo}</a>
                    <p class="lateral-info">${feitas.length} de ${aulas.length} aulas concluídas</p>
                    <div class="barra"><div style="width: ${(feitas.length / aulas.length) * 100}%"></div></div>
                    ${lateral}
                </aside>
                <article class="aula">
                    <p class="aula-numero">Aula ${numero} de ${aulas.length}</p>
                    <h1 class="titulo-curso">${titulo}</h1>
                    ${botaoAssistir(curso, numero - 1)}
                    <div class="aula-texto">${paragrafos}</div>
                    ${blocoCodigo}
                    <div class="aula-nav">
                        ${anterior}
                        <button type="button" class="btn-hero" id="btn-concluir">${ultima ? "Concluir curso" : "Concluir e continuar"}</button>
                    </div>
                </article>
            </div>`;

        // Marca a aula como concluída e vai para a próxima.
        document.getElementById("btn-concluir").addEventListener("click", () => {
            concluirAula(curso.id, numero);
            location.href = destino;
        });
    }

    // ---------- 5.7 Seção de contato (página inicial) ----------

    // Cria a lista de integrantes. Cada um é um link que abre o Instagram da pessoa.
    function montarEquipe() {
        const lugar = document.getElementById("equipe");
        if (!lugar) return;

        lugar.innerHTML = EQUIPE.map(pessoa => `
            <li>
                <a class="pessoa" href="${linkInstagram(pessoa.instagram)}" target="_blank" rel="noopener"
                   aria-label="Abrir o Instagram de ${pessoa.nome}">
                    <span class="avatar">${pessoa.nome[0]}</span>
                    <strong>${pessoa.nome}</strong>
                    <i class="fa-brands fa-instagram pessoa-icone" aria-hidden="true"></i>
                </a>
            </li>`).join("");
    }

    // Ícones de redes sociais da seção de contato (Instagram e GitHub).
    function montarRedesDoContato() {
        const lugar = document.getElementById("redes-contato");
        if (lugar) lugar.innerHTML = htmlRedesSociais();
    }


    /* =====================================================
       6. ACABAMENTO
       Sombra no cabeçalho, voltar ao topo, animações ao rolar,
       números da página inicial e certificado.
       ===================================================== */

    function iniciarAcabamento() {
        const cabecalho = document.querySelector(".header");

        // Link para pular direto ao conteúdo (ajuda quem usa teclado).
        const pular = document.createElement("a");
        pular.className = "pular";
        pular.href = "#";
        pular.textContent = "Pular para o conteúdo";
        pular.addEventListener("click", e => {
            e.preventDefault();
            const principal = document.querySelector("main");
            principal.setAttribute("tabindex", "-1");
            principal.focus();
        });
        document.body.prepend(pular);

        // Botão de voltar ao topo.
        const topo = document.createElement("button");
        topo.type = "button";
        topo.className = "btn-topo";
        topo.setAttribute("aria-label", "Voltar ao topo");
        topo.innerHTML = '<span class="material-symbols-outlined">arrow_upward</span>';
        topo.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
        document.body.appendChild(topo);

        // Ao rolar: o cabeçalho ganha sombra e o botão de topo aparece.
        window.addEventListener("scroll", () => {
            cabecalho.classList.toggle("com-sombra", window.scrollY > 8);
            topo.classList.toggle("visivel", window.scrollY > 500);
        }, { passive: true });

        // Seções aparecem suavemente quando entram na tela.
        const secoes = document.querySelectorAll("main section:not(.hero)");
        secoes.forEach(secao => secao.classList.add("revelar"));

        if ("IntersectionObserver" in window) {
            const observador = new IntersectionObserver(entradas => {
                entradas.forEach(entrada => {
                    if (!entrada.isIntersecting) return;
                    entrada.target.classList.add("visto");
                    observador.unobserve(entrada.target);  // anima só na primeira vez
                });
            }, { threshold: 0.1 });
            secoes.forEach(secao => observador.observe(secao));
        } else {
            secoes.forEach(secao => secao.classList.add("visto"));  // navegador antigo: mostra tudo
        }

        // Faixa de números da página inicial (calculados a partir do data.js).
        const nCursos = document.getElementById("n-cursos");
        if (nCursos) {
            nCursos.textContent = CURSOS.length;
            document.getElementById("n-aulas").textContent = CURSOS.reduce((soma, c) => soma + c.aulas, 0);
            document.getElementById("n-trilhas").textContent = TRILHAS.length;
        }

        // Botão do certificado (só existe na página do curso, depois de concluir tudo).
        const botaoCertificado = document.getElementById("btn-certificado");
        if (botaoCertificado) {
            botaoCertificado.addEventListener("click", () => {
                mostrarCertificado(CURSOS.find(c => c.id === parametros.get("id")));
            });
        }
    }

    // Abre uma janela com o certificado, que pode ser impresso ou salvo em PDF.
    function mostrarCertificado(curso) {
        const usuario = Conta.usuarioLogado();
        const dialogo = document.createElement("dialog");
        dialogo.className = "modal certificado-modal";
        dialogo.innerHTML = `
            <div class="certificado">
                <p class="cert-marca">TechConnect</p>
                <h2>Certificado de conclusão</h2>
                <p>Certificamos que</p>
                <strong class="cert-nome">${escaparHtml(usuario.nome)}</strong>
                <p>concluiu o curso <b>${curso.titulo}</b>, com ${curso.aulas} aulas e carga horária de ${curso.duracao}.</p>
                <p class="cert-data">${new Date().toLocaleDateString("pt-BR")}</p>
            </div>
            <div class="cert-botoes">
                <button type="button" class="btn-hero" data-acao="imprimir">Imprimir / salvar em PDF</button>
                <button type="button" class="btn-contorno" data-acao="fechar">Fechar</button>
            </div>`;
        document.body.appendChild(dialogo);

        dialogo.addEventListener("click", e => {
            const acao = e.target.dataset.acao;
            if (acao === "imprimir") window.print();
            if (acao === "fechar" || e.target === dialogo) { dialogo.close(); dialogo.remove(); }
        });
        dialogo.showModal();
    }


    /* =====================================================
       7. INICIALIZAÇÃO
       Liga tudo. Cada função começa checando se a página atual
       tem a área dela; se não tiver, simplesmente não faz nada.
       ===================================================== */

    await Conta.inicializar(); // recupera a sessão antes de montar as páginas protegidas
    montarCabecalho();       // cabeçalho (todas as páginas)
    Conta.atualizarCabecalho();  // mostra "Entrar / Criar conta" ou "Olá, Nome" no cabeçalho
    montarRodape();          // rodapé (todas as páginas)
    ativarMenu();            // botão das 3 barrinhas, tema e versão

    iniciarCarrossel();      // index.html
    iniciarListaDeCursos();  // cursos.html
    iniciarPaginaDoCurso();  // curso.html
    iniciarPaginaDeAula();   // aula.html
    montarEquipe();          // index.html (contato)
    montarRedesDoContato();  // index.html (contato)
    iniciarAcabamento();     // todas as páginas
}

// Só monta o site se não estivermos na página "de fora" da moldura de celular.
if (!MODO_CELULAR) {
    iniciarSite();
}
