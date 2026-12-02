export const GLOSSARY = [
  { code: 'FDV', full: 'Força de Vontade', cat: 'Atributos', desc: 'Reserva mental usada para resistir a coerção, Frenesi e rerrolar até 3 dados normais (não-Fome) em um teste.' },
  { code: 'PS', full: 'Potência do Sangue', cat: 'Vampiro', desc: 'Mede a espessura e poder sobrenatural da Vitae (0 a 10). Concede bônus em Disciplinas, Ímpeto de Sangue e cura.' },
  { code: 'CHECAGEM', full: 'Checagem de Sangue (Rouse Check)', cat: 'Mecânica', desc: 'Role 1d10 ao despertar, usar Ímpeto de Sangue ou ativar poderes. Resultado 6+ mantém a Fome; 1–5 aumenta a Fome em +1.' },
  { code: 'BAGUNÇADO', full: 'Crítico Bagunçado (Messy Critical)', cat: 'Dados', desc: 'Sucesso crítico (par de 10s) onde pelo menos um 10 veio de um Dado de Fome. A Besta assume o controle da vitória.' },
  { code: 'BESTIAL', full: 'Falha Bestial (Bestial Failure)', cat: 'Dados', desc: 'Teste que falha a dificuldade enquanto exibe um ou mais 1s nos Dados de Fome. Desencadeia Compulsão ou perda de vantagem.' },
  { code: 'MÁCULA', full: 'Mácula (Stain)', cat: 'Humanidade', desc: 'Marca na trilha de Humanidade por violar Princípios da Crônica ou Convicções. Exige Teste de Remorso ao fim da sessão.' },
  { code: 'SUP / AGR', full: 'Dano Superficial e Agravado', cat: 'Saúde', desc: 'Dano Superficial (/) é dividido pela metade (arredondado para cima) antes de ser marcado. Dano Agravado (X) vem de fogo, luz solar ou garras sobrenaturais.' },
  { code: 'RESSONÂNCIA', full: 'Ressonância Humoral', cat: 'Alimentação', desc: 'Sabor emocional do sangue mortal: Colérica (raiva), Melancólica (tristeza), Fleumática (calma) ou Sanguínea (paixão).' },
  { code: 'AMÁLGAMA', full: 'Poder de Amálgama', cat: 'Disciplinas', desc: 'Poder avançado que exige níveis mínimos em duas Disciplinas diferentes (ex: Vicissitude exige Metamorfose + Dominação).' },
  { code: 'PERDIÇÃO', full: 'Perdição de Clã (Bane)', cat: 'Vampiro', desc: 'Maldição hereditária única de cada Clã, cuja severidade escala com a Potência do Sangue.' },
  { code: 'COTERIE', full: 'Coterie', cat: 'Sociedade', desc: 'Grupo de vampiros unidos por necessidade, território (Domínio) ou objetivos comuns durante a noite.' },
  { code: 'SI', full: 'Segunda Inquisição', cat: 'Antagonistas', desc: 'Coalizão secreta de agências de inteligência, forças especiais e ordens religiosas que caçam vampiros com tecnologia moderna.' }
]

export const ATTRIBUTE_GROUPS = [
  {
    group: 'Físicos',
    items: [
      { key: 'forca', label: 'Força' },
      { key: 'destreza', label: 'Destreza' },
      { key: 'vigor', label: 'Vigor' }
    ]
  },
  {
    group: 'Sociais',
    items: [
      { key: 'carisma', label: 'Carisma' },
      { key: 'manipulacao', label: 'Manipulação' },
      { key: 'autocontrole', label: 'Autocontrole' }
    ]
  },
  {
    group: 'Mentais',
    items: [
      { key: 'inteligencia', label: 'Inteligência' },
      { key: 'raciocinio', label: 'Raciocínio' },
      { key: 'determinacao', label: 'Determinação' }
    ]
  }
]

export const SKILL_GROUPS = [
  {
    group: 'Físicas',
    items: [
      { key: 'armasBrancas', label: 'Armas Brancas' },
      { key: 'armasDeFogo', label: 'Armas de Fogo' },
      { key: 'atletismo', label: 'Atletismo' },
      { key: 'briga', label: 'Briga' },
      { key: 'conducao', label: 'Condução' },
      { key: 'furtividade', label: 'Furtividade' },
      { key: 'ladroagem', label: 'Ladroagem' },
      { key: 'oficios', label: 'Ofícios' },
      { key: 'sobrevivencia', label: 'Sobrevivência' }
    ]
  },
  {
    group: 'Sociais',
    items: [
      { key: 'empatiaComAnimais', label: 'Empatia c/ Animais' },
      { key: 'etiqueta', label: 'Etiqueta' },
      { key: 'intimidacao', label: 'Intimidação' },
      { key: 'labia', label: 'Lábia' },
      { key: 'lideranca', label: 'Liderança' },
      { key: 'manha', label: 'Manha' },
      { key: 'performance', label: 'Performance' },
      { key: 'persuasao', label: 'Persuasão' },
      { key: 'sagacidade', label: 'Sagacidade' }
    ]
  },
  {
    group: 'Mentais',
    items: [
      { key: 'academicos', label: 'Acadêmicos' },
      { key: 'ciencias', label: 'Ciências' },
      { key: 'financas', label: 'Finanças' },
      { key: 'investigacao', label: 'Investigação' },
      { key: 'medicina', label: 'Medicina' },
      { key: 'ocultismo', label: 'Ocultismo' },
      { key: 'percepcao', label: 'Percepção' },
      { key: 'politica', label: 'Política' },
      { key: 'tecnologia', label: 'Tecnologia' }
    ]
  }
]

