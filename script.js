const steps = [

// ---- 1. Visão geral ----
{ type: "block", html: `
  <h2>1. Visão geral: a regra rápida</h2>
  <p>Antes de entrar em detalhes, memorize esta lógica. As três preposições descrevem o quão "grande" ou "exato" é o espaço de tempo ou lugar do qual você está falando.</p>
`},
{ type: "block", html: `
  <div class="table-wrap"><table class="rule-table">
    <tr><th>Preposição</th><th>Ideia central</th><th>Usada para (tempo)</th><th>Usada para (lugar)</th></tr>
    <tr><td><span class="tag-in">IN</span></td><td>Dentro de</td><td>Meses, anos, estações, períodos do dia</td><td>Países, cidades, espaços fechados</td></tr>
    <tr><td><span class="tag-on">ON</span></td><td>Em cima de / um dia específico</td><td>Dias da semana, datas específicas</td><td>Superfícies (mesa, parede, chão)</td></tr>
    <tr><td><span class="tag-at">AT</span></td><td>Ponto exato</td><td>Horários exatos, night (exceção)</td><td>Endereços exatos, eventos, lugares específicos</td></tr>
  </table></div>
`},
{ type: "block", html: `
  <div class="box example-box">
    <b>Exemplo comparativo direto:</b>
    <p class="example">She is <span class="tag-in">in</span> New York. → Ela está DENTRO da cidade (área grande).</p>
    <p class="example">She is <span class="tag-on">on</span> 5th Avenue. → Ela está EM CIMA/AO LONGO daquela rua (uma linha).</p>
    <p class="example">She is <span class="tag-at">at</span> the corner of 5th Avenue. → Ela está num PONTO EXATO.</p>
  </div>
`},

// ---- 2. IN ----
{ type: "block", section: "in", html: `
  <h2>2. IN — dentro</h2>
  <p><span class="tag-in">IN</span> é usado quando falamos de algo que está DENTRO de um espaço, de um período de tempo maior, ou de um contexto mais amplo. Pense em uma caixa: o mês, o ano, a estação e o país "contêm" o evento.</p>
`},
{ type: "block", section: "in", html: `
  <h3>2.1 IN com tempo</h3>
  <div class="table-wrap"><table class="rule-table">
    <tr><th>Uso</th><th>Exemplo</th></tr>
    <tr><td>Meses</td><td><i>in December, in January, in August</i></td></tr>
    <tr><td>Anos</td><td><i>in 2026, in 1998</i></td></tr>
    <tr><td>Estações do ano</td><td><i>in (the) summer, in (the) winter</i></td></tr>
    <tr><td>Séculos / décadas</td><td><i>in the 21st century, in the 90s</i></td></tr>
    <tr><td>Períodos do dia (exceto night)</td><td><i>in the morning, in the afternoon, in the evening</i></td></tr>
  </table></div>
`},
{ type: "block", section: "in", html: `
  <div class="box note">
    <b>Atenção — estações do ano:</b> como você nasceu no Brasil e mora nos EUA, lembre-se de que as estações são invertidas entre os hemisférios. "In winter" no hemisfério norte (dezembro–fevereiro) corresponde ao verão no Brasil. A preposição não muda — o que muda é o mês correspondente.
  </div>
`},
{ type: "block", section: "in", html: `
  <h3>2.2 IN com lugar</h3>
  <p>Usamos <span class="tag-in">IN</span> para espaços fechados, grandes ou que "contêm" algo: países, estados, cidades, bairros, salas, e objetos com volume (caixas, carros, piscinas).</p>
  <p class="example">They live <b>in</b> Brazil.</p>
  <p class="example">He is <b>in</b> New York.</p>
  <p class="example">My name is Rub, I was born <b>in</b> Venezuela.</p>
  <p class="example">I am <b>in</b> the car. <i>(dentro do veículo — espaço fechado)</i></p>
  <p class="example">The kids are playing <b>in</b> the living room.</p>
`},
{ type: "block", section: "in", html: `
  <div class="error-box">
    <div class="error-row"><span class="error-label">✗</span>She is <b>in</b> the table. <i>(errado — mesa é superfície, não espaço fechado)</i></div>
    <div class="ok-row"><span class="error-label">✔</span>She is <b>on</b> the table.</div>
  </div>
`},

// ---- 3. ON ----
{ type: "block", section: "on", html: `
  <h2>3. ON — em cima / dia específico</h2>
  <p><span class="tag-on">ON</span> é usado para superfícies (em cima de algo) e também para dias e datas específicas. Pense em uma mesa: o dia da semana e a data são como uma "superfície" no calendário onde o evento acontece.</p>
`},
{ type: "block", section: "on", html: `
  <h3>3.1 ON com tempo — dias e datas</h3>
  <div class="table-wrap"><table class="rule-table">
    <tr><th>Uso</th><th>Exemplo</th></tr>
    <tr><td>Dias da semana</td><td><i>on Monday, on Tuesday, on Friday</i></td></tr>
    <tr><td>Datas específicas</td><td><i>on August 25th, on my birthday</i></td></tr>
    <tr><td>Dia + parte do dia</td><td><i>on Friday morning, on Monday night</i></td></tr>
    <tr><td>Dias especiais</td><td><i>on Christmas Day, on Throwback Thursday</i></td></tr>
  </table></div>
`},
{ type: "block", section: "on", html: `
  <div class="error-box">
    <div class="error-row"><span class="error-label">✗</span>In August 25th, on Tuesday, we will have a special class.</div>
    <div class="ok-row"><span class="error-label">✔</span>On August 25th, on Tuesday, we will have a special class.</div>
  </div>
  <div class="box note">
    Repare: o mês sozinho (August) usa <span class="tag-in">IN</span>, mas quando a data fica completa e específica (dia 25), a preposição passa para <span class="tag-on">ON</span>: "on August 25th".
  </div>
  <p class="example">I was born <b>on</b> Friday.</p>
  <p class="example">We will have a special class <b>on</b> August 25th, <b>on</b> Tuesday.</p>
`},
{ type: "block", section: "on", html: `
  <h3>3.2 ON com lugar — superfícies e meios de transporte</h3>
  <p>Usamos <span class="tag-on">ON</span> para qualquer coisa em cima de uma superfície, e também para meios de transporte "grandes", onde você pode andar em pé ou circular dentro deles: ônibus, avião, trem, navio, bicicleta, moto.</p>
  <p class="example">The book is <b>on</b> the table.</p>
  <p class="example">I'm <b>on</b> the bus.</p>
  <p class="example">I am <b>on</b> the airplane.</p>
  <p class="example">I am <b>on</b> the train.</p>
`},
{ type: "block", section: "on", html: `
  <div class="box exception">
    <b>Exceção importante: o carro foge da regra!</b>
    <p class="example">I am <b>in</b> the car. → carro é pequeno e fechado, por isso usa IN, mesmo sendo transporte.</p>
    <p>Todos os outros transportes "grandes" (bus, plane, train, ship, bike) usam ON.</p>
  </div>
`},

// ---- 4. AT ----
{ type: "block", section: "at", html: `
  <h2>4. AT — o ponto exato</h2>
  <p><span class="tag-at">AT</span> é usado para o ponto mais específico possível — um horário exato no relógio, um endereço exato, ou um evento pontual. Também é a exceção que todo brasileiro erra: <b>at night</b>.</p>
  <div class="table-wrap"><table class="rule-table">
    <tr><th>Uso</th><th>Exemplo</th></tr>
    <tr><td>Horário exato</td><td><i>at 7 o'clock, at 9:30am, at noon, at midnight</i></td></tr>
    <tr><td>Período do dia (exceção)</td><td><i>at night</i></td></tr>
    <tr><td>Endereço / local exato</td><td><i>at 221B Baker Street, at the door, at the corner</i></td></tr>
    <tr><td>Eventos pontuais</td><td><i>at the party, at the meeting, at the airport (check-in)</i></td></tr>
  </table></div>
`},
{ type: "block", section: "at", html: `
  <div class="error-box">
    <div class="error-row"><span class="error-label">✗</span>I sleep <b>in</b> the night. <i>(tradução literal de "à noite")</i></div>
    <div class="ok-row"><span class="error-label">✔</span>I sleep <b>at</b> night. → "night" é a única parte do dia que quebra o padrão de IN the morning/afternoon/evening.</div>
  </div>
`},

// ---- 5. Vocabulário ----
{ type: "block", html: `
  <h2>5. Vocabulário essencial usado nas regras acima</h2>
  <h3>5.1 Dias da semana (usam <span class="tag-on">ON</span>)</h3>
  <div class="table-wrap"><table class="rule-table">
    <tr><th>Português</th><th>Inglês</th></tr>
    <tr><td>Segunda-feira</td><td>Monday</td></tr>
    <tr><td>Terça-feira</td><td>Tuesday</td></tr>
    <tr><td>Quarta-feira</td><td>Wednesday</td></tr>
    <tr><td>Quinta-feira</td><td>Thursday</td></tr>
    <tr><td>Sexta-feira</td><td>Friday</td></tr>
    <tr><td>Sábado</td><td>Saturday</td></tr>
    <tr><td>Domingo</td><td>Sunday</td></tr>
  </table></div>
  <p style="font-size:0.85rem; color:var(--muted)">Abreviações comuns: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p>
`},
{ type: "block", html: `
  <h3>5.2 Meses (usam <span class="tag-in">IN</span>, exceto quando vêm com o dia → <span class="tag-on">ON</span>)</h3>
  <div class="table-wrap"><table class="rule-table">
    <tr><th>Abrev.</th><th>Inglês</th><th>Abrev.</th><th>Inglês</th></tr>
    <tr><td>Jan</td><td>January</td><td>Jul</td><td>July</td></tr>
    <tr><td>Feb</td><td>February</td><td>Aug</td><td>August</td></tr>
    <tr><td>Mar</td><td>March</td><td>Sep</td><td>September</td></tr>
    <tr><td>Apr</td><td>April</td><td>Oct</td><td>October</td></tr>
    <tr><td>May</td><td>May</td><td>Nov</td><td>November</td></tr>
    <tr><td>Jun</td><td>June</td><td>Dec</td><td>December</td></tr>
  </table></div>
`},
{ type: "block", html: `
  <h3>5.3 Estações do ano (usam <span class="tag-in">IN</span>)</h3>
  <div class="table-wrap"><table class="rule-table">
    <tr><th>Português</th><th>Inglês</th></tr>
    <tr><td>Primavera</td><td>Spring</td></tr>
    <tr><td>Verão</td><td>Summer</td></tr>
    <tr><td>Outono</td><td>Autumn / Fall</td></tr>
    <tr><td>Inverno</td><td>Winter</td></tr>
  </table></div>
`},
{ type: "block", html: `
  <h3>5.4 Períodos do dia</h3>
  <div class="table-wrap"><table class="rule-table">
    <tr><th>Português</th><th>Inglês</th><th>Preposição</th></tr>
    <tr><td>Manhã</td><td>Morning</td><td><span class="tag-in">in the morning</span></td></tr>
    <tr><td>Tarde</td><td>Afternoon</td><td><span class="tag-in">in the afternoon</span></td></tr>
    <tr><td>Noite (início/social)</td><td>Evening</td><td><span class="tag-in">in the evening</span></td></tr>
    <tr><td>Noite (madrugada/dormir)</td><td>Night</td><td><span class="tag-at">at night</span> (exceção!)</td></tr>
  </table></div>
`},

// ---- 6. Erros comuns ----
{ type: "block", html: `
  <h2>6. Os 6 erros mais comuns de brasileiros</h2>
  <p>Esses erros acontecem porque, em português, usamos "em" para quase tudo (em cima da mesa, em dezembro, em Nova York, na sexta-feira). O inglês exige que você escolha a preposição certa para cada situação.</p>
`},
{ type: "block", html: `
  <h3>1. Confundir superfície com espaço fechado</h3>
  <div class="error-pair"><div class="wrong">✗ She is in the table.</div><div class="right">✔ She is on the table.</div></div>
`},
{ type: "block", html: `
  <h3>2. Usar IN para dias da semana</h3>
  <div class="error-pair"><div class="wrong">✗ I was born in Friday.</div><div class="right">✔ I was born on Friday.</div></div>
`},
{ type: "block", html: `
  <h3>3. Usar IN para "night"</h3>
  <div class="error-pair"><div class="wrong">✗ I sleep in the night.</div><div class="right">✔ I sleep at night.</div></div>
`},
{ type: "block", html: `
  <h3>4. Usar ON para o carro</h3>
  <div class="error-pair"><div class="wrong">✗ I am on the car.</div><div class="right">✔ I am in the car.</div></div>
`},
{ type: "block", html: `
  <h3>5. Misturar mês solto com data completa</h3>
  <div class="error-pair"><div class="wrong">✗ We have class in August 25th.</div><div class="right">✔ We have class on August 25th.</div></div>
`},
{ type: "block", html: `
  <h3>6. Usar AT para meses/anos/estações</h3>
  <div class="error-pair"><div class="wrong">✗ I was born at December.</div><div class="right">✔ I was born in December.</div></div>
`},

// ---- 7. Exercícios ----
{ type: "block", html: `
  <h2>7. Exercícios de fixação</h2>
  <p>Complete cada frase com IN, ON ou AT. As respostas vão aparecer uma a uma, conforme você for clicando na seta.</p>
  <h3>Parte A — Complete com IN, ON ou AT</h3>
  <ol class="qa-list">
    <li class="qa-row"><div class="question">She is ___ the table, reading a book.</div><div class="answer pending" id="a-1"></div></li>
    <li class="qa-row"><div class="question">He was born ___ Venezuela.</div><div class="answer pending" id="a-2"></div></li>
    <li class="qa-row"><div class="question">My English class starts ___ 7 o'clock.</div><div class="answer pending" id="a-3"></div></li>
    <li class="qa-row"><div class="question">We live ___ Brazil.</div><div class="answer pending" id="a-4"></div></li>
    <li class="qa-row"><div class="question">I usually study ___ the morning.</div><div class="answer pending" id="a-5"></div></li>
    <li class="qa-row"><div class="question">The meeting is ___ Monday.</div><div class="answer pending" id="a-6"></div></li>
    <li class="qa-row"><div class="question">I sleep ___ night.</div><div class="answer pending" id="a-7"></div></li>
    <li class="qa-row"><div class="question">Her birthday is ___ August 25th.</div><div class="answer pending" id="a-8"></div></li>
    <li class="qa-row"><div class="question">They travel a lot ___ the summer.</div><div class="answer pending" id="a-9"></div></li>
    <li class="qa-row"><div class="question">I am ___ the car, waiting for you.</div><div class="answer pending" id="a-10"></div></li>
    <li class="qa-row"><div class="question">He is ___ the bus, going to work.</div><div class="answer pending" id="a-11"></div></li>
    <li class="qa-row"><div class="question">The party is ___ my house, ___ Saturday ___ 9pm.</div><div class="answer pending" id="a-12"></div></li>
    <li class="qa-row"><div class="question">I was born ___ 1998, ___ December.</div><div class="answer pending" id="a-13"></div></li>
    <li class="qa-row"><div class="question">The book is ___ the shelf, not ___ the table.</div><div class="answer pending" id="a-14"></div></li>
    <li class="qa-row"><div class="question">We will meet ___ the airport ___ 6am.</div><div class="answer pending" id="a-15"></div></li>
  </ol>
`},
{ type: "reveal", target: "#a-1", html: `She is <b>ON</b> the table, reading a book.` },
{ type: "reveal", target: "#a-2", html: `He was born <b>IN</b> Venezuela.` },
{ type: "reveal", target: "#a-3", html: `My English class starts <b>AT</b> 7 o'clock.` },
{ type: "reveal", target: "#a-4", html: `We live <b>IN</b> Brazil.` },
{ type: "reveal", target: "#a-5", html: `I usually study <b>IN</b> the morning.` },
{ type: "reveal", target: "#a-6", html: `The meeting is <b>ON</b> Monday.` },
{ type: "reveal", target: "#a-7", html: `I sleep <b>AT</b> night.` },
{ type: "reveal", target: "#a-8", html: `Her birthday is <b>ON</b> August 25th.` },
{ type: "reveal", target: "#a-9", html: `They travel a lot <b>IN</b> the summer.` },
{ type: "reveal", target: "#a-10", html: `I am <b>IN</b> the car, waiting for you.` },
{ type: "reveal", target: "#a-11", html: `He is <b>ON</b> the bus, going to work.` },
{ type: "reveal", target: "#a-12", html: `The party is <b>AT</b> my house, <b>ON</b> Saturday <b>AT</b> 9pm.` },
{ type: "reveal", target: "#a-13", html: `I was born <b>IN</b> 1998, <b>IN</b> December.` },
{ type: "reveal", target: "#a-14", html: `The book is <b>ON</b> the shelf, not <b>ON</b> the table.` },
{ type: "reveal", target: "#a-15", html: `We will meet <b>AT</b> the airport <b>AT</b> 6am.` },

{ type: "block", html: `
  <h3>Parte B — Traduza para o inglês, usando a preposição correta</h3>
  <ol class="qa-list">
    <li class="qa-row"><div class="question">Eu nasci em dezembro.</div><div class="answer pending" id="b-1"></div></li>
    <li class="qa-row"><div class="question">Ela mora em Nova York.</div><div class="answer pending" id="b-2"></div></li>
    <li class="qa-row"><div class="question">Nós temos aula às terças-feiras.</div><div class="answer pending" id="b-3"></div></li>
    <li class="qa-row"><div class="question">O gato está em cima da cama.</div><div class="answer pending" id="b-4"></div></li>
    <li class="qa-row"><div class="question">Eu durmo à noite, mas estudo de manhã.</div><div class="answer pending" id="b-5"></div></li>
    <li class="qa-row"><div class="question">A reunião é no dia 25 de agosto.</div><div class="answer pending" id="b-6"></div></li>
    <li class="qa-row"><div class="question">Eu estou dentro do carro.</div><div class="answer pending" id="b-7"></div></li>
    <li class="qa-row"><div class="question">Eles estão no ônibus agora.</div><div class="answer pending" id="b-8"></div></li>
  </ol>
`},
{ type: "reveal", target: "#b-1", html: `I was born <b>in</b> December.` },
{ type: "reveal", target: "#b-2", html: `She lives <b>in</b> New York.` },
{ type: "reveal", target: "#b-3", html: `We have class <b>on</b> Tuesdays.` },
{ type: "reveal", target: "#b-4", html: `The cat is <b>on</b> the bed.` },
{ type: "reveal", target: "#b-5", html: `I sleep <b>at</b> night, but I study <b>in</b> the morning.` },
{ type: "reveal", target: "#b-6", html: `The meeting is <b>on</b> August 25th.` },
{ type: "reveal", target: "#b-7", html: `I am <b>in</b> the car.` },
{ type: "reveal", target: "#b-8", html: `They are <b>on</b> the bus now.` },

{ type: "block", html: `
  <h3>Parte C — Encontre e corrija o erro em cada frase</h3>
  <ol class="qa-list">
    <li class="qa-row correction"><div class="question">I was born in Friday.</div><div class="answer pending" id="c-1"></div></li>
    <li class="qa-row correction"><div class="question">She is in the table.</div><div class="answer pending" id="c-2"></div></li>
    <li class="qa-row correction"><div class="question">We have class in August 25th.</div><div class="answer pending" id="c-3"></div></li>
    <li class="qa-row correction"><div class="question">I sleep in the night.</div><div class="answer pending" id="c-4"></div></li>
    <li class="qa-row correction"><div class="question">He is on the car.</div><div class="answer pending" id="c-5"></div></li>
  </ol>
`},
{ type: "reveal", target: "#c-1", html: `"in" → "on": I was born <span class="fix">on</span> Friday.` },
{ type: "reveal", target: "#c-2", html: `"in" → "on": She is <span class="fix">on</span> the table.` },
{ type: "reveal", target: "#c-3", html: `"in" → "on": We have class <span class="fix">on</span> August 25th.` },
{ type: "reveal", target: "#c-4", html: `"in the" → "at": I sleep <span class="fix">at</span> night.` },
{ type: "reveal", target: "#c-5", html: `"on" → "in": He is <span class="fix">in</span> the car.` },

// ---- final ----
{ type: "block", html: `
  <p class="tip-block" style="margin:0;">Dica final: sempre que ficar em dúvida, volte à analogia — <b>CAIXA (in)</b>, <b>MESA (on)</b>, <b>ALFINETE NO MAPA (at)</b>. É a base de tudo o que foi ensinado nesta aula.</p>
`},

];

