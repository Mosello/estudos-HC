/* =========================================================================
   PAINEL DE ESTUDOS — HERMENÊUTICA CONSTITUCIONAL (2º Bimestre)
   Prof. Adriano Sant'Ana Pedra | FDV
   Conteúdo extraído de: cadernos da Lavinya Coutinho e provas (FDV 2022)
   ========================================================================= */

/* -------------------------------------------------------------------------
   1) RESUMOS — organizados por grandes temas
   ------------------------------------------------------------------------- */
const RESUMOS = [
  {
    id: "legitimidade",
    titulo: "Legitimidade democrática da Justiça Constitucional",
    icone: "⚖️",
    blocos: [
      {
        h: "O problema central",
        p: "Numa democracia constitucional, o destino dos atos normativos não depende só das instâncias eletivas (Legislativo e Executivo, eleitos pelo povo), mas também das decisões da Justiça Constitucional (instância contramajoritária). A maior crítica à Justiça Constitucional é a suposta falta de legitimidade democrática: juízes não eleitos derrubam leis feitas por eleitos. A norma constitucional não se resume ao texto — exige interpretação — e os juízes são também 'juízes da Constituição'."
      },
      {
        h: "O paradoxo (André Ramos Tavares)",
        p: "O paradoxo da Justiça Constitucional é a convivência entre sua ampla aceitação e seu contínuo questionamento democrático, o que impõe a construção incessante de limites precisos de sua atuação. Há países sem tribunal constitucional; onde existe, há controvérsia sobre seu lugar e sua legitimidade. É preciso proteger direitos fundamentais mesmo contra a vontade da maioria, pois às vezes há uma 'ditadura da maioria' que ataca direitos."
      },
      {
        h: "4 dimensões/elementos da legitimidade",
        lista: [
          "1) Legitimidade pela ESCOLHA: legitimidade indireta (escolha dos membros). No Brasil, o Presidente (eleito) indica, e o Senado (eleito) aprova o ministro do STF. Exige pluralismo político-ideológico, diversidade (regional, étnica, de gênero) e a adequação do modelo de composição — sem perder os requisitos da CF (reputação ilibada e notável saber jurídico).",
          "2) Legitimidade pela PREVISÃO NA CONSTITUIÇÃO: a CF prevê que o STF é o guardião da Constituição e a ele compete o controle de constitucionalidade. No Brasil há também o controle difuso pelos juízes ordinários. Crítica: a competência muitas vezes é autoatribuída.",
          "3) Legitimidade MATERIAL: 'sociedade aberta dos intérpretes da Constituição' (Peter Häberle). Pluralidade de intérpretes — orgânicos (Judiciário, Administração, legislador) e não orgânicos (doutrina). A decisão deve ser fundamentada e dialogar com a sociedade vivente (Mark Tushnet: a Constituição deve ser 'retomada' pelo povo — constitucionalismo popular). Mecanismos: ação popular de inconstitucionalidade (Kelsen/Alemanha) e amicus curiae ('amigo da corte').",
          "4) Legitimidade pelo CONTEÚDO da decisão: a decisão deve proteger as minorias (papel contramajoritário). Direitos fundamentais como 'trunfos' contra a maioria (Dworkin). Há interdependência: não há democracia sem direitos fundamentais, nem direitos fundamentais sem ambiente democrático."
        ]
      },
      {
        h: "Autocontenção",
        p: "Se quem guarda a Constituição é o próprio Tribunal, o que ocorre quando ele não observa esses elementos? O Tribunal Constitucional precisa de autocontenção (self-restraint)."
      }
    ]
  },
  {
    id: "controle",
    titulo: "Controle de Constitucionalidade",
    icone: "🏛️",
    blocos: [
      {
        h: "Fundamentos",
        lista: [
          "Supremacia da Constituição: norma hierarquicamente superior; nenhuma norma pode contrariá-la.",
          "Rigidez constitucional: alterar a Constituição é mais difícil que alterar leis comuns (processo mais solene).",
          "Fundamento de validade (Kelsen): a lei superior (Constituição) é o fundamento de validade da lei inferior — Constituição no topo da pirâmide.",
          "1ª Constituição brasileira a prever o controle: a de 1891 (Rui Barbosa)."
        ]
      },
      {
        h: "Tipos de inconstitucionalidade",
        lista: [
          "Vício FORMAL: vício de procedimento (como a norma foi feita). Ex.: matéria penal é competência exclusiva da União; Estado/Município não pode legislar sobre ela.",
          "Vício MATERIAL: vício de conteúdo (o que a norma determina). Ocorre quando o conteúdo viola princípios fundamentais da Constituição."
        ]
      },
      {
        h: "Sistemas (quanto ao órgão)",
        lista: [
          "Controle político.",
          "Controle judicial (judicial review) — principal no Brasil.",
          "Controle misto."
        ]
      },
      {
        h: "Meios — PREVENTIVO x REPRESSIVO",
        lista: [
          "PREVENTIVO: durante a elaboração da lei (no processo legislativo). Ex.: CCJ – Comissão de Constituição e Justiça (art. 58, CF); veto jurídico do Chefe do Executivo (art. 66, §1º, CF). Envolve Legislativo e Executivo (e excepcionalmente o Judiciário).",
          "REPRESSIVO: a norma já está em vigor. Divide-se em difuso e concentrado."
        ]
      },
      {
        h: "Controle DIFUSO (incidental)",
        lista: [
          "Realizado por qualquer juiz/tribunal competente;",
          "Pedido incidental (incide sobre uma questão principal);",
          "Situação concreta;",
          "Legitimidade: pessoa com direito lesado (parte do processo);",
          "Eficácia inter partes (entre as partes);",
          "Sem efeito vinculante;",
          "Repercussão geral: se reconhecida pelo STF, a decisão passa a valer para todos os tribunais (tende ao erga omnes)."
        ]
      },
      {
        h: "Controle CONCENTRADO",
        lista: [
          "Realizado pelo STF;",
          "Pedido principal;",
          "Situação abstrata;",
          "Legitimidade: rol do art. 103, CF/88;",
          "Eficácia erga omnes (para todos);",
          "Possui efeito vinculante;",
          "Modulação dos efeitos: ex tunc (retroage), ex nunc (a partir da decisão), pro futuro.",
          "Parâmetro: sempre o texto constitucional em vigor."
        ]
      },
      {
        h: "Ações do controle concentrado",
        lista: [
          "ADI — Ação Direta de Inconstitucionalidade: leis posteriores à Constituição atual.",
          "ADPF — Arguição de Descumprimento de Preceito Fundamental: alcança normas anteriores à CF e protege apenas preceitos FUNDAMENTAIS (ex.: vida, saúde, meio ambiente, direitos e garantias individuais).",
          "ADC — Ação Declaratória de Constitucionalidade: confirma a constitucionalidade de uma lei sob suspeita.",
          "Lei estadual e municipal podem ser declaradas inconstitucionais pelo STF (ex.: lei da vaquejada)."
        ]
      },
      {
        h: "Matrizes formadoras",
        lista: [
          "Modelo norte-americano: caso Marbury v. Madison (1803), Chief Justice John Marshall — controle DIFUSO, caso a caso.",
          "Modelo austríaco/europeu continental: Hans Kelsen — controle CONCENTRADO, preocupado com a norma e não com o caso concreto.",
          "O Brasil é inspirado nos DOIS modelos (sistema misto/combinado)."
        ]
      }
    ]
  },
  {
    id: "democracia",
    titulo: "Democracia Constitucional",
    icone: "🗳️",
    blocos: [
      {
        h: "Conceitos de democracia",
        lista: [
          "Governo em que o poder e a responsabilidade cívica são exercidos por todos os cidadãos, direta ou indiretamente.",
          "Rousseau: vontade geral (volonté générale).",
          "Montesquieu: limitação do poder — vontade da maioria COM limitação. Há questões que a maioria não pode decidir.",
          "Bobbio (formalista): democracia é o conjunto de regras que estabelece quem decide e com quais procedimentos."
        ]
      },
      {
        h: "Dimensões da democracia",
        lista: [
          "FORMAL: decisão da maioria, em igualdade de posições.",
          "PROCEDIMENTAL: as 'regras do jogo' impactam as escolhas (ex.: maioria relativa).",
          "SUBSTANCIAL: conteúdo da decisão; preocupa-se com a 'esfera do indecível' — aquilo que não se pode decidir (proibido decidir) e aquilo que se é obrigado a decidir. Ex.: Dworkin."
        ]
      },
      {
        h: "Tipos de democracia",
        lista: [
          "DIRETA: participação de todos (plebiscito, iniciativa popular, ação popular).",
          "INDIRETA (representativa): o povo elege representantes.",
          "SEMIDIRETA (participativa): combina participação direta + representação — é o modelo do Brasil (art. 1º, parágrafo único, CF/88: 'todo poder emana do povo, que o exerce por meio de representantes eleitos ou diretamente')."
        ]
      },
      {
        h: "Visões críticas",
        lista: [
          "Claude Lefort: a democracia deve ser inventada cotidianamente — criação ininterrupta de novos direitos. 'Uma sociedade justa é aquela em que a questão da justiça permanece constantemente aberta.'",
          "A democracia é um projeto aberto; a ausência de debate e de conflito de ideias não é democracia. O problema está em anular a diferença (totalitarismo).",
          "Democracia liberal representativa (séc. XVIII): mercado livre + liberdade para todos desenvolverem suas capacidades."
        ]
      },
      {
        h: "Instrumentos de democracia direta (art. 14, CF)",
        lista: [
          "PLEBISCITO: consulta popular ANTES da decisão (pergunta mais simples).",
          "REFERENDO: consulta popular APÓS a decisão (ratifica/rejeita).",
          "INICIATIVA POPULAR: apresentação de projeto de lei pelo povo (art. 61, §2º) — 1% do eleitorado nacional, em ao menos 5 Estados, com não menos de 0,3% de cada. Começa pela Câmara.",
          "Também: recall (revogação de mandato), ação popular e outras formas.",
          "Caráter vinculante das consultas: a maioria da doutrina entende que vinculam; em geral são facultativas (salvo previsão constitucional)."
        ]
      }
    ]
  },
  {
    id: "direitos-politicos",
    titulo: "Direitos Políticos, Sufrágio e Voto",
    icone: "✋",
    blocos: [
      {
        h: "Direitos políticos",
        p: "Prerrogativas/poderes de intervenção dos cidadãos ativos no governo do país, direta ou indiretamente (Pimenta Bueno). São o jus civitatis. Incluem: escolher representantes, ser escolhido, decidir em consultas populares, iniciativa popular, ação popular, organizar e participar de partidos. A participação política inclui também o controle social e a fiscalização (prestação de contas)."
      },
      {
        h: "Sufrágio (≠ voto)",
        lista: [
          "Sufrágio = direito público subjetivo de natureza política (eleger, ser eleito, participar do poder estatal). 'Sufragium' = aprovação, apoio.",
          "VOTO = instrumento de exercício do sufrágio. NÃO confundir os dois.",
          "Extensão: universal (no Brasil, quase universal — só maiores de 16) x restrito (censitário, por renda; capacitário, por capacidade intelectual — ambos superados).",
          "Igualdade: igual ('one man, one vote') x desigual (plural, múltiplo, familiar). No Brasil é igualitário."
        ]
      },
      {
        h: "Características do voto no Brasil",
        lista: [
          "Direito e cláusula pétrea (art. 60, CF);",
          "Secreto; Igual; Livre; Personalíssimo; Periódico;",
          "Obrigatório (é um dever fundamental).",
          "Resumo: secreto, direto, universal e periódico."
        ]
      },
      {
        h: "Capacidade eleitoral (art. 14, CF)",
        lista: [
          "ATIVA (votar): nacionalidade brasileira (exceção: portugueses); idade mínima 16 anos; alistamento; não ser conscrito.",
          "PASSIVA (ser votado) (art. 14, §3º): nacionalidade; idade mínima conforme o cargo; alistamento; pleno exercício dos direitos políticos; domicílio eleitoral; filiação partidária; não incidir em inelegibilidade."
        ]
      },
      {
        h: "Restrição de direitos políticos",
        lista: [
          "IMPEDIMENTOS (capacidade passiva): inelegibilidade absoluta (inalistáveis e analfabetos — art. 14, §4º) e relativa (motivos funcionais/reeleição §5º e §6º; parentesco até 2º grau §7º; domicílio; militares; LC 64/1990 e LC 135/2010 – Ficha Limpa).",
          "PRIVAÇÃO (art. 15 — vedada a CASSAÇÃO; só perda ou suspensão): PERDA (cancelamento de naturalização por sentença transitada em julgado; perda da nacionalidade por aquisição de outra; recusa de obrigação a todos imposta + prestação alternativa, art. 5º, VIII / art. 15, IV). SUSPENSÃO (incapacidade civil absoluta; condenação criminal transitada em julgado; improbidade administrativa, art. 37, §4º)."
        ]
      }
    ]
  },
  {
    id: "deveres",
    titulo: "Deveres Fundamentais",
    icone: "📜",
    blocos: [
      {
        h: "Ideia central",
        p: "'Quem dá a missa deve dar as armas': a Constituição deve manter condições para efetivar o que ordena. Os deveres fundamentais se prestam à realização dos direitos fundamentais — são custos/sacrifícios (financeiros, via tributos, e de esforço pessoal). Abarcam pessoas físicas e jurídicas. A mera atuação do Estado não basta: os indivíduos também devem agir."
      },
      {
        h: "Por que o tema é 'esquecido'",
        lista: [
          "Receio de que um dever fundamental sirva a um regime totalitário;",
          "Visão de que deveres restringem a liberdade (direitos de 1ª dimensão).",
          "Ainda assim é tema central, pois dá suporte aos direitos fundamentais."
        ]
      },
      {
        h: "Fundamento: princípio da solidariedade",
        p: "A CF fala de 'sociedade livre, justa e solidária' — fundamento geral dos deveres. Só há liberdade se houver solidariedade (alteridade: só sou livre se o outro também for). A solidariedade normativa é uma dívida (obrigação), não mera caridade/doação."
      },
      {
        h: "Onde se localizam (precisam estar na Constituição)",
        lista: [
          "EXPLÍCITO: dever de votar (art. 14, §1º);",
          "IMPLÍCITO: pagar tributos;",
          "TRATADOS internacionais de direitos humanos incorporados."
        ]
      },
      {
        h: "Deveres como cláusula pétrea (com cautela)",
        lista: [
          "Art. 60, §4º — limites materiais ao poder de reforma. A doutrina alarga 'direitos individuais' para 'direitos fundamentais'.",
          "Enquanto um dever for IMPRESCINDÍVEL para realizar um direito fundamental, ele é cláusula pétrea/limite ao reformador. Se deixar de ser imprescindível, só então pode ser revogado."
        ]
      },
      {
        h: "Intermediação do legislador e omissão",
        lista: [
          "Normas constitucionais têm textura aberta → exigem o legislador infraconstitucional para definir condutas e consequências.",
          "Inconstitucionalidade por OMISSÃO: o legislador deixa de exigir o que a Constituição autoriza/ordena.",
          "No descumprimento de dever fundamental não há necessariamente punição direta — as consequências estão na legislação infraconstitucional. Ex.: dever/direito de votar → inadimplência com o Estado."
        ]
      }
    ]
  }
];