export const CLANS = [
  {
    name: 'Banu Haqim',
    nick: 'Juízes / Assamitas',
    archetype: 'Assassinos de linhagem, juristas noturnos e caçadores de diableristas.',
    disciplines: 'Celeridade, Feitiçaria de Sangue, Ofuscação',
    bane: 'Sede de Vitae: Ao provar o sangue de outro vampiro, deve testar Frenesi de Fome (Dificuldade 2 + Severidade da Perdição) ou tentar diablerizar/drenar o alvo.',
    compulsion: 'Julgamento: Precisa punir alguém que violou uma lei, código pessoal ou princípio moral na cena.'
  },
  {
    name: 'Brujah',
    nick: 'Ralé / Rebeldes',
    archetype: 'Revolucionários apaixonados, filósofos guerreiros e agitadores das ruas.',
    disciplines: 'Celeridade, Potência, Presença',
    bane: 'Temperamento Violento: Subtraia dados iguais à Severidade da Perdição em qualquer teste para resistir ao Frenesi de Fúria (mínimo 1 dado).',
    compulsion: 'Rebelião: Precisa desafiar a autoridade, norma ou figura dominante presente na cena.'
  },
  {
    name: 'Gangrel',
    nick: 'Animais / Forasteiros',
    archetype: 'Predadores solitários, nômades das fronteiras urbanas e metamorfos.',
    disciplines: 'Animalismo, Fortitude, Metamorfose',
    bane: 'Traços Bestiais: Em Frenesi ou noites seguintes, manifesta características animais físicas (orelhas pontudas, olhos felinos, pelos) igual à Severidade, impondo penalidade social.',
    compulsion: 'Impulsos Ferais: Age como um predador selvagem, comunicando-se apenas por rosnados/gestos e reagindo fisicamente.'
  },
  {
    name: 'Hecata',
    nick: 'Clã da Morte / Giovanni',
    archetype: 'Necromantes unidos, banqueiros sombrios e guardiões do Véu dos Mortos.',
    disciplines: 'Auspícios, Fortitude, Oblívio',
    bane: 'Beijo Doloroso: Sua mordida não causa êxtase; causa dor agonizante (dano igual à Severidade), fazendo mortais gritarem e lutarem.',
    compulsion: 'Morbidez: Fica obcecado em investigar a morte, cadáveres ou a mortalidade de alguém na cena.'
  },
  {
    name: 'Lasombra',
    nick: 'Guardiões / Sombras',
    archetype: 'Manipuladores implacáveis das trevas, antigos líderes do Sabá agora na Camarilla.',
    disciplines: 'Dominação, Oblívio, Potência',
    bane: 'Reflexo Distorcido: Não aparece nitidamente em espelhos, câmeras ou telas digitais; aparelhos eletrônicos falham ao seu toque (penalidade igual à Severidade).',
    compulsion: 'Crueldade: Precisa esmagar um rival, humilhar um inferior ou tomar o controle total a qualquer custo.'
  },
  {
    name: 'Malkaviano',
    nick: 'Lunáticos / Oráculos',
    archetype: 'Visionários fraturados pela Teia da Loucura, profetas e psicólogos perturbadores.',
    disciplines: 'Auspícios, Dominação, Ofuscação',
    bane: 'Fratura Mental: Após Falha Bestial ou Compulsão, sofre perturbação sensorial/alucinação que impõe penalidade igual à Severidade em testes sociais ou mentais.',
    compulsion: 'Delírio: A mente é inundada por visões e padrões ocultos; precisa decifrar ou seguir uma pista bizarra imediatamente.'
  },
  {
    name: 'Ministério',
    nick: 'Setitas / Serpentes',
    archetype: 'Tentadores libertadores, líderes de cultos clandestinos e traficantes de segredos.',
    disciplines: 'Metamorfose, Ofuscação, Presença',
    bane: 'Abominação à Luz: Sofre penalidade igual à Severidade sob luz forte direta e recebe +1 de dano Agravado adicional da luz solar.',
    compulsion: 'Transgressão: Precisa tentar alguém a quebrar suas próprias convicções, regras ou juramentos.'
  },
  {
    name: 'Nosferatu',
    nick: 'Ratos de Esgoto / Horrores',
    archetype: 'Corretores de informações deformados pela maldição que dominam o submundo.',
    disciplines: 'Animalismo, Ofuscação, Potência',
    bane: 'Repulsivo: Possui o Defeito Aparência (Repulsivo -2) permanente e sofre penalidade igual à Severidade ao tentar se disfarçar como humano.',
    compulsion: 'Criptofilia: Fica obcecado em descobrir segredos ocultos na cena e se recusa a compartilhar informações até obter mais.'
  },
  {
    name: 'Ravnos',
    nick: 'Trapaceiros / Nômades',
    archetype: 'Ilusionistas errantes, contrabandistas ousados e mestres da fuga.',
    disciplines: 'Animalismo, Ofuscação, Presença',
    bane: 'Perdição do Sono: Dormir no mesmo local mais de uma vez em 7 noites causa dano Agravado igual à Severidade (exige variar o refúgio constantemente).',
    compulsion: 'Temeridade: Precisa escolher o caminho mais arriscado, ousado ou enganoso possível para resolver o problema.'
  },
  {
    name: 'Salubri',
    nick: 'Ciclopes / Curandeiros',
    archetype: 'Raros eruditos e guerreiros penitentes perseguidos por sua Vitae doce.',
    disciplines: 'Auspícios, Dominação, Fortitude',
    bane: 'Terceiro Olho & Sangue Doce: Possui um terceiro olho na testa que sangra vitae ao usar poderes; seu sangue é irresistível para outros vampiros.',
    compulsion: 'Empatia Aflitiva: Precisa aliviar o sofrimento físico ou emocional de alguém na cena, mesmo que isso o coloque em perigo.'
  },
  {
    name: 'Toreador',
    nick: 'Degenerados / Artistas',
    archetype: 'Estetas hedonistas, celebridades noturnas e mestres da corte social.',
    disciplines: 'Auspícios, Celeridade, Presença',
    bane: 'Fixação Estética: Sofre penalidade igual à Severidade em ambientes feios, degradados ou vulgares.',
    compulsion: 'Obsessão: Fica hipnotizado por uma obra, pessoa ou detalhe belo na cena e não consegue desviar o foco.'
  },
  {
    name: 'Tremere',
    nick: 'Feiticeiros / Usurpadores',
    archetype: 'Ocultistas acadêmicos cuja Pirâmide foi estilhaçada pela Segunda Inquisição.',
    disciplines: 'Auspícios, Dominação, Feitiçaria de Sangue',
    bane: 'Sangue Quebrado: Não consegue criar Laços de Sangue em outros vampiros; precisa beber múltiplas vezes para vincular mortais.',
    compulsion: 'Perfeccionismo: Precisa repetir ou refinar cada ação até atingir a perfeição absoluta, sofrendo penalidade em tarefas apressadas.'
  },
  {
    name: 'Tzimisce',
    nick: 'Dragões / Moldadores',
    archetype: 'Senhores territoriais obsessivos que esculpem carne e osso à própria vontade.',
    disciplines: 'Animalismo, Dominação, Metamorfose',
    bane: 'Apegados à Terra: Precisam dormir cercados por pelo menos dois punhados de terra/pertences de seu território escolhido ou sofrem dano Agravado.',
    compulsion: 'Cobiça: Precisa possuir, dominar ou reivindicar algo valioso (pessoa, objeto ou território) na cena.'
  },
  {
    name: 'Ventrue',
    nick: 'Sangues Azuis / Patrícios',
    archetype: 'Aristocratas corporativos, governantes tradicionais e arquitetos da Camarilla.',
    disciplines: 'Dominação, Fortitude, Presença',
    bane: 'Paladar Refinado: Só consegue se alimentar de um tipo muito específico de mortal (ex: executivos, ruivos, veteranos). Beber de outros custa Força de Vontade igual à Severidade.',
    compulsion: 'Arrogância: Precisa assumir o comando absoluto e exigir obediência ou reverência dos presentes.'
  },
  {
    name: 'Caitiff & Sangue-Fraco',
    nick: 'Sem Clã / Crepusculares',
    archetype: 'Párias sem linhagem definida (Caitiff) ou vampiros de 14ª–16ª geração próximos da humanidade.',
    disciplines: 'Caitiff: 3 à escolha | Sangue-Fraco: Alquimia Sangue-Fraco',
    bane: 'Caitiff: Paga 6× nível em XP para qualquer Disciplina. Sangue-Fraco: PS 0, sofre dano Superficial do sol e precisa de Alquimia para usar Disciplinas.',
    compulsion: 'Sobrevivência: Proteger a própria existência diante do preconceito da sociedade vampírica.'
  }
]

