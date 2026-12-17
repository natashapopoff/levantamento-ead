export const META_ALUNOS = 12;

export const CONTATO_ALTERACAO = "Natasha nos grupos de Ciência da Computação ou pelo e-mail emaildanatashapopoff@gmail.com";

export const firebaseConfig = {
  apiKey: "AIzaSyBBFG_yD8MUSYmUEMerWa8vDBoH7FfIyog",
  authDomain: "levantamento-ead.firebaseapp.com",
  projectId: "levantamento-ead",
  storageBucket: "levantamento-ead.firebasestorage.app",
  messagingSenderId: "762946702273",
  appId: "1:762946702273:web:01ca9a28fef118006dbd40"
};

export const MATERIAS = [
  // 1º Período
  { id: "AEDI", codigo: "AEDI", nome: "Algoritmos e Estrutura de Dados I", periodo: 1 },
  { id: "DT", codigo: "DT", nome: "Digital Transformation", periodo: 1 },
  { id: "STTI", codigo: "STTI", nome: "Seminários Temáticos em Tecnologia e Inovação", periodo: 1 },

  // 2º Período
  { id: "DWFE", codigo: "DWFE", nome: "Desenvolvimento de Aplicação Web Front-End", periodo: 2 },
  { id: "DI_CC", codigo: "DI_CC", nome: "Design de Interação", periodo: 2 },
  { id: "PO_CC", codigo: "PO_CC", nome: "Português", periodo: 2 },
  { id: "TMP", codigo: "TMP", nome: "Técnicas de Modelagem de Problemas", periodo: 2 },
  { id: "GAAL", codigo: "GAAL", nome: "Geometria Analítica e Álgebra Linear", periodo: 2 },
  { id: "PP_CC", codigo: "PP_CC", nome: "Paradigmas de Programação", periodo: 2 },

  // 3º Período
  { id: "BD_E", codigo: "BD_E", nome: "Banco de Dados", periodo: 3 },
  { id: "DWBE", codigo: "DWBE", nome: "Desenvolvimento de Aplicação na Web Back-End", periodo: 3 },
  { id: "ESP_E", codigo: "ESP_E", nome: "Estatística e Probabilidade", periodo: 3 },
  { id: "PIN", codigo: "PIN", nome: "Projeto Interdisciplinar", periodo: 3 },
  { id: "AEDII", codigo: "AEDII", nome: "Algoritmos e Estrutura de Dados II", periodo: 3 },
  { id: "CALCI", codigo: "CALCI", nome: "Cálculo I", periodo: 3 },

  // 4º Período
  { id: "DD", codigo: "DD", nome: "Direito Digital", periodo: 4 },
  { id: "AEDIII", codigo: "AEDIII", nome: "Algoritmos e Estrutura de Dados III", periodo: 4 },
  { id: "CALC_II", codigo: "CALC_II", nome: "Cálculo II", periodo: 4 },
  { id: "CS", codigo: "CS", nome: "Computador e Sociedade", periodo: 4 },
  { id: "EMP", codigo: "EMP", nome: "Empreendedorismo", periodo: 4 },
  { id: "ISLD", codigo: "ISLD", nome: "Sistemas Lógicos Digitais", periodo: 4 },

  // 5º Período
  { id: "AOC_I", codigo: "AOC I", nome: "Arquitetura e Organização de Computadores I", periodo: 5 },
  { id: "DDM", codigo: "DDM", nome: "Desenvolvimento para Dispositivos Móveis", periodo: 5 },
  { id: "ENS", codigo: "ENS", nome: "Engenharia de Software", periodo: 5 },
  { id: "PAA", codigo: "PAA", nome: "Projeto e Análise de Algoritmos", periodo: 5 },
  { id: "TG", codigo: "TG", nome: "Teoria de Grafos", periodo: 5 },

  // 6º Período
  { id: "RC", codigo: "RC", nome: "Rede de Computadores", periodo: 6 },
  { id: "AOC_II", codigo: "AOC II", nome: "Arquitetura e Organização de Computadores II", periodo: 6 },
  { id: "ES", codigo: "ES", nome: "Estágio Supervisionado", periodo: 6 },
  { id: "FTC", codigo: "FTC", nome: "Fundamentos Teóricos da Computação", periodo: 6 },
  { id: "MC", codigo: "MC", nome: "Metodologia Científica", periodo: 6 },
  { id: "POP", codigo: "POP", nome: "Pesquisa Operacional", periodo: 6 },

  // 7º Período
  { id: "CPL", codigo: "CPL", nome: "Compiladores", periodo: 7 },
  { id: "GTI", codigo: "GTI", nome: "Gerência de Tecnologia da Informação", periodo: 7 },
  { id: "IA", codigo: "IA", nome: "Inteligência Artificial", periodo: 7 },
  { id: "SISOP", codigo: "SISOP", nome: "Sistemas Operacionais", periodo: 7 },
  { id: "TCI", codigo: "TCI", nome: "Trabalho de Conclusão I", periodo: 7 },

  // 8º Período
  { id: "SEGINF", codigo: "SEGINF", nome: "Segurança da Informação", periodo: 8 },
  { id: "CIED", codigo: "CIED", nome: "Ciência de Dados", periodo: 8 },
  { id: "CP_E", codigo: "CP_E", nome: "Computação Paralela", periodo: 8 },
  { id: "PID", codigo: "PID", nome: "Processamento de Imagens Digitais", periodo: 8 },
  { id: "TCII", codigo: "TCII", nome: "Trabalho de Conclusão II", periodo: 8 }
];

export const MATERIAS_MAP = Object.fromEntries(MATERIAS.map(m => [m.id, m]));

export function escapeHtml(str = "") {
  return String(str).replace(/[&<>"']/g, s => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[s]));
}