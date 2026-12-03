const questions=[
 {q:'Como você avalia sua experiência geral na plataforma?',o:[['😍','Excelente'],['😊','Boa'],['😐','Regular'],['😟','Ruim']]},
 {q:'Qual é o seu formato de vídeo favorito?',o:[['🎥','Vídeo curto'],['📹','Vídeo médio'],['⌛','Vídeo longo'],['📺','Live']]},
 {q:'Como você descobre novos vídeos?',o:[['🎯','Feed de recomendações'],['👤','Seguindo criadores'],['🔎','Através de hashtags'],['🗒️','Feed de seguindo'],['💡','Recomendações de amigos']]},
 {q:'Quantas horas por dia você passa na plataforma?',o:[['⌛','Menos de 1 hora'],['⌛','1 a 2 horas'],['⌛','2 a 4 horas'],['⌛','4 a 6 horas'],['⌛','Mais de 6 horas']]},
 {q:'O que te faz seguir um criador?',o:[['🎉','Conteúdo divertido'],['📚','Conteúdo educativo'],['🤝','Conexão pessoal'],['🔥','Participação em desafios'],['🗓️','Frequência de postagens']]},
 {q:'Com que frequência você compartilha vídeos?',o:[['📤','Todos os dias'],['🙂','Algumas vezes por semana'],['🗓️','Uma vez por semana'],['🤔','Raramente'],['🚫','Nunca']]},
 {q:'Qual horário do dia você mais usa a plataforma?',o:[['🌅','Manhã'],['🌞','Tarde'],['🌙','Noite'],['🌜','Madrugada']]},
 {q:'Que tipo de conteúdo você mais gosta de assistir?',o:[['😂','Humor e entretenimento'],['🎓','Educação e dicas'],['🎵','Música e dança'],['🍳','Receitas e estilo de vida'],['🎮','Games e tecnologia']]},
 {q:'Com que frequência você comenta em vídeos?',o:[['🔄','Sempre'],['🗓️','Frequentemente'],['⌛','Às vezes'],['💬','Raramente'],['🚫','Nunca']]},
 {q:'Qual tipo de interação você mais faz nos vídeos?',o:[['👍','Curtir'],['💬','Comentar'],['🔁','Compartilhar'],['📌','Salvar'],['🚫','Nenhuma']]},
 {q:'Qual é a sua faixa etária?',o:[['🎉','18–24 anos'],['👩','25–34 anos'],['🧑','35–44 anos'],['🧓','45 anos ou mais']]}
];

const VALUE_PER_QUESTION=79;
const pauseAfter=[3,6,9];
let index=0;
const answers=Array(questions.length).fill(null);
const $=id=>document.getElementById(id);
let pendingPause=false;

function money(value){return value.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});}
function answered(){return answers.filter(v=>v!==null).length;}
function updateWallet(){
  const count=answered();
  $('balance').textContent=money(count*VALUE_PER_QUESTION);
  $('answeredCount').textContent=count;
  $('walletProgress').style.width=`${count/questions.length*100}%`;
}
function render(){
  const q=questions[index];
  $('questionCounter').textContent=`PERGUNTA ${index+1} DE ${questions.length}`;
  $('questionTitle').textContent=q.q;
  $('progressFill').style.width=`${(index/questions.length)*100}%`;
  $('dots').innerHTML=questions.map((_,i)=>`<span class="dot ${i===index?'active':i<index?'done':''}"></span>`).join('');
  $('options').innerHTML='';
  q.o.forEach(([emoji,label],i)=>{
    const b=document.createElement('button');
    b.type='button'; b.className='option'+(answers[index]===i?' selected':'');
    b.setAttribute('role','radio'); b.setAttribute('aria-checked',answers[index]===i?'true':'false');
    b.innerHTML=`<span class="emoji">${emoji}</span><span class="option-label"></span><span class="radio"></span>`;
    b.querySelector('.option-label').textContent=label;
    b.addEventListener('click',()=>{answers[index]=i;render();});
    $('options').appendChild(b);
  });
  $('backBtn').disabled=index===0;
  $('nextBtn').disabled=answers[index]===null;
  $('nextBtn').innerHTML=index===questions.length-1?'Concluir <span>✓</span>':'Continuar <span>›</span>';
  updateWallet();
}
function showPause(){
  $('quizView').hidden=true;
  $('completeView').hidden=true;
  $('interruptionView').hidden=false;
  const count=answered();
  $('pauseAnswered').textContent=count;
  $('pauseIllustrative').textContent=money(count*VALUE_PER_QUESTION);
  $('pauseTitle').textContent=count===3?'Primeira etapa concluída!':count===6?'Você está na metade do caminho!':'Falta pouco para concluir!';
  $('pauseCopy').textContent=`Você respondeu ${count} perguntas. Faça uma pequena pausa e continue quando estiver pronto.`;
}
$('nextBtn').addEventListener('click',()=>{
  if(answers[index]===null)return;
  const count=answered();
  if(pauseAfter.includes(count)){showPause();return;}
  if(index<questions.length-1){index++;render();}
  else finish();
});
function finish(){
  $('quizView').hidden=true;$('interruptionView').hidden=true;$('completeView').hidden=false;
  $('progressFill').style.width='100%';updateWallet();
}
$('continueBtn').addEventListener('click',()=>{
  $('interruptionView').hidden=true;
  if(index<questions.length-1){index++;render();}
  else finish();
});
$('backBtn').addEventListener('click',()=>{
  if(index>0){index--; $('interruptionView').hidden=true;render();}
});
$('restartBtn').addEventListener('click',()=>{
  index=0;answers.fill(null);
  $('completeView').hidden=true;$('interruptionView').hidden=true;$('quizView').hidden=false;render();
});
render();