/* -------------------------------------------------------------------------
   2) SLIDES — apresentação navegável
   ------------------------------------------------------------------------- */
const SLIDES = [
  { tipo: "capa", titulo: "Hermenêutica Constitucional", sub: "2º Bimestre • Prof. Adriano Sant'Ana Pedra • FDV", nota: "Painel de estudos: legitimidade da justiça constitucional, controle de constitucionalidade, democracia, direitos políticos e deveres fundamentais." },
  { tipo: "secao", titulo: "1. Legitimidade Democrática da Justiça Constitucional" },
  { titulo: "O problema", bullets: [
    "Juízes não eleitos podem derrubar leis feitas por eleitos.",
    "A norma constitucional não se resume ao texto: exige interpretação.",
    "Maior crítica: falta de legitimidade democrática.",
    "É preciso proteger direitos fundamentais até contra a 'ditadura da maioria'."
  ]},
  { titulo: "O paradoxo (André Ramos Tavares)", bullets: [
    "Ampla aceitação + contínuo questionamento democrático.",
    "Impõe a construção incessante de limites de atuação.",
    "Convivência harmoniosa entre instâncias eletivas e contramajoritárias."
  ]},
  { titulo: "4 dimensões da legitimidade", bullets: [
    "1) Pela ESCOLHA dos membros (indireta; pluralismo; diversidade).",
    "2) Pela PREVISÃO na Constituição (STF = guardião).",
    "3) MATERIAL (sociedade aberta dos intérpretes – Häberle; amicus curiae).",
    "4) Pelo CONTEÚDO (proteção das minorias; direitos como trunfos – Dworkin)."
  ]},
  { titulo: "Chave: autocontenção", bullets: [
    "Se o próprio Tribunal guarda a Constituição, precisa de autocontenção (self-restraint).",
    "Decisão sempre fundamentada e em diálogo com a sociedade vivente.",
    "Tushnet: a Constituição deve ser 'retomada' pelo povo (constitucionalismo popular)."
  ]},
  { tipo: "secao", titulo: "2. Controle de Constitucionalidade" },
  { titulo: "Fundamentos", bullets: [
    "Supremacia da Constituição (norma superior).",
    "Rigidez constitucional (mudança mais difícil).",
    "Kelsen: Constituição é fundamento de validade das demais normas.",
    "1ª CF a prever controle: 1891 (Rui Barbosa)."
  ]},
  { titulo: "Vícios e meios", bullets: [
    "Vício FORMAL = procedimento; vício MATERIAL = conteúdo.",
    "PREVENTIVO: durante o processo legislativo (CCJ; veto jurídico).",
    "REPRESSIVO: norma já em vigor → difuso ou concentrado."
  ]},
  { titulo: "Difuso x Concentrado", bullets: [
    "DIFUSO: qualquer juiz; incidental; concreto; inter partes; sem efeito vinculante.",
    "CONCENTRADO: STF; principal; abstrato; erga omnes; vinculante; art. 103.",
    "Concentrado admite modulação: ex tunc, ex nunc, pro futuro."
  ]},
  { titulo: "Ações e matrizes", bullets: [
    "ADI (leis pós-CF) • ADPF (preceitos fundamentais; normas pré-CF) • ADC.",
    "EUA: Marbury v. Madison (1803), Marshall → DIFUSO.",
    "Áustria: Kelsen → CONCENTRADO. Brasil combina os dois."
  ]},
  { tipo: "secao", titulo: "3. Democracia Constitucional" },
  { titulo: "Conceitos", bullets: [
    "Rousseau: vontade geral. Montesquieu: limitação do poder.",
    "Bobbio: regras de quem decide e como.",
    "Dimensões: formal, procedimental e substancial (esfera do indecível)."
  ]},
  { titulo: "Tipos e instrumentos", bullets: [
    "Direta, indireta (representativa) e semidireta (Brasil – art. 1º, p. único).",
    "Plebiscito (antes) • Referendo (depois) • Iniciativa popular (art. 61, §2º).",
    "Lefort: democracia inventada cotidianamente; conflito é legítimo."
  ]},
  { tipo: "secao", titulo: "4. Direitos Políticos, Sufrágio e Voto" },
  { titulo: "Sufrágio ≠ Voto", bullets: [
    "Sufrágio = direito (eleger, ser eleito, participar do poder).",
    "Voto = instrumento de exercício do sufrágio.",
    "No Brasil: secreto, direto, universal, periódico, obrigatório (dever)."
  ]},
  { titulo: "Capacidade e restrições", bullets: [
    "ATIVA (votar) x PASSIVA (ser votado) – art. 14.",
    "Impedimentos: inelegibilidade absoluta (analfabetos/inalistáveis) e relativa.",
    "Privação (art. 15): vedada a cassação; só perda ou suspensão."
  ]},
  { tipo: "secao", titulo: "5. Deveres Fundamentais" },
  { titulo: "Deveres fundamentais", bullets: [
    "Servem à realização dos direitos fundamentais (custos: tributos e esforço pessoal).",
    "Fundamento: princípio da solidariedade ('livre, justa e solidária').",
    "Explícito (votar), implícito (tributos), tratados de direitos humanos.",
    "Podem ser cláusula pétrea enquanto imprescindíveis a um direito fundamental."
  ]},
  { tipo: "capa", titulo: "Bons estudos! 🎯", sub: "Revise pelos flashcards e teste-se no bate-bola", nota: "Toda decisão constitucional legítima precisa de escolha democrática, previsão, abertura material e conteúdo protetor das minorias." }
];