export const PREDATOR_TYPES = [
  { name: 'Alleycat (Gato de Beco)', style: 'Caça violenta e emboscadas em becos.', spec: 'Intimidação (Assalto) ou Briga (Agarrar)', disc: '+1 Celeridade ou Potência', bonus: '+3 Contatos Criminosos; -1 Humanidade' },
  { name: 'Bagger (Saqueador de Bolsas)', style: 'Bebe sangue conservado de hospitais ou mercado negro.', spec: 'Ladroagem (Arrombar) ou Manha (Mercado Negro)', disc: '+1 Feitiçaria de Sangue, Oblívio ou Ofuscação', bonus: 'Mérito Estômago de Ferro; Defeito Inimigo (2)' },
  { name: 'Cleaver (Cutelo)', style: 'Alimenta-se secretamente da própria família ou amigos mortais.', spec: 'Persuasão (Manipulação) ou Lábia (Encobrir)', disc: '+1 Animalismo ou Dominação', bonus: '+2 Rebanho (Família); Defeito Segredo Sombrio' },
  { name: 'Consensualist (Consensualista)', style: 'Nunca bebe sem consentimento explícito da vítima.', spec: 'Medicina (Flebotomia) ou Persuasão (Vítimas)', disc: '+1 Auspícios ou Fortitude', bonus: '+1 Humanidade; Defeito Violação da Máscara (1) e Presa Excludente' },
  { name: 'Farmer (Fazendeiro)', style: 'Alimenta-se apenas de animais para poupar humanos.', spec: 'Empatia c/ Animais ou Sobrevivência (Caça)', disc: '+1 Animalismo ou Metamorfose', bonus: '+1 Humanidade; Defeito Vegano (gasta 2 FdV para beber humano)' },
  { name: 'Osiris (Osíris)', style: 'Líder de culto, artista ou celebridade adorada por seguidores.', spec: 'Ocultismo ou Performance (conforme culto)', disc: '+1 Feitiçaria de Sangue ou Presença', bonus: '+3 Fama ou Rebanho; Defeito Inimigo (2)' },
  { name: 'Sandman (João-Pestana)', style: 'Invade casas e bebe de vítimas adormecidas sem acordá-las.', spec: 'Medicina (Anestésicos) ou Furtividade (Invasão)', disc: '+1 Auspícios ou Ofuscação', bonus: '+1 Recursos (Equipamento de invasão)' },
  { name: 'Scene Queen (Rainha da Cena)', style: 'Predador de uma subcultura específica (góticos, hackers, VIPs).', spec: 'Etiqueta, Liderança ou Manha (Cena)', disc: '+1 Dominação ou Potência', bonus: '+1 Fama, +1 Contatos; Defeito Presa Excludente' },
  { name: 'Siren (Sereia)', style: 'Seduz amantes em encontros íntimos para beber durante o ato.', spec: 'Persuasão (Sedução) ou Lábia (Sedução)', disc: '+1 Fortitude ou Presença', bonus: 'Mérito Aparência (Belo +2); Defeito Inimigo (1)' },
  { name: 'Blood Leech (Sanguessuga)', style: 'Caça e bebe sangue de outros vampiros.', spec: 'Briga (Membros) ou Furtividade (Membros)', disc: '+1 Celeridade ou Metamorfose', bonus: '+1 Potência do Sangue; -1 Humanidade; Defeito Segredo Sombrio (2)' },
  { name: 'Extortionist (Extorsionário)', style: 'Cobra sangue como pagamento por proteção ou dívidas.', spec: 'Intimidação (Coerção) ou Segurança', disc: '+1 Dominação ou Potência', bonus: '+1 Contatos, +2 Recursos; Defeito Inimigo (2)' },
  { name: 'Graverobber (Ladrão de Túmulos)', style: 'Consome sangue fresco de cadáveres em necrotérios e cemitérios.', spec: 'Ocultismo (Rituais) ou Medicina (Cadáveres)', disc: '+1 Fortitude ou Oblívio', bonus: 'Mérito Estômago de Ferro, +1 Refúgio; Defeito Óbvio Predador' }
]

