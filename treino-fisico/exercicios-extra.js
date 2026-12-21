// Biblioteca alargada — exercícios e sessões-modelo adicionais.
// Formato compacto: cada linha chama ex(...) com os campos por esta ordem:
//   id, nome, nome em inglês (para pesquisar vídeos), categoria, material, disciplinas,
//   músculos, passos de execução, erros comuns, versão mais fácil, versão mais difícil, dose habitual
// Disciplinas: N = natação, C = ciclismo, R = corrida (ex.: "CR" = ciclismo e corrida).

(function () {
  const D = { N: "natacao", C: "ciclismo", R: "corrida" };
  const ex = (id, nome, nomeEn, categoria, material, disc, musculos, execucao, erros, regressao, progressao, dose) =>
    EXERCICIOS.push({
      id, nome, nomeEn, categoria, material, musculos, execucao, erros, regressao, progressao, dose,
      disciplinas: disc.split("").map((c) => D[c]),
      video: ""
    });

  // ================= FORÇA — MEMBROS INFERIORES =================
  ex("agachamento-barra", "Agachamento com barra", "barbell back squat", "forca", ["ginasio"], "CR", "Quadríceps, glúteos, adutores, core",
    ["Barra apoiada no trapézio, mãos firmes, cotovelos para baixo.", "Inspira, contrai o abdómen e desce com o peito aberto.", "Desce até as coxas ficarem paralelas ou abaixo, joelhos na linha dos pés.", "Sobe empurrando o chão, mantendo a barra sobre o meio do pé."],
    ["Joelhos para dentro", "Tronco a cair à frente na subida", "Calcanhares a levantar"], "Agachamento goblet.", "Mais carga, 3–5 repetições.", "4 × 4–6");
  ex("agachamento-frontal", "Agachamento frontal", "front squat", "forca", ["ginasio"], "CR", "Quadríceps, glúteos, core (anti-flexão)",
    ["Barra apoiada à frente dos ombros, cotovelos altos.", "Desce na vertical mantendo o tronco direito.", "Sobe sem deixar os cotovelos caírem."],
    ["Cotovelos a descer", "Arredondar as costas"], "Agachamento goblet.", "Pausa de 2 s no fundo.", "4 × 4–6");
  ex("peso-morto", "Peso morto convencional", "conventional deadlift", "forca", ["ginasio"], "CR", "Glúteos, isquiotibiais, lombares, dorsal",
    ["Barra sobre o meio do pé, pés à largura da anca.", "Agarra a barra, costas neutras, ombros ligeiramente à frente da barra.", "Empurra o chão e estende anca e joelhos ao mesmo tempo, barra encostada às pernas.", "Desce controlando, anca atrás primeiro."],
    ["Arredondar a lombar", "Barra longe do corpo", "Hiperextensão no topo"], "Peso morto com trap bar ou kettlebell.", "Mais carga, séries de 3–5.", "3–4 × 3–6");
  ex("peso-morto-trap-bar", "Peso morto com trap bar", "trap bar deadlift", "forca", ["ginasio"], "CR", "Quadríceps, glúteos, isquiotibiais",
    ["Dentro da barra hexagonal, pegas ao lado do corpo.", "Anca para trás, costas neutras, peito aberto.", "Sobe até ficar direito e desce controlando."],
    ["Arredondar as costas", "Subir primeiro a anca"], "Kettlebell entre os pés.", "Mais carga ou saída de um bloco baixo.", "4 × 5");
  ex("peso-morto-unilateral", "Peso morto romeno a uma perna", "single leg romanian deadlift", "forca", ["halteres", "peso-corporal"], "CR", "Isquiotibiais, glúteos, estabilizadores da anca e do pé",
    ["De pé numa perna, haltere na mão contrária.", "Inclina o tronco à frente e leva a perna livre atrás, em linha com o tronco.", "Anca virada para o chão; volta contraindo o glúteo."],
    ["Anca a rodar para fora", "Joelho de apoio bloqueado", "Perder o equilíbrio por ir rápido"], "Pé de trás a tocar no chão (kickstand).", "Haltere mais pesado ou pausa em baixo.", "3 × 8 por perna");
  ex("afundo-frente", "Afundo à frente", "forward lunge", "forca", ["peso-corporal", "halteres"], "CR", "Quadríceps, glúteos",
    ["Dá um passo largo à frente e desce até o joelho de trás quase tocar no chão.", "Tronco direito, joelho da frente sobre o pé.", "Empurra com a perna da frente para voltar."],
    ["Passo curto (joelho muito à frente)", "Joelho a cair para dentro"], "Afundo estático (split squat).", "Halteres ou afundo a andar.", "3 × 8 por perna");
  ex("afundo-atras", "Afundo atrás", "reverse lunge", "forca", ["peso-corporal", "halteres"], "CR", "Glúteos, quadríceps",
    ["Dá um passo atrás e desce até o joelho quase tocar no chão.", "Peso sobre a perna da frente.", "Volta empurrando o chão com a perna da frente."],
    ["Tronco a cair à frente", "Empurrar com a perna de trás"], "Amplitude menor.", "Halteres ou pé da frente num degrau (déficit).", "3 × 8 por perna");
  ex("afundo-lateral", "Afundo lateral", "lateral lunge", "forca", ["peso-corporal", "halteres"], "CR", "Adutores, glúteos, quadríceps",
    ["Dá um passo largo para o lado.", "Senta-te na perna que avançou, a outra fica esticada.", "Volta empurrando o chão."],
    ["Calcanhar a levantar", "Joelho à frente da ponta do pé"], "Amplitude menor, mãos num apoio.", "Haltere goblet.", "3 × 8 por lado");
  ex("afundo-andar", "Afundo a andar", "walking lunge", "forca", ["peso-corporal", "halteres"], "CR", "Quadríceps, glúteos, equilíbrio",
    ["Afundo à frente e, em vez de voltar, avança com a perna de trás para o afundo seguinte.", "Mantém o tronco alto e o ritmo controlado."],
    ["Passos estreitos (como numa corda)", "Bater com o joelho no chão"], "Afundo estático.", "Halteres pesados.", "3 × 10 por perna");
  ex("step-up-lateral", "Step-up lateral", "lateral step up", "forca", ["peso-corporal", "halteres"], "CR", "Glúteo médio, quadríceps",
    ["De lado para um banco, pé de cima apoiado.", "Sobe só com essa perna, sem impulso da outra.", "Desce devagar."],
    ["Joelho a cair para dentro", "Impulso com a perna de baixo"], "Degrau mais baixo.", "Halteres ou banco mais alto.", "3 × 8 por perna");
  ex("step-down", "Step-down excêntrico", "eccentric step down", "prevencao", ["peso-corporal"], "R", "Quadríceps, tendão rotuliano, controlo do joelho",
    ["Em cima de um degrau numa perna.", "Desce a outra perna devagar (3 s) até o calcanhar tocar no chão à frente.", "Joelho alinhado com o 2.º dedo do pé; volta a subir."],
    ["Joelho para dentro", "Anca a cair para o lado"], "Degrau baixo.", "Degrau mais alto ou haltere.", "3 × 10 por perna");
  ex("agachamento-espanhol", "Agachamento espanhol", "spanish squat", "prevencao", ["elastico"], "CR", "Quadríceps, tendão rotuliano",
    ["Elástico forte preso a um ponto fixo e atrás dos joelhos.", "Inclina-te para trás e senta-te mantendo as canelas verticais.", "Fica em isometria ou faz repetições lentas."],
    ["Joelhos a avançar", "Elástico demasiado fraco"], "Menor amplitude.", "Isometria mais longa ou com haltere.", "5 × 45 s isometria");
  ex("leg-press", "Leg press", "leg press", "forca", ["ginasio"], "CR", "Quadríceps, glúteos",
    ["Pés à largura da anca a meio da plataforma.", "Desce até cerca de 90° no joelho sem a lombar descolar.", "Empurra sem bloquear os joelhos."],
    ["Lombar a descolar do banco", "Joelhos a cair para dentro"], "Carga leve.", "Unilateral.", "3 × 8–12");
  ex("extensora", "Cadeira extensora", "leg extension", "forca", ["ginasio"], "C", "Quadríceps",
    ["Sentado, eixo da máquina alinhado com o joelho.", "Estende as pernas e pausa 1 s.", "Desce em 3 s."],
    ["Balanço", "Carga excessiva com dor no joelho"], "Unilateral leve.", "Isometria no topo.", "3 × 10–12");
  ex("curl-fitball", "Curl de isquiotibiais na fitball", "stability ball hamstring curl", "forca", ["fitball"], "CR", "Isquiotibiais, glúteos",
    ["Deitado de costas, calcanhares em cima da bola.", "Sobe a anca e puxa a bola para ti dobrando os joelhos.", "Estica devagar sem baixar a anca."],
    ["Anca a cair", "Ir depressa"], "Só a ponte com a bola.", "Uma perna.", "3 × 8–12");
  ex("good-morning", "Good morning", "good morning exercise", "forca", ["ginasio", "elastico"], "CR", "Isquiotibiais, glúteos, lombares",
    ["Barra leve nas costas (ou elástico preso debaixo dos pés e por trás dos ombros, no trapézio — nunca no pescoço).", "Joelhos ligeiramente fletidos, leva a anca atrás.", "Desce o tronco com as costas neutras e volta."],
    ["Arredondar as costas", "Carga a mais"], "Só com um bastão.", "Mais carga.", "3 × 8–10");
  ex("hip-thrust-unilateral", "Hip thrust a uma perna", "single leg hip thrust", "forca", ["peso-corporal", "halteres"], "CR", "Glúteo máximo",
    ["Costas num banco, um pé no chão, a outra perna dobrada no ar.", "Sobe a anca até alinhar com o tronco, sem rodar.", "Pausa 1 s em cima."],
    ["Anca a rodar", "Arquear a lombar"], "Hip thrust a duas pernas.", "Haltere na anca.", "3 × 10 por perna");
  ex("ponte-glutea", "Ponte glútea", "glute bridge", "ativacao", ["peso-corporal"], "CR", "Glúteos",
    ["Deitado de costas, pés no chão à largura da anca.", "Sobe a anca contraindo os glúteos.", "Pausa 2 s e desce."],
    ["Empurrar com a lombar", "Pés longe demais"], "Amplitude menor.", "Ponte unilateral.", "2 × 15");
  ex("agachamento-unipodal-caixa", "Agachamento a uma perna para caixa", "single leg box squat", "forca", ["peso-corporal"], "CR", "Quadríceps, glúteos, controlo do joelho",
    ["Numa perna, de costas para uma caixa/cadeira.", "Desce devagar até tocar com o rabo na caixa, braços à frente.", "Sobe sem impulso."],
    ["Joelho para dentro", "Cair na caixa"], "Caixa mais alta.", "Caixa mais baixa até ao pistol.", "3 × 6 por perna");
  ex("agachamento-cossaco", "Agachamento cossaco", "cossack squat", "mobilidade", ["peso-corporal"], "CR", "Adutores, anca, tornozelo",
    ["Pés bem afastados.", "Desce sobre uma perna, a outra estica com a ponta do pé para cima.", "Passa para o outro lado sem subir totalmente."],
    ["Calcanhar a levantar", "Costas arredondadas"], "Mãos apoiadas num banco.", "Com kettlebell à frente.", "2 × 6 por lado");
  ex("kettlebell-swing", "Kettlebell swing", "kettlebell swing", "forca", ["kettlebell"], "CR", "Glúteos, isquiotibiais (potência da anca)",
    ["Kettlebell à frente, dobradiça da anca.", "Leva-a entre as pernas e projeta a anca à frente com força.", "A kettlebell sobe até ao peito; acompanha-a na descida e só dobras a anca quando os antebraços tocam nas coxas."],
    ["Agachar em vez de dobrar a anca", "Levantar com os braços", "Arquear no topo"], "Peso morto com kettlebell.", "Kettlebell mais pesada ou a uma mão.", "4 × 15");
  ex("wall-sit", "Cadeira na parede", "wall sit", "forca", ["peso-corporal"], "C", "Quadríceps (isometria)",
    ["Costas na parede, desce até joelhos a 90°.", "Mantém a posição a respirar normalmente."],
    ["Joelhos à frente dos pés", "Mãos nas coxas"], "Ângulo menos fundo.", "Uma perna ou haltere nas coxas.", "3 × 45–60 s");
  ex("gemeos-joelho-fletido", "Elevação de gémeos com joelho fletido", "bent knee calf raise", "forca", ["peso-corporal", "halteres"], "R", "Sóleo",
    ["Numa perna, joelho dobrado cerca de 30°, na ponta de um degrau.", "Sobe e desce em amplitude total mantendo o joelho dobrado."],
    ["Esticar o joelho na subida", "Amplitude curta"], "Duas pernas.", "Haltere na mão.", "3 × 15 por perna");
  ex("tibial-raise", "Elevação do tibial anterior", "tibialis raise", "prevencao", ["peso-corporal"], "R", "Tibial anterior (canela)",
    ["Costas na parede, calcanhares um passo à frente.", "Levanta as pontas dos pés o mais alto possível.", "Desce devagar."],
    ["Dobrar os joelhos", "Ir depressa"], "Calcanhares mais perto da parede.", "Calcanhares mais longe ou uma perna.", "3 × 15–20");
  ex("abducao-anca-deitado", "Abdução da anca deitado de lado", "side lying hip abduction", "prevencao", ["peso-corporal", "elastico"], "CR", "Glúteo médio",
    ["Deitado de lado, perna de baixo dobrada.", "Levanta a perna de cima esticada, ligeiramente para trás, com o pé paralelo ao chão.", "Desce devagar."],
    ["Rodar a ponta do pé para cima", "Rodar a anca para trás"], "Amplitude menor.", "Mini-band nos tornozelos.", "3 × 12–15 por lado");
  ex("clamshell", "Concha (clamshell)", "clamshell exercise", "ativacao", ["peso-corporal", "elastico"], "CR", "Glúteo médio, rotadores externos da anca",
    ["Deitado de lado, ancas e joelhos dobrados, pés juntos.", "Abre o joelho de cima sem rodar a anca.", "Fecha devagar."],
    ["Anca a rodar para trás", "Ir depressa"], "Sem elástico.", "Mini-band acima dos joelhos.", "2 × 15 por lado");
  ex("hip-airplane", "Avião da anca", "hip airplane", "prevencao", ["peso-corporal"], "R", "Glúteos, rotadores da anca, equilíbrio",
    ["Numa perna, tronco inclinado à frente como no peso morto unilateral.", "Roda a pélvis para abrir para o lado da perna livre e depois fecha.", "Movimento lento e controlado."],
    ["Perder o alinhamento do joelho", "Rodar só o tronco"], "Mão apoiada numa parede.", "Mais amplitude ou de olhos fechados.", "2 × 6 por perna");
  ex("aducao-deitado", "Adução da anca deitado de lado", "side lying hip adduction", "prevencao", ["peso-corporal"], "CR", "Adutores",
    ["Deitado de lado, perna de cima dobrada à frente.", "Levanta a perna de baixo esticada.", "Desce devagar."],
    ["Rodar o tronco", "Balanço"], "Amplitude menor.", "Caneleira ou Copenhaga.", "3 × 12 por lado");
  ex("nordic-invertido", "Nordic invertido", "reverse nordic", "forca", ["peso-corporal"], "CR", "Quadríceps (excêntrico), reto femoral",
    ["Ajoelhado, tronco e coxas em linha.", "Inclina-te para trás devagar mantendo a anca estendida.", "Volta à posição inicial."],
    ["Dobrar a anca", "Arquear a lombar"], "Amplitude curta.", "Mais amplitude ou segurar um peso.", "3 × 6–8");

  // ================= PÉ E TORNOZELO =================
  ex("short-foot", "Pé curto (short foot)", "short foot exercise", "prevencao", ["peso-corporal"], "R", "Músculos intrínsecos do pé, arco plantar",
    ["Sentado ou de pé, pé apoiado no chão.", "Encurta o pé puxando a base do dedo grande na direção do calcanhar, sem dobrar os dedos.", "Mantém 5 s e relaxa."],
    ["Dobrar os dedos", "Levantar o calcanhar"], "Sentado.", "De pé numa perna.", "3 × 10 × 5 s");
  ex("toe-yoga", "Yoga dos dedos", "toe yoga", "prevencao", ["peso-corporal"], "R", "Intrínsecos do pé",
    ["Pés no chão.", "Levanta só o dedo grande mantendo os outros no chão.", "Depois o contrário: os quatro dedos sobem e o grande fica."],
    ["Mexer o tornozelo", "Rodar o pé"], "Ajudar com a mão.", "De pé.", "2 × 10");
  ex("equilibrio-unipodal", "Equilíbrio numa perna", "single leg balance", "prevencao", ["peso-corporal"], "R", "Tornozelo, propriocepção",
    ["Numa perna, joelho ligeiramente dobrado.", "Mantém o equilíbrio sem tocar com o outro pé.", "Olhos num ponto fixo."],
    ["Joelho bloqueado", "Anca a cair"], "Mão na parede.", "Olhos fechados, superfície instável ou a mexer os braços.", "3 × 30 s por perna");
  ex("equilibrio-alcance", "Alcance em estrela (Y-balance)", "y balance reach", "prevencao", ["peso-corporal"], "R", "Tornozelo, joelho, anca (controlo)",
    ["Numa perna, leva o pé livre o mais longe possível à frente, ao lado e atrás.", "Toca levemente no chão e volta ao centro.", "Mantém o joelho de apoio alinhado."],
    ["Apoiar o peso no pé que alcança", "Joelho para dentro"], "Distâncias curtas.", "Mais distância.", "2 × 5 de cada direção");
  ex("caminhar-calcanhares", "Caminhar em calcanhares e pontas", "heel walk toe walk", "ativacao", ["peso-corporal"], "R", "Tibial anterior, gémeos",
    ["Caminha 15 m só nos calcanhares, pontas dos pés para cima.", "Volta só nas pontas dos pés, bem alto."],
    ["Dobrar a anca", "Passos longos"], "Distância menor.", "Mais distância.", "2 × 15 m cada");
  ex("eversao-elastico", "Eversão do tornozelo com elástico", "ankle eversion band", "prevencao", ["elastico"], "R", "Peroniais",
    ["Sentado, elástico à volta do pé e preso do lado de dentro.", "Roda o pé para fora contra o elástico.", "Volta devagar."],
    ["Rodar a perna em vez do pé"], "Elástico leve.", "Elástico forte.", "2 × 15 por pé");
  ex("inversao-elastico", "Inversão do tornozelo com elástico", "ankle inversion band", "prevencao", ["elastico"], "R", "Tibial posterior",
    ["Sentado, elástico à volta do pé e preso do lado de fora.", "Roda o pé para dentro contra o elástico.", "Volta devagar."],
    ["Rodar a perna em vez do pé"], "Elástico leve.", "Elástico forte.", "2 × 15 por pé");

  // ================= FORÇA — MEMBROS SUPERIORES / NATAÇÃO =================
  ex("elevacoes", "Elevações na barra", "pull up", "forca", ["ginasio", "peso-corporal"], "N", "Grande dorsal, bíceps, core",
    ["Pendurado, mãos um pouco mais afastadas que os ombros.", "Puxa os ombros para baixo e sobe até o queixo passar a barra.", "Desce controlando até os braços esticarem."],
    ["Balanço", "Meia amplitude", "Encolher os ombros"], "Elevações com elástico ou negativas.", "Com peso.", "4 × 4–8");
  ex("elevacoes-assistidas", "Elevações assistidas com elástico", "band assisted pull up", "forca", ["elastico", "ginasio"], "N", "Grande dorsal, bíceps",
    ["Elástico preso na barra e debaixo dos joelhos ou pés.", "Faz a elevação completa com controlo."],
    ["Deixar o elástico fazer o trabalho em baixo"], "Elástico mais forte.", "Elástico mais fraco.", "3 × 6–10");
  ex("remada-invertida", "Remada invertida", "inverted row", "forca", ["trx", "ginasio", "peso-corporal"], "N", "Dorsais, romboides, deltoide posterior",
    ["Debaixo de uma barra baixa ou com TRX, corpo em prancha.", "Puxa o peito até à barra juntando as omoplatas.", "Desce controlando."],
    ["Anca a cair", "Puxar com o pescoço"], "Corpo mais vertical.", "Pés elevados.", "3 × 8–12");
  ex("puxada-frente", "Puxada à frente", "lat pulldown", "forca", ["ginasio"], "N", "Grande dorsal",
    ["Sentado, pega mais larga que os ombros.", "Puxa a barra até ao peito, cotovelos para baixo.", "Sobe devagar até esticar."],
    ["Inclinar muito para trás", "Puxar atrás da cabeça"], "Menos carga.", "Unilateral ou pega neutra pesada.", "3 × 8–12");
  ex("remada-cabo", "Remada sentado no cabo", "seated cable row", "forca", ["ginasio"], "N", "Dorsais, romboides",
    ["Sentado, tronco direito.", "Puxa até ao abdómen juntando as omoplatas.", "Estica os braços deixando as omoplatas abrir."],
    ["Balançar o tronco", "Ombros encolhidos"], "Carga leve.", "Unilateral.", "3 × 10–12");
  ex("remada-elastico", "Remada com elástico", "resistance band row", "forca", ["elastico"], "N", "Dorsais, romboides, deltoide posterior",
    ["Elástico preso à altura do peito.", "Puxa os cotovelos para trás junto ao corpo.", "Volta devagar."],
    ["Encolher os ombros", "Inclinar o tronco"], "Elástico leve.", "Elástico forte ou unilateral.", "3 × 15");
  ex("pullover-haltere", "Pullover com haltere", "dumbbell pullover", "forca", ["halteres"], "N", "Grande dorsal, peitoral",
    ["Deitado num banco, haltere acima do peito com os braços quase esticados.", "Leva o haltere para trás da cabeça até sentires alongar.", "Volta acima do peito."],
    ["Arquear a lombar", "Dobrar muito os cotovelos"], "Haltere leve.", "Mais carga.", "3 × 10–12");
  ex("press-ombro", "Press de ombros com halteres", "dumbbell shoulder press", "forca", ["halteres"], "N", "Deltoides, tríceps",
    ["Sentado ou de pé, halteres à altura dos ombros.", "Empurra para cima sem arquear a lombar.", "Desce até à altura das orelhas."],
    ["Arquear as costas", "Cotovelos muito abertos"], "Halteres leves.", "De pé, unilateral.", "3 × 8–10");
  ex("supino-haltere", "Supino com halteres", "dumbbell bench press", "forca", ["halteres", "ginasio"], "N", "Peitoral, tríceps, deltoide anterior",
    ["Deitado num banco, omoplatas juntas.", "Desce os halteres ao lado do peito, cotovelos a ~45°.", "Empurra para cima."],
    ["Cotovelos a 90°", "Levantar o rabo do banco"], "Flexões.", "Mais carga.", "3 × 8–10");
  ex("flexao-serratil", "Flexão com protração (push-up plus)", "push up plus", "prevencao", ["peso-corporal"], "N", "Serrátil anterior",
    ["Em prancha alta, braços esticados.", "Deixa o peito descer entre as omoplatas e depois empurra o chão afastando-as ao máximo.", "Sem dobrar os cotovelos."],
    ["Dobrar os cotovelos", "Anca a cair"], "Joelhos no chão ou na parede.", "No fim de cada flexão completa.", "3 × 12");
  ex("wall-slide", "Deslize na parede com rolo", "serratus wall slide foam roller", "prevencao", ["rolo", "peso-corporal"], "N", "Serrátil, trapézio inferior",
    ["Antebraços na parede com um rolo por baixo.", "Desliza para cima afastando as omoplatas.", "Desce devagar."],
    ["Arquear a lombar", "Encolher os ombros"], "Sem rolo.", "Elástico à volta dos pulsos.", "2 × 10");
  ex("rotacao-externa-90", "Rotação externa a 90°", "90 90 external rotation band", "prevencao", ["elastico"], "N", "Coifa dos rotadores (posição de braçada)",
    ["Braço ao nível do ombro, cotovelo a 90°, elástico à frente.", "Roda o antebraço para cima até ficar vertical.", "Volta devagar."],
    ["Deixar o cotovelo descer", "Arquear as costas"], "Rotação externa com o braço junto ao corpo.", "Elástico mais forte ou pausa em cima.", "3 × 12 por braço");
  ex("rotacao-interna", "Rotação interna com elástico", "band internal rotation", "prevencao", ["elastico"], "N", "Subescapular",
    ["Elástico preso do lado do braço, cotovelo junto ao corpo a 90°.", "Roda o antebraço para dentro até à barriga.", "Volta devagar."],
    ["Afastar o cotovelo", "Rodar o tronco"], "Elástico leve.", "Elástico forte.", "2 × 15 por braço");
  ex("scaption", "Elevação em Y (scaption)", "scaption raise", "prevencao", ["halteres", "peso-corporal"], "N", "Supraespinhoso, deltoide",
    ["De pé, polegares para cima.", "Sobe os braços na diagonal à frente até à altura dos ombros.", "Desce em 3 s."],
    ["Encolher os ombros", "Peso demasiado alto"], "Sem peso.", "Halteres de 2–4 kg.", "3 × 12");
  ex("band-pull-apart", "Abertura com elástico", "band pull apart", "ativacao", ["elastico"], "N", "Deltoide posterior, romboides",
    ["Elástico à frente à altura dos ombros, braços esticados.", "Abre os braços até o elástico tocar no peito.", "Volta devagar."],
    ["Arquear a lombar", "Dobrar os cotovelos"], "Elástico leve.", "Pausa de 2 s.", "2 × 15–20");
  ex("bracada-elastico-crol", "Braçada de crol com elástico", "swim cord freestyle pull", "forca", ["elastico"], "N", "Grande dorsal, tríceps (específico de natação)",
    ["Elásticos presos à frente à altura da anca, tronco inclinado como a nadar.", "Cotovelo alto na entrada (agarre) e puxa até à coxa.", "Alterna os braços com ritmo de prova."],
    ["Cotovelo a cair", "Puxar com o braço esticado", "Encolher os ombros"], "Só fase de agarre, devagar.", "Mais tempo ou ritmo mais alto.", "4 × 30–60 s");
  ex("bracada-elastico-dupla", "Braçada dupla com elástico", "swim cord double arm pull", "forca", ["elastico"], "N", "Grande dorsal, tríceps",
    ["Mesma posição da braçada de crol.", "Puxa os dois braços ao mesmo tempo até às coxas.", "Volta controlado até à frente."],
    ["Perder o cotovelo alto", "Balançar o tronco"], "Elástico leve.", "Explosivo na puxada.", "3 × 15–20");
  ex("triceps-elastico", "Extensão de tríceps com elástico", "band triceps extension", "forca", ["elastico"], "N", "Tríceps (fase final da braçada)",
    ["Elástico preso em cima, cotovelos junto ao corpo.", "Estica os braços até baixo.", "Sobe devagar."],
    ["Mexer os cotovelos", "Inclinar o tronco"], "Elástico leve.", "Extensão unilateral acima da cabeça.", "3 × 15");
  ex("cobra", "Cobra deitado", "prone cobra exercise", "prevencao", ["peso-corporal"], "N", "Extensores torácicos, trapézio inferior",
    ["Deitado de barriga para baixo, braços ao lado do corpo.", "Levanta peito e braços, roda os polegares para fora e junta as omoplatas.", "Mantém 5 s."],
    ["Levantar a cabeça demasiado", "Contrair a lombar em vez das costas de cima"], "Menos tempo.", "Pequeno peso nas mãos.", "3 × 8 × 5 s");
  ex("rotacao-externa-lado", "Rotação externa deitado de lado", "side lying external rotation", "prevencao", ["halteres"], "N", "Infraespinhoso, redondo menor",
    ["Deitado de lado, cotovelo de cima a 90° junto ao corpo com uma toalha.", "Roda o antebraço para cima com um haltere leve.", "Desce em 3 s."],
    ["Afastar o cotovelo", "Rodar o tronco"], "Sem peso.", "1–3 kg.", "3 × 12–15");
  ex("remada-renegada", "Remada em prancha (renegade row)", "renegade row", "core", ["halteres"], "N", "Core (anti-rotação), dorsais",
    ["Prancha alta com as mãos em halteres, pés afastados.", "Puxa um haltere à anca sem rodar a anca.", "Pousa e troca."],
    ["Anca a rodar", "Pés juntos"], "Joelhos no chão.", "Halteres mais pesados.", "3 × 6 por braço");

  // ================= CORE =================
  ex("prancha-toques", "Prancha com toques nos ombros", "plank shoulder taps", "core", ["peso-corporal"], "NCR", "Core (anti-rotação), ombros",
    ["Prancha alta, pés afastados.", "Toca com uma mão no ombro oposto sem a anca mexer.", "Alterna devagar."],
    ["Anca a balançar", "Ir depressa"], "Pés mais afastados ou joelhos no chão.", "Pés juntos.", "3 × 10 por lado");
  ex("hollow", "Hollow hold", "hollow body hold", "core", ["peso-corporal"], "N", "Reto abdominal, transverso",
    ["Deitado de costas, lombar colada ao chão.", "Levanta pernas esticadas e ombros, braços acima da cabeça.", "Mantém a forma de banana."],
    ["Lombar a descolar"], "Joelhos dobrados, braços à frente.", "Hollow rocks.", "3 × 20–30 s");
  ex("rollout", "Rollout (roda ou fitball)", "ab wheel rollout", "core", ["fitball", "ginasio"], "NR", "Core (anti-extensão), dorsais",
    ["De joelhos, mãos na roda ou antebraços na bola.", "Rola para a frente mantendo a lombar neutra.", "Volta puxando com o abdómen."],
    ["Lombar a afundar", "Ir longe demais"], "Amplitude curta com fitball.", "De pé (roda).", "3 × 8");
  ex("stir-the-pot", "Mexer a panela (stir the pot)", "stir the pot exercise", "core", ["fitball"], "NCR", "Core (anti-extensão e anti-rotação)",
    ["Prancha com antebraços em cima da fitball.", "Faz pequenos círculos com os antebraços.", "Mantém a anca imóvel."],
    ["Anca alta", "Círculos grandes demais"], "Joelhos no chão.", "Círculos maiores.", "3 × 6 por sentido");
  ex("farmer-carry", "Transporte do agricultor", "farmers carry", "core", ["halteres", "kettlebell"], "NCR", "Core, pega, trapézio",
    ["Um haltere pesado em cada mão.", "Caminha com o tronco alto e passos curtos.", "Ombros para baixo."],
    ["Inclinar o tronco", "Ombros encolhidos"], "Menos peso.", "Mais peso ou distância.", "3 × 30 m");
  ex("suitcase-carry", "Transporte com um peso (mala)", "suitcase carry", "core", ["halteres", "kettlebell"], "NCR", "Oblíquos, quadrado lombar",
    ["Um peso numa só mão.", "Caminha sem deixar o tronco inclinar.", "Troca de mão a meio."],
    ["Inclinar para o lado do peso"], "Menos peso.", "Mais peso.", "3 × 20 m por lado");
  ex("chop-elastico", "Lenhador com elástico (chop)", "cable chop", "core", ["elastico", "ginasio"], "NCR", "Oblíquos, core rotacional",
    ["Elástico preso em cima de um lado.", "Puxa na diagonal até à anca oposta, braços quase esticados, rodando o tronco.", "Volta devagar."],
    ["Puxar só com os braços", "Rodar os joelhos"], "De joelhos.", "Mais resistência.", "3 × 10 por lado");
  ex("lift-elastico", "Lift com elástico", "cable lift", "core", ["elastico", "ginasio"], "NCR", "Oblíquos, glúteos",
    ["Elástico preso em baixo de um lado.", "Puxa na diagonal para cima até acima do ombro oposto.", "Volta devagar."],
    ["Arquear a lombar"], "De joelhos.", "Mais resistência.", "3 × 10 por lado");
  ex("elevacao-joelhos-suspenso", "Elevação de joelhos suspenso", "hanging knee raise", "core", ["ginasio"], "N", "Abdominais, flexores da anca",
    ["Pendurado numa barra.", "Sobe os joelhos ao peito enrolando a pélvis.", "Desce sem balanço."],
    ["Balançar", "Só subir as pernas sem enrolar"], "No banco (apoio nos antebraços).", "Pernas esticadas.", "3 × 8–12");
  ex("ponte-marcha", "Ponte com marcha", "marching glute bridge", "core", ["peso-corporal"], "CR", "Glúteos, core (anti-rotação)",
    ["Em ponte glútea.", "Levanta um pé de cada vez sem a anca descer ou rodar."],
    ["Anca a cair", "Ir depressa"], "Ponte simples.", "Pés mais longe.", "3 × 10 por lado");
  ex("urso", "Prancha do urso", "bear plank hold", "core", ["peso-corporal"], "NCR", "Core, ombros, quadríceps",
    ["Quatro apoios, joelhos 2–3 cm acima do chão.", "Costas planas, respira normalmente."],
    ["Anca alta", "Prender a respiração"], "Menos tempo.", "Gatinhar em urso.", "3 × 30 s");
  ex("crunch-invertido", "Crunch invertido", "reverse crunch", "core", ["peso-corporal"], "N", "Reto abdominal (parte inferior)",
    ["Deitado, joelhos a 90°.", "Enrola a pélvis levando os joelhos ao peito.", "Desce devagar."],
    ["Usar balanço"], "Amplitude menor.", "Num banco inclinado.", "3 × 12");
  ex("prancha-lateral-perna", "Prancha lateral com elevação da perna", "side plank leg raise", "core", ["peso-corporal"], "CR", "Oblíquos, glúteo médio",
    ["Em prancha lateral.", "Levanta a perna de cima esticada e desce.", "Anca sempre alta."],
    ["Anca a cair", "Rodar o tronco"], "Prancha lateral simples.", "Mini-band nos joelhos.", "3 × 10 por lado");
  ex("mountain-climber-lento", "Mountain climber lento", "slow mountain climber", "core", ["peso-corporal"], "R", "Core, flexores da anca",
    ["Prancha alta.", "Leva um joelho ao peito devagar sem a anca subir.", "Troca."],
    ["Anca alta", "Ir rápido e perder a forma"], "Mãos num banco.", "Pés numa toalha a deslizar.", "3 × 10 por lado");
  ex("superman-alternado", "Superman alternado", "alternating superman", "core", ["peso-corporal"], "NR", "Lombares, glúteos, costas",
    ["Deitado de barriga para baixo, braços à frente.", "Levanta braço e perna opostos.", "Pausa 2 s e troca."],
    ["Levantar demasiado", "Hiperestender o pescoço"], "Só pernas ou só braços.", "Os quatro ao mesmo tempo.", "2 × 10 por lado");
  ex("pallof-isometrico", "Pallof isométrico em afundo", "half kneeling pallof hold", "core", ["elastico"], "NCR", "Oblíquos, glúteos",
    ["Meio ajoelhado, elástico de lado.", "Braços esticados à frente e mantém sem rodar."],
    ["Rodar o tronco", "Arquear a lombar"], "De pé, base larga.", "Mais tensão.", "3 × 20 s por lado");

  // ================= MOBILIDADE / LIBERTAÇÃO =================
  ex("rolo-gemeos", "Rolo nos gémeos", "foam roll calves", "mobilidade", ["rolo"], "R", "Gémeos, sóleo",
    ["Sentado, rolo debaixo dos gémeos.", "Rola devagar do tornozelo ao joelho.", "Para 20 s nos pontos mais tensos."],
    ["Rolar rápido", "Rolar sobre o tendão de Aquiles com dor"], "Sem cruzar pernas.", "Uma perna sobre a outra.", "60 s por perna");
  ex("rolo-quadriceps", "Rolo nos quadríceps", "foam roll quads", "mobilidade", ["rolo"], "CR", "Quadríceps",
    ["De barriga para baixo, rolo debaixo das coxas.", "Rola da anca ao joelho, roda ligeiramente para dentro e fora."],
    ["Rolar sobre o joelho"], "Duas pernas.", "Uma perna.", "60 s por perna");
  ex("rolo-lateral-coxa", "Rolo na lateral da coxa", "foam roll lateral thigh", "mobilidade", ["rolo"], "CR", "Vasto lateral, tensor da fáscia lata",
    ["Deitado de lado com o rolo debaixo da coxa.", "Apoia a perna de cima à frente para controlar a pressão.", "Rola devagar entre a anca e o joelho."],
    ["Pressão excessiva", "Rolar sobre a anca óssea"], "Mais peso na perna de apoio.", "Menos apoio.", "60 s por lado");
  ex("rolo-gluteo", "Rolo nos glúteos", "foam roll glutes", "mobilidade", ["rolo"], "CR", "Glúteos, piriforme",
    ["Sentado no rolo, tornozelo cruzado sobre o joelho oposto.", "Inclina para o lado da perna cruzada e rola devagar."],
    ["Rolar sobre a lombar"], "Sem cruzar.", "Bola de ténis.", "60 s por lado");
  ex("rolo-toracico", "Extensão torácica no rolo", "thoracic extension foam roller", "mobilidade", ["rolo"], "NC", "Coluna torácica",
    ["Rolo atravessado nas costas, ao nível das omoplatas, mãos atrás da cabeça.", "Estende as costas sobre o rolo e volta.", "Muda o rolo de posição 2–3 vezes."],
    ["Estender a lombar", "Puxar o pescoço"], "Amplitude menor.", "Braços acima da cabeça.", "2 × 8");
  ex("gato-camelo", "Gato-camelo", "cat cow", "mobilidade", ["peso-corporal"], "NCR", "Coluna",
    ["Quatro apoios.", "Arredonda as costas ao expirar, depois afunda-as ao inspirar.", "Movimento lento, vértebra a vértebra."],
    ["Mexer só o pescoço"], "Amplitude menor.", "Mais lento com pausas.", "2 × 8");
  ex("worlds-greatest", "O melhor alongamento do mundo", "worlds greatest stretch", "mobilidade", ["peso-corporal"], "NCR", "Anca, isquiotibiais, torácica",
    ["Afundo profundo, mão do lado da perna de trás no chão.", "Leva o cotovelo da frente ao pé, depois roda o braço para o teto.", "Estica a perna da frente para alongar os isquiotibiais."],
    ["Joelho de trás a dobrar", "Rodar só o braço"], "Joelho de trás no chão.", "Mais lento com pausas.", "2 × 5 por lado");
  ex("isquios-ativo", "Elevação ativa da perna esticada", "active straight leg raise", "mobilidade", ["peso-corporal", "elastico"], "CR", "Isquiotibiais",
    ["Deitado de costas, uma perna esticada no chão.", "Levanta a outra perna esticada o mais alto possível sem dobrar.", "Desce devagar."],
    ["Dobrar o joelho", "Levantar a perna de baixo"], "Com elástico a ajudar.", "Pausa em cima.", "2 × 10 por perna");
  ex("alongamento-gemeos", "Alongamento dos gémeos na parede", "wall calf stretch", "mobilidade", ["peso-corporal"], "R", "Gémeos",
    ["Mãos na parede, perna de trás esticada e calcanhar no chão.", "Leva a anca à frente até sentir alongar.", "Mantém."],
    ["Calcanhar a levantar", "Pé rodado para fora"], "Menos amplitude.", "Ponta do pé numa parede.", "2 × 30 s por perna");
  ex("alongamento-soleo", "Alongamento do sóleo", "soleus stretch", "mobilidade", ["peso-corporal"], "R", "Sóleo, tendão de Aquiles",
    ["Igual ao alongamento dos gémeos, mas dobra o joelho de trás.", "Mantém o calcanhar no chão."],
    ["Calcanhar a levantar"], "Menos amplitude.", "Mais amplitude.", "2 × 30 s por perna");
  ex("alongamento-peitoral", "Alongamento do peitoral na porta", "doorway pec stretch", "mobilidade", ["peso-corporal"], "NC", "Peitoral, ombro anterior",
    ["Antebraço no batente da porta, cotovelo à altura do ombro.", "Avança o corpo até sentir alongar à frente do ombro."],
    ["Arquear a lombar", "Forçar com dor no ombro"], "Cotovelo mais baixo.", "Variar a altura do braço.", "2 × 30 s por lado");
  ex("alongamento-dorsal", "Alongamento do grande dorsal", "lat stretch bench", "mobilidade", ["peso-corporal"], "N", "Grande dorsal, tríceps",
    ["Ajoelhado, cotovelos num banco, mãos juntas atrás da cabeça.", "Leva o peito em direção ao chão."],
    ["Arquear a lombar"], "Menos amplitude.", "Com um bastão nas mãos.", "2 × 30 s");
  ex("bastao-ombros", "Rotação de ombros com bastão", "shoulder dislocates stick", "mobilidade", ["peso-corporal"], "N", "Ombros, peitoral",
    ["Bastão com pega larga à frente das coxas.", "Leva-o por cima da cabeça até atrás das costas com os braços esticados.", "Volta. Estreita a pega aos poucos."],
    ["Dobrar os cotovelos", "Arquear a lombar", "Forçar com dor à frente do ombro"], "Pega mais larga (ou elástico).", "Pega mais estreita.", "2 × 10");
  ex("crianca-lateral", "Postura da criança lateral", "side child pose lat stretch", "mobilidade", ["peso-corporal"], "N", "Grande dorsal, quadrado lombar",
    ["Sentado nos calcanhares, braços esticados à frente.", "Leva as duas mãos para um lado e respira fundo.", "Troca de lado."],
    ["Levantar o rabo"], "Almofada debaixo do rabo.", "Mais tempo.", "2 × 30 s por lado");
  ex("figura-4", "Alongamento do piriforme (figura 4)", "figure 4 stretch", "mobilidade", ["peso-corporal"], "CR", "Piriforme, glúteos",
    ["Deitado, tornozelo cruzado sobre o joelho oposto.", "Puxa a perna de baixo para o peito."],
    ["Levantar a cabeça", "Forçar o joelho"], "Pé de baixo no chão.", "Sentado numa cadeira, inclinar à frente.", "2 × 30 s por lado");
  ex("sapo", "Sapo (adutores)", "frog stretch rock back", "mobilidade", ["peso-corporal"], "CR", "Adutores",
    ["Quatro apoios, joelhos bem afastados, pés para fora.", "Leva a anca para trás devagar e volta."],
    ["Arredondar a lombar"], "Joelhos menos afastados.", "Mais amplitude.", "2 × 10");
  ex("agachamento-profundo", "Agachamento profundo sustentado", "deep squat hold", "mobilidade", ["peso-corporal"], "CR", "Anca, tornozelo, adutores",
    ["Desce até ao fundo do agachamento com os calcanhares no chão.", "Cotovelos por dentro dos joelhos a empurrar para fora.", "Respira fundo."],
    ["Calcanhares a levantar"], "Segurar num poste ou calço nos calcanhares.", "Rodar o tronco com um braço ao teto.", "3 × 30 s");
  ex("fio-agulha", "Fio na agulha", "thread the needle", "mobilidade", ["peso-corporal"], "NC", "Coluna torácica, ombro posterior",
    ["Quatro apoios.", "Passa um braço por baixo do outro até o ombro tocar no chão.", "Depois abre-o para o teto."],
    ["Mexer a anca"], "Amplitude menor.", "Pausa em cada posição.", "2 × 8 por lado");
  ex("cars-anca", "Círculos controlados da anca (CARs)", "hip controlled articular rotations", "mobilidade", ["peso-corporal"], "CR", "Articulação da anca",
    ["Em quatro apoios ou de pé apoiado.", "Faz o maior círculo possível com o joelho, devagar, sem mexer o tronco.", "Inverte o sentido."],
    ["Rodar o tronco", "Ir depressa"], "Círculos menores.", "De pé sem apoio.", "2 × 5 por sentido");
  ex("alongamento-quadriceps", "Alongamento do quadríceps de pé", "standing quad stretch", "mobilidade", ["peso-corporal"], "CR", "Quadríceps, flexores da anca",
    ["Numa perna, agarra o pé da outra atrás.", "Joelhos juntos, anca ligeiramente à frente."],
    ["Arquear a lombar", "Joelho a afastar-se"], "Apoio numa parede.", "Couch stretch.", "2 × 30 s por perna");

  // ================= ATIVAÇÃO / AQUECIMENTO DINÂMICO =================
  ex("balanco-pernas-frente", "Balanço de pernas à frente e atrás", "leg swings front back", "ativacao", ["peso-corporal"], "R", "Isquiotibiais, flexores da anca",
    ["Apoiado numa parede, balança uma perna à frente e atrás.", "Aumenta a amplitude aos poucos, tronco direito."],
    ["Arredondar as costas", "Forçar logo de início"], "Amplitude menor.", "Mais amplitude.", "1 × 12 por perna");
  ex("balanco-pernas-lado", "Balanço de pernas lateral", "leg swings side to side", "ativacao", ["peso-corporal"], "R", "Adutores, abdutores",
    ["De frente para a parede, mãos apoiadas.", "Balança uma perna para os lados, pela frente do corpo, aumentando a amplitude aos poucos."],
    ["Rodar o tronco"], "Amplitude menor.", "Mais amplitude.", "1 × 12 por perna");
  ex("skipping-a", "Skipping A", "a skip drill", "tecnica", ["peso-corporal"], "R", "Flexores da anca, técnica de corrida",
    ["Marcha saltitante subindo o joelho à altura da anca.", "Pé de apoio aterra debaixo do corpo, na parte da frente.", "Braços coordenados."],
    ["Inclinar para trás", "Aterrar à frente do corpo"], "Marcha A (sem saltar).", "Mais rápido.", "2 × 20 m");
  ex("skipping-b", "Skipping B", "b skip drill", "tecnica", ["peso-corporal"], "R", "Isquiotibiais, técnica de corrida",
    ["Como o skipping A, mas a perna estica à frente e puxa o pé para baixo e para trás.", "Contacto ativo debaixo do corpo."],
    ["Pontapé à frente sem puxar"], "Marcha B.", "Mais rápido.", "2 × 20 m");
  ex("calcanhares-gluteos", "Calcanhares aos glúteos", "butt kicks drill", "tecnica", ["peso-corporal"], "R", "Isquiotibiais, técnica de corrida",
    ["Corrida curta trazendo o calcanhar ao glúteo.", "Joelhos apontados para baixo, cadência alta."],
    ["Inclinar o tronco"], "Mais lento.", "Mais rápido.", "2 × 20 m");
  ex("carioca", "Carioca", "carioca drill", "tecnica", ["peso-corporal"], "R", "Rotação da anca, coordenação",
    ["Desloca-te de lado cruzando a perna de trás à frente e atrás alternadamente.", "Roda a anca, ombros virados à frente."],
    ["Rodar os ombros com a anca"], "Mais lento.", "Mais rápido.", "2 × 20 m por lado");
  ex("inchworm", "Lagarta (inchworm)", "inchworm exercise", "ativacao", ["peso-corporal"], "NCR", "Isquiotibiais, ombros, core",
    ["De pé, dobra-te e põe as mãos no chão.", "Caminha com as mãos até à prancha.", "Caminha com os pés até às mãos."],
    ["Dobrar muito os joelhos", "Anca a cair na prancha"], "Joelhos dobrados.", "Flexão na prancha.", "2 × 5");
  ex("circulos-bracos", "Círculos e balanços de braços", "arm circles swings", "ativacao", ["peso-corporal"], "N", "Ombros",
    ["Círculos de braços grandes para a frente e para trás.", "Depois abraços (cruzar e abrir os braços à frente do peito)."],
    ["Encolher os ombros"], "Círculos pequenos.", "Mais rápido.", "1 × 10 de cada");
  ex("marcha-joelhos", "Marcha com joelhos altos", "high knee march", "tecnica", ["peso-corporal"], "R", "Flexores da anca, equilíbrio",
    ["Marcha devagar subindo o joelho acima da anca.", "Pausa 1 s em cada passo na ponta do pé de apoio."],
    ["Inclinar para trás"], "Sem ponta do pé.", "Skipping A.", "2 × 20 m");

  // ================= PLIOMETRIA / POTÊNCIA =================
  ex("saltar-corda", "Saltar à corda", "jump rope", "pliometria", ["peso-corporal"], "R", "Gémeos, tendão de Aquiles, coordenação",
    ["Saltos baixos na parte da frente do pé.", "Pulsos a rodar a corda, cotovelos junto ao corpo."],
    ["Saltar alto demais", "Aterrar nos calcanhares"], "Saltar sem corda.", "Alternar pés ou duplos.", "3–5 × 30 s–1 min");
  ex("salto-caixa", "Salto para a caixa", "box jump", "pliometria", ["peso-corporal"], "CR", "Glúteos, quadríceps (potência)",
    ["Em frente a uma caixa, balança os braços e salta.", "Aterra suave com os dois pés, joelhos alinhados.", "Desce a andar, não a saltar."],
    ["Aterrar com joelhos para dentro", "Caixa alta demais"], "Caixa baixa.", "Caixa mais alta ou a uma perna.", "4 × 5");
  ex("salto-agachamento", "Salto de agachamento", "squat jump", "pliometria", ["peso-corporal"], "CR", "Quadríceps, glúteos (potência)",
    ["Desce a meio agachamento e salta o mais alto possível.", "Aterra suave e reinicia."],
    ["Aterrar com as pernas esticadas", "Joelhos para dentro"], "Saltos pequenos.", "Com haltere leve.", "3 × 6");
  ex("salto-afundo", "Salto em afundo alternado", "split jump", "pliometria", ["peso-corporal"], "R", "Quadríceps, glúteos",
    ["Em afundo, salta e troca as pernas no ar.", "Aterra em afundo controlado."],
    ["Joelho da frente a cair para dentro", "Perder o equilíbrio"], "Afundo a andar.", "Mais rápido.", "3 × 6 por perna");
  ex("multisaltos", "Multisaltos (bounding)", "bounding drill", "pliometria", ["peso-corporal"], "R", "Glúteos, gémeos (potência de corrida)",
    ["Corrida com passadas exageradas, longas e altas.", "Empurra o chão para trás e para cima, braços fortes.", "Aterra com o pé ativo debaixo da anca, a \"puxar\" o chão."],
    ["Aterrar com o calcanhar à frente do corpo", "Fazer com fadiga (é um exercício de alta intensidade)"], "Skipping em altura (power skip).", "Mais distância ou em subida suave.", "3–4 × 20–30 m");
  ex("saltos-patinador", "Saltos de patinador", "skater jumps", "pliometria", ["peso-corporal"], "CR", "Glúteo médio, estabilidade lateral",
    ["Salta para o lado aterrando numa perna.", "Mantém o equilíbrio 1 s e salta para o outro lado."],
    ["Joelho para dentro na aterragem"], "Passos laterais sem salto.", "Mais distância.", "3 × 8 por lado");
  ex("saltos-unipodais", "Saltos a uma perna", "single leg hops", "pliometria", ["peso-corporal"], "R", "Gémeos, tendão de Aquiles, estabilidade",
    ["Numa perna, pequenos saltos no sítio ou para a frente.", "Contacto curto na parte da frente do pé.", "Joelho alinhado."],
    ["Joelho para dentro", "Contacto longo"], "Pogo a duas pernas.", "Para a frente e para os lados.", "3 × 10 por perna");
  ex("drop-jump", "Drop jump", "drop jump", "pliometria", ["peso-corporal"], "R", "Rigidez/reatividade das pernas",
    ["Em cima de uma caixa baixa (20–30 cm), dá um passo para fora.", "Ao tocar no chão, salta logo o mais alto possível com contacto curto."],
    ["Aterrar e afundar (contacto longo = caixa alta demais)", "Caixa alta demais", "Fazer com fadiga ou sem base de pliometria"], "Pogo jumps ou snap-down.", "Caixa um pouco mais alta (máx. 40 cm) ou drop jump para salto horizontal.", "3 × 4–5 (só avançado/elite, com 4–6 semanas de pliometria sem dor)");
  ex("saltos-barreiras", "Saltos sobre barreiras", "hurdle hops", "pliometria", ["peso-corporal"], "R", "Reatividade, coordenação",
    ["Barreiras baixas (15–30 cm) em linha, a 0,8–1 m umas das outras.", "Salta sobre elas a pés juntos com contacto curto e reativo, sem pausas.", "Joelhos sobem, braços ritmados."],
    ["Pausas entre saltos", "Joelhos para dentro"], "Linhas no chão.", "Barreiras mais altas.", "4 × 5 barreiras");
  ex("salto-comprimento", "Salto em comprimento a pés juntos", "standing broad jump", "pliometria", ["peso-corporal"], "CR", "Glúteos, isquiotibiais (potência)",
    ["Balança os braços e salta o mais longe possível.", "Aterra suave e fica parado 2 s."],
    ["Aterrar com as pernas esticadas"], "Saltos curtos.", "Saltos encadeados.", "4 × 3");
  ex("lancamento-medicinal-cima", "Lançamento de bola medicinal acima da cabeça", "medicine ball overhead throw", "pliometria", ["bola-medicinal"], "N", "Dorsais, core (potência de braçada)",
    ["De frente para uma parede, bola acima da cabeça.", "Lança com força contra a parede como na braçada.", "Apanha e repete."],
    ["Arquear a lombar"], "Bola leve.", "Mais peso ou ajoelhado.", "3 × 10");
  ex("slam-medicinal", "Slam com bola medicinal", "medicine ball slam", "pliometria", ["bola-medicinal"], "N", "Dorsais, core",
    ["Bola acima da cabeça em extensão.", "Atira-a ao chão com força usando o tronco e os braços.", "Apanha e repete."],
    ["Arredondar as costas ao apanhar"], "Bola leve.", "Mais rápido.", "3 × 10");
  ex("lancamento-rotacional", "Lançamento rotacional à parede", "medicine ball rotational throw", "pliometria", ["bola-medicinal"], "NCR", "Oblíquos, anca (potência rotacional)",
    ["De lado para a parede, bola à anca.", "Roda a anca e o tronco e lança a bola contra a parede.", "Apanha e repete."],
    ["Lançar só com os braços"], "Bola leve.", "Mais peso ou passo antes.", "3 × 8 por lado");


  // ================= NOVOS (revisão 2026): força pesada, isometria, tendões, anca =================
  ex("imtp", "Puxada isométrica a meio da coxa (IMTP)", "isometric mid thigh pull", "forca", ["ginasio"], "CR", "Cadeia posterior, quadríceps, glúteos (força máxima isométrica)",
    ["Barra presa nos pinos do rack (ou corda/cinto fixo) à altura do meio da coxa.", "Posição do 2.º puxão: joelhos a ~130°, anca a ~140°, tronco direito, ombros sobre a barra.", "Puxa e empurra o chão com a máxima força durante 3–5 s, aumentando a força em 1 s.", "Relaxa; recuperação completa entre repetições."],
    ["Arredondar as costas", "Dar um esticão em vez de aumentar a força de forma progressiva", "Barra a mexer (não está bem presa)"], "Esforço a 70–80% durante 5 s.", "Esforço máximo de 5 s com pausa curta entre repetições.", "3–5 × 3–5 s (máximo), 2 min entre repetições");
  ex("gemeos-pesado", "Elevação de gémeos pesada (carga pesada lenta)", "heavy slow resistance calf raise smith machine", "forca", ["ginasio"], "R", "Gémeos, sóleo, tendão de Aquiles (rigidez e capacidade do tendão)",
    ["Na máquina de gémeos, Smith ou leg press, pontas dos pés num degrau.", "Sobe em 3 s até ao máximo, pausa 1 s.", "Desce em 3 s até abaixo do degrau, sem ressaltar.", "Carga que permita 6–8 repetições (as últimas difíceis)."],
    ["Ressaltar no fundo", "Amplitude curta", "Dobrar os joelhos para ajudar"], "Elevação de gémeos em pé a uma perna com haltere.", "Unilateral na máquina ou mais carga (6 repetições).", "3–4 × 6–8 (3 s a subir, 3 s a descer)");
  ex("isometria-gemeos", "Isometria de gémeos pesada", "isometric calf raise hold", "prevencao", ["ginasio", "peso-corporal"], "R", "Gémeos, sóleo, tendão de Aquiles",
    ["Em pé na ponta dos pés (meia ponta), debaixo de uma barra presa no rack ou numa máquina com carga.", "Empurra para cima com força alta (70–80% do máximo) e mantém a posição.", "Joelho estendido (gémeos) ou fletido a 30° (sóleo)."],
    ["Deixar o calcanhar descer", "Prender a respiração"], "Duas pernas, sem carga, 30 s.", "Uma perna ou mais força (até 90%).", "4–5 × 30–45 s (alívio da dor do tendão e manutenção)");
  ex("soleo-isometrico-parede", "Isometria do sóleo na parede", "soleus wall sit calf raise hold", "prevencao", ["peso-corporal", "halteres"], "R", "Sóleo, tendão de Aquiles",
    ["Costas na parede, joelhos fletidos a ~60–90° (como na cadeira na parede, mas mais alto).", "Sobe os calcanhares e mantém-te na ponta dos pés.", "Respira normalmente; mantém o peso sobre o dedo grande e o segundo dedo."],
    ["Calcanhares a descer ao longo da série", "Pés a rodar para fora"], "Duas pernas, menos tempo.", "Uma perna ou haltere sobre as coxas.", "3–4 × 30–45 s");
  ex("split-squat-bulgaro-barra", "Split squat búlgaro com barra", "barbell bulgarian split squat", "forca", ["ginasio"], "CR", "Quadríceps, glúteos, adutores",
    ["Barra nas costas (ou no Smith), pé de trás num banco.", "Desce na vertical até o joelho de trás quase tocar no chão.", "Sobe pela perna da frente, joelho alinhado com o pé.", "Permite cargas mais altas do que com halteres (sem a pega a limitar)."],
    ["Pé da frente perto demais do banco", "Joelho a cair para dentro", "Perder o equilíbrio com a barra (usa o Smith no início)"], "Split squat búlgaro com halteres.", "Mais carga (4–6 repetições).", "3–4 × 4–6 por perna");
  ex("step-up-joelho", "Step-up com elevação do joelho", "step up knee drive", "forca", ["peso-corporal", "halteres"], "CR", "Glúteos, quadríceps, flexores da anca (padrão de corrida)",
    ["Pé inteiro num banco à altura do joelho.", "Sobe só com essa perna e leva o joelho da outra à altura da anca, braço oposto à frente.", "Fica 1 s em equilíbrio e desce devagar.", "Na fase de potência, a subida é explosiva."],
    ["Impulso com a perna de baixo", "Tronco a cair à frente", "Joelho de apoio a cair para dentro"], "Step-up simples, caixa baixa.", "Halteres, caixa mais alta ou subida explosiva.", "3 × 6–10 por perna");
  ex("ponte-isquios", "Ponte de isquiotibiais (alavanca longa)", "single leg hamstring bridge long lever", "prevencao", ["peso-corporal"], "R", "Isquiotibiais (isometria), glúteos",
    ["Deitado de costas, calcanhar num banco ou degrau, joelho quase esticado (~20°).", "Sobe a anca e mantém, sem a lombar arquear.", "A outra perna fica no ar ou dobrada."],
    ["Joelho muito dobrado (vira ponte glútea)", "Anca a cair", "Cãibra: reduz o tempo e progride"], "Duas pernas, banco baixo.", "Uma perna, mais tempo ou repetições com descida lenta.", "3 × 20–30 s por perna");
  ex("copenhagen-dinamico", "Copenhaga dinâmica", "copenhagen adduction exercise dynamic", "prevencao", ["peso-corporal"], "CR", "Adutores (excêntrico), oblíquos",
    ["Em prancha lateral com a perna de cima apoiada num banco (joelho = mais fácil; tornozelo = mais difícil).", "Desce a anca até quase tocar no chão e sobe até alinhar o corpo.", "A perna de baixo pode subir ao encontro do banco no topo."],
    ["Rodar o tronco", "Descer sem controlo", "Fazer no tornozelo antes de dominar o joelho"], "Prancha Copenhaga isométrica (joelho apoiado).", "Pé apoiado e mais repetições.", "2–3 × 6–12 por lado");
  ex("flexao-anca-elastico", "Elevação do joelho com elástico (flexor da anca)", "banded standing hip flexion knee drive", "forca", ["elastico"], "CR", "Psoas-ilíaco, reto femoral",
    ["Mini-band nos pés ou elástico preso atrás, ao tornozelo.", "De pé numa perna, sobe o joelho da outra acima da anca, pé fletido.", "Pausa 1 s em cima e desce em controlo (ou rápido, na fase de potência)."],
    ["Inclinar o tronco para trás", "Arredondar a lombar para subir mais", "Perder o equilíbrio no apoio"], "Sem elástico ou deitado (marcha do psoas).", "Elástico mais forte ou subida rápida.", "2–3 × 8–12 por perna");
  ex("marcha-psoas", "Marcha do psoas deitado", "supine psoas march mini band", "core", ["elastico", "peso-corporal"], "CR", "Psoas-ilíaco, core (controlo lombo-pélvico)",
    ["Deitado de costas, ancas e joelhos a 90°, mini-band nos pés.", "Lombar encostada ao chão.", "Estica uma perna devagar contra o elástico enquanto a outra fica a 90°; troca."],
    ["Lombar a descolar do chão", "Ir depressa"], "Sem elástico.", "Elástico mais forte ou pausa de 3 s com a perna em cima.", "2–3 × 8–10 por perna");
  ex("landmine-press", "Press unilateral na landmine", "half kneeling landmine press", "forca", ["ginasio"], "N", "Deltoide, serrátil anterior, tríceps, core",
    ["Barra com uma ponta fixa (landmine) ou num canto; meio ajoelhado.", "Segura a ponta da barra junto ao ombro e empurra para cima e à frente.", "No fim, deixa a omoplata avançar à volta das costelas (serrátil).", "Alternativa ao press acima da cabeça, mais amiga do ombro do nadador."],
    ["Arquear a lombar", "Rodar o tronco", "Encolher o ombro"], "Carga leve, de pé.", "Mais carga ou de pé com passo à frente.", "3 × 8–10 por braço");
  ex("landmine-rotacao", "Rotação na landmine", "landmine rotation", "core", ["ginasio"], "NCR", "Oblíquos, core (anti-rotação e transferência anca-tronco)",
    ["De pé, pés à largura dos ombros, braços esticados a segurar a ponta da barra à frente do peito.", "Leva a barra num arco até à anca de um lado, rodando a anca e os pés, e volta ao centro.", "Movimento controlado; trava a barra com o tronco."],
    ["Dobrar os braços", "Arquear a lombar", "Ir depressa demais"], "Barra sem discos, amplitude menor.", "Mais carga ou ritmo mais rápido.", "2–3 × 8 por lado");
  ex("extensao-lombar-45", "Extensão lombar a 45°", "45 degree back extension", "core", ["ginasio", "peso-corporal"], "NCR", "Glúteos, isquiotibiais, extensores da coluna (resistência para a posição aero)",
    ["No banco romano a 45°, almofada abaixo da anca.", "Dobra pela anca com as costas neutras e sobe até o corpo ficar em linha.", "Contrai os glúteos no topo, sem hiperestender."],
    ["Hiperestender a lombar no topo", "Arredondar as costas em baixo", "Balanço"], "Superman alternado no chão.", "Segurar um disco ao peito ou pausa de 3 s no topo.", "2–3 × 10–15");
  ex("elevacao-escapular", "Elevações escapulares na barra", "scapular pull up", "prevencao", ["ginasio"], "N", "Trapézio inferior, grande dorsal (controlo da omoplata)",
    ["Pendurado na barra com os braços esticados.", "Sem dobrar os cotovelos, puxa as omoplatas para baixo e para trás, subindo o corpo 3–5 cm.", "Pausa 2 s e desce devagar."],
    ["Dobrar os cotovelos", "Encolher os ombros", "Balanço"], "Com os pés no chão ou elástico.", "Pausa de 5 s ou com peso.", "2–3 × 8–10");

  // ================= SESSÕES-MODELO ADICIONAIS =================
  SESSOES.push(
    {
      id: "forca-maxima", nome: "Força máxima", fase: "Preparatória específica", local: "Ginásio", duracao: 50,
      frequencia: "2× por semana", rpe: "7–8",
      objetivo: "Aumentar a força máxima com cargas altas e poucas repetições, para melhorar a economia de corrida e de pedalada.",
      nota: "Aquece bem com 2 séries de aproximação em cada exercício principal. Pausa de 2–3 min entre séries pesadas. Deixa 1–2 repetições na reserva.",
      blocos: [
        { titulo: "Ativação", itens: [{ ex: "ponte-glutea", dose: "2 × 15", descanso: "—" }, { ex: "worlds-greatest", dose: "1 × 5/lado", descanso: "—" }] },
        { titulo: "Principal", itens: [
          { ex: "agachamento-barra", dose: "4 × 5", descanso: "2–3 min" },
          { ex: "peso-morto-trap-bar", dose: "4 × 5", descanso: "2–3 min" },
          { ex: "split-squat-bulgaro", dose: "3 × 6/perna", descanso: "90 s" },
          { ex: "elevacoes", dose: "3 × 5–6", descanso: "2 min" },
          { ex: "gemeos-sentado", dose: "3 × 10", descanso: "60 s" }
        ] },
        { titulo: "Core", itens: [{ ex: "suitcase-carry", dose: "3 × 20 m/lado", descanso: "45 s" }] }
      ]
    },
    {
      id: "pliometria-corrida", nome: "Pliometria para a corrida", fase: "Preparatória específica", local: "Pista ou relva", duracao: 25,
      frequencia: "1–2× por semana", rpe: "6–7",
      objetivo: "Melhorar a reatividade e a rigidez do tendão para uma passada mais económica.",
      nota: "~130 contactos (nível avançado). Qualidade acima de tudo: contactos curtos e explosivos. Para quando a técnica piorar. Faz antes de um treino de corrida fácil, em relva ou pista, nunca com as pernas cansadas.",
      blocos: [
        { titulo: "Aquecimento", itens: [
          { ex: "skipping-a", dose: "2 × 20 m", descanso: "—" },
          { ex: "skipping-b", dose: "2 × 20 m", descanso: "—" },
          { ex: "carioca", dose: "1 × 20 m/lado", descanso: "—" }
        ] },
        { titulo: "Pliometria", itens: [
          { ex: "pogo", dose: "2 × 20", descanso: "60 s" },
          { ex: "saltos-unipodais", dose: "2 × 8/perna", descanso: "60 s" },
          { ex: "saltos-barreiras", dose: "4 × 5", descanso: "90 s" },
          { ex: "multisaltos", dose: "3 × 25 m", descanso: "2 min" }
        ] }
      ]
    },
    {
      id: "natacao-seco", nome: "Natação no seco", fase: "Todo o ano", local: "Casa ou ginásio (elásticos)", duracao: 30,
      frequencia: "2× por semana", rpe: "6",
      objetivo: "Força específica da braçada e estabilidade do ombro sem precisar de piscina.",
      nota: "Mantém o cotovelo alto em todas as puxadas, como na água.",
      blocos: [
        { titulo: "Ativação", itens: [
          { ex: "circulos-bracos", dose: "1 × 10", descanso: "—" },
          { ex: "band-pull-apart", dose: "2 × 15", descanso: "—" },
          { ex: "rotacao-externa-90", dose: "2 × 12/braço", descanso: "—" }
        ] },
        { titulo: "Principal", itens: [
          { ex: "bracada-elastico-crol", dose: "4 × 45 s", descanso: "45 s" },
          { ex: "bracada-elastico-dupla", dose: "3 × 15", descanso: "45 s" },
          { ex: "remada-invertida", dose: "3 × 10", descanso: "60 s" },
          { ex: "triceps-elastico", dose: "3 × 15", descanso: "30 s" },
          { ex: "lancamento-medicinal-cima", dose: "3 × 8", descanso: "60 s" }
        ] },
        { titulo: "Core", itens: [{ ex: "hollow", dose: "3 × 25 s", descanso: "30 s" }, { ex: "superman-alternado", dose: "2 × 10/lado", descanso: "30 s" }] }
      ]
    },
    {
      id: "ativacao-pre-corrida", nome: "Ativação pré-corrida", fase: "Todo o ano", local: "Antes de correr", duracao: 10,
      frequencia: "Antes de séries e provas", rpe: "3",
      objetivo: "Preparar anca, tornozelos e glúteos para correr com qualidade.",
      nota: "Faz logo antes do aquecimento a correr.",
      blocos: [
        { titulo: "Sequência", itens: [
          { ex: "balanco-pernas-frente", dose: "12/perna", descanso: "—" },
          { ex: "balanco-pernas-lado", dose: "12/perna", descanso: "—" },
          { ex: "monster-walk", dose: "10 passos/lado", descanso: "—" },
          { ex: "ponte-unilateral", dose: "8/perna", descanso: "—" },
          { ex: "skipping-a", dose: "2 × 20 m", descanso: "—" },
          { ex: "pogo", dose: "1 × 20", descanso: "—" }
        ] }
      ]
    },
    {
      id: "ativacao-pre-ciclismo", nome: "Ativação pré-ciclismo", fase: "Todo o ano", local: "Antes de pedalar", duracao: 8,
      frequencia: "Antes de treinos de qualidade", rpe: "3",
      objetivo: "Ativar glúteos e soltar a anca e as costas antes de muito tempo na posição de bicicleta.",
      nota: "Ótimo também antes do rolo.",
      blocos: [
        { titulo: "Sequência", itens: [
          { ex: "gato-camelo", dose: "8", descanso: "—" },
          { ex: "worlds-greatest", dose: "3/lado", descanso: "—" },
          { ex: "ponte-glutea", dose: "15", descanso: "—" },
          { ex: "clamshell", dose: "12/lado", descanso: "—" },
          { ex: "agachamento-profundo", dose: "30 s", descanso: "—" }
        ] }
      ]
    },
    {
      id: "pe-tornozelo", nome: "Pés e tornozelos fortes", fase: "Todo o ano", local: "Casa", duracao: 15,
      frequencia: "2–3× por semana", rpe: "4",
      objetivo: "Fortalecer o pé e o tornozelo para prevenir entorses, fascite plantar e dores na canela.",
      nota: "Pode fazer-se descalço, por exemplo enquanto vês televisão.",
      blocos: [
        { titulo: "Sequência", itens: [
          { ex: "short-foot", dose: "3 × 10 × 5 s", descanso: "—" },
          { ex: "toe-yoga", dose: "2 × 10", descanso: "—" },
          { ex: "equilibrio-unipodal", dose: "3 × 30 s/perna", descanso: "—" },
          { ex: "tibial-raise", dose: "3 × 15", descanso: "30 s" },
          { ex: "gemeos-joelho-fletido", dose: "3 × 15/perna", descanso: "30 s" },
          { ex: "eversao-elastico", dose: "2 × 15/pé", descanso: "—" }
        ] }
      ]
    },
    {
      id: "circuito-hotel", nome: "Circuito de hotel", fase: "Qualquer fase", local: "Quarto de hotel — sem material", duracao: 20,
      frequencia: "Em viagem", rpe: "6",
      objetivo: "Manter a força em viagem só com o peso do corpo.",
      nota: "4 voltas. 20–30 s entre exercícios, 90 s entre voltas.",
      blocos: [
        { titulo: "Circuito × 4", itens: [
          { ex: "afundo-atras", dose: "10/perna", descanso: "—" },
          { ex: "flexoes", dose: "10–15", descanso: "—" },
          { ex: "agachamento-unipodal-caixa", dose: "6/perna", descanso: "—" },
          { ex: "superman-alternado", dose: "10/lado", descanso: "—" },
          { ex: "gemeos-em-pe", dose: "15/perna", descanso: "—" },
          { ex: "prancha-toques", dose: "10/lado", descanso: "90 s" }
        ] }
      ]
    },
    {
      id: "core-avancado", nome: "Core avançado", fase: "Preparatória", local: "Ginásio", duracao: 20,
      frequencia: "1–2× por semana", rpe: "6–7",
      objetivo: "Core forte em anti-extensão, anti-rotação e transporte de carga.",
      nota: "Qualidade acima de quantidade. Para quando a lombar começar a compensar.",
      blocos: [
        { titulo: "Sequência", itens: [
          { ex: "rollout", dose: "3 × 8", descanso: "45 s" },
          { ex: "chop-elastico", dose: "3 × 10/lado", descanso: "30 s" },
          { ex: "remada-renegada", dose: "3 × 6/braço", descanso: "45 s" },
          { ex: "elevacao-joelhos-suspenso", dose: "3 × 10", descanso: "45 s" },
          { ex: "farmer-carry", dose: "3 × 30 m", descanso: "60 s" }
        ] }
      ]
    },
    {
      id: "mobilidade-rolo", nome: "Rolo e mobilidade (recuperação)", fase: "Todo o ano", local: "Casa", duracao: 15,
      frequencia: "Dias de descanso ou depois de treinos longos", rpe: "2",
      objetivo: "Soltar os músculos mais carregados no triatlo e recuperar amplitude.",
      nota: "Pressão moderada; nunca até à dor aguda.",
      blocos: [
        { titulo: "Rolo", itens: [
          { ex: "rolo-gemeos", dose: "60 s/perna", descanso: "—" },
          { ex: "rolo-quadriceps", dose: "60 s/perna", descanso: "—" },
          { ex: "rolo-gluteo", dose: "60 s/lado", descanso: "—" },
          { ex: "rolo-toracico", dose: "2 × 8", descanso: "—" }
        ] },
        { titulo: "Mobilidade", itens: [
          { ex: "figura-4", dose: "30 s/lado", descanso: "—" },
          { ex: "alongamento-peitoral", dose: "30 s/lado", descanso: "—" },
          { ex: "crianca-lateral", dose: "30 s/lado", descanso: "—" }
        ] }
      ]
    },
    {
      id: "joelho-forte", nome: "Joelhos fortes", fase: "Todo o ano", local: "Casa ou ginásio", duracao: 20,
      frequencia: "2× por semana", rpe: "5–6",
      objetivo: "Prevenir dores no joelho (tendão rotuliano e síndrome da banda iliotibial) com força do quadríceps e controlo da anca.",
      nota: "Dor até 3/10 durante os isométricos é aceitável se não piorar no dia seguinte.",
      blocos: [
        { titulo: "Sequência", itens: [
          { ex: "agachamento-espanhol", dose: "5 × 45 s", descanso: "60 s" },
          { ex: "step-down", dose: "3 × 10/perna", descanso: "45 s" },
          { ex: "abducao-anca-deitado", dose: "3 × 15/lado", descanso: "30 s" },
          { ex: "hip-airplane", dose: "2 × 6/perna", descanso: "30 s" },
          { ex: "nordic-invertido", dose: "2 × 6", descanso: "60 s" }
        ] }
      ]
    }
  );
})();