/* -------------------------------------------------------------------------
   3) FLASHCARDS — frente/verso (clique para virar)
   ------------------------------------------------------------------------- */
const FLASHCARDS = [
  { tema: "Legitimidade", q: "Qual é o 'paradoxo da Justiça Constitucional' (André Ramos Tavares)?", a: "A convivência entre sua ampla aceitação e seu contínuo questionamento democrático, o que impõe a construção incessante de limites precisos de sua atuação." },
  { tema: "Legitimidade", q: "Quais são as 4 dimensões/elementos da legitimidade democrática da Justiça Constitucional?", a: "1) Pela escolha dos membros; 2) Pela previsão na Constituição; 3) Material (sociedade aberta dos intérpretes); 4) Pelo conteúdo da decisão (proteção das minorias)." },
  { tema: "Legitimidade", q: "Como se dá a 'legitimidade pela escolha' do STF no Brasil?", a: "Legitimidade indireta: o Presidente (eleito) indica e o Senado (eleito) aprova. Exige pluralismo político-ideológico e diversidade, mantidos os requisitos da CF: reputação ilibada e notável saber jurídico." },
  { tema: "Legitimidade", q: "O que é a 'sociedade aberta dos intérpretes da Constituição'?", a: "Ideia (Häberle) de que quem vivencia a Constituição tem o papel de interpretá-la. Intérpretes orgânicos (Judiciário, Administração, legislador) e não orgânicos (doutrina). Base da legitimidade material." },
  { tema: "Legitimidade", q: "O que é amicus curiae?", a: "'Amigo da corte': terceiro (especialista, organização, entidade) que apresenta argumentos/informações relevantes ao tribunal, sem ser parte do processo. Elemento de legitimidade material." },
  { tema: "Legitimidade", q: "O que significa 'direitos fundamentais como trunfos contra a maioria'?", a: "Proposta (ligada a Dworkin) de frear o ímpeto da maioria no poder: certos direitos protegem as minorias e não podem ser negados, ainda que a maioria queira. A decisão constitucional tem papel contramajoritário." },
  { tema: "Controle", q: "O que é supremacia da Constituição?", a: "A Constituição é norma hierarquicamente superior; nenhuma norma pode contrariá-la. Para Kelsen, é o fundamento de validade das demais normas (topo da pirâmide)." },
  { tema: "Controle", q: "Diferencie vício formal e vício material.", a: "Formal = vício de procedimento (como a norma foi feita; ex.: Estado legislando sobre matéria penal). Material = vício de conteúdo (o que a norma determina; viola princípios fundamentais)." },
  { tema: "Controle", q: "Diferencie controle preventivo e repressivo.", a: "Preventivo: durante a elaboração da lei (CCJ – art. 58; veto jurídico – art. 66, §1º). Repressivo: norma já em vigor (difuso ou concentrado)." },
  { tema: "Controle", q: "Características do controle DIFUSO.", a: "Qualquer juiz competente; pedido incidental; situação concreta; legitimado é a parte lesada; eficácia inter partes; sem efeito vinculante; pode ganhar repercussão geral." },
  { tema: "Controle", q: "Características do controle CONCENTRADO.", a: "Realizado pelo STF; pedido principal; situação abstrata; legitimados do art. 103; eficácia erga omnes; efeito vinculante; admite modulação (ex tunc, ex nunc, pro futuro)." },
  { tema: "Controle", q: "Diferencie ADI, ADPF e ADC.", a: "ADI: leis posteriores à CF atual. ADPF: alcança normas anteriores à CF e protege só preceitos fundamentais. ADC: confirma a constitucionalidade de lei sob suspeita." },
  { tema: "Controle", q: "Quais as matrizes formadoras do controle no Brasil?", a: "Norte-americano (Marbury v. Madison, 1803, Marshall) = difuso; austríaco/europeu (Kelsen) = concentrado. O Brasil combina os dois (sistema misto)." },
  { tema: "Controle", q: "O que é modulação dos efeitos?", a: "Quando o STF altera os efeitos temporais da decisão (ex tunc/retroativo, ex nunc/a partir da decisão, pro futuro), para evitar insegurança jurídica." },
  { tema: "Democracia", q: "Diferencie democracia direta, indireta e semidireta.", a: "Direta: participação de todos (plebiscito, iniciativa popular). Indireta: representantes eleitos. Semidireta: combina as duas — modelo do Brasil (art. 1º, p. único, CF)." },
  { tema: "Democracia", q: "Diferencie plebiscito e referendo.", a: "Plebiscito: consulta popular ANTES da decisão. Referendo: consulta popular APÓS a decisão (ratifica ou rejeita)." },
  { tema: "Democracia", q: "O que é a dimensão SUBSTANCIAL da democracia?", a: "Refere-se ao conteúdo da decisão e à 'esfera do indecível': aquilo que não se pode decidir (proibido) e aquilo que se é obrigado a decidir. Associada a Dworkin." },
  { tema: "Democracia", q: "Quais os requisitos da iniciativa popular (art. 61, §2º)?", a: "Assinatura de 1% do eleitorado nacional, distribuído por ao menos 5 Estados, com não menos de 0,3% dos eleitores de cada um. Começa pela Câmara." },
  { tema: "Direitos Políticos", q: "Qual a diferença entre sufrágio e voto?", a: "Sufrágio = direito público subjetivo (eleger, ser eleito, participar do poder). Voto = instrumento de exercício do sufrágio. Não são sinônimos." },
  { tema: "Direitos Políticos", q: "Quais as características do voto no Brasil?", a: "Direito e cláusula pétrea (art. 60); secreto, direto, igual, livre, personalíssimo, periódico, universal e obrigatório (dever fundamental)." },
  { tema: "Direitos Políticos", q: "Diferencie capacidade eleitoral ativa e passiva.", a: "Ativa: direito de votar (16 anos, alistamento, nacionalidade...). Passiva: direito de ser votado (art. 14, §3º: idade conforme o cargo, filiação partidária, domicílio, sem inelegibilidade)." },
  { tema: "Direitos Políticos", q: "O que diz o art. 15 da CF sobre direitos políticos?", a: "É vedada a CASSAÇÃO de direitos políticos; só há PERDA ou SUSPENSÃO nos casos previstos (ex.: condenação criminal transitada em julgado, improbidade, recusa de obrigação a todos imposta)." },
  { tema: "Direitos Políticos", q: "O que é inelegibilidade absoluta?", a: "Impedimento de ser eleito que atinge inalistáveis e analfabetos (art. 14, §4º). A relativa decorre de motivos funcionais, parentesco, domicílio etc." },
  { tema: "Deveres", q: "Para que servem os deveres fundamentais?", a: "Para a realização dos direitos fundamentais. São custos/sacrifícios (financeiros via tributos e de esforço pessoal). A atuação do Estado sozinha não basta." },
  { tema: "Deveres", q: "Qual o fundamento geral dos deveres fundamentais?", a: "O princípio da solidariedade ('sociedade livre, justa e solidária'). Solidariedade normativa = dívida/obrigação, não mera caridade." },
  { tema: "Deveres", q: "Onde os deveres fundamentais podem estar previstos?", a: "Explícito (dever de votar, art. 14, §1º), implícito (pagar tributos) e em tratados internacionais de direitos humanos incorporados." },
  { tema: "Deveres", q: "Quando um dever fundamental é cláusula pétrea?", a: "Enquanto for IMPRESCINDÍVEL para a realização de um direito fundamental (art. 60, §4º). Se deixar de ser imprescindível, só então pode ser revogado." },
  { tema: "Deveres", q: "O que é inconstitucionalidade por omissão do legislador?", a: "Quando o legislador deixa de elaborar/exigir a conduta que a Constituição autoriza ou ordena, frustrando o comando constitucional de um dever ou direito." }
];