export const ALL_DISCIPLINE_POWERS = [
  // 1. ANIMALISMO
  { disc: 'Animalismo', level: 1, name: 'Sentir a Besta', cost: 'Grátis', dice: 'Determinação + Animalismo', desc: 'Detecta hostilidade, Fome e natureza sobrenatural em animais e humanos.' },
  { disc: 'Animalismo', level: 1, name: 'Laço de Famulus', cost: '3 noites de sangue', dice: 'Carisma + Empatia c/ Animais', desc: 'Cria um companheiro animal vinculado mentalmente ao vampiro.' },
  { disc: 'Animalismo', level: 2, name: 'Sussurros Selvagens', cost: '1 Checagem', dice: 'Manipulação + Animalismo', desc: 'Comunica-se com animais e convoca criaturas próximas para espionar ou agir.' },
  { disc: 'Animalismo', level: 3, name: 'Suculência Animal', cost: 'Grátis', dice: 'Passivo', desc: 'Sacia +1 de Fome adicional ao se alimentar de animais.' },
  { disc: 'Animalismo', level: 3, name: 'Acalmar a Besta', cost: '1 Checagem', dice: 'Carisma + Animalismo vs. Det. + Aut.', desc: 'Suprime o Frenesi ou emoções intensas de um vampiro ou mortal.' },
  { disc: 'Animalismo', level: 4, name: 'Subjugar o Espírito', cost: '1 Checagem', dice: 'Manipulação + Animalismo', desc: 'Possui completamente o corpo de um animal e usa seus sentidos.' },
  { disc: 'Animalismo', level: 5, name: 'Expulsar a Besta', cost: '2 Checagens', dice: 'Manipulação + Animalismo', desc: 'Transfere seu próprio Frenesi para outro alvo próximo.' },

  // 2. AUSPÍCIOS
  { disc: 'Auspícios', level: 1, name: 'Sentidos Aguçados', cost: 'Grátis', dice: 'Raciocínio + Determinação', desc: 'Amplia visão, audição e olfato, somando Auspícios em percepção.' },
  { disc: 'Auspícios', level: 1, name: 'Sentir o Invisível', cost: 'Grátis', dice: 'Raciocínio + Auspícios', desc: 'Detecta fantasmas, magia ativa e vampiros usando Ofuscação.' },
  { disc: 'Auspícios', level: 2, name: 'Premonição', cost: '1 Checagem', dice: 'Determinação + Auspícios', desc: 'Recebe visões e pressentimentos de perigo iminente ou pistas.' },
  { disc: 'Auspícios', level: 3, name: 'Ler a Aura', cost: '1 Checagem', dice: 'Inteligência + Auspícios', desc: 'Vê cores emocionais, Ressonância, diablerie e estado sobrenatural de um alvo.' },
  { disc: 'Auspícios', level: 3, name: 'Toque do Espírito', cost: '1 Checagem', dice: 'Inteligência + Auspícios', desc: 'Lê impressões psíquicas deixadas em objetos ou cenas de crime.' },
  { disc: 'Auspícios', level: 4, name: 'Telepatia', cost: '1 Checagem', dice: 'Determinação + Auspícios vs. Rac. + Lábia', desc: 'Lê pensamentos superficiais e projeta mensagens mentais.' },
  { disc: 'Auspícios', level: 5, name: 'Clarividência / Possessão', cost: '1–2 Checagens', dice: 'Inteligência + Auspícios', desc: 'Projeta sentidos à distância ou possui a mente de um mortal.' },

  // 3. CELERIDADE
  { disc: 'Celeridade', level: 1, name: 'Graça Felina', cost: 'Grátis', dice: 'Passivo', desc: 'Equilíbrio perfeito em parapeitos, cabos e superfícies escorregadias.' },
  { disc: 'Celeridade', level: 1, name: 'Reflexos Rápidos', cost: 'Grátis', dice: 'Passivo', desc: 'Esquiva de armas de fogo sem cobertura e realiza ações menores livres.' },
  { disc: 'Celeridade', level: 2, name: 'Rapidez (Fleetness)', cost: '1 Checagem', dice: 'Passivo', desc: 'Adiciona níveis de Celeridade a testes de Destreza não-combate e defesa.' },
  { disc: 'Celeridade', level: 3, name: 'Piscar (Blink)', cost: '1 Checagem', dice: 'Destreza + Atletismo', desc: 'Desloca-se instantaneamente até 50m em linha reta no mesmo turno.' },
  { disc: 'Celeridade', level: 4, name: 'Golpe Infalível', cost: '1 Checagem', dice: 'Passivo', desc: 'Impede o defensor de adicionar Celeridade ou esquiva contra seu ataque.' },
  { disc: 'Celeridade', level: 5, name: 'Golpe Relâmpago', cost: '2 Checagens', dice: 'Passivo', desc: 'Ataca tão rápido que o oponente não pode esquivar nem contra-atacar.' },

  // 4. DOMINAÇÃO
  { disc: 'Dominação', level: 1, name: 'Compelir', cost: 'Grátis', dice: 'Carisma + Dominação vs. Int. + Det.', desc: 'Com contato visual, ordena uma ação simples de uma frase.' },
  { disc: 'Dominação', level: 1, name: 'Nublar Memória', cost: 'Grátis', dice: 'Carisma + Dominação vs. Rac. + Det.', desc: 'Faz um mortal esquecer os últimos minutos para proteger a Máscara.' },
  { disc: 'Dominação', level: 2, name: 'Hipnotizar', cost: '1 Checagem', dice: 'Manipulação + Dominação vs. Int. + Det.', desc: 'Implanta instruções complexas ou gatilhos pós-hipnóticos.' },
  { disc: 'Dominação', level: 2, name: 'Demência (Amálgama: Ofuscação 2)', cost: '1 Checagem', dice: 'Manipulação + Dominação vs. Aut. + Det.', desc: 'Provoca surtos psicóticos, pânico ou alucinações na vítima.' },
  { disc: 'Dominação', level: 3, name: 'A Mente Esquecida', cost: '1 Checagem', dice: 'Manipulação + Dominação vs. Int. + Det.', desc: 'Reescreve ou apaga memórias inteiras de um alvo.' },
  { disc: 'Dominação', level: 4, name: 'Racionalizar', cost: 'Grátis', dice: 'Passivo', desc: 'Vítimas dominadas acreditam que agiram por vontade própria.' },
  { disc: 'Dominação', level: 5, name: 'Decreto Terminal / Manipulação em Massa', cost: '2 Checagens', dice: 'Carisma + Dominação', desc: 'Comanda multidões ou força a vítima a ignorar autopreservação.' },

  // 5. FEITIÇARIA DE SANGUE & RITUAIS
  { disc: 'Feitiçaria de Sangue', level: 1, name: 'Gosto pelo Sangue', cost: 'Grátis', dice: 'Determinação + Feitiçaria', desc: 'Identifica Ressonância, Geração/PS, doenças e diablerie numa gota.' },
  { disc: 'Feitiçaria de Sangue', level: 1, name: 'Vitae Corrosiva', cost: '1+ Checagens', dice: 'Passivo', desc: 'Torna o próprio sangue ácido capaz de derreter metal e cordas.' },
  { disc: 'Feitiçaria de Sangue', level: 2, name: 'Extinguir Vitae', cost: '1 Checagem', dice: 'Inteligência + Feit. vs. Vig. + Det.', desc: 'Ferve o sangue de outro vampiro, aumentando sua Fome em +1/+2.' },
  { disc: 'Feitiçaria de Sangue', level: 3, name: 'Toque do Escorpião', cost: '1+ Checagens', dice: 'Força + Feit. vs. Vig. + Fortitude', desc: 'Transforma Vitae em veneno paralisante (dano Agravado).' },
  { disc: 'Feitiçaria de Sangue', level: 4, name: 'Roubo de Vitae', cost: '1 Checagem', dice: 'Raciocínio + Feit. vs. Rac. + Det.', desc: 'Atrai sangue de uma vítima à distância para sua boca pelo ar.' },
  { disc: 'Feitiçaria de Sangue', level: 5, name: 'Caldeirão de Sangue', cost: '2 Checagens', dice: 'Determinação + Feit. vs. Aut. + Fort.', desc: 'Ferve o sangue nas veias do alvo, causando dano Agravado massivo.' },
  { disc: 'Feitiçaria de Sangue', level: 1, name: 'Ritual: Despertar com o Frescor da Noite', cost: '1 Checagem', dice: 'Inteligência + Feit. (Dif. 2)', desc: 'Desperta imediatamente ao sentir perigo durante o dia sem penalidade.' },
  { disc: 'Feitiçaria de Sangue', level: 2, name: 'Ritual: Proteção contra Carniçais/Membros', cost: '1 Checagem', dice: 'Inteligência + Feit. (Dif. 3)', desc: 'Cria glifo protetor que causa 3 de dano Agravado a invasores.' },
  { disc: 'Feitiçaria de Sangue', level: 5, name: 'Ritual: Coração de Pedra', cost: '3 Checagens', dice: 'Inteligência + Feit. (Dif. 6)', desc: 'Remove o coração e o guarda em segurança, tornando-se imune a estacas.' },

  // 6. FORTITUDE
  { disc: 'Fortitude', level: 1, name: 'Resiliência', cost: 'Grátis', dice: 'Passivo', desc: 'Adiciona níveis de Fortitude diretamente à Vitalidade máxima.' },
  { disc: 'Fortitude', level: 1, name: 'Mente Inabalável', cost: 'Grátis', dice: 'Passivo', desc: 'Adiciona Fortitude para resistir a Dominação, Presença e coerção.' },
  { disc: 'Fortitude', level: 2, name: 'Dureza', cost: '1 Checagem', dice: 'Passivo', desc: 'Subtrai metade de Fortitude (arredondado para cima) de dano Superficial.' },
  { disc: 'Fortitude', level: 3, name: 'Desafiar Perdição', cost: '1 Checagem', dice: 'Raciocínio + Sobrevivência', desc: 'Converte dano Agravado de fogo ou luz solar em Superficial.' },
  { disc: 'Fortitude', level: 4, name: 'Estilhaçar', cost: '1 Checagem', dice: 'Passivo', desc: 'Armas corpo a corpo que atingem o vampiro quebram após o golpe.' },
  { disc: 'Fortitude', level: 5, name: 'Pele de Mármore / Poder da Dor', cost: '2 Checagens', dice: 'Passivo', desc: 'Ignora a primeira fonte de dano por turno ou ignora penalidades de ferimento.' },

  // 7. METAMORFOSE (INCLUINDO VICISSITUDE)
  { disc: 'Metamorfose', level: 1, name: 'Olhos da Besta', cost: 'Grátis', dice: 'Passivo', desc: 'Enxerga perfeitamente na escuridão total sobrenatural.' },
  { disc: 'Metamorfose', level: 1, name: 'Peso de Pena', cost: 'Grátis', dice: 'Passivo', desc: 'Reduz a própria massa para cair de alturas sem dano e não deixar pegadas.' },
  { disc: 'Metamorfose', level: 2, name: 'Armas Ferais', cost: '1 Checagem', dice: 'Passivo', desc: 'Estende garras (+2 dano; Superficial não é dividido pela metade).' },
  { disc: 'Metamorfose', level: 2, name: 'Vicissitude (Amálgama: Dominação 2)', cost: '1 Checagem', dice: 'Determinação + Metamorfose', desc: 'Esculpe a própria carne e ossos para alterar aparência ou criar armas.' },
  { disc: 'Metamorfose', level: 3, name: 'Fusão com a Terra / Mudança de Forma', cost: '1 Checagem', dice: 'Passivo', desc: 'Afunda no solo para dormir ou assume forma de lobo/morcego.' },
  { disc: 'Metamorfose', level: 4, name: 'Forma Horrenda (Amálgama: Dominação 2)', cost: '2 Checagens', dice: 'Passivo', desc: 'Assume forma monstruosa Zulo com +4 pontos de atributos físicos.' },
  { disc: 'Metamorfose', level: 5, name: 'Forma de Névoa / Coração Livre', cost: '1–3 Checagens', dice: 'Passivo', desc: 'Transforma corpo em névoa imune a ataques físicos ou move órgãos internos.' },

  // 8. OBLÍVIO & CERIMÔNIAS
  { disc: 'Oblívio', level: 1, name: 'Manto das Sombras', cost: 'Grátis', dice: 'Passivo (Risco Mácula)', desc: 'Manipula sombras para ganhar +2 dados em Furtividade e Intimidação.' },
  { disc: 'Oblívio', level: 1, name: 'Visão do Oblívio', cost: 'Grátis', dice: 'Passivo', desc: 'Enxerga fantasmas no Submundo e enxerga no escuro absoluto.' },
  { disc: 'Oblívio', level: 2, name: 'Braços de Ahriman', cost: '1 Checagem', dice: 'Raciocínio + Oblívio', desc: 'Invoca tentáculos sombrios que agarram e esmagam alvos.' },
  { disc: 'Oblívio', level: 3, name: 'Passo Sombrio / Aura da Decadência', cost: '1 Checagem', dice: 'Passivo (Risco Mácula)', desc: 'Teleporta-se entre sombras ou apodrece matéria orgânica ao toque.' },
  { disc: 'Oblívio', level: 4, name: 'Mortalha Estígia', cost: '1 Checagem', dice: 'Passivo (Risco Mácula)', desc: 'Cobre a área com escuridão sufocante que cega e fere mortais.' },
  { disc: 'Oblívio', level: 5, name: 'Avatar Tenebroso', cost: '2 Checagens', dice: 'Passivo (Risco Mácula)', desc: 'Transforma-se em sombra viva imune a armas mundanas.' },
  { disc: 'Oblívio', level: 2, name: 'Cerimônia: Invocar Espírito', cost: '1 Checagem', dice: 'Determinação + Oblívio (Dif. 3)', desc: 'Convoca um fantasma vinculado a um fetiche para interrogatório.' },

  // 9. OFUSCAÇÃO
  { disc: 'Ofuscação', level: 1, name: 'Manto de Sombras', cost: 'Grátis', dice: 'Passivo', desc: 'Permanece perfeitamente invisível enquanto estiver imóvel e quieto.' },
  { disc: 'Ofuscação', level: 1, name: 'Silêncio da Morte', cost: 'Grátis', dice: 'Passivo', desc: 'Silencia completamente seus passos e ruídos corporais.' },
  { disc: 'Ofuscação', level: 2, name: 'Passagem Invisível', cost: '1 Checagem', dice: 'Destreza + Furtividade', desc: 'Move-se sem ser visto enquanto não atacar nem falar alto.' },
  { disc: 'Ofuscação', level: 2, name: 'Quimerismo (Amálgama: Presença 1)', cost: '1 Checagem', dice: 'Manipulação + Ofuscação', desc: 'Cria alucinações sensoriais breves (sons, cheiros, imagens).' },
  { disc: 'Ofuscação', level: 3, name: 'Máscara das Mil Faces / Fantasma na Máquina', cost: '1 Checagem', dice: 'Manipulação + Performance', desc: 'Disfarça aparência perante pessoas e câmeras digitais.' },
  { disc: 'Ofuscação', level: 4, name: 'Desaparecer', cost: '1 Checagem', dice: 'Raciocínio + Ofuscação', desc: 'Desaparece mesmo enquanto está sendo observado diretamente.' },
  { disc: 'Ofuscação', level: 5, name: 'Manto da Multidão / Impostor', cost: '1–2 Checagens', dice: 'Manipulação + Performance', desc: 'Oculta toda a Coterie ou imita perfeitamente uma pessoa específica.' },

  // 10. POTÊNCIA
  { disc: 'Potência', level: 1, name: 'Salto Sobrenatural', cost: 'Grátis', dice: 'Passivo', desc: 'Salta alturas e distâncias absurdas (nível × 3m verticalmente).' },
  { disc: 'Potência', level: 1, name: 'Corpo Letal', cost: 'Grátis', dice: 'Passivo', desc: 'Golpes desarmados causam dano Agravado contra mortais.' },
  { disc: 'Potência', level: 2, name: 'Proeza', cost: '1 Checagem', dice: 'Passivo', desc: 'Adiciona o nível de Potência ao dano desarmado e metade em armas.' },
  { disc: 'Potência', level: 3, name: 'Alimentação Brutal', cost: 'Grátis', dice: 'Passivo', desc: 'Drena um humano em segundos durante combate (dano massivo).' },
  { disc: 'Potência', level: 4, name: 'Gole de Poder', cost: '1 Checagem', dice: 'Passivo', desc: 'Concede metade de Potência em poderes físicos ao beber seu sangue.' },
  { disc: 'Potência', level: 5, name: 'Punho de Caim / Tremor de Terra', cost: '2 Checagens', dice: 'Passivo / Força + Potência', desc: 'Golpes causam dano Agravado em vampiros ou derrubam todos ao redor.' },

  // 11. PRESENÇA
  { disc: 'Presença', level: 1, name: 'Fascínio', cost: 'Grátis', dice: 'Carisma + Presença', desc: 'Soma Presença em todos os testes de persuasão, sedução e liderança.' },
  { disc: 'Presença', level: 1, name: 'Olhos da Serpente', cost: 'Grátis', dice: 'Carisma + Presença vs. Rac. + Aut.', desc: 'Imobiliza uma vítima presa pelo contato visual.' },
  { disc: 'Presença', level: 2, name: 'Beijo Persistente', cost: '1 Checagem', dice: 'Carisma + Presença', desc: 'Torna sua mordida viciante para mortais e vampiros.' },
  { disc: 'Presença', level: 3, name: 'Olhar Aterrorizante / Transe', cost: '1 Checagem', dice: 'Carisma + Presença vs. Aut. + Det.', desc: 'Causa pânico sobrenatural ou devoção apaixonada no alvo.' },
  { disc: 'Presença', level: 4, name: 'Convocação', cost: '1 Checagem', dice: 'Manipulação + Presença', desc: 'Chama telepaticamente alguém que já provou seu sangue ou sentiu Presença.' },
  { disc: 'Presença', level: 5, name: 'Majestade', cost: '2 Checagens', dice: 'Carisma + Presença vs. Aut. + Det.', desc: 'Ninguém consegue atacar ou insultar o vampiro sem vencer disputa.' },

  // 12. ALQUIMIA SANGUE-FRACO
  { disc: 'Alquimia Sangue-Fraco', level: 1, name: 'Névoa da Manhã (Fórmula Nv. 1)', cost: '1 Checagem', dice: 'Int./Rac. + Alquimia', desc: 'Cria nuvem densa que bloqueia luz solar e sensores térmicos.' },
  { disc: 'Alquimia Sangue-Fraco', level: 1, name: 'Falar à Distância (Fórmula Nv. 1)', cost: '1 Checagem', dice: 'Int./Rac. + Alquimia', desc: 'Conecta telepaticamente quem bebeu a fórmula.' },
  { disc: 'Alquimia Sangue-Fraco', level: 2, name: 'Profanar o Recipiente (Fórmula Nv. 2)', cost: '1 Checagem', dice: 'Int. + Alquimia vs. Vig. + Det.', desc: 'Faz um vampiro vomitar a Vitae ingerida, aumentando sua Fome.' },
  { disc: 'Alquimia Sangue-Fraco', level: 3, name: 'Simular Disciplina (Fórmula Nv. 2–5)', cost: '1 Checagem + Ressonância', dice: 'Int. + Alquimia', desc: 'Replica temporariamente qualquer poder de Disciplina de nível N-1.' },
  { disc: 'Alquimia Sangue-Fraco', level: 4, name: 'Despertar o Adormecido (Fórmula Nv. 4)', cost: '2 Checagens', dice: 'Inteligência + Alquimia', desc: 'Elixir capaz de despertar um vampiro em Torpor.' },
  { disc: 'Alquimia Sangue-Fraco', level: 5, name: 'Cura do Crepúsculo (Fórmula Nv. 5)', cost: '2 Checagens', dice: 'Inteligência + Alquimia', desc: 'Permite caminhar sob a luz do sol por 1 cena sem sofrer dano.' }
]

