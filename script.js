// Regras baseadas no PDF de ARTIGOS PERIGOSOS dos Correios
// Produtos classificados como perigosos NÃO podem ser enviados por SEDEX
// Apenas PAC é permitido conforme regulamentação

const regrasPDF = [
  'perfume','colônia','aerossol','spray','desodorante','tinta','verniz','solvente','removedor','álcool',
'etanol','metanol','inflamável','combustível','querosene','gasolina','diesel','óleo combustível','thinner','aguarrás',
'fogos','fogos de artifício','explosivo','munição','arma','pólvora','detonador','cartucho','projétil','foguete',
'bateria','pilha','lítio','bateria de lítio','bateria recarregável','ácido','ácido sulfúrico','ácido nítrico','corrosivo','oxidante',
'veneno','tóxico','substância tóxica','agrotóxico','pesticida','herbicida','inseticida','fungicida','raticida','veneno agrícola',
'gás','gás inflamável','gás comprimido','cilindro','botijão','GLP','propano','butano','aerossol pressurizado','isqueiro',
'fluido inflamável','fluido de isqueiro','removedor químico','produto químico','substância perigosa','material perigoso','produto corrosivo','produto inflamável','produto tóxico','produto explosivo',
'bateria portátil','celular','power bank','equipamento eletrônico','dispositivo eletrônico', 'soda cáustica','hipoclorito','peróxido','peróxido de hidrogênio','amônia','cloro','ácido muriático','ácido clorídrico','ácido fosfórico','ácido acético',
'base forte','álcali','substância alcalina','produto reativo','material oxidante','nitrato','nitrito','perclorato','clorato','permanganato',
'fertilizante químico','nitrato de amônio','uréia','fosfato','fosfato monoamônico','fosfato diamônico','micronutriente químico','adubo químico','produto agrícola','defensivo agrícola',
'substância radioativa','material radioativo','fonte selada','isótopo','urânio','tório','césio','cobalto','radiação','material nuclear',
'substância infecciosa','material biológico','resíduo hospitalar','amostra clínica','material contaminado','agente patogênico','bactéria','vírus','fungo','toxina biológica',
'resíduo químico','lixo perigoso','resíduo industrial','lama química','efluente químico','produto residual','subproduto químico','material contaminante','substância poluente','produto nocivo',
'gelo seco','dióxido de carbono sólido','criogenia','líquido criogênico','nitrogênio líquido','oxigênio líquido','argônio líquido','hélio líquido','hidrogênio líquido','metano líquido',
'combustível sólido','combustível líquido','combustível gasoso','material energético','fonte energética','biocombustível','etanol hidratado','etanol anidro','biodiesel','bioetanol',
'substância volátil','composto orgânico','composto inorgânico','mistura química','reagente','reagente laboratorial','produto de laboratório','insumo químico','material de ensaio','amostra química',
'cola industrial','adesivo químico','resina','resina epóxi','resina poliéster','endurecedor','catalisador','acelerador químico','plastificante','polímero',
'selante','impermeabilizante','espuma expansiva','poliuretano','isocianato','monômero','copolímero','borracha sintética','látex químico','elastômero',
'limpa-forno','desengraxante','desincrustante','detergente industrial','desengordurante','produto alcalino','produto ácido','produto concentrado','produto corrosivo forte','produto químico controlado',
'solvente clorado','tricloroetileno','percloroetileno','diclorometano','clorofórmio','benzeno','tolueno','xileno','estireno','nafta',
'combustível marítimo','óleo lubrificante','graxa','óleo hidráulico','óleo térmico','fluido industrial','fluido refrigerante','anticongelante','fluido automotivo','líquido automotivo',
'extintor','agente extintor','pó químico','espuma química','gás extintor','halon','agente supressor','produto anti-incêndio','material retardante','retardante de chama',
'substância explosiva secundária','mistura pirotécnica','artigo pirotécnico','sinalizador','fumaça artificial','gerador de fumaça','carga propelente','carga explosiva','iniciador','espoleta'
];

const botao = document.getElementById('btnVerificar');
const resultado = document.getElementById('resultado');

botao.addEventListener('click', () => {
  const valor = document.getElementById('produto').value
    .toLowerCase()
    .trim();

  if (!valor) {
    resultado.style.display = 'block';
    resultado.className = 'result alert';
    resultado.textContent = 'Informe o nome do produto.';
    return;
  }

  const perigoso = regrasPDF.some(item => valor.includes(item));

  resultado.style.display = 'block';

  if (perigoso) {
    resultado.className = 'result alert';
    resultado.textContent = 'Objeto permitido apenas na modalidade PAC';
  } else {
    resultado.className = 'result ok';
    resultado.textContent = 'Objeto pode ser postado normalmente por PAC ou Sedex';
  }
});