// ================= CONDICIONAMENTO HÍBRIDO (off-season pessoal) =================
// Acrescentados para offseason-pessoal.js — mesmo formato compacto.
(function () {
  const D = { N: "natacao", C: "ciclismo", R: "corrida" };
  const ex = (id, nome, nomeEn, categoria, material, disc, musculos, execucao, erros, regressao, progressao, dose) => {
    if (EXERCICIOS.some((e) => e.id === id)) return;
    EXERCICIOS.push({
      id, nome, nomeEn, categoria, material, musculos, execucao, erros, regressao, progressao, dose,
      disciplinas: disc.split("").map((c) => D[c]),
      video: ""
    });
  };

  ex("ski-erg", "SkiErg", "concept2 skierg technique", "forca", ["ginasio"], "NCR", "Dorsal, tríceps, core, glúteos (puxada dupla)",
    ["De pé, pés à largura da anca, braços em cima com as pegas na mão.", "Puxa as pegas para baixo com os braços quase esticados, dobrando a anca e os joelhos ligeiramente, como num crunch em pé.", "Termina com as mãos junto às coxas e volta a subir com o corpo alto.", "Ritmo controlado: força na puxada, recuperação relaxada; mede pelos watts ou ritmo/500 m."],
    ["Puxar só com os braços", "Agachar em vez de dobrar a anca", "Arredondar as costas no fim da puxada"], "Remo-ergómetro ou elástico preso em cima (puxada de braços estendidos).", "Intervalos curtos a watts altos (30–45 s).", "1 min por ronda ou 5 × 250 m");
  ex("remo-ergometro", "Remo-ergómetro", "concept2 rowing technique", "forca", ["ginasio"], "NCR", "Quadríceps, glúteos, dorsal, core",
    ["Sequência na puxada: pernas → tronco → braços.", "Na recuperação ao contrário: braços → tronco → pernas.", "Costas neutras, pegas à altura do esterno no fim."],
    ["Dobrar os braços cedo", "Joelhos a subir antes de as mãos passarem"], "Ritmo baixo (20 pancadas/min).", "Intervalos de 250 m fortes.", "4 × 250 m");
  ex("supino-barra", "Supino com barra", "barbell bench press", "forca", ["ginasio"], "N", "Peitoral, tríceps, deltoide anterior",
    ["Deitado no banco, olhos debaixo da barra, pés firmes no chão.", "Omoplatas juntas e para baixo, ligeiro arco torácico, glúteos no banco.", "Desce a barra controlada até tocar na parte baixa do peito, antebraços verticais.", "Empurra para cima e ligeiramente para trás; sempre com segurança (rack com batentes ou ajudante)."],
    ["Ressaltar a barra no peito", "Cotovelos abertos a 90°", "Levantar os glúteos do banco"], "Supino com halteres ou flexões.", "Mais carga ou pausa de 1 s no peito.", "4 × 6–10");
  ex("ghd-abdominais", "Abdominais no GHD", "ghd sit up", "core", ["ginasio"], "CR", "Flexores da anca, reto abdominal",
    ["Pés presos no GHD, anca sobre ou ligeiramente à frente do apoio.", "Desce controlando até o tronco ficar paralelo ao chão (no início não passes da horizontal).", "Sobe com o abdómen e os flexores da anca até tocar nos pés ou ficar vertical.", "Ritmo constante, sem chicotear a lombar."],
    ["Descer abaixo da horizontal sem preparação (sobrecarga lombar)", "Joelhos esticados e bloqueados com amplitude excessiva", "Fazer muitas repetições na primeira vez (rabdomiólise)"], "Abdominais no AbMat no chão ou crunch invertido.", "Amplitude completa ou bola medicinal ao peito.", "3 × 10–15");
  ex("wall-ball", "Wall ball", "wall ball shot", "forca", ["bola-medicinal"], "CR", "Quadríceps, glúteos, ombros, condição",
    ["Bola ao peito (9 kg homens / 6 kg mulheres), a ~30–50 cm da parede.", "Agachamento até a anca ficar abaixo do joelho.", "Sobe explosivo e lança a bola para o alvo (3 m homens / 2,7 m mulheres).", "Apanha a bola e desce já para o agachamento seguinte."],
    ["Não descer abaixo do paralelo", "Lançar só com os braços", "Ficar longe da parede", "Bola abaixo do alvo"], "Bola mais leve (6 kg) ou alvo mais baixo.", "Mais repetições sem pousar a bola.", "Máximo em 2 min");
  ex("saltos-duplos-corda", "Saltos duplos na corda (double unders)", "double unders jump rope", "pliometria", ["peso-corporal"], "R", "Gémeos, tendão de Aquiles, coordenação",
    ["A corda passa duas vezes debaixo dos pés em cada salto.", "Salto um pouco mais alto que o normal, corpo direito, pernas quase esticadas.", "Rotação feita pelos pulsos, cotovelos junto ao corpo.", "Aterra na parte da frente do pé, contacto curto e silencioso."],
    ["Dobrar os joelhos (\"pike\")", "Rodar a corda com os braços todos", "Contactos longos e pesados"], "Saltos simples com 1 duplo a cada 3–5 simples.", "Séries longas sem falhar.", "3 × 15–20");
  ex("corda-alternada", "Corda a pés alternados", "alternate foot jump rope running step", "pliometria", ["peso-corporal"], "R", "Gémeos, tendão de Aquiles, coordenação de passada",
    ["Saltar à corda alternando os pés, como uma corrida no sítio.", "Contacto curto debaixo da anca, joelhos ligeiramente altos.", "Ritmo constante, ombros relaxados."],
    ["Aterrar com o calcanhar", "Inclinar para trás"], "Saltos com os dois pés.", "Mais rápido ou joelhos altos.", "2 × 30 contactos");
})();