export const MERITS_FLAWS_LORESHEETS = [
  { cat: 'Antecedente', name: 'Aliados (1–5)', desc: 'Mortais leais (policiais, médicos, gangues) que ajudam entre cenas conforme Eficácia e Confiabilidade.' },
  { cat: 'Antecedente', name: 'Contatos (1–5)', desc: 'Informantes espalhados pela cidade que fornecem rumores e acesso ao submundo.' },
  { cat: 'Antecedente', name: 'Fama (1–5)', desc: 'Reconhecimento público entre mortais (ou na sociedade vampírica com Status).' },
  { cat: 'Antecedente', name: 'Rebanho (1–5)', desc: 'Grupo de mortais dispostos a doar sangue regularmente sem testes de caçada (1 a 60 doadores).' },
  { cat: 'Antecedente', name: 'Recursos (1–5)', desc: 'Renda mensal e patrimônio líquido (1 = modesto; 3 = classe média alta; 5 = multimilionário).' },
  { cat: 'Antecedente', name: 'Refúgio (1–5)', desc: 'Abrigo seguro contra o sol; pode receber melhorias (Arsenal, Segurança, Biblioteca, Cirurgia).' },
  { cat: 'Antecedente', name: 'Status (1–5)', desc: 'Reputação e influência política dentro da Camarilla, Movimento Anarquista ou Clã.' },
  { cat: 'Mérito', name: 'Estômago de Ferro (3)', desc: 'Permite digerir sangue frio, fracionado ou de bolsas sem precisar de Potência do Sangue baixa.' },
  { cat: 'Mérito', name: 'Aparência: Belo (2) / Deslumbrante (4)', desc: 'Adiciona +1 ou +2 dados em testes sociais baseados em atração.' },
  { cat: 'Mérito', name: 'Linguística (1–5)', desc: 'Cada ponto concede fluência escrita e falada em um idioma adicional.' },
  { cat: 'Defeito Mítico', name: 'Repulsão ao Alho / Símbolos Sagrados (1–2)', desc: 'Precisa testar Força de Vontade ou recuar diante de símbolos de fé verdadeira ou alho.' },
  { cat: 'Defeito Mítico', name: 'Presa Excludente (1–2)', desc: 'Recusa-se a beber de certos grupos (ex: crianças, policiais, inocentes) ou sofre Máculas.' },
  { cat: 'Loresheet', name: 'Descendente de Hardestadt / Helena / Meneleus', desc: 'Linhagem direta de Matusaléns lendários, garantindo favores políticos nas seitas.' },
  { cat: 'Loresheet', name: 'Bahari (Culto de Lilith)', desc: 'Seguidores da Mãe Sombria que buscam sabedoria através da dor e jardins ocultos.' },
  { cat: 'Loresheet', name: 'Ex-Inquisidor / Caçador Virado', desc: 'Conhecimento íntimo das táticas, códigos e equipamentos da Segunda Inquisição.' },
  { cat: 'Loresheet', name: 'Golconda', desc: 'Buscador do estado mítico de transcendência sobre a Besta; facilita Testes de Remorso.' }
]