const contentEl = document.getElementById("content");
const btnNext = document.getElementById("btnNext");
const btnPrev = document.getElementById("btnPrev");
const btnRestart = document.getElementById("btnRestart");
const stepCounter = document.getElementById("stepCounter");
const progressFill = document.getElementById("progressFill");
const doneMsg = document.getElementById("doneMsg");

let currentStep = 0;
let history = [];

function goNext() {
  if (currentStep >= steps.length) return;
  const step = steps[currentStep];

  if (step.type === "block") {
    const div = document.createElement("div");
    div.className = "step-block" + (step.section ? " section-tint-" + step.section : "");
    div.innerHTML = step.html;
    contentEl.appendChild(div);
    requestAnimationFrame(() => div.classList.add("show"));
    div.scrollIntoView({ behavior: "smooth", block: "start" });
    history.push(() => div.remove());
  } else if (step.type === "reveal") {
    const target = document.querySelector(step.target);
    const prevHTML = target.innerHTML;
    const prevClass = target.className;
    target.innerHTML = step.html;
    target.classList.remove("pending");
    target.classList.add("revealed");
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    history.push(() => {
      target.innerHTML = prevHTML;
      target.className = prevClass;
    });
  }

  currentStep++;
  updateUI();
}

function goPrev() {
  if (currentStep <= 0) return;
  currentStep--;
  const undo = history.pop();
  if (undo) undo();
  updateUI();
}

function restart() {
  contentEl.innerHTML = "";
  history = [];
  currentStep = 0;
  updateUI();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateUI() {
  stepCounter.textContent = currentStep + " / " + steps.length;
  progressFill.style.width = (currentStep / steps.length) * 100 + "%";
  btnPrev.disabled = currentStep === 0;

  if (currentStep >= steps.length) {
    btnNext.disabled = true;
    doneMsg.style.display = "block";
  } else {
    btnNext.disabled = false;
    doneMsg.style.display = "none";
  }
}

btnNext.addEventListener("click", goNext);
btnPrev.addEventListener("click", goPrev);
btnRestart.addEventListener("click", restart);

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" || e.key === " ") {
    e.preventDefault();
    goNext();
  } else if (e.key === "ArrowLeft") {
    e.preventDefault();
    goPrev();
  }
});

updateUI();
