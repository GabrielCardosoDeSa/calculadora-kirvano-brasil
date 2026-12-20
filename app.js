// Taxas Kirvano lidas direto na pagina oficial Taxas e prazos (help.kirvano.com, atualizada em 27/10/2026), conferidas em 20/12/2026: padrao 7,49% + R$ 2,00; antecipado 9,49% + R$ 2,00; microtransacao (acima de R$ 1,00 e abaixo de R$ 20,00) 7,49% + R$ 1,00; nanotransacao (R$ 1,00) taxa de R$ 1,00; saque R$ 4,90.
var TAB={padrao:[7.49,2.00],antecipado:[9.49,2.00]},MICRO=[7.49,1.00],SAQUE=4.90;
function r2(v){return Math.round(v*100)/100;}
function calcula(o){
  var micro=o.plano==='padrao'&&o.preco>1&&o.preco<20;
  var t=micro?MICRO:(TAB[o.plano]||TAB.padrao), taxa=r2(o.preco*t[0]/100+t[1]);
  if(o.preco===1){taxa=1;micro=false;}
  var saque=o.vendasPorSaque>0?r2(SAQUE/o.vendasPorSaque):0;
  var afil=r2(o.preco*(o.afiliado||0)/100), imp=r2(o.preco*(o.imposto||0)/100);
  var liquido=r2(o.preco-taxa-afil), lucro=r2(liquido-saque-imp-o.custo);
  return {taxa:taxa,micro:micro,saque:saque,afil:afil,imp:imp,liquido:liquido,lucro:lucro,margem:o.preco?lucro/o.preco*100:0};
}
if(typeof module!=='undefined')module.exports={calcula:calcula};
if(typeof document!=='undefined'){
  var f=function(v){return 'R$ '+v.toFixed(2).replace('.',',');},g=function(i){return document.getElementById(i);};
  function ler(){return {plano:g('plano').value,preco:+g('preco').value||0,custo:+g('custo').value||0,afiliado:+g('afiliado').value||0,imposto:+g('imposto').value||0,vendasPorSaque:+g('saque').value||0};}
  function render(){var r=calcula(ler());
    g('r').innerHTML='<div class="g">Lucro: '+f(r.lucro)+' ('+r.margem.toFixed(1).replace('.',',')+'%)</div>Taxa Kirvano'+(r.micro?' (microtransação)':'')+': '+f(r.taxa)+'<br>Afiliado: '+f(r.afil)+'<br>Você recebe da venda: '+f(r.liquido)+'<br>Saque por venda: '+f(r.saque)+'<br>Imposto: '+f(r.imp)+'<br><small>Confira a tabela na página oficial da Kirvano antes de precificar.</small>';}
  document.addEventListener('input',render);document.addEventListener('change',render);render();
}