// ================= CONDICIONAMENTO HÍBRIDO II (Plano Miguel — variedade) =================
(function () {
  const D = { N: "natacao", C: "ciclismo", R: "corrida" };
  const ex = (id, nome, nomeEn, categoria, material, disc, musculos, execucao, erros, regressao, progressao, dose) => {
    if (EXERCICIOS.some((e) => e.id === id)) return;
    EXERCICIOS.push({
      id, nome, nomeEn, categoria, material, musculos, execucao, erros, regressao, progressao, dose,
      disciplinas: disc.split("").map((c) => D[c]),
      video: ""
    });
  };

  ex("air-bike", "Air bike (Assault/Echo)", "assault bike technique", "forca", ["ginasio"], "CR", "Quadríceps, glúteos, ombros, braços (motor de corpo inteiro)",
    ["Selim à altura da anca, joelho ligeiramente fletido em baixo.", "Empurra e puxa os braços ao mesmo tempo que pedalas; o tronco fica estável.", "Controla o esforço pelos watts ou calorias por minuto, não pela sensação inicial (a resistência sobe com a velocidade)."],
    ["Arrancar a fundo e \"morrer\" a meio", "Só pernas ou só braços", "Selim baixo demais"], "Bicicleta estática normal ou remo.", "Intervalos curtos a watts altos.", "6 × 30 s forte : 90 s");
  ex("treno-empurrar", "Empurrar trenó (prowler)", "sled push", "forca", ["ginasio"], "CR", "Quadríceps, glúteos, gémeos, core",
    ["Mãos nas barras altas ou baixas, braços quase esticados, corpo inclinado a ~45°.", "Passos curtos e potentes, empurrando o chão para trás com a parte da frente do pé.", "Costas neutras, cabeça alinhada com o tronco."],
    ["Anca alta e costas arredondadas", "Passos longos", "Carga que te obriga a parar"], "Sem trenó: empurrar um prato pesado em relva sintética ou um carro em ponto morto.", "Mais carga ou percursos mais longos.", "4 × 15–20 m");
  ex("treno-puxar", "Puxar trenó (para trás ou mão sobre mão)", "sled drag backwards", "forca", ["ginasio"], "CR", "Quadríceps (para trás), dorsal e braços (mão sobre mão), core",
    ["Para trás: corda ou arnês, braços esticados, andar de costas em meio agachamento.", "Mão sobre mão: de pé e parado, puxa a corda até o trenó chegar.", "Tronco firme, sem dar esticões à lombar."],
    ["Arredondar as costas", "Esticões em vez de força contínua"], "Sem trenó: remada invertida ou elástico forte a puxar.", "Mais carga.", "4 × 20 m");
  ex("sandbag-carry", "Transporte de sandbag ao ombro/abraço", "sandbag carry", "forca", ["ginasio"], "NCR", "Core (anti-flexão lateral), parte superior das costas, pernas",
    ["Sandbag ao ombro (troca a meio) ou em abraço junto ao peito.", "Tronco direito, passos curtos e rápidos.", "Respira curto mantendo o abdómen firme."],
    ["Inclinar para o lado do saco", "Prender a respiração muito tempo"], "Saco mais leve ou kettlebell em goblet.", "Saco mais pesado ou distância maior.", "40–60 m");
  ex("sandbag-clean", "Sandbag ao ombro (clean)", "sandbag to shoulder", "forca", ["ginasio"], "NCR", "Glúteos, isquiotibiais, costas, core",
    ["Saco no chão entre os pés, agarra-o por baixo.", "Levanta até às coxas (como um peso morto), ajeita-o no colo e explode com a anca para o pôr ao ombro.", "Pousa controlado e alterna o ombro."],
    ["Puxar só com os braços e as costas arredondadas", "Saco longe do corpo"], "Saco mais leve ou kettlebell swing.", "Saco mais pesado.", "5–8 reps");
  ex("floor-press", "Floor press com halteres", "dumbbell floor press", "forca", ["halteres"], "NCR", "Peitoral, tríceps, ombros",
    ["Deitado no chão, joelhos fletidos e pés apoiados, halteres por cima do peito.", "Desce com os cotovelos a ≈45° do tronco até os braços tocarem no chão.", "Pausa curta e empurra até esticar os braços."],
    ["Cotovelos abertos a 90°", "Ressaltar os cotovelos no chão", "Lombar a arquear"], "Halteres mais leves.", "Halteres mais pesados ou barra.", "3 × 10");
  ex("wall-walk", "Wall walk (subir a parede)", "wall walk", "core", ["peso-corporal"], "NCR", "Ombros, tríceps, core",
    ["Começa em prancha com os pés junto à parede.", "Sobe os pés pela parede enquanto as mãos recuam até o peito ficar perto da parede.", "Desce com controlo pelo mesmo caminho, mãos à frente e pés a descer."],
    ["Lombar a arquear (costelas abertas)", "Descer de repente", "Cabeça a cair entre os braços"], "Subir só até meio da parede.", "Tocar no peito na parede e pausa de 3 s.", "3 × 3");
  ex("handstand-push-up", "Flexão em pino (handstand push-up)", "handstand push-up", "forca", ["peso-corporal"], "NCR", "Ombros, tríceps, core",
    ["Pino de frente para fora com os calcanhares na parede e mãos um pouco mais abertas que os ombros.", "Desce com controlo até a cabeça tocar num tapete, formando um triângulo entre a cabeça e as mãos.", "Empurra até esticar os braços, com o tronco rígido e as costelas fechadas."],
    ["Lombar a arquear", "Cair de cabeça sem controlo", "Cotovelos muito abertos"], "Pike push-up com os pés numa caixa ou descer só até meio.", "Sem tapete (amplitude maior) ou deficit.", "3 × 5");
  ex("box-jump-over", "Box jump over (saltar por cima da caixa)", "box jump over", "pliometria", ["ginasio"], "CR", "Pernas, gémeos, motor",
    ["Em frente a uma caixa de 50–60 cm.", "Salta para cima da caixa (ou por cima dela, sem a tocar) e passa para o outro lado.", "Vira-te e repete na direção contrária; cada passagem conta 1 rep."],
    ["Aterrar pesado do outro lado", "Joelhos a cair para dentro", "Prender o pé na caixa por cansaço"], "Caixa mais baixa ou subir e descer a andar do outro lado.", "Saltar por cima sem tocar na caixa.", "12 reps");
  ex("push-press", "Push press com barra", "barbell push press", "forca", ["barra"], "CR", "Ombros, tríceps, pernas (transferência)",
    ["Barra apoiada nos ombros, pegada um pouco mais aberta que os ombros, cotovelos ligeiramente à frente.", "Flete um pouco os joelhos com o tronco direito e estende logo as pernas com força.", "Aproveita o impulso para empurrar a barra até esticar os braços por cima da cabeça, com a cabeça a passar para a frente."],
    ["Dobrar os joelhos demasiado (vira agachamento)", "Lombar a arquear no fim", "Barra a ir para a frente da cara"], "Push press com halteres ou carga mais leve.", "Mais carga ou push jerk.", "3 × 5");
  ex("russian-twist", "Russian twist com peso", "weighted russian twist", "core", ["halteres", "bola-medicinal"], "NCR", "Oblíquos, abdómen",
    ["Sentado, tronco inclinado para trás a ≈45° e pés no chão (ou no ar para ser mais difícil).", "Segura o peso junto ao peito e roda o tronco para um lado e para o outro.", "O movimento vem do tronco, não só dos braços; peito aberto e costas direitas."],
    ["Mexer só os braços", "Costas redondas", "Rodar à pressa sem controlo"], "Sem peso ou com os pés no chão.", "Mais peso ou pés no ar.", "3 × 20 (10/lado)");
  ex("remada-barra", "Remada com barra (inclinado)", "barbell bent over row", "forca", ["barra"], "NCR", "Dorsais, romboides, bíceps, lombar (isometria)",
    ["Barra nas mãos, pegada à largura dos ombros; dobra a anca até o tronco ficar a ≈45° ou mais inclinado, joelhos ligeiramente fletidos.", "Puxa a barra até à parte de baixo do peito ou ao umbigo, cotovelos junto ao corpo.", "Desce com controlo sem mexer o tronco."],
    ["Levantar o tronco para puxar", "Costas redondas", "Encolher os ombros"], "Remada com halteres apoiado num banco.", "Mais carga ou pausa de 1 s em cima.", "3 × 10");
  ex("burpee", "Burpee", "burpee", "forca", ["peso-corporal"], "CR", "Peitoral, ombros, pernas, core",
    ["Mãos no chão, pés para trás até à prancha.", "Peito ao chão (ou flexão) e volta à prancha.", "Pés à frente debaixo do corpo, levanta-te e salta com as mãos acima da cabeça."],
    ["Lombar a cair na prancha", "Aterrar pesado"], "Sem salto e sem peito ao chão.", "Burpee com salto à caixa.", "8–12 reps");
  ex("burpee-salto-comprimento", "Burpee com salto em comprimento", "burpee broad jump", "pliometria", ["peso-corporal"], "CR", "Pernas, ombros, core",
    ["Burpee normal e, ao subir, salto em comprimento com os dois pés.", "Aterra com os joelhos alinhados e começa o burpee seguinte onde aterraste.", "Cada salto conta como contacto de pliometria."],
    ["Aterrar com os joelhos para dentro", "Saltos curtos e arrastados"], "Burpee + passo à frente.", "Saltos mais longos.", "Máximo em 2 min");
  ex("kettlebell-snatch", "Arranco com kettlebell", "kettlebell snatch", "forca", ["kettlebell"], "NCR", "Glúteos, isquiotibiais, ombro, core",
    ["Swing a uma mão com o kettlebell junto ao corpo.", "Quando a anca estende, puxa o cotovelo para cima e \"enfia\" a mão para o kettlebell rodar sem bater no antebraço.", "Termina com o braço esticado em cima, bíceps junto à orelha; desce em arco."],
    ["Bater com o kettlebell no antebraço", "Puxar só com o braço", "Arquear a lombar em cima"], "Swing a uma mão ou high pull.", "Kettlebell mais pesado.", "10–20 alternados");
  ex("kettlebell-clean-press", "Clean & press com kettlebell", "kettlebell clean and press", "forca", ["kettlebell"], "NCR", "Glúteos, ombro, tríceps, core",
    ["Clean: do meio das pernas, a anca projeta o kettlebell para a posição de rack (junto ao peito, punho direito).", "Press: aperta glúteos e abdómen e empurra para cima, braço junto à orelha.", "Desce ao rack e depois entre as pernas."],
    ["Kettlebell a bater no antebraço", "Inclinar o tronco para trás no press"], "Só press a partir do rack.", "Kettlebell mais pesado ou 2 kettlebells.", "5/braço");
  ex("haltere-snatch", "Arranco com haltere", "dumbbell snatch", "forca", ["halteres"], "NCR", "Glúteos, isquiotibiais, trapézio, ombro",
    ["Haltere no chão entre os pés, costas neutras.", "Empurra o chão e estende a anca; o haltere sobe junto ao corpo.", "Recebe-o em cima com o braço esticado e de pé; troca de mão em baixo."],
    ["Arredondar as costas no chão", "Press no fim em vez de receber esticado"], "Haltere a partir do joelho (hang).", "Haltere mais pesado.", "8–12 alternados");
  ex("thruster-halteres", "Thruster com halteres", "dumbbell thruster", "forca", ["halteres"], "CR", "Quadríceps, glúteos, ombros, tríceps",
    ["Halteres aos ombros, cotovelos à frente.", "Agachamento abaixo do paralelo.", "Sobe explosivo e usa o impulso para empurrar os halteres acima da cabeça num só movimento."],
    ["Agachamento curto", "Empurrar só com os braços", "Lombar a arquear em cima"], "Halteres mais leves ou agachamento + press separados.", "Mais carga.", "8–12 reps");
  ex("devil-press", "Devil press", "dumbbell devil press", "forca", ["halteres"], "NCR", "Peitoral, glúteos, isquiotibiais, ombros",
    ["Mãos nos halteres, burpee com o peito a tocar no chão.", "Volta aos pés ao lado dos halteres, costas neutras.", "Num movimento de swing, leva os dois halteres do chão até acima da cabeça."],
    ["Costas arredondadas no swing", "Halteres a bater na cabeça"], "Burpee + snatch com um haltere.", "Halteres mais pesados.", "6–10 reps");
  ex("subida-corda", "Subida à corda", "rope climb", "forca", ["ginasio"], "N", "Dorsal, bíceps, antebraços, core",
    ["Agarra a corda, prende-a entre os pés (trava em J ou S).", "Levanta-te com as pernas, volta a subir as mãos e repete.", "Desce controlado com as mãos e os pés — nunca escorregues."],
    ["Subir só com os braços", "Descer a escorregar (queimaduras)"], "Sem corda: elevações com toalha ou remada com corda deitado (subir da posição sentado).", "Sem pernas (legless).", "3–5 subidas");
  ex("battle-rope", "Battle rope", "battle rope waves", "forca", ["ginasio"], "NCR", "Ombros, braços, core",
    ["Meio agachamento, uma ponta da corda em cada mão.", "Ondas alternadas ou duplas, rápidas e com a mesma amplitude.", "Tronco estável, as pernas não descansam."],
    ["Ondas pequenas", "Tronco a balançar"], "Ondas mais lentas.", "Slams ou ondas laterais.", "30 s");
  ex("toes-to-bar", "Toes to bar", "strict toes to bar", "core", ["ginasio"], "NCR", "Reto abdominal, flexores da anca, dorsal",
    ["Suspenso na barra, ombros ativos.", "Leva as pontas dos pés à barra com as pernas quase esticadas.", "Desce controlado, sem balanço excessivo."],
    ["Balanço sem controlo", "Dobrar muito os joelhos"], "Elevação de joelhos suspenso.", "Estrito e lento na descida.", "3 × 8–12");
  ex("turkish-get-up", "Turkish get-up", "turkish get up", "core", ["kettlebell"], "NCR", "Ombro (estabilidade), core (anti-rotação), anca",
    ["Deitado, kettlebell no braço esticado na vertical, joelho do mesmo lado dobrado.", "Cotovelo → mão → ponte da anca → perna por baixo → joelho → de pé, sempre com o olhar no kettlebell.", "Desce invertendo os passos, devagar."],
    ["Braço a dobrar ou a sair da vertical", "Pressa entre posições"], "Só até ao apoio da mão (half get-up) ou sem peso.", "Kettlebell mais pesado.", "2–3/lado");
  ex("gatinhar-urso", "Gatinhar em urso (bear crawl)", "bear crawl", "core", ["peso-corporal"], "NCR", "Core (anti-extensão e anti-rotação), ombros, quadríceps",
    ["Quatro apoios com os joelhos 2–3 cm do chão.", "Avança mão e pé contrários ao mesmo tempo, passos curtos.", "Anca baixa e quieta — imagina um copo de água nas costas."],
    ["Anca alta", "Anca a rodar de um lado para o outro"], "Prancha do urso estática.", "Para trás ou com elástico de resistência.", "15–20 m");
})();

