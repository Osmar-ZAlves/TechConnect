/* =====================================================
   videos.js - VIDEOAULAS DE CADA PARTE DO CURSO
   Cada curso tem uma lista com um link por aula, na MESMA ORDEM
   das aulas que estão em aulas.js.

   Como usar:
     - Cole o link de um vídeo do YouTube (ou de uma playlist)
       na posição da aula. Exemplo:
         "https://www.youtube.com/watch?v=XXXXXXXXXXX"
     - Se deixar "" (vazio), o botão "Assistir aula" abre uma busca
       no YouTube com o nome do curso + o nome da aula, para o aluno
       achar a videoaula certa.
   ===================================================== */
const VIDEOS = {
    "logica":         ["", "", "", "", "", ""],      // 6 aulas
    "python":         ["", "", "", "", "", ""],      // 6 aulas
    "html-css":       ["", "", "", "", "", ""],      // 6 aulas
    "javascript":     ["", "", "", "", "", ""],      // 6 aulas
    "git":            ["", "", "", "", ""],          // 5 aulas
    "banco-de-dados": ["", "", "", "", ""],          // 5 aulas
    "java":           ["", "", "", "", "", ""],      // 6 aulas
    "nodejs":         ["", "", "", "", ""],          // 5 aulas
    "redes":          ["", "", "", "", ""],          // 5 aulas
    "seguranca":      ["", "", "", ""]               // 4 aulas
};