/* -------------------------------------------------------------------------
   4) PERGUNTAS / PROVAS — questões reais das avaliações (FDV 2022)
   ------------------------------------------------------------------------- */
const PROVAS = [
  {
    n: "1ª Questão", fonte: "SEFAZ/BA – FGV/2022",
    enunciado: "João, defensor da monarquia, é infenso à organização das estruturas estatais com base em ideais republicanos. Editada a Lei federal nº XX, que impôs à generalidade dos adultos (salvo óbice físico/psíquico) a obrigação de desempenhar atividade de interesse público por curto período, João redigiu um manifesto e negou-se a cumprir a obrigação legal. João agiu de modo:",
    alternativas: [
      "lícito, mas deve cumprir a prestação alternativa que estiver fixada em lei.",
      "ilícito, pois ninguém pode deixar de cumprir obrigação legal de caráter geral.",
      "lícito, pois ninguém pode ser compelido a exercer uma função pública contra a sua vontade.",
      "ilícito, pois apenas por motivo de crença religiosa poderia deixar de cumprir obrigação legal de caráter geral.",
      "lícito, pois a todos é assegurado o direito de não cumprir obrigação legal de caráter geral, desde que seja cumprida prestação alternativa fixada em regulamento."
    ],
    correta: 4,
    justificativa: "Escusa de consciência (art. 5º, VIII, CF): ninguém será privado de direitos por convicção filosófica/política, salvo se invocá-las para eximir-se de obrigação legal a todos imposta E recusar-se a cumprir prestação alternativa fixada em lei. A recusa é lícita desde que cumprida a prestação alternativa; a perda de direitos políticos só ocorre se também recusar a alternativa (art. 15, IV)."
  },
  {
    n: "2ª Questão", fonte: "TCU – FGV/2022",
    enunciado: "O grupo GEXX defende que os direitos fundamentais de 1ª dimensão são normalmente veiculados em normas de eficácia plena, sendo o conflito entre eles resolvido no plano da validade. O grupo GEZZ sustenta que os de 2ª dimensão são veiculados em normas de eficácia contida e, por carecerem de integração legislativa, não produzem qualquer efeito até a regulamentação. O júri conclui, corretamente, que o GEXX:",
    alternativas: [
      "erra apenas ao afirmar que o conflito entre os de 1ª dimensão é resolvido no plano da validade, enquanto o GEZZ erra apenas ao defender que os de 2ª são veiculados em normas de eficácia contida.",
      "está totalmente certo, enquanto o GEZZ erra ao afirmar que os de 2ª dimensão são de eficácia contida e não produzem efeitos.",
      "erra apenas ao afirmar que os de 1ª dimensão são de eficácia plena, enquanto o GEZZ erra ao dizer que os de 2ª não produzem efeitos até a regulamentação.",
      "está totalmente certo, enquanto o GEZZ erra apenas ao afirmar que os de 2ª dimensão não produzem efeitos até regulamentação.",
      "erra apenas ao afirmar que o conflito entre os de 1ª dimensão é resolvido no plano da validade, enquanto o GEZZ está totalmente certo."
    ],
    correta: 4,
    justificativa: "Conflito entre direitos fundamentais NÃO se resolve no plano da validade (como antinomias de regras), mas por PONDERAÇÃO no caso concreto (dimensão de peso – princípios). Logo o GEXX erra nesse ponto. Quanto ao GEZZ: normas de eficácia contida produzem efeitos desde já (são de aplicabilidade direta, mas podem ser restringidas depois) — por isso, a afirmação de que 'não produzem efeito até a regulamentação' está errada. A alternativa correta (E) parte da leitura da banca de que o GEZZ estaria certo; o ponto firme da questão é o erro do GEXX sobre o plano da validade. Foco do estudo: conflito de direitos fundamentais = ponderação, não validade."
  },
  {
    n: "3ª Questão", fonte: "PC/RJ – CESPE/CEBRASPE/2022",
    enunciado: "Acerca dos direitos fundamentais, assinale a opção correta:",
    alternativas: [
      "A fundamentalidade material dos direitos fundamentais decorre de serem eles elemento constitutivo da Constituição material, contendo decisões fundamentais sobre a estrutura básica do Estado e da sociedade.",
      "A noção de fundamentalidade material não permite a abertura da Constituição a outros direitos fundamentais não constantes do seu texto.",
      "A noção de fundamentalidade formal não permite a abertura da Constituição a outros direitos fundamentais não constantes do seu texto.",
      "A fundamentalidade material não possui aplicabilidade imediata.",
      "A noção de fundamentalidade formal dos direitos fundamentais não os submete aos limites formais e materiais do poder de reforma constitucional."
    ],
    correta: 0,
    justificativa: "Fundamentalidade FORMAL = posição no topo do ordenamento (técnica): estão na Constituição, submetem-se aos limites de reforma e vinculam os poderes. Fundamentalidade MATERIAL = conteúdo/decisões essenciais sobre a estrutura do Estado e da sociedade, e PERMITE a abertura a direitos fora do texto (art. 5º, §2º). Macete do caderno: Formal → técnica/EC; Material → conteúdo/interpretação."
  },
  {
    n: "4ª Questão", fonte: "PC/RJ – CESPE/CEBRASPE/2022",
    enunciado: "Com relação à teoria dos direitos fundamentais e sua aplicação no direito constitucional brasileiro, assinale a opção correta:",
    alternativas: [
      "Segundo a jurisprudência, os direitos fundamentais são absolutos, inalienáveis e imprescritíveis, cabendo ao intérprete o dever de concordância prática para acomodar os conflitos.",
      "A superproteção do art. 60, §4º, IV (direitos e garantias individuais) limita-se ao disposto no art. 5º, em deferência ao princípio democrático.",
      "Os tratados internacionais de direitos humanos, após a EC nº 45/2004, devem seguir o mesmo procedimento de emenda à Constituição para que possam ser incorporados ao direito brasileiro.",
      "Os direitos fundamentais de primeira geração (dimensão) são denominados direitos sociais, que demandam um fazer do Estado, e foram inaugurados com as revoluções burguesas do século XVIII.",
      "O método de solução de conflitos entre direitos fundamentais é a ponderação; o legislador, por força do princípio democrático, pode resolver conflitos por meio da lei, efetuando a ponderação em abstrato."
    ],
    correta: 4,
    justificativa: "A (errada): direitos fundamentais NÃO são absolutos. D (errada): 1ª geração = direitos de liberdade/civis e políticos (um não fazer do Estado), não sociais. C (errada): seguir o rito de emenda é uma FACULDADE (art. 5º, §3º) para ganhar status de emenda — não é obrigatório para a incorporação. E (correta): o método é a ponderação; e o legislador pode, por força do princípio democrático, fazer a ponderação em abstrato por meio da lei. Atenção: o gabarito oficial da banca apontou a letra C como correta em algumas versões — confira o ponto polêmico sobre §3º do art. 5º. O ponto seguro de estudo é a distinção das gerações/dimensões e o caráter NÃO absoluto dos direitos."
  },
  {
    n: "5ª Questão", fonte: "DPE/CE – FCC/2022",
    enunciado: "A CF preconiza que a lei disporá sobre hipóteses e condições em que o poder público dará assistência aos herdeiros e dependentes carentes de pessoas vitimadas por crime doloso (art. 245, CF). Não foi criada a lei regulamentadora. Diante da omissão, a Defensoria Pública tem legitimidade para ajuizar:",
    alternativas: [
      "mandados de injunção individuais para cada interessado, mas a Defensoria não tem legitimidade para ADO nem para mandado de injunção coletivo.",
      "mandado de injunção coletivo para suprir a omissão em relação a todos os necessitados, sem prejuízo da representação individual, mas a Defensoria não tem legitimidade para ADO por omissão.",
      "mandados de injunção individuais, mas a Defensoria não tem legitimidade para ADO nem para injunção coletiva, pois sua legitimidade se limita aos direitos coletivos stricto sensu.",
      "tanto ADO quanto mandado de injunção coletivo para suprir a omissão, sem prejuízo da representação individual.",
      "mandados de injunção individuais, mas a Defensoria não tem legitimidade para ADO e tampouco para injunção coletiva, pois tal remédio só admite a propositura pelo indivíduo diretamente interessado."
    ],
    correta: 1,
    justificativa: "A Defensoria Pública TEM legitimidade para o mandado de injunção COLETIVO (Lei 13.300/2016 admite legitimados coletivos, incluindo a Defensoria na defesa de necessitados), sem prejuízo das injunções individuais. Mas NÃO está no rol do art. 103 da CF, por isso não pode propor ADO (Ação Direta de Inconstitucionalidade por Omissão). Gabarito: B."
  },
  {
    n: "6ª Questão (discursiva)", fonte: "ADPF nº 854 – PSOL",
    enunciado: "A ADPF nº 854 foi proposta pelo PSOL por reputar violados, pelas emendas do Relator, os preceitos fundamentais regentes da execução do orçamento público e das finanças públicas, bem como os princípios da legalidade, moralidade, eficiência e publicidade. Responda: (a) o que é um preceito fundamental e (b) quais são os legitimados para propô-la.",
    alternativas: [],
    correta: -1,
    discursiva: true,
    justificativa: "(a) PRECEITO FUNDAMENTAL: são as normas constitucionais de maior relevância e estruturantes do ordenamento — os princípios e regras essenciais que dão identidade à Constituição. Não são todos os dispositivos: abrange os fundamentos e objetivos da República, os princípios constitucionais sensíveis, as cláusulas pétreas e os direitos e garantias fundamentais (ex.: vida, saúde, meio ambiente, direitos e garantias individuais). A ADPF visa evitar ou reparar lesão a esses preceitos. (b) LEGITIMADOS (art. 103, CF, c/c Lei 9.882/1999): os mesmos da ADI — Presidente da República; Mesa do Senado; Mesa da Câmara; Mesa de Assembleia Legislativa/Câmara Distrital; Governador de Estado/DF; Procurador-Geral da República; Conselho Federal da OAB; partido político com representação no Congresso; confederação sindical ou entidade de classe de âmbito nacional. Observação: alguns desses legitimados (entidades de classe, confederações, governadores, mesas legislativas, partidos com base estadual) precisam demonstrar PERTINÊNCIA TEMÁTICA; outros são universais. O PSOL, como partido com representação no Congresso, é legitimado universal."
  }
];