// ================= MOTOR DE CICLISMO (Plano Miguel) =================
(function () {
  if (EXERCICIOS.some((e) => e.id === "bike-erg")) return;
  EXERCICIOS.push({
    id: "bike-erg", nome: "BikeErg (bicicleta ergómetro)", nomeEn: "concept2 bikeerg technique", categoria: "forca", material: ["ginasio"],
    musculos: "Quadríceps, glúteos, isquiotibiais (motor específico de ciclismo)",
    execucao: ["Ajusta o selim como na tua bicicleta (joelho a ~25–35° em baixo) e, se possível, usa os teus pedais.", "Controla o esforço pelos watts e pela cadência (85–100 rpm nos intervalos de potência, 70–80 rpm nos de força).", "Tronco estável, ombros relaxados; a força vem da anca e do joelho."],
    erros: ["Selim mal ajustado", "Cadência muito baixa com resistência alta (sobrecarga do joelho)", "Arrancar a fundo e cair a meio"],
    regressao: "Bicicleta estática de ginásio ou rolo com a tua bicicleta.", progressao: "Intervalos curtos a watts altos ou baixa cadência com mais resistência.", dose: "6 × 30 s forte : 90 s",
    disciplinas: ["ciclismo"], video: ""
  });
})();

// ================= PLIOMETRIA DINÂMICA E POTÊNCIA (Plano Miguel) =================
(function () {
  const D = { N: "natacao", C: "ciclismo", R: "corrida" };
  const ex = (id, nome, nomeEn, categoria, material, disc, musculos, execucao, erros, regressao, progressao, dose) => {
    if (EXERCICIOS.some((e) => e.id === id)) return;
    EXERCICIOS.push({
      id, nome, nomeEn, categoria, material, musculos, execucao, erros, regressao, progressao, dose,
      disciplinas: disc.split("").map((c) => D[c]),
      video: ""
    });
  };

  ex("salto-caixa-continuo", "Saltos à caixa contínuos", "continuous box jumps rebound", "pliometria", ["ginasio"], "CR", "Quadríceps, glúteos, gémeos (reatividade)",
    ["Caixa de 40–50 cm. Salta para cima, desce a andar ou com um passo e salta logo de novo ao tocar no chão.", "Contacto no chão curto e com os tornozelos rígidos.", "Termina a série se a aterragem na caixa ficar mais funda."],
    ["Contacto longo no chão", "Saltar para trás da caixa (risco de queda)", "Aterragem barulhenta"], "Saltos à caixa com reset entre saltos.", "Caixa mais alta ou unipodal.", "3 × 5");
  ex("saltos-caixas-serie", "Saltos em série por várias caixas", "consecutive box jumps multiple boxes", "pliometria", ["ginasio"], "CR", "Quadríceps, glúteos, gémeos (potência repetida)",
    ["3–4 caixas de 40–50 cm em fila, com cerca de 1 m entre elas.", "Salta para a primeira caixa, desce para o chão à frente e salta logo para a seguinte, até à última.", "Contacto no chão curto, tornozelos rígidos e aterragem suave em cada caixa."],
    ["Contacto longo no chão entre caixas", "Caixas demasiado juntas ou altas (aterragem funda)", "Perder o alinhamento do joelho na aterragem"], "Caixas mais baixas ou pausa no chão entre caixas.", "Caixas mais altas ou mais afastadas.", "3 × 3 caixas");
  ex("salto-caixa-unipodal", "Salto à caixa a uma perna", "single leg box jump", "pliometria", ["ginasio"], "CR", "Potência unilateral, estabilidade do joelho",
    ["Numa perna, à frente de uma caixa de 30–50 cm.", "Contramovimento rápido e salta para a caixa aterrando na mesma perna.", "Fixa 2 s com o joelho alinhado e desce a andar."],
    ["Joelho a cair para dentro", "Caixa alta demais (aterragem funda)"], "Caixa baixa ou aterrar com as duas pernas.", "Caixa mais alta.", "3 × 3/perna");
  ex("depth-jump-caixa", "Depth jump para caixa", "depth jump to box jump", "pliometria", ["ginasio"], "CR", "Força reativa, potência vertical",
    ["Em cima de uma caixa de 30 cm; à frente, a 1 m, uma caixa de 50–60 cm.", "Dá um passo para fora, cai com os dois pés e salta logo para a caixa da frente.", "Contacto mínimo no chão; aterra suave na caixa."],
    ["Saltar da caixa em vez de deixar cair", "Contacto longo no chão"], "Drop jump de 20 cm sem a segunda caixa.", "Queda de 40 cm.", "4 × 3");
  ex("depth-jump-comprimento", "Depth jump para salto em comprimento", "depth jump to broad jump", "pliometria", ["ginasio"], "CR", "Força reativa horizontal, extensão da anca",
    ["Em cima de uma caixa de 30 cm.", "Cai com os dois pés e projeta-te logo num salto em comprimento máximo.", "Aterra e fixa 2 s; mede a distância."],
    ["Contacto longo antes do salto", "Aterrar com os joelhos para dentro"], "Salto em comprimento a partir do chão.", "Queda de 40 cm.", "3 × 3");
  ex("saltos-barreiras-laterais", "Saltos laterais sobre barreiras", "lateral hurdle hops", "pliometria", ["ginasio"], "CR", "Reatividade lateral, glúteo médio, tornozelo",
    ["Barreira baixa (15–30 cm) ao lado.", "Salta de lado por cima da barreira e volta logo, com os pés juntos.", "Contactos curtos e tronco estável."],
    ["Pés a separar", "Tronco a inclinar para o lado"], "Linha no chão.", "Duas barreiras seguidas ou uma perna.", "4 × 10");
  ex("lancamento-medicinal-scoop", "Lançamento de bola medicinal para a frente (scoop toss)", "medicine ball scoop toss", "pliometria", ["bola-medicinal"], "CR", "Extensão da anca, glúteos, potência de corpo inteiro",
    ["Bola de 4–6 kg entre as pernas, anca para trás como num swing.", "Estende a anca e os joelhos de forma explosiva e lança a bola para a frente e para cima.", "Mede a distância ou lança contra uma parede alta."],
    ["Lançar só com os braços", "Arredondar as costas"], "Bola mais leve.", "Bola mais pesada.", "3 × 4");
  ex("passe-peito-medicinal", "Passe de peito com bola medicinal", "medicine ball chest pass", "pliometria", ["bola-medicinal"], "NCR", "Peitoral, tríceps, transferência pernas-braços",
    ["De pé em posição atlética, bola ao peito, de frente para a parede.", "Dá um passo à frente e empurra a bola contra a parede o mais rápido possível.", "Apanha e repete com a outra perna à frente."],
    ["Só braços, sem passo", "Lombar a arquear"], "Bola mais leve.", "Bola mais pesada ou a partir de joelhos.", "3 × 5");
  ex("saltos-barreiras-unipodais", "Saltos a uma perna sobre mini-barreiras", "single leg hurdle hops", "pliometria", ["ginasio"], "R", "Gémeos, sóleo, tendão de Aquiles, estabilidade do joelho e da anca (rigidez unipodal)",
    ["5–6 mini-barreiras de 15–20 cm em linha, a 60–80 cm umas das outras.", "Numa perna, salta por cima de cada barreira sem pausas, aterrando na parte da frente do pé debaixo da anca.", "Contacto curto e silencioso, joelho alinhado com o pé, tronco alto; a perna livre e os braços acompanham como na corrida."],
    ["Contacto longo ou calcanhar a bater", "Joelho a cair para dentro", "Anca a cair para o lado da perna livre"], "Saltos a uma perna sobre uma linha ou barreiras de 10 cm.", "Barreiras mais altas ou mais afastadas.", "3 × 5/perna");
  ex("drop-jump-unipodal", "Drop jump a uma perna", "single leg drop jump", "pliometria", ["ginasio"], "R", "Força reativa unipodal, gémeos, tendão de Aquiles, quadríceps",
    ["Numa perna, em cima de uma caixa baixa (15–20 cm).", "Deixa-te cair para a mesma perna e salta logo o mais alto possível com o contacto mais curto que conseguires.", "Aterra na mesma perna, joelho alinhado com o pé, e fixa 2 s."],
    ["Saltar da caixa em vez de te deixares cair", "Contacto longo ou calcanhar a bater", "Joelho a cair para dentro"], "Drop jump a duas pernas ou saltos a uma perna no sítio.", "Caixa de 25–30 cm ou sair para a frente depois do contacto.", "2 × 3/perna (só avançado)");
  ex("skipping-distancia", "Skipping em comprimento (power skip para distância)", "power skip for distance", "pliometria", ["peso-corporal"], "R", "Glúteos, isquiotibiais, gémeos (impulso horizontal da passada)",
    ["Skipping saltitado procurando a máxima distância em cada impulso.", "Empurra o chão para trás com o tornozelo e a anca; o joelho da perna livre vai à frente e o braço oposto acompanha.", "Aterra ativo com o pé debaixo da anca e repete com a outra perna."],
    ["Aterrar com o pé muito à frente do corpo (travar)", "Tronco a inclinar para trás", "Braços a cruzar à frente do corpo"], "Skipping em altura.", "Menos skips para a mesma distância.", "3 × 8 skips");
  ex("lancamento-medicinal-tras", "Lançamento de bola medicinal para trás por cima da cabeça", "medicine ball backward overhead throw", "pliometria", ["bola-medicinal"], "CR", "Extensão tripla (tornozelo, joelho, anca), glúteos, cadeia posterior",
    ["Bola de 4–6 kg nas mãos, de costas para a zona de lançamento, pés à largura da anca.", "Desce a um quarto de agachamento com a bola entre os joelhos e estende tornozelos, joelhos e anca de forma explosiva.", "Lança a bola para trás por cima da cabeça, saindo do chão; mede a distância."],
    ["Lançar só com os braços", "Arquear a lombar em vez de estender a anca", "Agachar demasiado fundo (perde velocidade)"], "Scoop toss para a frente ou bola mais leve.", "Bola mais pesada (6–8 kg).", "3 × 4");
  ex("step-up-explosivo", "Step-up explosivo com elevação do joelho", "explosive step up jump knee drive", "pliometria", ["ginasio"], "CR", "Glúteos, quadríceps, flexores da anca (impulsão da passada)",
    ["Pé de apoio em cima de uma caixa de 30–40 cm; halteres leves (0–12 kg) nas mãos ou braços livres.", "Empurra a caixa com força e sai em salto, levando o joelho da perna livre à altura da anca com o braço oposto à frente.", "Aterra com o mesmo pé na caixa, controla e repete; faz todas as repetições de uma perna e troca."],
    ["Empurrar com a perna de trás", "Joelho de apoio a cair para dentro", "Perder a postura alta (tronco dobrado)"], "Step-up com elevação do joelho sem salto.", "Halteres um pouco mais pesados, mantendo a velocidade.", "3 × 4/perna");
})();