export const BLOOD_POTENCY_DATA = [
  { level: 0, surge: '+1 dado', mend: '1 Superficial', discBonus: '—', baneSev: 0, feeding: 'Sangue animal e bolsas saciam metade (Sangue-Fraco).' },
  { level: 1, surge: '+2 dados', mend: '1 Superficial', discBonus: '—', baneSev: 2, feeding: 'Sem penalidade.' },
  { level: 2, surge: '+2 dados', mend: '2 Superficiais', discBonus: '+1 dado (Nv 1)', baneSev: 2, feeding: 'Sangue animal e bolsas saciam metade.' },
  { level: 3, surge: '+3 dados', mend: '2 Superficiais', discBonus: '+1 dado (Nv 1–2)', baneSev: 3, feeding: 'Bolsas não saciam; animais saciam metade.' },
  { level: 4, surge: '+3 dados', mend: '3 Superficiais', discBonus: '+2 dados (Nv 1–2)', baneSev: 3, feeding: 'Animais e bolsas não saciam mais.' },
  { level: 5, surge: '+4 dados', mend: '3 Superficiais', discBonus: '+2 dados (Nv 1–3)', baneSev: 4, feeding: 'Humanos saciam 1 Fome a menos por ponto.' },
  { level: 6, surge: '+4 dados', mend: '3 Superficiais', discBonus: '+3 dados (Nv 1–3)', baneSev: 4, feeding: 'Precisa drenar e matar para reduzir Fome abaixo de 2.' }
]