/* -------------------------------------------------------------------------
   5) BATE-BOLA — perguntas rápidas (revela resposta)
   ------------------------------------------------------------------------- */
const BATEBOLA = [
  { q: "Quem é o guardião da Constituição no Brasil?", a: "O STF." },
  { q: "Marbury v. Madison é matriz de qual controle?", a: "Difuso (modelo norte-americano)." },
  { q: "Kelsen é matriz de qual controle?", a: "Concentrado (modelo austríaco/europeu)." },
  { q: "Plebiscito é antes ou depois da decisão?", a: "Antes." },
  { q: "Referendo é antes ou depois da decisão?", a: "Depois." },
  { q: "Efeito do controle difuso?", a: "Inter partes (sem efeito vinculante, em regra)." },
  { q: "Efeito do controle concentrado?", a: "Erga omnes, com efeito vinculante." },
  { q: "Qual artigo traz o rol de legitimados do controle concentrado?", a: "Art. 103 da CF/88." },
  { q: "ADPF serve para normas anteriores ou posteriores à CF?", a: "Alcança normas anteriores à CF (e protege preceitos fundamentais)." },
  { q: "ADI serve para normas anteriores ou posteriores à CF?", a: "Posteriores à Constituição atual." },
  { q: "Vício de procedimento é vício formal ou material?", a: "Formal." },
  { q: "Vício de conteúdo é vício formal ou material?", a: "Material." },
  { q: "Sufrágio e voto são a mesma coisa?", a: "Não: sufrágio é o direito; voto é o instrumento de exercício." },
  { q: "Idade mínima para a capacidade eleitoral ativa no Brasil?", a: "16 anos." },
  { q: "A CF permite cassação de direitos políticos?", a: "Não: é vedada a cassação; só perda ou suspensão (art. 15)." },
  { q: "Quem são os inelegíveis absolutos?", a: "Inalistáveis e analfabetos (art. 14, §4º)." },
  { q: "Modelo de democracia do Brasil?", a: "Semidireta (participativa) — art. 1º, parágrafo único." },
  { q: "Qual o fundamento geral dos deveres fundamentais?", a: "O princípio da solidariedade." },
  { q: "Dever de votar é dever explícito ou implícito?", a: "Explícito (art. 14, §1º)." },
  { q: "Pagar tributos é dever explícito ou implícito?", a: "Implícito." },
  { q: "Conflito entre direitos fundamentais se resolve como?", a: "Por ponderação no caso concreto — não no plano da validade." },
  { q: "Direitos fundamentais são absolutos?", a: "Não. São relativos (podem ser restringidos/ponderados)." },
  { q: "1ª dimensão de direitos fundamentais corresponde a quê?", a: "Liberdades/direitos civis e políticos (um 'não fazer' do Estado)." },
  { q: "2ª dimensão de direitos fundamentais corresponde a quê?", a: "Direitos sociais, econômicos e culturais (um 'fazer' do Estado)." },
  { q: "Quem propõe a indicação de ministro do STF e quem aprova?", a: "O Presidente indica; o Senado aprova." },
  { q: "O que é amicus curiae?", a: "'Amigo da corte' — terceiro que leva informações/argumentos ao tribunal." },
  { q: "O que é modulação ex nunc?", a: "Efeitos a partir da decisão (não retroage)." },
  { q: "O que é modulação ex tunc?", a: "Efeitos retroativos (desde a origem da norma)." },
  { q: "Qual a 1ª Constituição brasileira a prever controle de constitucionalidade?", a: "A de 1891 (Rui Barbosa)." },
  { q: "Requisito numérico da iniciativa popular?", a: "1% do eleitorado nacional, em pelo menos 5 Estados, com 0,3% de cada." }
];
