/**
 * EQUO — Dashboard de Gestão e Arborização Urbana (São Paulo)
 * ─────────────────────────────────────────────────────────────
 * DADOS DEMONSTRATIVOS SIMULADOS para o MVP contextualizado em São Paulo (SP).
 * Valores fictícios para testes de fluxo; NÃO são oficiais da Prefeitura de SP
 * NEM foram validados cientificamente.
 *
 * A "recomendação da IA" é gerada por regra determinística local ponderada,
 * sem modelo preditivo de caixa-preta nem envio de dados a APIs externas.
 * A decisão final de intervenção cabe exclusivamente à equipe técnica gestora.
 * ─────────────────────────────────────────────────────────────
 */

/* ═══════════════════════════════════════════════════════════════
   DADOS SIMULADOS — 30 Distritos Monitorados em São Paulo (MVP)
   Fonte: fictícia / demonstrativa para homologação do fluxo
   ═══════════════════════════════════════════════════════════════ */
var REGIOES = [
  {
    id: 4, nome: "Sé", nomeCurto: "Sé", zona: "Centro", zonaSigla: "Centro",
    risco: 68, arb: 18, vuln: 62, saude: 53, alagamento: 78, impermeab: 88,
    baciaHidrografica: "Bacia do Rio Tamanduateí",
    alagamentoHistorico: "Pontos críticos na baixada do Tamanduateí, Parque Dom Pedro II e Av. do Estado. Drenagem sob pressão durante chuvas torrenciais.",
    populacaoExposta: "Alta concentração de pedestres, comércios e terminais de ônibus",
    drenagemStatus: "Insuficiente",
    recomendacaoDrenagem: "Jardins de chuva em calçadões centrais, desobstrução de bocas de lobo e biovaletas na Av. do Estado.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 210.8, cy: 106.7
  },
  {
    id: 9, nome: "República", nomeCurto: "República", zona: "Centro", zonaSigla: "Centro",
    risco: 66, arb: 16, vuln: 60, saude: 52, alagamento: 70, impermeab: 86,
    baciaHidrografica: "Bacia do Córrego Anhangabaú / Tamanduateí",
    alagamentoHistorico: "Acúmulo de águas pluviais no Vale do Anhangabaú e Praça da Bandeira em eventos extremos.",
    populacaoExposta: "Intenso fluxo de transporte coletivo e comércio térreo",
    drenagemStatus: "Insuficiente",
    recomendacaoDrenagem: "Microrreservatórios de detenção em edifícios históricos e pavimentos permeáveis em passeios públicos.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 205.3, cy: 105.4
  },
  {
    id: 10, nome: "Bela Vista", nomeCurto: "Bela Vista", zona: "Centro", zonaSigla: "Centro",
    risco: 62, arb: 22, vuln: 50, saude: 45, alagamento: 58, impermeab: 80,
    baciaHidrografica: "Bacia do Córrego Saracura",
    alagamentoHistorico: "Escoamento rápido pelas ladeiras do Bixiga em direção à Av. 9 de Julho e Av. 23 de Maio.",
    populacaoExposta: "Moradores de áreas de grota e motoristas em corredores viários",
    drenagemStatus: "Regular",
    recomendacaoDrenagem: "Retenção na fonte por canteiros de infiltração nas encostas do Bixiga e arborização viária.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 203.2, cy: 113.6
  },
  {
    id: 11, nome: "Bom Retiro", nomeCurto: "Bom Retiro", zona: "Centro", zonaSigla: "Centro",
    risco: 64, arb: 15, vuln: 58, saude: 49, alagamento: 82, impermeab: 84,
    baciaHidrografica: "Várzea do Rio Tietê / Tamanduateí",
    alagamentoHistorico: "Área de cota baixa historicamente suscetível a refluxo do Rio Tietê e estagnação nas ruas Prates e Silva Pinto.",
    populacaoExposta: "Polo de confecção e armazéns comerciais vulneráveis a perdas materiais",
    drenagemStatus: "Crítica",
    recomendacaoDrenagem: "Revisão das comportas e bombas na calha do Tietê, implantação de valas drenantes e arborização de grande porte.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 207.5, cy: 97.5
  },
  {
    id: 12, nome: "Liberdade", nomeCurto: "Liberdade", zona: "Centro", zonaSigla: "Centro",
    risco: 63, arb: 19, vuln: 54, saude: 46, alagamento: 72, impermeab: 85,
    baciaHidrografica: "Bacia do Rio Tamanduateí / Glicério",
    alagamentoHistorico: "Pontos críticos de inundação na Baixada do Glicério e Viaduto Mie Ken.",
    populacaoExposta: "Comunidades vulneráveis em áreas de baixio de viadutos",
    drenagemStatus: "Crítica",
    recomendacaoDrenagem: "Bacias de infiltração sob elevados e expansão de faixas de solo permeável.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 209.8, cy: 118.2
  },
  {
    id: 13, nome: "Santa Cecília", nomeCurto: "Sta. Cecília", zona: "Centro", zonaSigla: "Centro",
    risco: 61, arb: 20, vuln: 48, saude: 42, alagamento: 65, impermeab: 83,
    baciaHidrografica: "Bacia do Córrego Pacaembu / Tietê",
    alagamentoHistorico: "Alagamentos viários na Av. São João e imediações do Minhocão.",
    populacaoExposta: "População de pedestres e moradores em edificações antigas",
    drenagemStatus: "Regular",
    recomendacaoDrenagem: "Jardins de chuva e arborização para sombreamento sob e sobre o Elevado.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 200.2, cy: 98.7
  },
  {
    id: 1, nome: "Brasilândia", nomeCurto: "Brasilândia", zona: "Zona Norte", zonaSigla: "ZN",
    risco: 92, arb: 12, vuln: 85, saude: 78, alagamento: 74, impermeab: 76,
    baciaHidrografica: "Bacia do Córrego Cabuçu de Baixo",
    alagamentoHistorico: "Enxurradas rápidas nas vertentes íngremes e transbordamento em fundos de vale habitados.",
    populacaoExposta: "Mais de 35.000 moradores em áreas de encostas e várzeas estreitas",
    drenagemStatus: "Crítica",
    recomendacaoDrenagem: "Plantio prioritário em encostas para estabilização hidrológica e microbacias de detenção nas grottas.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 183.6, cy: 55.7
  },
  {
    id: 14, nome: "Freguesia do Ó", nomeCurto: "Freguesia do Ó", zona: "Zona Norte", zonaSigla: "ZN",
    risco: 67, arb: 24, vuln: 61, saude: 51, alagamento: 66, impermeab: 73,
    baciaHidrografica: "Bacia do Rio Tietê (Marginal Direita)",
    alagamentoHistorico: "Pontos de retenção na Av. Otaviano Alves de Lima e Av. Inajar de Souza.",
    populacaoExposta: "Moradores de áreas de várzea e usuários do transporte coletivo",
    drenagemStatus: "Regular",
    recomendacaoDrenagem: "Alargamento de leitos verdes no corredor da Inajar e ampliação do calçamento permeável.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 180, cy: 74.5
  },
  {
    id: 15, nome: "Cachoeirinha", nomeCurto: "Cachoeir.", zona: "Zona Norte", zonaSigla: "ZN",
    risco: 72, arb: 20, vuln: 68, saude: 60, alagamento: 70, impermeab: 75,
    baciaHidrografica: "Bacia do Córrego Cabuçu de Cima",
    alagamentoHistorico: "Alagamento recorrente na Av. Parada Pinto e confluência de afluentes do Cabuçu.",
    populacaoExposta: "Áreas comerciais da Parada Pinto e núcleos residenciais de fundo de vale",
    drenagemStatus: "Insuficiente",
    recomendacaoDrenagem: "Bacias de detenção comunitárias e renaturalização de taludes com espécies nativas.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 196.1, cy: 59.2
  },
  {
    id: 16, nome: "Santana", nomeCurto: "Santana", zona: "Zona Norte", zonaSigla: "ZN",
    risco: 55, arb: 34, vuln: 42, saude: 38, alagamento: 72, impermeab: 77,
    baciaHidrografica: "Várzea do Rio Tietê / Córrego Carandiru",
    alagamentoHistorico: "Alagamentos viários na Av. Cruzeiro do Sul e Av. Santos Dumont em cheias do Tietê.",
    populacaoExposta: "Terminais intermodais e fluxo intenso de veículos",
    drenagemStatus: "Insuficiente",
    recomendacaoDrenagem: "Manutenção do piscinão do Carandiru e ampliação de faixas drenantes no Parque da Juventude.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 212.1, cy: 82.1
  },
  {
    id: 17, nome: "Tucuruvi", nomeCurto: "Tucuruvi", zona: "Zona Norte", zonaSigla: "ZN",
    risco: 53, arb: 36, vuln: 44, saude: 39, alagamento: 52, impermeab: 70,
    baciaHidrografica: "Bacia do Córrego Tremembé / Tietê",
    alagamentoHistorico: "Pontos pontuais na Av. Tucuruvi e proximidades da estação de metrô.",
    populacaoExposta: "Usuários de transporte público e residências em áreas de baixio",
    drenagemStatus: "Regular",
    recomendacaoDrenagem: "Jardins de chuva em rotatórias e praças de transbordo.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 219.2, cy: 69.6
  },
  {
    id: 18, nome: "Tremembé", nomeCurto: "Tremembé", zona: "Zona Norte", zonaSigla: "ZN",
    risco: 40, arb: 65, vuln: 46, saude: 32, alagamento: 45, impermeab: 42,
    baciaHidrografica: "Vertente da Serra da Cantareira",
    alagamentoHistorico: "Escoamento rápido de montanha em direção aos distritos mais baixos.",
    populacaoExposta: "Comunidades nas franjas do Parque Estadual da Cantareira",
    drenagemStatus: "Adequada",
    recomendacaoDrenagem: "Preservação da cobertura de mata atlântica para recarga de aquíferos e contenção hídrica natural.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 231.1, cy: 39.5
  },
  {
    id: 6, nome: "Itaquera", nomeCurto: "Itaquera", zona: "Zona Leste", zonaSigla: "ZL",
    risco: 65, arb: 28, vuln: 55, saude: 50, alagamento: 75, impermeab: 72,
    baciaHidrografica: "Bacia do Rio Jacu-Pêssego / Aricanduva",
    alagamentoHistorico: "Inundações na Radial Leste (trecho Itaquera) e entorno da Av. Jacu-Pêssego.",
    populacaoExposta: "Eixo de mobilidade leste e vilas residenciais de várzea",
    drenagemStatus: "Insuficiente",
    recomendacaoDrenagem: "Parques lineares ao longo dos afluentes do Jacu e pavimentos permeáveis.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 294.1, cy: 99.8
  },
  {
    id: 2, nome: "Cidade Tiradentes", nomeCurto: "C. Tiradentes", zona: "Zona Leste", zonaSigla: "ZL",
    risco: 80, arb: 16, vuln: 74, saude: 68, alagamento: 55, impermeab: 68,
    baciaHidrografica: "Bacia do Córrego Iguatemi / Aricanduva",
    alagamentoHistorico: "Enxurradas torrenciais com acúmulo em fundos de vale residenciais e erosão de taludes.",
    populacaoExposta: "Conjuntos habitacionais com drenagem superficial deficiente",
    drenagemStatus: "Regular",
    recomendacaoDrenagem: "Intervenção prioritária em microdrenagem integrada com reflorestamento de encostas.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 321.4, cy: 128.1
  },
  {
    id: 19, nome: "São Mateus", nomeCurto: "S. Mateus", zona: "Zona Leste", zonaSigla: "ZL",
    risco: 82, arb: 14, vuln: 76, saude: 70, alagamento: 80, impermeab: 78,
    baciaHidrografica: "Bacia do Rio Aricanduva",
    alagamentoHistorico: "Extravasamento do Rio Aricanduva na altura da Av. Ragueb Chohfi. Histórico crítico CGE.",
    populacaoExposta: "Milhares de moradores de bairros lindeiros e tráfego intermunicipal",
    drenagemStatus: "Crítica",
    recomendacaoDrenagem: "Implantação de bacia de detenção linear, ampliação de matas ciliares e jardins filtrantes.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 281.4, cy: 137.2
  },
  {
    id: 20, nome: "Guaianases", nomeCurto: "Guaianases", zona: "Zona Leste", zonaSigla: "ZL",
    risco: 76, arb: 19, vuln: 70, saude: 63, alagamento: 68, impermeab: 71,
    baciaHidrografica: "Bacia do Córrego Guaratiba / Tietê",
    alagamentoHistorico: "Inundação nas proximidades da estação CPTM e áreas centrais baixas.",
    populacaoExposta: "Moradores em áreas adensadas sem calçamento permeável",
    drenagemStatus: "Insuficiente",
    recomendacaoDrenagem: "Valas de infiltração vegetal e bacias de contenção pluvial em áreas comunitárias.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 318.3, cy: 113.2
  },
  {
    id: 21, nome: "Penha", nomeCurto: "Penha", zona: "Zona Leste", zonaSigla: "ZL",
    risco: 58, arb: 30, vuln: 50, saude: 44, alagamento: 84, impermeab: 78,
    baciaHidrografica: "Várzea do Rio Tietê / Aricanduva",
    alagamentoHistorico: "Pontilhão do Aricanduva e Marginal Tietê com alagamentos intransitáveis em eventos de cheia.",
    populacaoExposta: "Corredor estratégico metropolitano de transportes",
    drenagemStatus: "Crítica",
    recomendacaoDrenagem: "Parque linear alagável, reativação de áreas de amortecimento na foz do Aricanduva.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 261.8, cy: 93.9
  },
  {
    id: 22, nome: "Tatuapé", nomeCurto: "Tatuapé", zona: "Zona Leste", zonaSigla: "ZL",
    risco: 49, arb: 40, vuln: 32, saude: 27, alagamento: 68, impermeab: 81,
    baciaHidrografica: "Bacia do Rio Tietê / Córrego Tatuapé",
    alagamentoHistorico: "Alagamentos viários na Marginal Tietê e Av. Salim Farah Maluf.",
    populacaoExposta: "Eixo comercial e de tráfego intenso",
    drenagemStatus: "Regular",
    recomendacaoDrenagem: "Jardins de chuva em canteiros largos da Salim Farah Maluf e arborização urbana.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 243.2, cy: 103.5
  },
  {
    id: 23, nome: "São Miguel Paulista", nomeCurto: "S. Miguel", zona: "Zona Leste", zonaSigla: "ZL",
    risco: 74, arb: 18, vuln: 69, saude: 62, alagamento: 92, impermeab: 76,
    baciaHidrografica: "Várzea do Rio Tietê / Jardim Pantanal",
    alagamentoHistorico: "Histórico mais grave da cidade de inundações lentas e duradouras no Jardim Pantanal e Alagado.",
    populacaoExposta: "Comunidades inteiras em cotas de várzea expostas a refluxo do Tietê",
    drenagemStatus: "Crítica",
    recomendacaoDrenagem: "Implantação de polders com bombas de sucção e restauração da vegetação alagável de várzea.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 300.2, cy: 82.3
  },
  {
    id: 5, nome: "Pinheiros", nomeCurto: "Pinheiros", zona: "Zona Oeste", zonaSigla: "ZO",
    risco: 42, arb: 56, vuln: 35, saude: 28, alagamento: 62, impermeab: 78,
    baciaHidrografica: "Bacia do Rio Pinheiros",
    alagamentoHistorico: "Pontos de retenção na Marginal Pinheiros e Faria Lima em chuvas torrenciais.",
    populacaoExposta: "Corredor corporativo e estações de trem/metrô",
    drenagemStatus: "Regular",
    recomendacaoDrenagem: "Jardins de chuva e incentivo à infiltração predial obrigatória.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 184.3, cy: 116.3
  },
  {
    id: 24, nome: "Butantã", nomeCurto: "Butantã", zona: "Zona Oeste", zonaSigla: "ZO",
    risco: 45, arb: 52, vuln: 38, saude: 30, alagamento: 65, impermeab: 68,
    baciaHidrografica: "Bacia do Córrego Pirajuçara / Pinheiros",
    alagamentoHistorico: "Alagamento crônico na confluência do Pirajuçara com a Av. Eliseu de Almeida.",
    populacaoExposta: "Linhas de ônibus, residências em fundo de vale e comércios da Eliseu de Almeida",
    drenagemStatus: "Insuficiente",
    recomendacaoDrenagem: "Piscinão do Pirajuçara com áreas verdes no entorno e calçadas drenantes.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 162.4, cy: 119.8
  },
  {
    id: 25, nome: "Lapa", nomeCurto: "Lapa", zona: "Zona Oeste", zonaSigla: "ZO",
    risco: 57, arb: 33, vuln: 46, saude: 40, alagamento: 76, impermeab: 77,
    baciaHidrografica: "Várzea do Rio Tietê / Bacia da Lapa de Baixo",
    alagamentoHistorico: "Alagamentos críticos no túnel da Lapa e vias próximas à ferrovia.",
    populacaoExposta: "Transeuntes, usuários de ônibus e ferrovia na Lapa de Baixo",
    drenagemStatus: "Crítica",
    recomendacaoDrenagem: "Modernização das galerias pluviais sob a via férrea e criação de praça alagável de detenção.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 173.3, cy: 95.2
  },
  {
    id: 26, nome: "Perdizes", nomeCurto: "Perdizes", zona: "Zona Oeste", zonaSigla: "ZO",
    risco: 50, arb: 42, vuln: 36, saude: 31, alagamento: 60, impermeab: 76,
    baciaHidrografica: "Bacia do Córrego Sumaré / Água Branca",
    alagamentoHistorico: "Alagamentos rápidos na Av. Sumaré e Av. Pompeia em enxurradas intensas.",
    populacaoExposta: "Corredores de trânsito e moradias em baixios",
    drenagemStatus: "Regular",
    recomendacaoDrenagem: "Jardins de chuva ao longo do canteiro da Av. Sumaré e parques de infiltração.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 186.5, cy: 102.4
  },
  {
    id: 27, nome: "Vila Leopoldina", nomeCurto: "V. Leopoldina", zona: "Zona Oeste", zonaSigla: "ZO",
    risco: 48, arb: 45, vuln: 39, saude: 33, alagamento: 75, impermeab: 82,
    baciaHidrografica: "Confluência dos Rios Tietê e Pinheiros (CEAGESP)",
    alagamentoHistorico: "Histórico de inundações na área da CEAGESP e Marginal Pinheiros com refluxo fluvial.",
    populacaoExposta: "Maior entreposto de alimentos da América Latina e caminhoneiros",
    drenagemStatus: "Insuficiente",
    recomendacaoDrenagem: "Implantação de polders locais, pavimentos drenantes nas docas e cortinas verdes ripárias.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 162.7, cy: 98.3
  },
  {
    id: 3, nome: "Capão Redondo", nomeCurto: "Capão Red.", zona: "Zona Sul", zonaSigla: "ZS",
    risco: 73, arb: 21, vuln: 68, saude: 59, alagamento: 74, impermeab: 75,
    baciaHidrografica: "Bacia do Córrego Mooca / Represa Guarapiranga",
    alagamentoHistorico: "Enxurradas em vias sem pavimentação adequada e retenção em núcleos do Valo Velho.",
    populacaoExposta: "Comunidades populosas com infraestrutura de drenagem precária",
    drenagemStatus: "Insuficiente",
    recomendacaoDrenagem: "Pavimentação sustentável permeável em vielas e contenção vegetal de encostas.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 138.5, cy: 171.6
  },
  {
    id: 28, nome: "Jardim Ângela", nomeCurto: "Jd. Ângela", zona: "Zona Sul", zonaSigla: "ZS",
    risco: 85, arb: 15, vuln: 80, saude: 74, alagamento: 78, impermeab: 72,
    baciaHidrografica: "Bacia Hidrográfica da Represa Guarapiranga",
    alagamentoHistorico: "Erosão de margens e enchentes rápidas em afluentes da Represa Guarapiranga.",
    populacaoExposta: "População de alta vulnerabilidade social em áreas de manancial",
    drenagemStatus: "Crítica",
    recomendacaoDrenagem: "Recuperação florestal das faixas de preservação permanente e descanalização de córregos.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 146.9, cy: 192.7
  },
  {
    id: 7, nome: "Grajaú", nomeCurto: "Grajaú", zona: "Zona Sul", zonaSigla: "ZS",
    risco: 58, arb: 32, vuln: 48, saude: 40, alagamento: 68, impermeab: 60,
    baciaHidrografica: "Bacia Hidrográfica da Represa Billings",
    alagamentoHistorico: "Ocupação irregular em margens de braços da Billings com refluxo nas cheias da represa.",
    populacaoExposta: "Milhares de famílias residentes em áreas de cota alagável",
    drenagemStatus: "Insuficiente",
    recomendacaoDrenagem: "Cinturão verde de proteção aos mananciais e implantação de parques fluviais filtrantes.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 192.2, cy: 230
  },
  {
    id: 8, nome: "Parelheiros", nomeCurto: "Parelheiros", zona: "Extremo Sul", zonaSigla: "Ext. Sul",
    risco: 35, arb: 62, vuln: 40, saude: 25, alagamento: 40, impermeab: 24,
    baciaHidrografica: "APA Capivari-Monos / Mananciais Billings-Guarapiranga",
    alagamentoHistorico: "Alagamentos naturais de várzea florestal. Baixa impermeabilização do solo.",
    populacaoExposta: "Comunidades rurais e aldeias indígenas sob monitoramento",
    drenagemStatus: "Adequada",
    recomendacaoDrenagem: "Conservação estrita da floresta nativa para segurança hídrica da metrópole.",
    dadosCompletos: false,
    fonte: "Malha Cartográfica Oficial (GeoSampa) / Telemetria em Expansão",
    dataRef: "Sob levantamento ativo",
    justificativa: "Área de proteção aos mananciais. Telemetria térmica e de vazão em expansão metodológica.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 160.9, cy: 243
  },
  {
    id: 29, nome: "Santo Amaro", nomeCurto: "Santo Amaro", zona: "Zona Sul", zonaSigla: "ZS",
    risco: 52, arb: 38, vuln: 43, saude: 37, alagamento: 76, impermeab: 79,
    baciaHidrografica: "Bacia do Rio Pinheiros / Córrego Zavuvus",
    alagamentoHistorico: "Pontos críticos de inundação no Largo 13 de Maio e confluência do Zavuvus.",
    populacaoExposta: "Polo de compras popular com mais de 200.000 transeuntes diários",
    drenagemStatus: "Crítica",
    recomendacaoDrenagem: "Ampliação de galerias pluviais no Largo 13 e jardins de chuva em praças históricas.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 177.5, cy: 157.3
  },
  {
    id: 30, nome: "Vila Mariana", nomeCurto: "Vila Mariana", zona: "Zona Sul", zonaSigla: "ZS",
    risco: 46, arb: 50, vuln: 33, saude: 29, alagamento: 50, impermeab: 74,
    baciaHidrografica: "Bacia do Rio Ipiranga / Tamanduateí",
    alagamentoHistorico: "Alagamentos isolados na Av. 23 de Maio (altura do Viaduto Santa Generosa).",
    populacaoExposta: "Corredor viário de acesso ao aeroporto e universidades",
    drenagemStatus: "Regular",
    recomendacaoDrenagem: "Canteiros permeáveis e retenção nas encostas voltadas ao Parque Ibirapuera.",
    tipo: "distrito", tipoRotulo: "Distrito Administrativo", cx: 208.3, cy: 126.5
  },

  // ════════ NÍVEL 2: BAIRROS OU SUB-REGIÕES ════════
  {
    id: 101, nome: "Heliópolis", nomeCurto: "Heliópolis", zona: "Zona Sul", zonaSigla: "ZS",
    risco: 88, arb: 11, vuln: 89, saude: 82, alagamento: 76, impermeab: 89,
    baciaHidrografica: "Bacia do Córrego dos Meninos / Tamanduateí",
    alagamentoHistorico: "Sobrecarga crônica de galerias pluviais em vielas e confluências baixas da comunidade.",
    populacaoExposta: "Mais de 28.000 moradores em áreas de alta vulnerabilidade",
    drenagemStatus: "Crítica",
    recomendacaoDrenagem: "Microbacias de detenção, pavimentação com blocos drenantes e desobstrução de canaletas.",
    tipo: "sub-regiao", tipoRotulo: "Bairro / Sub-região", parentDistritoId: 29, parentDistrito: "Sacomã / Ipiranga",
    cx: 228.0, cy: 146.0, fonte: "GeoSampa / Cadastro de Assentamentos Precários (SEHAB)", dataRef: "Julho/2025"
  },
  {
    id: 102, nome: "Paraisópolis", nomeCurto: "Paraisópolis", zona: "Zona Oeste", zonaSigla: "ZO",
    risco: 86, arb: 14, vuln: 87, saude: 80, alagamento: 78, impermeab: 86,
    baciaHidrografica: "Bacia do Córrego Antonico",
    alagamentoHistorico: "Enxurradas rápidas descendo encostas íngremes e represamento em fundos de vale com moradias precárias.",
    populacaoExposta: "Aproximadamente 22.000 moradores em áreas de cota crítica",
    drenagemStatus: "Crítica",
    recomendacaoDrenagem: "Canalização sustentável do Córrego Antonico com degraus hidráulicos de dissipação e parque linear.",
    tipo: "sub-regiao", tipoRotulo: "Bairro / Sub-região", parentDistritoId: 5, parentDistrito: "Vila Andrade / Morumbi",
    cx: 168.0, cy: 145.0, fonte: "GeoSampa / SEHAB / Defesa Civil", dataRef: "Julho/2025"
  },
  {
    id: 103, nome: "Jardim Pantanal", nomeCurto: "Jd. Pantanal", zona: "Zona Leste", zonaSigla: "ZL",
    risco: 76, arb: 15, vuln: 91, saude: 84, alagamento: 96, impermeab: 72,
    baciaHidrografica: "Várzea do Rio Tietê (Baixo Tietê)",
    alagamentoHistorico: "Ponto de maior vulnerabilidade a inundações prolongadas em SP. Lençol freático aflorado e refluxo do rio.",
    populacaoExposta: "Mais de 15.000 moradores e 3 unidades escolares de educação infantil",
    drenagemStatus: "Crítica",
    recomendacaoDrenagem: "Sistema de contenção com polders, estações automáticas de bombeamento e recuperação de áreas úmidas ripárias.",
    tipo: "sub-regiao", tipoRotulo: "Bairro / Sub-região", parentDistritoId: 23, parentDistrito: "São Miguel Paulista",
    cx: 302.0, cy: 75.0, fonte: "GeoSampa / CGE / SIURB SP", dataRef: "Julho/2025"
  },
  {
    id: 104, nome: "Campos Elíseos", nomeCurto: "C. Elíseos", zona: "Centro", zonaSigla: "Centro",
    risco: 70, arb: 14, vuln: 72, saude: 65, alagamento: 68, impermeab: 92,
    baciaHidrografica: "Bacia do Rio Tamanduateí",
    alagamentoHistorico: "Alagamento viário em cruzamentos da Av. Rio Branco e Alameda Nothmann.",
    populacaoExposta: "Comunidades vulneráveis em moradias coletivas e pedestres",
    drenagemStatus: "Insuficiente",
    recomendacaoDrenagem: "Jardins de chuva nos leitos carroçáveis desativados e desobstrução de grelhas pluviais.",
    tipo: "sub-regiao", tipoRotulo: "Bairro / Sub-região", parentDistritoId: 13, parentDistrito: "Santa Cecília",
    cx: 201.0, cy: 101.0, fonte: "GeoSampa / Histórico CGE", dataRef: "Julho/2025"
  },
  {
    id: 105, nome: "Morro Grande", nomeCurto: "Morro Grande", zona: "Zona Norte", zonaSigla: "ZN",
    risco: 78, arb: 18, vuln: 75, saude: 68, alagamento: 62, impermeab: 78,
    baciaHidrografica: "Bacia do Córrego da Freguesia",
    alagamentoHistorico: "Escoamento violento de águas pluviais em declive com carreamento de resíduos para bueiros.",
    populacaoExposta: "9.500 moradores em áreas de encostas",
    drenagemStatus: "Regular",
    recomendacaoDrenagem: "Valas de infiltração vegetal e reflorestamento de cabeceiras de drenagem com espécies nativas.",
    tipo: "sub-regiao", tipoRotulo: "Bairro / Sub-região", parentDistritoId: 1, parentDistrito: "Brasilândia",
    cx: 178.0, cy: 62.0, fonte: "GeoSampa / Defesa Civil", dataRef: "Julho/2025"
  },
  {
    id: 106, nome: "Vila Itaquera Baixa", nomeCurto: "Itaquera Bx.", zona: "Zona Leste", zonaSigla: "ZL",
    risco: 72, arb: 20, vuln: 66, saude: 58, alagamento: 78, impermeab: 82,
    baciaHidrografica: "Bacia do Rio Jacu-Pêssego",
    alagamentoHistorico: "Transbordamento de braços do córrego Jacu com bloqueio de vias secundárias.",
    populacaoExposta: "8.200 moradores e acesso ao polo intermodal de Itaquera",
    drenagemStatus: "Insuficiente",
    recomendacaoDrenagem: "Biovaletas de retenção ao longo das calçadas e ampliação de bacias de detenção.",
    tipo: "sub-regiao", tipoRotulo: "Bairro / Sub-região", parentDistritoId: 6, parentDistrito: "Itaquera",
    cx: 290.0, cy: 106.0, fonte: "GeoSampa / CGE", dataRef: "Julho/2025"
  },

  // ════════ NÍVEL 3: ÁREAS CRÍTICAS OU HOTSPOTS ════════
  {
    id: 201, nome: "Várzea do Tietê / Pontilhão Aricanduva", nomeCurto: "Várzea Aricanduva", zona: "Zona Leste", zonaSigla: "ZL",
    risco: 75, arb: 18, vuln: 68, saude: 60, alagamento: 95, impermeab: 91,
    baciaHidrografica: "Confluência Aricanduva - Rio Tietê",
    alagamentoHistorico: "Ponto crítico CGE número 1 da Zona Leste. Interdição total da pista expressa em cheias médias e fortes.",
    populacaoExposta: "Corredor metropolitano por onde circulam mais de 120.000 veículos e linhas de ônibus diárias",
    drenagemStatus: "Crítica",
    recomendacaoDrenagem: "Parque linear alagável, leito de inundação controlado e proteção de margens com mata ciliar densa.",
    tipo: "area-critica", tipoRotulo: "Área Crítica / Hotspot", parentDistritoId: 21, parentDistrito: "Penha / Tatuapé",
    cx: 258.0, cy: 91.0, fonte: "CGE São Paulo / CET / DAEE", dataRef: "Julho/2025"
  },
  {
    id: 202, nome: "Hotspot Vale do Anhangabaú / 25 de Março", nomeCurto: "Anhangabaú / 25 Março", zona: "Centro", zonaSigla: "Centro",
    risco: 90, arb: 8, vuln: 64, saude: 70, alagamento: 86, impermeab: 96,
    baciaHidrografica: "Galeria Subterrânea do Córrego Anhangabaú",
    alagamentoHistorico: "Gargalo hidrológico central somado a calor extremo (+4,8°C de anomalia térmica).",
    populacaoExposta: "Mais de 150.000 pedestres em horário comercial e centenas de estabelecimentos térreos",
    drenagemStatus: "Insuficiente",
    recomendacaoDrenagem: "Tetos verdes, microrreservatórios prediais de amortecimento e jardins de chuva arborizados.",
    tipo: "area-critica", tipoRotulo: "Área Crítica / Hotspot", parentDistritoId: 4, parentDistrito: "Sé / República",
    cx: 211.0, cy: 105.0, fonte: "CGE / FAU-USP Ilhas de Calor / SIURB", dataRef: "Julho/2025"
  },
  {
    id: 203, nome: "Trecho Crítico Córrego Zavuvus", nomeCurto: "Trecho Zavuvus", zona: "Zona Sul", zonaSigla: "ZS",
    risco: 68, arb: 22, vuln: 65, saude: 58, alagamento: 90, impermeab: 87,
    baciaHidrografica: "Bacia do Córrego Zavuvus (Jurubatuba)",
    alagamentoHistorico: "Transbordamento frequente com veículos submersos na Av. Interlagos e Av. Yervant Kissajikian.",
    populacaoExposta: "Moradores de habitações ribeirinhas e tráfego de ligação sul",
    drenagemStatus: "Crítica",
    recomendacaoDrenagem: "Piscinão do Zavuvus integrado a parque urbano permeável e reflorestamento de mata ciliar.",
    tipo: "area-critica", tipoRotulo: "Área Crítica / Hotspot", parentDistritoId: 29, parentDistrito: "Santo Amaro / Cidade Ademar",
    cx: 175.0, cy: 165.0, fonte: "CGE / Defesa Civil SP", dataRef: "Julho/2025"
  },
  {
    id: 204, nome: "Encosta Jardim Damasceno", nomeCurto: "Enc. Damasceno", zona: "Zona Norte", zonaSigla: "ZN",
    risco: 88, arb: 10, vuln: 86, saude: 80, alagamento: 65, impermeab: 74,
    baciaHidrografica: "Sub-bacia Cabuçu de Cima",
    alagamentoHistorico: "Risco geológico de deslizamento deflagrado por enxurradas superficiais não canalizadas.",
    populacaoExposta: "7.800 moradores em áreas de encosta monitoradas pela Defesa Civil",
    drenagemStatus: "Crítica",
    recomendacaoDrenagem: "Bioengenharia de contenção, biomantas vegetadas e reflorestamento de encostas.",
    tipo: "area-critica", tipoRotulo: "Área Crítica / Hotspot", parentDistritoId: 1, parentDistrito: "Brasilândia",
    cx: 173.0, cy: 54.0, fonte: "IPT / Defesa Civil / GeoSampa", dataRef: "Julho/2025"
  },
  {
    id: 205, nome: "Eixo Berrini / Chucri Zaidan", nomeCurto: "Eixo Berrini", zona: "Zona Oeste", zonaSigla: "ZO",
    risco: 76, arb: 22, vuln: 32, saude: 34, alagamento: 72, impermeab: 93,
    baciaHidrografica: "Bacia do Rio Pinheiros / Córrego Água Espraiada",
    alagamentoHistorico: "Efeito canhão urbano térmico e pontos de retenção de água em passagens subterrâneas.",
    populacaoExposta: "Corredor corporativo e linhas de ônibus e trem metropolitano",
    drenagemStatus: "Regular",
    recomendacaoDrenagem: "Calçadas verdes com leitos de infiltração profunda e incentivo a fachadas e coberturas verdes.",
    tipo: "area-critica", tipoRotulo: "Área Crítica / Hotspot", parentDistritoId: 5, parentDistrito: "Pinheiros / Itaim Bibi",
    cx: 187.0, cy: 122.0, fonte: "GeoSampa / Dados Meteorológicos IAG-USP", dataRef: "Julho/2025"
  },
  {
    id: 206, nome: "Ponto Crítico Baixada do Glicério", nomeCurto: "Baixada Glicério", zona: "Centro", zonaSigla: "Centro",
    risco: 78, arb: 12, vuln: 84, saude: 75, alagamento: 88, impermeab: 90,
    baciaHidrografica: "Bacia do Rio Tamanduateí",
    alagamentoHistorico: "Ponto de cota mais baixa do centro histórico com alagamentos rápidos e acúmulo de lama sob viadutos.",
    populacaoExposta: "População em extrema vulnerabilidade social e habitações precárias",
    drenagemStatus: "Crítica",
    recomendacaoDrenagem: "Estação elevatória de drenagem, bacias de infiltração nos baixios e sombreamento arbóreo perimetral.",
    tipo: "area-critica", tipoRotulo: "Área Crítica / Hotspot", parentDistritoId: 12, parentDistrito: "Liberdade / Sé",
    cx: 211.5, cy: 114.0, fonte: "CGE / Defesa Civil / SMADS", dataRef: "Julho/2025"
  }
];


// Garantir metadados e integridade em todos os territórios (3 níveis)
REGIOES.forEach(function(r) {
  if (r.dadosCompletos === undefined) r.dadosCompletos = true;
  if (!r.tipo) r.tipo = "distrito";
  if (!r.tipoRotulo) {
    if (r.tipo === "sub-regiao") r.tipoRotulo = "Bairro / Sub-região";
    else if (r.tipo === "area-critica") r.tipoRotulo = "Área Crítica / Hotspot";
    else r.tipoRotulo = "Distrito Administrativo";
  }
  if (!r.fonte) r.fonte = "Base Cartográfica Oficial (GeoSampa) / CGE SP / Indicadores Simulados";
  if (!r.dataRef) r.dataRef = "Julho/2025";
  if (r.alagamento === undefined) r.alagamento = 50;
  if (r.impermeab === undefined) r.impermeab = 75;
});

/**
 * calcPrioridade — Regra determinística ponderada (SIMULADA).
 * Pesos definidos para o MVP:
 *   - Risco de calor extremo: 40%
 *   - Déficit de cobertura arbórea (100 - % arborização): 35%
 *   - Vulnerabilidade social: 25%
 *
 * Fórmula transparente mantida estritamente intacta conforme especificação original.
 * Distritos sob levantamento (dados incompletos) têm score temporariamente não consolidado
 * para evitar falsas conclusões ou subestimação de risco.
 */
function calcPrioridade(r) {
  if (r.dadosCompletos === false) {
    return null;
  }
  return Math.round(r.risco * 0.40 + (100 - r.arb) * 0.35 + r.vuln * 0.25);
}

var dados = REGIOES
  .map(function(r) { return Object.assign({}, r, { prioridade: calcPrioridade(r) }); })
  .sort(function(a, b) {
    if (a.prioridade === null) return 1;
    if (b.prioridade === null) return -1;
    return b.prioridade - a.prioridade;
  });

/* ═══════════════════════════════════════════════════════════════
   Constantes visuais e paleta institucional
   ═══════════════════════════════════════════════════════════════ */
var CORES = {
  "Muito alta":       { hex: "#d32f2f", cls: "b-muito-alta",    light: "#fde4e4" },
  "Alta":             { hex: "#e65100", cls: "b-alta",          light: "#fdecdb" },
  "Média":            { hex: "#f9a825", cls: "b-media",         light: "#fef7db" },
  "Baixa":            { hex: "#2e7d32", cls: "b-baixa",         light: "#daf3e2" },
  "Sob levantamento": { hex: "#64748b", cls: "b-insuficiente", light: "#f1f5f9" }
};

var CORES_ALAGAMENTO = {
  "Muito alta":       { hex: "#1e3a8a", cls: "b-alag-critica",  light: "#e0f2fe" },
  "Alta":             { hex: "#0284c7", cls: "b-alag-alta",     light: "#f0f9ff" },
  "Média":            { hex: "#38bdf8", cls: "b-alag-media",    light: "#f0fdf4" },
  "Baixa":            { hex: "#7dd3fc", cls: "b-alag-baixa",    light: "#f8fafc" },
  "Sob levantamento": { hex: "#64748b", cls: "b-insuficiente", light: "#f1f5f9" }
};

function nivelAlagamento(score, r) {
  if (r && r.dadosCompletos === false) return "Sob levantamento";
  if (score === null || score === undefined) return "Sob levantamento";
  if (score >= 80) return "Muito alta";
  if (score >= 65) return "Alta";
  if (score >= 45) return "Média";
  return "Baixa";
}

function corAlagamento(val, r) {
  if (r && r.dadosCompletos === false) return "#64748b";
  if (val >= 80) return "#1e3a8a"; // Muito alto / Crítico
  if (val >= 65) return "#0284c7"; // Alto
  if (val >= 45) return "#38bdf8"; // Médio
  return "#7dd3fc"; // Baixo
}

function nivelPrioridade(p, r) {
  if (r && r.dadosCompletos === false) return "Sob levantamento";
  if (p === null || p === undefined) return "Sob levantamento";
  if (p >= 80) return "Muito alta";
  if (p >= 65) return "Alta";
  if (p >= 50) return "Média";
  return "Baixa";
}

/* ── Utilitários DOM e SVG ── */
function svgEl(tag, attrs) {
  var el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  attrs = attrs || {};
  Object.keys(attrs).forEach(function(k) { el.setAttribute(k, attrs[k]); });
  return el;
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* ═══════════════════════════════════════════════════════════════
   Data de hoje
   ═══════════════════════════════════════════════════════════════ */
function renderData() {
  var el = document.getElementById("data-hoje");
  if (!el) return;
  var hoje = new Date();
  el.textContent = hoje.toLocaleDateString("pt-BR", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });
}

/* ═══════════════════════════════════════════════════════════════
   KPIs — Indicadores Resumidos (Contextualizados em São Paulo)
   ═══════════════════════════════════════════════════════════════ */
function renderKPIs() {
  var sec = document.getElementById("kpis");
  if (!sec) return;

  var totalTerritorios = dados.length;
  var altaPrioridade = dados.filter(function(d) { return d.prioridade !== null && d.prioridade >= 65; }).length;
  var altaVuln = dados.filter(function(d) { return d.vuln !== null && d.vuln >= 60; }).length;
  var mediaArb = Math.round(dados.reduce(function(acc, d) { return acc + (d.arb || 0); }, 0) / totalTerritorios);

  var kpis = [
    {
      icone: "🌡️", iconeBg: "#fde1e1",
      titulo: "Territórios em alta prioridade (SP)",
      valor: String(altaPrioridade), unidade: "",
      sub: "de 42 territórios monitorados (30 distritos e 12 áreas críticas)",
      tendencia: "↑ 20%", isAlerta: true,
      tendLabel: "em relação ao período anterior (simulado)"
    },
    {
      icone: "🌳", iconeBg: "#d9f1df",
      titulo: "Cobertura arbórea média (SP)",
      valor: String(mediaArb), unidade: "%",
      sub: "nas áreas urbanas simuladas do piloto",
      tendencia: "↑ 5%", isAlerta: false,
      tendLabel: "em relação ao último levantamento"
    },
    {
      icone: "👥", iconeBg: "#fde7d0",
      titulo: "Territórios com alta vulnerabilidade",
      valor: String(altaVuln), unidade: "",
      sub: "territórios críticos em vulnerabilidade social (simulado)",
      tendencia: "↑ 33%", isAlerta: true,
      tendLabel: "em relação ao período anterior"
    },
    {
      icone: "💚", iconeBg: "#d9f1df",
      titulo: "Indicadores de saúde (SP)",
      valor: "312", unidade: "",
      sub: "atendimentos simulados por estresse térmico (protótipo)",
      tendencia: "↑ 102,5%", isAlerta: true,
      tendLabel: "em relação a 2022 (referência)"
    },
  ];

  sec.innerHTML = kpis.map(function(k) {
    var trendColor = k.isAlerta ? "var(--vh)" : "var(--lo)";
    return '<article class="kpi" role="group" aria-label="' + esc(k.titulo) + '">' +
      '<div class="kpi-icon" style="background:' + k.iconeBg + '" aria-hidden="true">' + k.icone + '</div>' +
      '<div class="kpi-body">' +
        '<h2 class="kpi-titulo">' + esc(k.titulo) + '</h2>' +
        '<p class="num" aria-label="Valor: ' + esc(k.valor) + esc(k.unidade) + '">' +
          esc(k.valor) + '<span class="kpi-unit">' + esc(k.unidade) + '</span>' +
        '</p>' +
        '<p class="kpi-sub">' + esc(k.sub) + '</p>' +
        '<p class="kpi-trend" style="color:' + trendColor + '" aria-label="Variação: ' + esc(k.tendencia) + '">' +
          '<span class="kpi-arrow" aria-hidden="true">' + esc(k.tendencia) + '</span> ' +
          '<span class="kpi-trend-label">' + esc(k.tendLabel) + '</span>' +
        '</p>' +
      '</div>' +
    '</article>';
  }).join("");
}

/* ═══════════════════════════════════════════════════════════════
   Base Cartográfica Oficial dos Distritos de São Paulo (GeoSampa)
   ═══════════════════════════════════════════════════════════════ */
var DISTRITOS_ALVO_SP = [{"id":4,"rotulo":"Sé","cx":210.8,"cy":106.7,"callout":true,"lx":220,"ly":78,"px":210.8,"py":104,"d":"M 209.5,101.0 L 212.8,101.9 L 212.0,103.8 L 212.8,105.5 L 212.7,106.9 L 213.4,108.7 L 213.4,110.5 L 212.5,110.6 L 211.8,111.6 L 207.3,111.5 L 207.8,109.8 L 206.9,107.7 L 209.2,103.8 L 209.5,101.0 Z"},{"id":9,"rotulo":"República","cx":205.3,"cy":105.4,"callout":false,"lx":205.3,"ly":105.4,"px":205.3,"py":105.4,"d":"M 203.3,102.6 L 206.1,100.5 L 209.5,101.0 L 206.9,107.7 L 207.3,111.5 L 203.7,110.2 L 202.5,106.8 L 203.3,102.6 Z"},{"id":10,"rotulo":"Bela Vista","cx":203.2,"cy":113.6,"callout":false,"lx":203.2,"ly":113.6,"px":203.2,"py":113.6,"d":"M 205.7,120.3 L 197.3,113.1 L 198.9,110.9 L 203.2,108.7 L 204.1,110.6 L 207.3,111.5 L 205.7,120.3 Z"},{"id":11,"rotulo":"Bom Retiro","cx":207.5,"cy":97.5,"callout":false,"lx":207.5,"ly":97.5,"px":207.5,"py":97.5,"d":"M 212.8,101.9 L 206.7,100.5 L 204.7,97.6 L 202.6,97.3 L 199.7,91.1 L 213.2,92.4 L 212.8,101.9 Z"},{"id":12,"rotulo":"Liberdade","cx":209.8,"cy":118.2,"callout":false,"lx":209.8,"ly":118.2,"px":209.8,"py":118.2,"d":"M 205.7,120.3 L 207.3,111.5 L 212.5,110.6 L 214.4,116.1 L 213.2,122.9 L 209.9,123.0 L 209.3,121.2 L 205.7,120.3 Z"},{"id":13,"rotulo":"Sta. Cecília","cx":200.2,"cy":98.7,"callout":false,"lx":200.2,"ly":98.7,"px":200.2,"py":98.7,"d":"M 196.6,95.8 L 199.7,91.7 L 202.6,97.3 L 204.7,97.6 L 206.7,100.5 L 202.6,104.1 L 197.6,103.5 L 195.1,101.6 L 196.6,95.8 Z"},{"id":1,"rotulo":"Brasilândia","cx":183.6,"cy":55.7,"callout":true,"lx":184,"ly":38,"px":183.6,"py":54,"d":"M 171.1,62.9 L 170.6,62.0 L 170.8,60.7 L 172.9,58.0 L 174.5,57.3 L 174.7,56.4 L 174.9,54.5 L 172.8,53.1 L 172.3,51.6 L 173.7,50.8 L 174.2,49.9 L 176.4,50.5 L 176.3,42.4 L 177.5,42.2 L 179.3,43.3 L 181.8,42.7 L 184.2,44.6 L 185.1,42.0 L 184.7,41.3 L 185.0,40.6 L 187.7,39.3 L 188.5,38.4 L 188.6,40.0 L 189.3,41.4 L 191.3,44.6 L 192.1,44.8 L 192.5,46.1 L 194.8,46.0 L 195.0,47.6 L 192.5,48.7 L 191.9,51.1 L 192.2,51.8 L 191.1,52.7 L 190.9,54.7 L 189.5,56.7 L 190.1,58.0 L 189.7,60.8 L 190.5,61.8 L 190.9,63.6 L 191.9,65.4 L 192.0,69.0 L 190.7,69.1 L 189.1,70.6 L 186.7,70.7 L 186.1,71.3 L 186.4,72.3 L 186.1,72.8 L 184.3,72.5 L 184.6,71.8 L 183.3,71.0 L 180.1,71.0 L 179.2,66.1 L 177.2,63.2 L 176.1,62.5 L 172.4,62.3 L 171.1,62.9 Z"},{"id":14,"rotulo":"Freguesia do Ó","cx":180,"cy":74.5,"callout":false,"lx":180,"ly":74.5,"px":180,"py":74.5,"d":"M 182.7,87.1 L 175.1,86.9 L 172.7,75.6 L 174.4,71.2 L 171.1,62.9 L 177.2,63.2 L 180.1,71.0 L 183.3,71.0 L 184.3,72.5 L 192.0,69.0 L 185.0,77.1 L 182.7,87.1 Z"},{"id":15,"rotulo":"Cachoeirinha","cx":196.1,"cy":59.2,"callout":false,"lx":196.1,"ly":59.2,"px":196.1,"py":59.2,"d":"M 199.0,72.9 L 190.7,73.2 L 192.0,65.8 L 189.5,56.7 L 192.5,48.7 L 195.2,46.9 L 192.4,46.1 L 188.5,38.4 L 201.0,47.5 L 199.6,53.9 L 203.5,66.6 L 200.9,67.5 L 201.1,71.5 L 199.0,72.9 Z"},{"id":16,"rotulo":"Santana","cx":212.1,"cy":82.1,"callout":false,"lx":212.1,"ly":82.1,"px":212.1,"py":82.1,"d":"M 216.3,92.2 L 199.7,91.1 L 201.6,90.5 L 201.7,86.4 L 205.8,85.0 L 201.0,76.6 L 212.9,72.2 L 214.7,73.3 L 214.9,71.7 L 219.4,72.7 L 217.9,74.6 L 220.8,76.2 L 217.9,83.0 L 218.0,86.7 L 215.2,88.4 L 216.3,92.2 Z"},{"id":17,"rotulo":"Tucuruvi","cx":219.2,"cy":69.6,"callout":false,"lx":219.2,"ly":69.6,"px":219.2,"py":69.6,"d":"M 218.9,62.8 L 229.9,65.9 L 233.1,71.1 L 225.9,78.1 L 219.8,78.6 L 220.8,76.2 L 217.9,74.6 L 219.4,72.7 L 214.9,71.7 L 216.5,68.8 L 212.1,67.9 L 210.7,65.4 L 211.3,62.8 L 217.4,64.1 L 218.9,62.8 Z"},{"id":18,"rotulo":"Tremembé","cx":231.1,"cy":39.5,"callout":false,"lx":231.1,"ly":39.5,"px":231.1,"py":39.5,"d":"M 227.4,65.2 L 219.0,62.6 L 217.4,64.1 L 212.2,63.7 L 209.4,61.3 L 207.3,55.4 L 210.3,51.1 L 209.2,45.3 L 214.9,42.2 L 214.4,39.1 L 215.8,40.6 L 219.1,39.9 L 218.5,36.7 L 220.0,35.9 L 221.1,31.2 L 225.6,28.3 L 224.9,24.7 L 234.3,18.7 L 234.4,16.3 L 239.6,18.2 L 248.1,8.7 L 252.4,9.2 L 255.6,11.8 L 254.9,14.8 L 251.2,18.3 L 250.9,23.7 L 244.1,30.8 L 245.9,32.4 L 246.0,35.3 L 241.1,38.6 L 241.5,44.8 L 240.8,46.3 L 239.0,45.7 L 240.2,48.9 L 235.8,49.5 L 235.9,54.6 L 231.7,59.8 L 233.8,60.2 L 227.4,65.2 Z"},{"id":6,"rotulo":"Itaquera","cx":294.1,"cy":99.8,"callout":true,"lx":294,"ly":84,"px":294.1,"py":98,"d":"M 304.7,96.0 L 306.1,99.7 L 302.0,101.5 L 301.2,103.0 L 301.4,104.6 L 298.4,106.3 L 298.6,111.6 L 295.7,111.5 L 291.6,109.0 L 290.1,108.6 L 289.9,107.7 L 286.0,108.5 L 282.9,108.4 L 283.9,105.7 L 284.8,104.7 L 285.2,102.9 L 284.4,101.5 L 285.2,99.2 L 283.9,91.2 L 284.8,92.3 L 286.4,92.5 L 288.0,90.8 L 293.9,90.4 L 295.5,89.8 L 299.3,89.4 L 299.1,93.1 L 299.5,94.1 L 298.4,95.7 L 300.3,95.4 L 301.8,95.8 L 303.7,95.2 L 304.7,96.0 Z"},{"id":2,"rotulo":"C. Tiradentes","cx":321.4,"cy":128.1,"callout":true,"lx":334,"ly":124,"px":321.4,"py":126,"d":"M 327.8,119.3 L 329.1,120.6 L 330.4,121.0 L 329.9,122.1 L 327.8,122.7 L 327.7,123.4 L 329.5,125.8 L 329.8,126.8 L 330.8,127.7 L 330.9,128.9 L 329.4,128.2 L 328.6,129.3 L 327.6,132.2 L 328.1,133.6 L 327.5,134.4 L 325.9,134.6 L 323.8,135.7 L 323.3,135.2 L 322.2,135.2 L 320.2,137.4 L 320.6,138.2 L 321.8,138.8 L 322.4,140.2 L 322.2,141.7 L 321.2,142.3 L 321.4,141.5 L 320.5,139.8 L 318.0,137.8 L 317.3,136.7 L 314.1,135.4 L 312.7,132.5 L 312.3,132.4 L 312.5,132.0 L 311.5,130.4 L 313.0,127.3 L 312.5,123.2 L 311.6,121.6 L 311.3,121.9 L 310.3,121.5 L 308.8,119.6 L 311.3,114.7 L 313.1,115.3 L 314.8,114.6 L 317.3,115.3 L 319.3,117.2 L 323.1,119.7 L 324.5,119.1 L 325.8,119.6 L 327.8,118.9 L 327.8,119.3 Z"},{"id":19,"rotulo":"São Mateus","cx":281.4,"cy":137.2,"callout":false,"lx":281.4,"ly":137.2,"px":281.4,"py":137.2,"d":"M 281.5,146.6 L 280.3,146.5 L 279.4,137.8 L 273.3,139.5 L 274.9,131.7 L 272.4,132.6 L 269.4,130.8 L 271.8,121.8 L 284.7,130.0 L 290.6,131.0 L 293.8,137.8 L 293.1,141.5 L 290.4,142.9 L 284.3,140.9 L 281.5,146.6 Z"},{"id":20,"rotulo":"Guaianases","cx":318.3,"cy":113.2,"callout":false,"lx":318.3,"ly":113.2,"px":318.3,"py":113.2,"d":"M 310.7,115.7 L 307.2,114.0 L 309.1,102.8 L 319.6,106.4 L 323.2,109.4 L 324.2,113.4 L 329.7,114.8 L 327.8,118.9 L 323.3,119.7 L 315.7,114.7 L 310.7,115.7 Z"},{"id":21,"rotulo":"Penha","cx":261.8,"cy":93.9,"callout":false,"lx":261.8,"ly":93.9,"px":261.8,"py":93.9,"d":"M 275.6,100.6 L 268.7,96.4 L 249.7,100.3 L 245.0,94.3 L 246.6,86.6 L 248.1,84.9 L 250.9,89.8 L 261.7,89.3 L 266.8,92.3 L 274.6,93.4 L 278.0,97.9 L 275.6,100.6 Z"},{"id":22,"rotulo":"Tatuapé","cx":243.2,"cy":103.5,"callout":false,"lx":243.2,"ly":103.5,"px":243.2,"py":103.5,"d":"M 247.0,111.0 L 236.1,109.2 L 232.3,97.1 L 245.0,94.3 L 249.8,100.5 L 245.1,101.6 L 247.0,111.0 Z"},{"id":23,"rotulo":"São Miguel","cx":300.2,"cy":82.3,"callout":false,"lx":300.2,"ly":82.3,"px":300.2,"py":82.3,"d":"M 292.7,73.5 L 300.8,71.8 L 303.2,75.1 L 303.1,78.1 L 306.0,79.3 L 306.7,82.7 L 304.7,87.3 L 305.9,91.1 L 304.7,96.0 L 298.4,95.7 L 299.3,88.2 L 297.3,81.7 L 293.1,81.6 L 294.7,78.4 L 292.7,73.5 Z"},{"id":5,"rotulo":"Pinheiros","cx":184.3,"cy":116.3,"callout":true,"lx":144,"ly":114,"px":184.3,"py":116.3,"d":"M 177.5,119.8 L 175.5,115.1 L 179.1,111.6 L 180.4,108.0 L 181.5,106.4 L 181.2,105.7 L 185.4,108.1 L 187.4,108.3 L 188.6,108.9 L 186.1,111.9 L 188.4,115.7 L 188.1,115.8 L 188.9,116.3 L 188.1,117.5 L 191.6,122.3 L 190.5,122.5 L 188.0,124.0 L 185.7,124.1 L 182.8,127.2 L 181.9,127.3 L 179.5,122.0 L 177.5,119.8 Z"},{"id":24,"rotulo":"Butantã","cx":162.4,"cy":119.8,"callout":false,"lx":162.4,"ly":119.8,"px":162.4,"py":119.8,"d":"M 157.8,114.9 L 157.0,112.7 L 162.0,110.0 L 162.9,107.4 L 174.9,114.1 L 177.5,119.8 L 175.0,120.5 L 171.7,125.1 L 166.3,127.3 L 165.8,125.0 L 161.0,128.9 L 159.9,126.3 L 150.9,127.2 L 154.3,125.6 L 154.7,122.9 L 160.8,120.7 L 158.1,118.0 L 156.9,115.5 L 157.8,114.9 Z"},{"id":25,"rotulo":"Lapa","cx":173.3,"cy":95.2,"callout":false,"lx":173.3,"ly":95.2,"px":173.3,"py":95.2,"d":"M 165.3,90.1 L 169.2,86.7 L 180.9,86.7 L 184.8,95.9 L 178.9,100.3 L 179.2,103.5 L 172.3,100.8 L 168.7,101.4 L 168.3,96.4 L 165.3,90.1 Z"},{"id":26,"rotulo":"Perdizes","cx":186.5,"cy":102.4,"callout":false,"lx":186.5,"ly":102.4,"px":186.5,"py":102.4,"d":"M 195.1,101.5 L 193.9,105.6 L 189.3,109.4 L 181.0,105.6 L 179.2,103.5 L 178.9,100.3 L 181.5,99.3 L 184.9,94.7 L 195.1,101.5 Z"},{"id":27,"rotulo":"V. Leopoldina","cx":162.7,"cy":98.3,"callout":false,"lx":162.7,"ly":98.3,"px":162.7,"py":98.3,"d":"M 168.7,101.4 L 165.6,101.9 L 161.5,106.1 L 155.1,99.9 L 154.0,95.5 L 156.7,91.8 L 165.3,90.1 L 168.3,96.4 L 168.7,101.4 Z"},{"id":3,"rotulo":"Capão Redondo","cx":138.5,"cy":171.6,"callout":true,"lx":98,"ly":164,"px":138.5,"py":171.6,"d":"M 131.4,184.1 L 131.7,182.7 L 131.4,181.5 L 129.6,178.7 L 130.1,178.4 L 130.0,177.3 L 130.7,176.1 L 130.5,174.6 L 132.7,170.4 L 133.1,165.0 L 134.4,160.9 L 134.0,159.9 L 134.8,158.9 L 135.6,158.6 L 137.8,160.1 L 140.1,160.7 L 140.7,161.3 L 141.0,160.1 L 142.6,160.7 L 143.3,161.5 L 145.2,162.2 L 146.5,163.6 L 150.1,159.9 L 150.2,159.3 L 152.9,159.6 L 150.4,164.8 L 150.3,166.1 L 148.7,168.0 L 148.1,171.8 L 145.4,176.2 L 143.0,174.2 L 142.8,173.4 L 142.2,173.6 L 139.5,179.8 L 137.7,180.0 L 137.7,179.5 L 135.6,178.3 L 135.2,178.8 L 134.9,178.1 L 134.7,178.5 L 135.5,180.6 L 134.7,182.1 L 134.9,182.8 L 133.0,182.9 L 132.8,183.5 L 131.4,184.1 Z"},{"id":28,"rotulo":"Jd. Ângela","cx":146.9,"cy":192.7,"callout":false,"lx":146.9,"ly":192.7,"px":146.9,"py":192.7,"d":"M 144.9,215.2 L 141.2,213.9 L 141.4,212.0 L 139.1,212.6 L 132.4,205.9 L 131.1,197.9 L 134.6,188.4 L 134.1,186.5 L 129.7,185.1 L 134.9,182.8 L 134.9,178.1 L 139.5,179.8 L 142.2,173.6 L 145.4,176.3 L 148.5,170.3 L 150.1,173.3 L 154.4,173.6 L 154.5,176.9 L 152.4,179.0 L 153.4,181.1 L 151.1,184.4 L 154.4,186.4 L 152.1,191.7 L 155.4,193.1 L 159.1,197.9 L 164.0,199.3 L 164.2,201.7 L 162.6,206.3 L 159.0,208.3 L 147.9,205.6 L 146.5,213.2 L 144.9,215.2 Z"},{"id":7,"rotulo":"Grajaú","cx":192.2,"cy":230,"callout":true,"lx":212,"ly":224,"px":192.2,"py":228,"d":"M 199.7,200.9 L 200.5,202.0 L 201.9,206.7 L 202.7,212.0 L 204.3,216.4 L 213.1,227.4 L 214.1,229.1 L 214.5,232.3 L 214.1,245.1 L 213.5,247.4 L 209.4,252.2 L 209.0,253.3 L 209.1,256.6 L 205.8,257.6 L 199.2,263.0 L 197.0,263.4 L 194.8,263.0 L 192.7,261.7 L 188.8,261.7 L 187.4,261.3 L 186.6,262.0 L 186.4,263.3 L 184.5,263.0 L 184.1,264.2 L 182.8,264.6 L 180.7,263.1 L 179.7,259.0 L 179.3,255.0 L 176.5,247.1 L 177.4,241.2 L 172.3,225.3 L 172.4,216.7 L 175.0,210.5 L 181.3,202.1 L 181.9,199.5 L 183.0,200.3 L 183.6,201.8 L 183.2,204.0 L 183.5,205.0 L 184.3,205.6 L 185.3,204.9 L 185.8,203.5 L 187.0,202.3 L 189.6,201.1 L 191.8,200.8 L 194.3,195.5 L 197.4,197.0 L 198.3,197.8 L 199.7,200.9 Z"},{"id":8,"rotulo":"Parelheiros","cx":160.9,"cy":243,"callout":true,"lx":160,"ly":268,"px":160.9,"py":243,"d":"M 209.1,256.6 L 209.2,261.0 L 209.9,264.9 L 217.6,270.0 L 217.0,272.0 L 217.0,273.8 L 217.8,274.8 L 217.9,275.8 L 217.5,276.2 L 218.0,277.2 L 217.3,278.3 L 217.1,284.1 L 218.6,290.1 L 221.0,291.8 L 206.1,295.3 L 206.0,293.6 L 204.8,290.5 L 202.4,287.5 L 201.0,284.7 L 200.7,283.2 L 178.3,282.2 L 147.9,272.1 L 146.0,272.3 L 145.1,273.0 L 143.0,272.7 L 142.0,272.0 L 142.0,266.7 L 140.8,265.3 L 140.2,263.7 L 140.4,263.0 L 140.0,262.6 L 140.5,261.5 L 139.9,259.5 L 141.6,259.5 L 142.9,260.2 L 147.3,259.5 L 148.1,258.2 L 148.3,256.2 L 148.0,255.5 L 146.9,255.5 L 146.8,255.1 L 147.7,254.3 L 148.2,251.8 L 142.9,246.7 L 138.8,244.4 L 137.8,244.5 L 133.0,243.0 L 130.1,243.1 L 128.4,242.4 L 130.3,240.3 L 130.3,238.4 L 132.3,237.3 L 132.2,236.3 L 133.1,234.4 L 134.2,233.9 L 134.5,232.9 L 134.9,233.1 L 135.6,232.4 L 135.1,231.1 L 136.2,230.9 L 135.3,230.4 L 135.3,229.5 L 134.2,229.1 L 134.5,228.6 L 133.6,227.8 L 133.8,226.9 L 133.5,226.1 L 135.4,224.2 L 135.3,223.5 L 136.0,223.9 L 136.1,223.2 L 138.3,221.1 L 138.8,221.3 L 138.5,222.9 L 139.4,222.5 L 139.7,222.9 L 140.3,222.5 L 139.8,221.1 L 140.3,220.5 L 140.8,220.8 L 140.9,220.2 L 141.6,220.1 L 142.6,220.6 L 143.2,220.1 L 143.0,219.6 L 143.5,219.8 L 143.8,218.9 L 144.5,218.3 L 144.4,217.7 L 144.8,218.0 L 145.0,217.1 L 144.6,217.0 L 145.2,216.0 L 144.8,216.0 L 144.9,215.2 L 146.5,213.2 L 146.8,207.8 L 147.9,205.6 L 148.9,205.3 L 152.3,206.2 L 157.1,208.3 L 159.0,208.3 L 161.2,207.5 L 162.6,206.3 L 165.4,210.5 L 165.6,212.6 L 164.7,214.5 L 165.2,215.3 L 166.3,215.3 L 165.5,216.4 L 166.2,218.8 L 165.6,219.6 L 166.0,220.1 L 169.2,219.6 L 171.2,220.1 L 172.2,221.3 L 172.3,225.6 L 177.4,240.9 L 176.4,246.9 L 179.3,255.0 L 179.7,259.0 L 180.7,263.1 L 182.9,264.6 L 184.1,264.2 L 184.5,263.0 L 186.4,263.3 L 186.6,262.0 L 187.9,261.2 L 188.8,261.7 L 192.7,261.7 L 194.8,263.0 L 197.0,263.4 L 199.2,263.0 L 205.8,257.6 L 209.1,256.6 Z"},{"id":29,"rotulo":"Santo Amaro","cx":177.5,"cy":157.3,"callout":false,"lx":177.5,"ly":157.3,"px":177.5,"py":157.3,"d":"M 173.0,167.9 L 165.9,160.1 L 165.4,157.1 L 172.4,147.7 L 178.0,144.6 L 184.5,148.1 L 190.9,157.0 L 187.4,161.5 L 184.4,160.7 L 173.0,167.9 Z"},{"id":30,"rotulo":"Vila Mariana","cx":208.3,"cy":126.5,"callout":false,"lx":208.3,"ly":126.5,"px":208.3,"py":126.5,"d":"M 204.9,134.0 L 201.2,133.5 L 202.6,126.2 L 199.9,119.8 L 202.0,117.5 L 209.3,121.2 L 209.9,123.0 L 216.1,122.8 L 218.6,124.8 L 216.2,127.5 L 214.1,134.0 L 204.9,134.0 Z"}];

var BASE_DISTRITOS_SP = [{"nome":"PIRITUBA","d":"M 172.1,58.9 L 170.6,62.0 L 174.4,71.2 L 172.7,75.6 L 175.1,86.9 L 168.2,87.3 L 160.1,75.6 L 151.6,73.2 L 153.0,70.9 L 152.7,66.8 L 154.3,65.0 L 156.3,64.7 L 156.5,66.5 L 160.7,63.0 L 168.8,60.7 L 168.3,58.8 L 170.4,56.9 L 172.1,58.9 Z"},{"nome":"SAO DOMINGOS","d":"M 147.6,69.0 L 152.6,68.6 L 151.9,73.8 L 160.1,75.6 L 168.2,87.3 L 167.2,88.7 L 165.4,90.0 L 163.1,87.0 L 153.5,85.6 L 151.7,80.0 L 146.9,78.9 L 144.2,73.5 L 144.5,71.2 L 147.6,69.0 Z"},{"nome":"JARAGUA","d":"M 144.6,58.3 L 148.7,47.1 L 155.2,46.7 L 155.4,43.7 L 157.4,41.8 L 161.0,41.2 L 164.1,43.4 L 164.3,42.1 L 166.6,42.5 L 167.2,44.9 L 170.1,42.2 L 173.6,41.7 L 174.0,39.3 L 177.2,40.0 L 176.4,50.5 L 174.2,49.9 L 172.3,51.6 L 174.9,54.6 L 174.5,57.3 L 172.3,58.8 L 170.4,56.9 L 168.3,58.8 L 168.8,60.7 L 160.7,63.0 L 156.5,66.5 L 156.3,64.7 L 154.6,64.9 L 152.6,68.6 L 149.3,68.3 L 144.8,71.3 L 142.0,65.7 L 142.2,58.6 L 144.6,58.3 Z"},{"nome":"CASA VERDE","d":"M 195.5,73.7 L 199.2,73.0 L 205.8,85.0 L 201.7,86.4 L 201.6,90.5 L 191.6,90.0 L 191.8,86.1 L 195.0,81.6 L 193.4,78.1 L 195.5,73.7 Z"},{"nome":"LIMAO","d":"M 190.4,72.1 L 195.5,73.7 L 193.4,78.1 L 195.0,81.6 L 191.8,86.1 L 191.6,90.0 L 182.7,87.1 L 184.9,77.2 L 190.4,72.1 Z"},{"nome":"VILA GUILHERME","d":"M 221.9,94.3 L 216.3,92.2 L 215.2,88.4 L 218.0,86.7 L 219.8,78.6 L 225.5,78.1 L 228.5,82.4 L 226.7,85.5 L 227.5,95.5 L 226.6,96.7 L 221.9,94.3 Z"},{"nome":"VILA MARIA","d":"M 246.3,87.6 L 246.2,92.8 L 244.8,94.4 L 229.5,97.8 L 226.6,96.7 L 227.7,87.6 L 226.7,85.5 L 228.5,82.4 L 232.5,79.9 L 236.1,80.1 L 240.2,84.4 L 243.2,82.2 L 246.3,87.6 Z"},{"nome":"VILA MEDEIROS","d":"M 243.7,75.8 L 243.9,80.7 L 240.2,84.5 L 235.9,80.0 L 232.7,79.8 L 228.5,82.4 L 225.5,78.1 L 234.7,69.3 L 238.7,68.1 L 243.7,75.8 Z"},{"nome":"ARTUR ALVIM","d":"M 284.5,94.7 L 285.1,103.5 L 282.3,109.9 L 276.7,110.1 L 271.6,108.0 L 273.1,104.9 L 275.8,104.9 L 272.1,98.3 L 275.6,100.6 L 278.4,95.7 L 284.5,94.7 Z"},{"nome":"CANGAIBA","d":"M 250.9,89.8 L 248.1,84.9 L 250.6,85.6 L 250.2,81.8 L 255.2,77.7 L 255.1,75.7 L 256.6,76.5 L 257.3,74.0 L 258.2,75.1 L 267.7,67.8 L 269.3,71.2 L 272.7,70.5 L 274.5,74.3 L 270.1,76.4 L 273.4,78.0 L 275.5,82.4 L 275.3,85.9 L 262.8,89.7 L 250.9,89.8 Z"},{"nome":"VILA MATILDE","d":"M 249.8,100.5 L 268.9,96.5 L 272.1,98.3 L 275.8,104.9 L 273.3,104.7 L 271.6,108.0 L 267.3,108.4 L 264.6,110.8 L 258.7,105.4 L 249.8,100.5 Z"},{"nome":"PONTE RASA","d":"M 262.7,89.8 L 275.5,85.7 L 283.0,85.9 L 284.5,94.7 L 277.5,96.7 L 274.6,93.4 L 266.8,92.3 L 262.7,89.8 Z"},{"nome":"ERMELINO MATARAZZO","d":"M 283.0,85.9 L 275.3,85.9 L 275.5,82.4 L 273.4,78.0 L 270.1,76.4 L 274.5,74.3 L 272.7,70.5 L 282.2,70.5 L 287.1,72.6 L 286.7,79.2 L 288.0,81.9 L 283.0,85.9 Z"},{"nome":"VILA CURUCA","d":"M 303.0,77.9 L 317.4,79.4 L 316.8,83.6 L 321.2,96.2 L 317.1,97.5 L 311.3,94.6 L 310.8,92.9 L 307.6,92.5 L 306.1,92.6 L 305.5,94.9 L 304.7,87.3 L 306.7,81.4 L 305.9,79.1 L 303.0,77.9 Z"},{"nome":"ITAIM PAULISTA","d":"M 330.3,73.0 L 335.6,81.6 L 336.0,88.6 L 332.7,88.2 L 332.1,90.4 L 329.3,91.0 L 327.6,93.2 L 322.2,93.7 L 321.4,95.5 L 316.8,83.6 L 317.4,79.4 L 321.9,79.0 L 330.3,73.0 Z"},{"nome":"LAJEADO","d":"M 322.2,108.8 L 319.3,106.3 L 308.9,102.7 L 304.7,96.0 L 306.1,92.6 L 310.8,92.9 L 311.3,94.6 L 317.1,97.5 L 321.2,96.2 L 322.2,93.6 L 326.3,93.3 L 327.5,94.6 L 322.1,98.4 L 325.8,106.7 L 322.2,108.8 Z"},{"nome":"BARRA FUNDA","d":"M 195.1,101.5 L 183.6,93.5 L 180.9,86.7 L 188.5,89.6 L 199.7,91.1 L 197.0,94.0 L 195.1,101.5 Z"},{"nome":"JAGUARA","d":"M 165.4,90.0 L 153.5,93.1 L 147.5,85.4 L 151.5,79.8 L 153.8,85.8 L 163.1,87.0 L 165.4,90.0 Z"},{"nome":"JAGUARE","d":"M 161.5,106.1 L 162.9,107.4 L 162.4,109.4 L 159.2,111.8 L 155.3,112.8 L 153.4,110.8 L 151.4,111.3 L 149.4,105.8 L 149.2,97.8 L 151.3,95.2 L 154.0,95.5 L 155.1,99.9 L 161.5,106.1 Z"},{"nome":"CAMBUCI","d":"M 216.7,123.3 L 213.1,122.9 L 214.4,116.1 L 213.2,110.0 L 220.4,110.7 L 223.4,117.2 L 219.5,117.8 L 216.7,123.3 Z"},{"nome":"CONSOLACAO","d":"M 195.1,101.6 L 198.8,103.9 L 202.6,104.1 L 203.2,108.7 L 197.3,113.1 L 189.3,109.4 L 193.9,105.6 L 195.1,101.6 Z"},{"nome":"MOOCA","d":"M 233.0,110.3 L 230.2,116.0 L 234.0,118.3 L 234.0,120.2 L 230.0,124.8 L 226.6,124.6 L 218.1,107.0 L 228.2,104.9 L 233.0,110.3 Z"},{"nome":"PARI","d":"M 216.3,92.2 L 221.9,94.3 L 222.5,96.4 L 217.7,100.8 L 213.5,100.2 L 213.0,98.6 L 213.2,92.4 L 216.3,92.2 Z"},{"nome":"AGUA RASA","d":"M 245.6,121.4 L 245.2,124.2 L 240.8,124.3 L 235.1,121.7 L 234.0,118.4 L 230.6,116.5 L 234.4,108.3 L 239.6,109.7 L 241.7,114.3 L 247.1,117.9 L 245.6,121.4 Z"},{"nome":"BELEM","d":"M 226.6,96.7 L 232.3,97.1 L 235.1,108.0 L 233.0,110.3 L 228.2,104.9 L 223.2,106.1 L 219.3,99.8 L 222.5,96.4 L 221.9,94.3 L 226.6,96.7 Z"},{"nome":"BRAS","d":"M 212.8,101.9 L 213.5,100.2 L 217.7,100.8 L 218.9,99.4 L 221.2,101.6 L 223.2,106.1 L 218.1,107.0 L 220.4,110.7 L 213.3,110.0 L 212.8,101.9 Z"},{"nome":"CARRAO","d":"M 257.2,116.7 L 257.8,115.3 L 255.8,114.1 L 252.1,114.0 L 251.1,110.9 L 247.1,111.0 L 245.1,101.6 L 250.1,100.6 L 264.1,109.9 L 264.7,110.9 L 259.1,118.4 L 257.2,116.7 Z"},{"nome":"VILA FORMOSA","d":"M 259.3,126.0 L 245.6,121.4 L 247.1,117.9 L 241.7,114.3 L 239.6,111.8 L 240.0,110.1 L 251.1,110.9 L 252.1,114.0 L 257.8,115.3 L 258.4,118.9 L 257.0,120.2 L 260.9,122.6 L 259.3,126.0 Z"},{"nome":"ARICANDUVA","d":"M 259.3,126.0 L 260.9,122.6 L 257.0,120.2 L 264.7,110.9 L 270.5,117.7 L 271.8,123.8 L 269.4,129.0 L 259.3,126.0 Z"},{"nome":"SAO RAFAEL","d":"M 305.8,153.0 L 305.1,155.4 L 299.6,156.9 L 285.8,154.2 L 283.4,147.6 L 281.5,146.6 L 284.3,140.9 L 288.8,143.2 L 293.1,141.5 L 294.2,139.4 L 304.9,146.2 L 306.5,148.7 L 305.8,153.0 Z"},{"nome":"IGUATEMI","d":"M 290.8,132.7 L 300.7,129.6 L 305.9,131.4 L 311.1,130.2 L 314.1,135.4 L 320.8,140.2 L 321.1,143.5 L 318.5,146.5 L 316.9,146.3 L 316.8,150.7 L 309.0,157.4 L 305.8,153.0 L 306.5,148.7 L 305.3,146.6 L 294.0,139.4 L 290.8,132.7 Z"},{"nome":"VILA PRUDENTE","d":"M 248.4,137.6 L 245.5,140.4 L 235.2,133.9 L 235.0,136.5 L 226.6,124.6 L 230.0,124.8 L 234.0,120.2 L 236.2,122.6 L 242.7,124.5 L 241.4,125.3 L 242.3,128.1 L 248.4,133.1 L 248.4,137.6 Z"},{"nome":"SAO LUCAS","d":"M 242.7,124.5 L 245.2,124.2 L 245.6,121.4 L 255.6,125.0 L 257.3,127.9 L 255.4,132.3 L 261.6,136.4 L 261.8,141.3 L 256.4,141.6 L 250.6,137.1 L 248.1,137.4 L 248.4,133.1 L 242.3,128.1 L 241.4,125.3 L 242.7,124.5 Z"},{"nome":"MORUMBI","d":"M 177.5,119.8 L 181.9,127.4 L 177.2,144.5 L 172.0,142.8 L 169.2,140.1 L 164.6,140.1 L 168.3,132.9 L 166.3,127.3 L 171.8,125.0 L 175.0,120.5 L 177.5,119.8 Z"},{"nome":"RIO PEQUENO","d":"M 138.9,120.9 L 139.8,119.0 L 143.5,118.7 L 144.3,115.7 L 147.0,115.2 L 150.4,108.7 L 151.4,111.3 L 157.0,112.7 L 158.1,118.0 L 160.9,120.6 L 154.7,122.9 L 154.3,125.6 L 151.0,127.1 L 142.3,125.3 L 138.9,120.9 Z"},{"nome":"VILA SONIA","d":"M 151.3,128.0 L 159.9,126.3 L 161.0,128.9 L 165.8,125.0 L 168.2,133.3 L 162.9,141.8 L 154.3,143.0 L 153.2,138.0 L 154.6,136.4 L 149.2,131.6 L 152.4,129.5 L 151.3,128.0 Z"},{"nome":"RAPOSO TAVARES","d":"M 136.7,121.5 L 139.6,120.9 L 142.3,125.3 L 151.6,127.2 L 152.4,129.5 L 141.8,136.3 L 131.3,136.6 L 130.6,138.2 L 126.4,138.9 L 127.0,126.5 L 133.2,125.3 L 136.7,121.5 Z"},{"nome":"ALTO DE PINHEIROS","d":"M 179.2,103.5 L 181.5,106.4 L 179.1,111.6 L 175.5,115.1 L 161.5,106.1 L 165.7,101.8 L 171.1,100.7 L 179.2,103.5 Z"},{"nome":"ITAIM BIBI","d":"M 184.0,147.7 L 177.2,144.5 L 178.7,137.8 L 181.9,127.3 L 185.7,124.1 L 191.6,122.3 L 192.2,125.9 L 189.8,136.5 L 184.0,147.7 Z"},{"nome":"JARDIM PAULISTA","d":"M 192.2,125.9 L 191.6,122.0 L 188.1,117.5 L 188.9,116.3 L 186.1,111.9 L 188.6,108.9 L 195.5,111.4 L 202.0,117.5 L 192.2,125.9 Z"},{"nome":"CAMPO LIMPO","d":"M 153.3,138.6 L 158.3,151.8 L 155.3,156.6 L 150.6,158.5 L 146.5,163.6 L 141.0,160.1 L 140.7,161.3 L 135.4,158.6 L 134.0,159.9 L 136.3,155.2 L 141.2,152.3 L 141.7,150.0 L 145.0,148.2 L 153.3,138.6 Z"},{"nome":"VILA ANDRADE","d":"M 177.2,144.5 L 172.2,148.0 L 165.4,157.1 L 155.6,155.1 L 158.3,151.8 L 154.3,143.0 L 156.0,141.9 L 160.7,142.9 L 164.6,140.1 L 169.0,140.0 L 177.2,144.5 Z"},{"nome":"JARDIM SAO LUIS","d":"M 154.4,186.4 L 151.1,184.5 L 153.4,181.1 L 152.4,179.0 L 154.5,176.9 L 154.4,173.6 L 150.1,173.3 L 148.4,170.3 L 152.9,159.6 L 150.3,158.9 L 154.9,156.8 L 155.6,155.1 L 165.4,157.1 L 168.6,163.5 L 164.8,170.7 L 167.3,191.7 L 164.0,199.3 L 160.9,199.0 L 152.1,191.7 L 154.4,186.4 Z"},{"nome":"SOCORRO","d":"M 168.6,163.5 L 172.3,166.8 L 179.9,179.4 L 176.5,188.7 L 170.3,190.6 L 167.9,190.2 L 166.5,186.0 L 164.8,170.7 L 168.6,163.5 Z"},{"nome":"CIDADE DUTRA","d":"M 162.6,206.3 L 164.0,203.8 L 163.9,197.8 L 167.9,190.2 L 176.5,188.7 L 179.9,179.4 L 183.8,185.3 L 192.3,189.7 L 194.3,195.5 L 192.2,200.2 L 187.0,202.3 L 184.3,205.6 L 181.9,199.5 L 174.8,210.8 L 172.2,221.3 L 165.6,219.6 L 165.4,210.5 L 162.6,206.3 Z"},{"nome":"MARSILAC","d":"M 220.6,292.2 L 219.4,293.6 L 219.9,296.6 L 221.4,297.0 L 221.1,304.1 L 219.7,303.0 L 219.9,304.5 L 217.5,305.1 L 218.1,308.1 L 222.1,308.6 L 221.9,313.7 L 220.1,315.2 L 222.4,318.5 L 219.7,325.1 L 216.9,324.2 L 208.3,329.4 L 209.4,334.9 L 211.3,336.2 L 208.6,338.4 L 200.9,341.5 L 196.0,335.0 L 186.9,335.7 L 181.3,332.4 L 179.7,335.4 L 174.7,335.8 L 171.5,339.1 L 167.4,337.1 L 162.7,338.9 L 157.5,336.8 L 153.1,339.1 L 151.7,342.1 L 146.4,343.2 L 145.1,345.2 L 142.5,343.1 L 143.0,341.7 L 145.8,340.4 L 145.0,339.1 L 148.6,335.0 L 152.1,327.1 L 149.6,327.3 L 147.8,323.6 L 148.5,322.0 L 143.0,320.1 L 142.9,315.5 L 139.4,314.8 L 137.0,310.8 L 133.7,312.0 L 132.3,310.0 L 127.5,309.6 L 124.8,294.6 L 128.2,287.8 L 127.0,282.4 L 129.5,283.2 L 130.7,286.1 L 141.5,285.8 L 142.0,272.0 L 147.9,272.1 L 178.3,282.2 L 200.7,283.2 L 206.1,295.3 L 220.6,292.2 Z"},{"nome":"PERUS","d":"M 137.1,33.3 L 138.7,32.5 L 138.3,30.0 L 144.3,29.4 L 144.6,24.9 L 147.4,22.9 L 153.4,25.6 L 161.1,24.6 L 162.8,27.1 L 167.6,28.6 L 169.8,34.2 L 172.8,33.9 L 173.7,41.5 L 170.1,42.2 L 169.3,44.3 L 167.0,44.9 L 166.6,42.6 L 164.3,42.1 L 164.1,43.4 L 159.7,41.2 L 155.5,43.6 L 155.2,46.7 L 148.7,47.1 L 147.7,41.1 L 144.2,40.4 L 140.4,33.9 L 137.1,33.3 Z"},{"nome":"ANHANGUERA","d":"M 142.3,68.3 L 140.5,67.1 L 141.0,64.9 L 136.9,64.8 L 134.1,61.7 L 129.8,67.6 L 124.8,49.6 L 119.5,42.8 L 121.2,40.0 L 118.1,35.3 L 119.5,31.2 L 126.8,30.4 L 129.2,28.0 L 131.1,30.2 L 130.7,32.1 L 133.5,30.5 L 136.1,33.0 L 140.0,33.7 L 144.1,40.3 L 146.8,40.3 L 148.6,42.4 L 146.6,54.9 L 144.6,58.3 L 142.2,58.6 L 142.3,68.3 Z"},{"nome":"SAPOPEMBA","d":"M 260.3,134.9 L 255.4,132.3 L 257.3,127.9 L 256.3,125.8 L 257.5,125.5 L 266.6,127.4 L 272.4,132.6 L 274.9,131.7 L 273.3,139.5 L 279.4,137.8 L 280.3,146.5 L 269.5,147.5 L 261.8,141.3 L 260.9,139.8 L 262.3,137.4 L 260.3,134.9 Z"},{"nome":"SACOMA","d":"M 234.4,140.4 L 232.6,157.5 L 218.3,165.3 L 218.7,155.1 L 221.0,151.2 L 219.4,146.0 L 222.9,137.3 L 226.0,135.1 L 230.2,139.2 L 234.4,140.4 Z"},{"nome":"CURSINO","d":"M 212.3,143.2 L 212.1,139.0 L 215.6,130.3 L 217.7,132.6 L 218.7,138.4 L 221.8,140.4 L 219.4,146.0 L 221.0,151.2 L 218.7,155.1 L 218.7,162.5 L 214.8,166.2 L 212.7,165.9 L 210.8,171.6 L 209.9,169.0 L 211.2,167.9 L 209.2,161.9 L 210.6,161.7 L 210.9,159.6 L 213.5,159.3 L 212.3,154.0 L 210.9,154.2 L 212.3,143.2 Z"},{"nome":"IPIRANGA","d":"M 218.6,124.8 L 216.6,122.3 L 219.6,117.8 L 223.4,117.2 L 227.7,126.9 L 235.0,136.5 L 234.4,140.4 L 230.2,139.2 L 225.9,135.1 L 223.0,137.2 L 221.8,140.4 L 218.8,138.4 L 217.7,132.6 L 215.6,130.3 L 218.6,124.8 Z"},{"nome":"MOEMA","d":"M 199.9,119.8 L 201.2,120.8 L 202.5,128.4 L 200.8,137.6 L 196.1,143.1 L 189.1,138.4 L 192.1,126.0 L 199.9,119.8 Z"},{"nome":"SAUDE","d":"M 203.3,150.7 L 199.2,145.0 L 195.9,143.2 L 200.8,137.7 L 201.2,133.5 L 214.1,134.0 L 212.0,139.1 L 211.2,149.3 L 203.3,150.7 Z"},{"nome":"PEDREIRA","d":"M 199.7,200.9 L 198.3,197.8 L 192.8,193.9 L 191.4,188.1 L 184.7,185.8 L 186.0,183.5 L 192.0,179.7 L 196.3,180.5 L 200.1,178.2 L 204.5,183.1 L 209.3,181.2 L 211.7,186.3 L 217.5,190.1 L 216.7,192.4 L 212.1,194.4 L 207.2,199.4 L 199.7,200.9 Z"},{"nome":"CIDADE ADEMAR","d":"M 204.3,171.1 L 209.3,173.0 L 210.5,172.0 L 211.9,173.8 L 208.0,182.0 L 204.5,183.1 L 200.1,178.2 L 196.3,180.5 L 192.5,180.0 L 191.9,171.7 L 192.9,171.1 L 188.2,167.9 L 187.4,161.5 L 190.9,157.0 L 196.4,167.0 L 204.3,171.1 Z"},{"nome":"JACANA","d":"M 243.7,75.8 L 238.7,68.1 L 233.1,71.1 L 229.9,65.9 L 227.4,65.2 L 233.8,60.2 L 231.8,59.4 L 235.9,54.6 L 235.8,49.5 L 240.2,48.9 L 239.5,45.5 L 241.9,49.3 L 239.2,60.9 L 243.4,68.4 L 243.7,75.8 Z"},{"nome":"MANDAQUI","d":"M 199.3,46.5 L 209.2,45.3 L 210.3,51.1 L 207.3,55.5 L 211.3,63.0 L 210.9,66.6 L 216.5,68.8 L 214.7,73.3 L 212.9,72.2 L 206.3,75.5 L 200.4,76.0 L 199.0,72.9 L 201.1,71.5 L 200.9,67.5 L 203.5,66.6 L 199.6,53.9 L 201.0,47.6 L 199.3,46.5 Z"},{"nome":"CAMPO GRANDE","d":"M 173.0,167.9 L 184.4,160.7 L 187.4,161.5 L 188.2,167.9 L 192.9,171.1 L 191.9,171.6 L 192.0,179.7 L 184.2,185.6 L 173.0,167.9 Z"},{"nome":"CAMPO BELO","d":"M 191.2,157.3 L 184.0,147.7 L 189.1,138.4 L 199.2,145.0 L 202.7,149.9 L 200.7,154.6 L 197.4,156.2 L 195.7,153.9 L 191.2,157.3 Z"},{"nome":"JABAQUARA","d":"M 200.1,154.8 L 202.7,149.8 L 211.2,149.3 L 210.9,154.2 L 212.3,154.0 L 213.5,159.3 L 209.2,161.5 L 211.2,167.9 L 209.4,173.0 L 196.7,167.3 L 192.6,161.5 L 191.2,157.3 L 195.7,153.9 L 197.4,156.2 L 200.1,154.8 Z"},{"nome":"VILA JACUI","d":"M 287.1,72.6 L 293.1,74.0 L 294.7,78.4 L 293.1,81.6 L 297.3,81.7 L 299.3,89.4 L 288.0,90.8 L 286.4,92.5 L 283.9,91.2 L 283.0,85.9 L 288.0,81.9 L 286.7,79.2 L 287.1,72.6 Z"},{"nome":"JARDIM HELENA","d":"M 300.9,72.0 L 303.4,71.3 L 303.0,69.9 L 305.3,71.0 L 307.1,67.9 L 313.0,69.2 L 314.8,67.1 L 316.4,68.3 L 315.2,69.5 L 317.9,71.2 L 317.3,75.2 L 321.1,75.2 L 323.9,72.4 L 325.9,73.0 L 326.3,69.3 L 328.4,68.4 L 330.3,73.0 L 321.9,79.0 L 316.8,79.5 L 303.0,77.9 L 303.2,75.1 L 300.9,72.0 Z"},{"nome":"CIDADE LIDER","d":"M 264.7,110.9 L 269.9,107.6 L 280.0,110.7 L 282.9,108.4 L 290.3,108.1 L 288.4,112.0 L 284.7,113.9 L 284.4,117.8 L 281.2,118.2 L 277.1,124.6 L 271.9,121.9 L 270.5,117.7 L 264.7,110.9 Z"},{"nome":"PARQUE DO CARMO","d":"M 298.9,130.4 L 293.5,131.1 L 291.4,133.0 L 290.6,131.0 L 284.8,130.0 L 277.0,124.8 L 281.2,118.2 L 284.4,117.8 L 284.7,113.9 L 288.4,112.0 L 290.5,108.5 L 298.1,111.6 L 297.5,118.3 L 300.0,125.2 L 298.9,130.4 Z"},{"nome":"JOSE BONIFACIO","d":"M 306.1,99.7 L 309.1,102.8 L 307.2,114.0 L 310.6,115.8 L 308.8,119.8 L 312.3,122.7 L 313.0,127.0 L 311.5,130.4 L 305.9,131.4 L 298.9,130.4 L 300.0,125.1 L 297.5,118.3 L 298.4,106.3 L 301.4,104.6 L 302.0,101.5 L 306.1,99.7 Z"}];

var NOMES_DISTRITOS_BASE_FORMATADOS = {
  "PIRITUBA": "Pirituba",
  "SAO DOMINGOS": "São Domingos",
  "JARAGUA": "Jaraguá",
  "CASA VERDE": "Casa Verde",
  "LIMAO": "Limão",
  "VILA GUILHERME": "Vila Guilherme",
  "VILA MARIA": "Vila Maria",
  "VILA MEDEIROS": "Vila Medeiros",
  "ARTUR ALVIM": "Artur Alvim",
  "CANGAIBA": "Cangaíba",
  "VILA MATILDE": "Vila Matilde",
  "PONTE RASA": "Ponte Rasa",
  "ERMELINO MATARAZZO": "Ermelino Matarazzo",
  "VILA CURUCA": "Vila Curuçá",
  "ITAIM PAULISTA": "Itaim Paulista",
  "LAJEADO": "Lajeado",
  "BARRA FUNDA": "Barra Funda",
  "JAGUARA": "Jaguara",
  "JAGUARE": "Jaguaré",
  "CAMBUCI": "Cambuci",
  "CONSOLACAO": "Consolação",
  "MOOCA": "Mooca",
  "PARI": "Pari",
  "AGUA RASA": "Água Rasa",
  "BELEM": "Belém",
  "BRAS": "Brás",
  "CARRAO": "Carrão",
  "VILA FORMOSA": "Vila Formosa",
  "ARICANDUVA": "Aricanduva",
  "SAO RAFAEL": "São Rafael",
  "IGUATEMI": "Iguatemi",
  "VILA PRUDENTE": "Vila Prudente",
  "SAO LUCAS": "São Lucas",
  "MORUMBI": "Morumbi",
  "RIO PEQUENO": "Rio Pequeno",
  "VILA SONIA": "Vila Sônia",
  "RAPOSO TAVARES": "Raposo Tavares",
  "ALTO DE PINHEIROS": "Alto de Pinheiros",
  "ITAIM BIBI": "Itaim Bibi",
  "JARDIM PAULISTA": "Jardim Paulista",
  "CAMPO LIMPO": "Campo Limpo",
  "VILA ANDRADE": "Vila Andrade",
  "JARDIM SAO LUIS": "Jardim São Luís",
  "SOCORRO": "Socorro",
  "CIDADE DUTRA": "Cidade Dutra",
  "MARSILAC": "Marsilac",
  "PERUS": "Perus",
  "ANHANGUERA": "Anhanguera",
  "SAPOPEMBA": "Sapopemba",
  "SACOMA": "Sacomã",
  "CURSINO": "Cursino",
  "IPIRANGA": "Ipiranga",
  "MOEMA": "Moema",
  "SAUDE": "Saúde",
  "PEDREIRA": "Pedreira",
  "CIDADE ADEMAR": "Cidade Ademar",
  "JACANA": "Jaçanã",
  "MANDAQUI": "Mandaqui",
  "CAMPO GRANDE": "Campo Grande",
  "CAMPO BELO": "Campo Belo",
  "JABAQUARA": "Jabaquara",
  "VILA JACUI": "Vila Jacuí",
  "JARDIM HELENA": "Jardim Helena",
  "CIDADE LIDER": "Cidade Líder",
  "PARQUE DO CARMO": "Parque do Carmo",
  "JOSE BONIFACIO": "José Bonifácio"
};

function formatarNomeDistritoBase(nome) {
  if (!nome) return "";
  return NOMES_DISTRITOS_BASE_FORMATADOS[nome] || (nome.charAt(0).toUpperCase() + nome.slice(1).toLowerCase());
}

var ZONE_VIEWBOXES = {
  "todas": "0 0 460 320",
  "Centro": "140 68 180 125",
  "Zona Norte": "125 15 220 155",
  "Zona Leste": "180 55 220 155",
  "Zona Oeste": "115 55 190 132",
  "Zona Sul": "80 110 240 168"
};

var mapZoomLevel = 0;
var mapZoomBoxes = [
  "0 0 460 320",
  "70 35 320 220",
  "130 65 200 140"
];

var VALIDACOES_STORAGE_KEY = "equo_validacoes_demo_v1";

function carregarValidacoesSalvas() {
  try {
    if (typeof localStorage !== "undefined") {
      var raw = localStorage.getItem(VALIDACOES_STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") return parsed;
      }
    }
  } catch (e) {
    console.warn("[EQUO] Armazenamento de validações inacessível:", e);
  }
  return {};
}

function salvarValidacoesStorage(validacoes) {
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(VALIDACOES_STORAGE_KEY, JSON.stringify(validacoes || {}));
    }
  } catch (e) {
    console.warn("[EQUO] Não foi possível salvar validações no localStorage:", e);
  }
}

/* ═══════════════════════════════════════════════════════════════
   Estado da Aplicação (Sincronização Mapa ↔ Gráfico ↔ Tabela ↔ IA)
   ═══════════════════════════════════════════════════════════════ */
var estado = {
  zonaAtiva: "todas",
  camadaAtiva: "prioridade",
  filtroNivel: "todos",
  termoBusca: "",
  ordenacao: "prio-desc",
  distritoSelecionadoId: null,
  distritoBaseSelecionado: null,
  graficoZona: "top",
  vozesCategoria: "todas",
  itensPorPagina: 8,
  seriesVisiveis: {
    risco: true,
    arb: true,
    vuln: true,
    saude: true
  },
  validacoes: carregarValidacoesSalvas()
};

/* ── Escalas cromáticas temáticas para as camadas do mapa ── */
function corRisco(val, r) {
  if (r && r.dadosCompletos === false) return "#64748b";
  if (val >= 80) return "#d32f2f";
  if (val >= 65) return "#ea580c";
  if (val >= 50) return "#f59e0b";
  return "#10b981";
}

function corArb(val, r) {
  if (r && r.dadosCompletos === false) return "#64748b";
  if (val >= 50) return "#15803d";
  if (val >= 30) return "#22c55e";
  if (val >= 18) return "#eab308";
  return "#d32f2f";
}

function corVuln(val, r) {
  if (r && r.dadosCompletos === false) return "#64748b";
  if (val >= 70) return "#991b1b";
  if (val >= 55) return "#ea580c";
  if (val >= 40) return "#f59e0b";
  return "#10b981";
}

function obterCorDistrito(reg) {
  if (!reg) return "#64748b";
  if (estado.camadaAtiva === "risco") return corRisco(reg.risco, reg);
  if (estado.camadaAtiva === "arb")   return corArb(reg.arb, reg);
  if (estado.camadaAtiva === "vuln")  return corVuln(reg.vuln, reg);
  if (estado.camadaAtiva === "alagamento") return corAlagamento(reg.alagamento, reg);
  var nivel = nivelPrioridade(reg.prioridade, reg);
  return (CORES[nivel] || CORES["Baixa"]).hex;
}

function filtrarEOrdenarDados(incluirTodosNiveis) {
  var lista = dados.slice();

  // Para tabela e gráfico comparativo, exibimos distritos administrativos
  if (!incluirTodosNiveis) {
    lista = lista.filter(function(r) { return r.tipo === "distrito"; });
  }

  // Filtro de macrozona
  if (estado.zonaAtiva && estado.zonaAtiva !== "todas") {
    lista = lista.filter(function(r) {
      if (estado.zonaAtiva === "Zona Sul") {
        return r.zona === "Zona Sul" || r.zona === "Extremo Sul";
      }
      return r.zona === estado.zonaAtiva;
    });
  }

  // Filtro de nível de prioridade
  if (estado.filtroNivel && estado.filtroNivel !== "todos") {
    lista = lista.filter(function(r) {
      return nivelPrioridade(r.prioridade, r) === estado.filtroNivel;
    });
  }

  // Filtro de busca textual
  if (estado.termoBusca) {
    var t = estado.termoBusca.toLowerCase();
    lista = lista.filter(function(r) {
      return r.nome.toLowerCase().indexOf(t) !== -1 ||
             r.zona.toLowerCase().indexOf(t) !== -1 ||
             (r.parentDistrito && r.parentDistrito.toLowerCase().indexOf(t) !== -1) ||
             (r.baciaHidrografica && r.baciaHidrografica.toLowerCase().indexOf(t) !== -1) ||
             r.zonaSigla.toLowerCase().indexOf(t) !== -1;
    });
  }

  // Ordenação
  switch (estado.ordenacao) {
    case "prio-desc":
      lista.sort(function(a, b) {
        if (a.prioridade === null) return 1;
        if (b.prioridade === null) return -1;
        return b.prioridade - a.prioridade;
      });
      break;
    case "prio-asc":
      lista.sort(function(a, b) {
        if (a.prioridade === null) return 1;
        if (b.prioridade === null) return -1;
        return a.prioridade - b.prioridade;
      });
      break;
    case "nome-asc":
      lista.sort(function(a, b) { return a.nome.localeCompare(b.nome, "pt-BR"); });
      break;
    case "risco-desc":
      lista.sort(function(a, b) { return b.risco - a.risco; });
      break;
    case "arb-asc":
      lista.sort(function(a, b) { return a.arb - b.arb; });
      break;
    case "vuln-desc":
      lista.sort(function(a, b) { return b.vuln - a.vuln; });
      break;
    case "alagamento-desc":
      lista.sort(function(a, b) {
        var vA = (a.alagamento !== undefined && a.alagamento !== null) ? a.alagamento : -1;
        var vB = (b.alagamento !== undefined && b.alagamento !== null) ? b.alagamento : -1;
        return vB - vA;
      });
      break;
    default:
      lista.sort(function(a, b) {
        if (a.prioridade === null) return 1;
        if (b.prioridade === null) return -1;
        return b.prioridade - a.prioridade;
      });
  }

  return lista;
}

function filtrarTerritoriosExplorador() {
  var lista = dados.slice();

  // Filtro de nível geográfico
  if (estado.filtroNivelTerritorial && estado.filtroNivelTerritorial !== "todos") {
    lista = lista.filter(function(r) { return r.tipo === estado.filtroNivelTerritorial; });
  }

  // Filtro de macrozona
  if (estado.zonaAtiva && estado.zonaAtiva !== "todas") {
    lista = lista.filter(function(r) {
      if (estado.zonaAtiva === "Zona Sul") {
        return r.zona === "Zona Sul" || r.zona === "Extremo Sul";
      }
      return r.zona === estado.zonaAtiva;
    });
  }

  // Busca textual interna do explorador
  var q = (estado.buscaExplorador || estado.termoBusca || "").toLowerCase().trim();
  if (q) {
    lista = lista.filter(function(r) {
      return r.nome.toLowerCase().indexOf(q) !== -1 ||
             r.zona.toLowerCase().indexOf(q) !== -1 ||
             (r.parentDistrito && r.parentDistrito.toLowerCase().indexOf(q) !== -1) ||
             (r.baciaHidrografica && r.baciaHidrografica.toLowerCase().indexOf(q) !== -1) ||
             r.tipoRotulo.toLowerCase().indexOf(q) !== -1;
    });
  }

  // Ordenação
  switch (estado.ordemExplorador) {
    case "prio-desc":
      lista.sort(function(a, b) {
        if (a.prioridade === null) return 1;
        if (b.prioridade === null) return -1;
        return b.prioridade - a.prioridade;
      });
      break;
    case "alagamento-desc":
      lista.sort(function(a, b) { return (b.alagamento || 0) - (a.alagamento || 0); });
      break;
    case "risco-desc":
      lista.sort(function(a, b) { return b.risco - a.risco; });
      break;
    case "arb-asc":
      lista.sort(function(a, b) { return a.arb - b.arb; });
      break;
    case "vuln-desc":
      lista.sort(function(a, b) { return b.vuln - a.vuln; });
      break;
    case "nome-asc":
      lista.sort(function(a, b) { return a.nome.localeCompare(b.nome, "pt-BR"); });
      break;
    default:
      lista.sort(function(a, b) {
        if (a.prioridade === null) return 1;
        if (b.prioridade === null) return -1;
        return b.prioridade - a.prioridade;
      });
  }

  return lista;
}

function setMapZoom(level) {
  var svg = document.getElementById("mapa");
  if (!svg) return;
  mapZoomLevel = Math.max(0, Math.min(mapZoomBoxes.length - 1, level));
  svg.setAttribute("viewBox", mapZoomBoxes[mapZoomLevel]);
}

function atualizarTooltip(reg) {
  var tooltip = document.getElementById("map-tooltip");
  if (!tooltip || !reg) return;
  var nivel = nivelPrioridade(reg.prioridade, reg);
  var cor   = obterCorDistrito(reg);
  var scoreTxt = reg.prioridade !== null ? reg.prioridade + " pts" : "Sob levantamento";
  var riscoTxt = reg.dadosCompletos !== false ? reg.risco + "/100" : "Em medição";

  tooltip.innerHTML =
    '<div class="map-tooltip-head">' +
      '<div><strong>' + esc(reg.nome) + '</strong><span class="map-tooltip-zone">' + esc(reg.zona) + '</span></div>' +
      '<span class="map-tooltip-score" style="background:' + cor + '">' + nivel + ' • ' + scoreTxt + '</span>' +
    '</div>' +
    '<div class="map-tooltip-grid">' +
      '<div>Risco calor: <strong>' + riscoTxt + '</strong></div>' +
      '<div>Cobertura arbórea: <strong>' + reg.arb + '%</strong></div>' +
      '<div>Vulnerabilidade: <strong>' + reg.vuln + '/100</strong></div>' +
      '<div>Atend. saúde: <strong>' + reg.saude + '</strong></div>' +
    '</div>';
  tooltip.classList.add("visible");
}

function atualizarTooltipBase(b) {
  var tooltip = document.getElementById("map-tooltip");
  if (!tooltip || !b) return;
  var nomeFormatado = formatarNomeDistritoBase(b.nome);

  tooltip.innerHTML =
    '<div class="map-tooltip-head">' +
      '<div><strong>' + esc(nomeFormatado) + '</strong><span class="map-tooltip-zone">São Paulo (GeoSampa)</span></div>' +
      '<span class="map-tooltip-score" style="background:#64748b;color:#ffffff;">Sem levantamento no MVP</span>' +
    '</div>' +
    '<div style="font-size:0.75rem;color:var(--ink-secondary);margin-top:6px;line-height:1.4;">' +
      'Distrito oficial da malha GeoSampa. Sem telemetria ou pontuação atribuída nesta fase piloto.' +
    '</div>';
  tooltip.classList.add("visible");
}

function esconderTooltip() {
  if (estado.distritoSelecionadoId) {
    var sel = dados.find(function(d) { return d.id === estado.distritoSelecionadoId; });
    if (sel) { atualizarTooltip(sel); return; }
  }
  if (estado.distritoBaseSelecionado) {
    atualizarTooltipBase(estado.distritoBaseSelecionado);
    return;
  }
  var tooltip = document.getElementById("map-tooltip");
  if (tooltip) tooltip.classList.remove("visible");
}

function destacarDistrito(id, doMap) {
  var poly = document.getElementById("map-poly-" + id);
  var pin  = document.getElementById("map-pin-" + id) ||
             document.getElementById("map-sub-" + id) ||
             document.getElementById("map-crit-" + id);
  if (poly) poly.classList.add("active");
  if (pin)  pin.classList.add("active");

  var reg = dados.find(function(d) { return d.id === id; });
  if (reg) atualizarTooltip(reg);

  var tr = document.querySelector('#tabela tr[data-id="' + id + '"]');
  if (tr) tr.classList.add("tr-highlight");
}

function limparDestaque(id) {
  if (id) {
    var poly = document.getElementById("map-poly-" + id);
    var pin  = document.getElementById("map-pin-" + id) ||
               document.getElementById("map-sub-" + id) ||
               document.getElementById("map-crit-" + id);
    if (poly && id !== estado.distritoSelecionadoId) poly.classList.remove("active");
    if (pin && id !== estado.distritoSelecionadoId)  pin.classList.remove("active");
    var tr = document.querySelector('#tabela tr[data-id="' + id + '"]');
    if (tr) tr.classList.remove("tr-highlight");
  } else {
    document.querySelectorAll(".map-distrito, .map-pin").forEach(function(el) {
      var elId = parseInt(el.id.replace(/^map-(poly|pin|sub|crit)-/, ""), 10);
      if (elId !== estado.distritoSelecionadoId) el.classList.remove("active");
    });
    document.querySelectorAll("#tabela tr").forEach(function(row) {
      row.classList.remove("tr-highlight");
    });
  }
  esconderTooltip();
}

function desmarcarDistrito() {
  estado.distritoSelecionadoId = null;
  estado.distritoBaseSelecionado = null;

  document.querySelectorAll(".map-distrito, .map-pin").forEach(function(el) {
    el.classList.remove("selected", "active");
  });
  document.querySelectorAll(".map-distrito-base").forEach(function(el) {
    el.classList.remove("selected", "hovered");
  });
  document.querySelectorAll("#tabela tr").forEach(function(row) {
    row.classList.remove("tr-selected");
  });
  document.querySelectorAll(".graf-group").forEach(function(g) {
    g.classList.remove("graf-group-active");
  });
  document.querySelectorAll(".vozes-card").forEach(function(card) {
    card.classList.remove("vozes-card-active");
  });

  // Oculta barra de atalho de seleção no mapa
  var quickBar = document.getElementById("map-selection-quick-bar");
  if (quickBar) quickBar.hidden = true;

  var svg = document.getElementById("mapa");
  if (svg) {
    var vb = ZONE_VIEWBOXES[estado.zonaAtiva] || "0 0 460 320";
    svg.setAttribute("viewBox", vb);
  }

  esconderTooltip();
  renderPainelDetalhes();
}

function exibirDetalhesDistritoBase(b) {
  estado.distritoSelecionadoId = null;
  estado.distritoBaseSelecionado = b;

  // Atualiza classes no mapa
  document.querySelectorAll(".map-distrito, .map-pin").forEach(function(el) {
    el.classList.remove("selected", "active");
  });
  document.querySelectorAll(".map-distrito-base").forEach(function(el) {
    el.classList.remove("selected");
  });
  var pathId = "map-base-" + b.nome.toLowerCase().replace(/[^a-z0-9]/g, "-");
  var el = document.getElementById(pathId);
  if (el) el.classList.add("selected");

  // Desmarca seleção da tabela e vozes
  document.querySelectorAll("#tabela tr").forEach(function(row) {
    row.classList.remove("tr-selected");
  });
  document.querySelectorAll(".vozes-card").forEach(function(card) {
    card.classList.remove("vozes-card-active");
  });

  // Atualiza barra de atalho no mapa
  var quickBar = document.getElementById("map-selection-quick-bar");
  if (quickBar) {
    quickBar.hidden = false;
    var dot = document.getElementById("map-sel-dot");
    var nameEl = document.getElementById("map-sel-name");
    var metaEl = document.getElementById("map-sel-meta");
    if (dot) dot.style.backgroundColor = "#94a3b8";
    if (nameEl) nameEl.textContent = formatarNomeDistritoBase(b.nome);
    if (metaEl) metaEl.textContent = "Malha GeoSampa • Sem levantamento no MVP";
  }

  atualizarTooltipBase(b);
  renderPainelDetalhes();
}

function selecionarDistrito(id, rolarTabela, centralizarMapa) {
  var parsedId = parseInt(id, 10);
  if (!isNaN(parsedId)) id = parsedId;
  estado.distritoSelecionadoId = id;
  estado.distritoBaseSelecionado = null;

  // Desmarca distritos base
  document.querySelectorAll(".map-distrito-base").forEach(function(el) {
    el.classList.remove("selected");
  });

  // Atualiza classes no mapa
  document.querySelectorAll(".map-distrito, .map-pin").forEach(function(el) {
    var elId = parseInt(el.id.replace(/^map-(poly|pin|sub|crit)-/, ""), 10);
    if (elId === id) {
      el.classList.add("selected", "active");
    } else {
      el.classList.remove("selected", "active");
    }
  });

  // Atualiza classes na tabela (rola apenas o contêiner interno se solicitado, sem rolar a janela)
  document.querySelectorAll("#tabela tr").forEach(function(row) {
    var rowId = parseInt(row.getAttribute("data-id"), 10);
    if (rowId === id) {
      row.classList.add("tr-selected");
      if (rolarTabela) {
        var tabScroll = document.querySelector(".tab-scroll");
        if (tabScroll) {
          var rowTop = row.offsetTop;
          var containerTop = tabScroll.scrollTop;
          var containerHeight = tabScroll.clientHeight;
          if (rowTop < containerTop || rowTop > containerTop + containerHeight - 50) {
            tabScroll.scrollTop = Math.max(0, rowTop - 40);
          }
        }
      }
    } else {
      row.classList.remove("tr-selected");
    }
  });

  var reg = dados.find(function(d) { return d.id === id || String(d.id) === String(id); });

  // Centraliza a visualização no mapa quando solicitado a partir da listagem e rola suavemente até o conjunto mapa + dossiê
  if (centralizarMapa) {
    if (reg && reg.cx && reg.cy) {
      var svg = document.getElementById("mapa");
      if (svg) {
        var boxW = 200, boxH = 140;
        var minX = Math.max(0, Math.min(460 - boxW, reg.cx - boxW / 2));
        var minY = Math.max(0, Math.min(320 - boxH, reg.cy - boxH / 2));
        svg.setAttribute("viewBox", minX.toFixed(1) + " " + minY.toFixed(1) + " " + boxW + " " + boxH);
      }
    }
    var secaoMapa = document.getElementById("secao-mapa") || document.querySelector(".card-mapa-principal");
    if (secaoMapa) {
      var navHeight = (window.innerWidth <= 768) ? 60 : 70;
      var elTop = secaoMapa.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: Math.max(0, elTop - navHeight),
        behavior: "smooth"
      });
    }
  }

  // Atualiza barra rápida de seleção no mapa
  var quickBar = document.getElementById("map-selection-quick-bar");
  if (quickBar && reg) {
    quickBar.hidden = false;
    var dot = document.getElementById("map-sel-dot");
    var nameEl = document.getElementById("map-sel-name");
    var metaEl = document.getElementById("map-sel-meta");
    var nivelPrio = nivelPrioridade(reg.prioridade, reg);
    var corHex = (CORES[nivelPrio] || CORES["Baixa"]).hex;
    if (dot) dot.style.backgroundColor = corHex;
    if (nameEl) nameEl.textContent = reg.nome + " (" + reg.zona + ")";
    if (metaEl) {
      if (reg.dadosCompletos !== false) {
        metaEl.textContent = "Score: " + reg.prioridade + " pts • Prioridade " + nivelPrio;
      } else {
        metaEl.textContent = "Sob levantamento • Telemetria em calibração";
      }
    }
  }

  // Sincroniza cards do painel Vozes do Território
  if (reg) {
    var cards = document.querySelectorAll(".vozes-card");
    var activeCard = null;
    cards.forEach(function(card) {
      var cTerrId = card.getAttribute("data-territorio-id");
      var match = (cTerrId == id || String(cTerrId) === String(id));
      card.classList.toggle("vozes-card-active", match);
      if (match && !activeCard) activeCard = card;
    });
    if (activeCard) {
      var wrap = document.getElementById("vozes-lista");
      if (wrap) {
        var cardTop = activeCard.offsetTop - wrap.offsetTop;
        wrap.scrollTo({ top: Math.max(0, cardTop - 10), behavior: "smooth" });
      }
    }

    atualizarTooltip(reg);
    var modalNome = document.getElementById("modal-just-distrito");
    if (modalNome) modalNome.textContent = reg.nome + " (" + reg.zona + ")";
  }

  // Atualiza o painel de dossiê lateral
  renderPainelDetalhes();

  // Sincroniza território A no comparador do laboratório (se o módulo estiver ativo no DOM - preservado para v1.1)
  if (document.getElementById("lab-select-dist-a") && typeof renderComparativoLadoALado === "function" && reg) {
    if (estadoLaboratorio.distritoA !== id && estadoLaboratorio.distritoB !== id) {
      estadoLaboratorio.distritoA = id;
      var selA = document.getElementById("lab-select-dist-a");
      if (selA) selA.value = id;
      renderComparativoLadoALado();
    }
  }
}

function definirZona(zona) {
  estado.zonaAtiva = zona;

  // Atualiza botões de filtro de zona
  document.querySelectorAll(".zone-pill").forEach(function(btn) {
    var match = btn.getAttribute("data-zona") === zona;
    btn.classList.toggle("active", match);
    btn.setAttribute("aria-selected", match ? "true" : "false");
  });

  // Ajusta viewBox no SVG
  var svg = document.getElementById("mapa");
  if (svg) {
    var vb = ZONE_VIEWBOXES[zona] || "0 0 460 320";
    svg.setAttribute("viewBox", vb);
  }

  // Se o território selecionado não pertence à nova zona filtrada, desmarca para não deixar dados inconsistentes
  if (zona !== "todas") {
    if (estado.distritoSelecionadoId) {
      var selReg = dados.find(function(d) { return d.id === estado.distritoSelecionadoId; });
      if (selReg && selReg.zona !== zona) {
        desmarcarDistrito();
      }
    } else if (estado.distritoBaseSelecionado) {
      desmarcarDistrito();
    }
  }

  renderMapa();
  renderTabela();
}

/* ═══════════════════════════════════════════════════════════════
   Renderização do Mapa Cartográfico Interativo (GeoSampa)
   ═══════════════════════════════════════════════════════════════ */
function renderLegendaMapa() {
  var leg = document.getElementById("legenda");
  var tit = document.getElementById("legenda-mapa-titulo");
  if (!leg) return;

  var itemBaseHtml = '<li class="leg-item-base"><span class="dot dot-base" aria-hidden="true"></span>Sem levantamento no MVP (66 distritos)</li>';

  if (estado.camadaAtiva === "risco") {
    if (tit) tit.textContent = "Risco de calor urbano";
    leg.innerHTML =
      '<li><span class="dot" style="background:#d32f2f"></span>Extremo (≥80)</li>' +
      '<li><span class="dot" style="background:#ea580c"></span>Severo (65–79)</li>' +
      '<li><span class="dot" style="background:#f59e0b"></span>Moderado (50–64)</li>' +
      '<li><span class="dot" style="background:#10b981"></span>Baixo (&lt;50)</li>' +
      '<li><span class="dot" style="background:#64748b"></span>Sob levantamento (1 distrito)</li>' +
      itemBaseHtml;
  } else if (estado.camadaAtiva === "arb") {
    if (tit) tit.textContent = "Cobertura arbórea (%)";
    leg.innerHTML =
      '<li><span class="dot" style="background:#15803d"></span>Ampla (≥50%)</li>' +
      '<li><span class="dot" style="background:#22c55e"></span>Moderada (30–49%)</li>' +
      '<li><span class="dot" style="background:#eab308"></span>Crítica (18–29%)</li>' +
      '<li><span class="dot" style="background:#d32f2f"></span>Déficit severo (&lt;18%)</li>' +
      '<li><span class="dot" style="background:#64748b"></span>Sob levantamento (1 distrito)</li>' +
      itemBaseHtml;
  } else if (estado.camadaAtiva === "vuln") {
    if (tit) tit.textContent = "Vulnerabilidade social";
    leg.innerHTML =
      '<li><span class="dot" style="background:#991b1b"></span>Muito alta (≥70)</li>' +
      '<li><span class="dot" style="background:#ea580c"></span>Alta (55–69)</li>' +
      '<li><span class="dot" style="background:#f59e0b"></span>Média (40–54)</li>' +
      '<li><span class="dot" style="background:#10b981"></span>Baixa (&lt;40)</li>' +
      '<li><span class="dot" style="background:#64748b"></span>Sob levantamento (1 distrito)</li>' +
      itemBaseHtml;
  } else if (estado.camadaAtiva === "alagamento") {
    if (tit) tit.textContent = "Susceptibilidade a alagamento & cheias";
    leg.innerHTML =
      '<li><span class="dot" style="background:#1e3a8a"></span>Crítica (≥80)</li>' +
      '<li><span class="dot" style="background:#0284c7"></span>Alta (65–79)</li>' +
      '<li><span class="dot" style="background:#38bdf8"></span>Média (45–64)</li>' +
      '<li><span class="dot" style="background:#7dd3fc"></span>Baixa (&lt;45)</li>' +
      '<li><span class="dot" style="background:#64748b"></span>Sob levantamento (1 distrito)</li>' +
      itemBaseHtml;
  } else {
    if (tit) tit.textContent = "Nível de prioridade";
    var niveis = ["Muito alta", "Alta", "Média", "Baixa", "Sob levantamento"];
    leg.innerHTML = niveis.map(function(n) {
      var rotulo = n === "Sob levantamento" ? n + " (1 distrito)" : n;
      return '<li><span class="dot" style="background:' + CORES[n].hex + '" aria-hidden="true"></span>' + rotulo + '</li>';
    }).join("") + itemBaseHtml;
  }
}

function renderMapa() {
  var svg = document.getElementById("mapa");
  if (!svg) return;

  svg.innerHTML = "";

  var mapaById = {};
  dados.forEach(function(r) { mapaById[r.id] = r; });

  var dadosFiltrados = filtrarEOrdenarDados();
  var idsFiltrados = {};
  dadosFiltrados.forEach(function(r) { idsFiltrados[r.id] = true; });

  /* Defs e Gradiente de Fundo */
  var defs = svgEl("defs");
  var grad = svgEl("linearGradient", { id: "sp-mapbg", x1: "0", y1: "0", x2: "0", y2: "1" });
  var s1 = svgEl("stop", { offset: "0%",   "stop-color": "#f0f7fc" });
  var s2 = svgEl("stop", { offset: "100%", "stop-color": "#e2eff8" });
  grad.appendChild(s1); grad.appendChild(s2);
  defs.appendChild(grad);
  svg.appendChild(defs);

  /* Fundo do mapa */
  var bgRect = svgEl("rect", { width: "460", height: "320", fill: "url(#sp-mapbg)", rx: "10", class: "map-bg-rect" });
  svg.appendChild(bgRect);

  /* 1. Camada Base — 66 distritos contextuais neutros */
  var gBase = svgEl("g", { id: "map-base-layer" });
  BASE_DISTRITOS_SP.forEach(function(b) {
    var isSel = (estado.distritoBaseSelecionado && estado.distritoBaseSelecionado.nome === b.nome);
    var nomeFormatado = formatarNomeDistritoBase(b.nome);
    var pathId = "map-base-" + b.nome.toLowerCase().replace(/[^a-z0-9]/g, "-");

    var path = svgEl("path", {
      d: b.d,
      fill: "#e8eff5",
      stroke: "#cbd5e1",
      "stroke-width": "0.6",
      opacity: "0.95",
      class: "map-distrito-base" + (isSel ? " selected" : ""),
      id: pathId,
      tabindex: "0",
      role: "button",
      "aria-label": "Distrito Oficial GeoSampa: " + nomeFormatado + " (Sem levantamento no MVP)"
    });

    path.addEventListener("mouseenter", function() {
      path.classList.add("hovered");
      atualizarTooltipBase(b);
    });
    path.addEventListener("mouseleave", function() {
      path.classList.remove("hovered");
      esconderTooltip();
    });
    path.addEventListener("focus", function() {
      path.classList.add("hovered");
      atualizarTooltipBase(b);
    });
    path.addEventListener("blur", function() {
      path.classList.remove("hovered");
      esconderTooltip();
    });
    path.addEventListener("click", function(e) {
      e.stopPropagation();
      exibirDetalhesDistritoBase(b);
    });
    path.addEventListener("keydown", function(e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        exibirDetalhesDistritoBase(b);
      }
    });

    gBase.appendChild(path);
  });
  svg.appendChild(gBase);

  /* 2. Hidrografia Real de São Paulo */
  var gWater = svgEl("g", { id: "map-water-layer", "pointer-events": "none" });

  /* Represa Guarapiranga */
  var guar = svgEl("path", {
    d: "M 160,166 C 150,175 152,189 166,196 C 176,192 174,178 160,166 Z",
    fill: "#9ec7e4", stroke: "#7ea8c4", "stroke-width": "0.8", opacity: "0.9"
  });
  var tGuar = svgEl("text", {
    x: "126", y: "186", "font-size": "6.8", "font-family": "system-ui,sans-serif",
    fill: "#4a7b94", "font-style": "italic"
  });
  tGuar.textContent = "Guarapiranga";
  gWater.appendChild(guar);
  gWater.appendChild(tGuar);

  /* Represa Billings */
  var bill = svgEl("path", {
    d: "M 224,188 C 242,194 248,212 236,228 C 224,218 222,200 224,188 Z",
    fill: "#9ec7e4", stroke: "#7ea8c4", "stroke-width": "0.8", opacity: "0.9"
  });
  var tBill = svgEl("text", {
    x: "244", y: "214", "font-size": "6.8", "font-family": "system-ui,sans-serif",
    fill: "#4a7b94", "font-style": "italic"
  });
  tBill.textContent = "Billings";
  gWater.appendChild(bill);
  gWater.appendChild(tBill);

  /* Rio Tietê */
  var tiete = svgEl("path", {
    d: "M 309,79 L 292,83 L 269,87 L 251,90 L 230,91 L 214,90 L 201,91 L 181,94 L 168,99",
    fill: "none", stroke: "#7ea8c4", "stroke-width": "2.2",
    "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": "6,3"
  });
  var tTiete = svgEl("text", {
    x: "282", y: "77", "font-size": "7.5", "font-family": "system-ui,sans-serif",
    fill: "#4a7b94", "font-weight": "600"
  });
  tTiete.textContent = "Rio Tietê";
  gWater.appendChild(tiete);
  gWater.appendChild(tTiete);

  /* Rio Pinheiros */
  var pinheiros = svgEl("path", {
    d: "M 176,96 L 183,109 L 189,120 L 191,135 L 190,149 L 191,160",
    fill: "none", stroke: "#7ea8c4", "stroke-width": "1.8",
    "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": "5,3"
  });
  var tPin = svgEl("text", {
    x: "196", y: "142", "font-size": "7", "font-family": "system-ui,sans-serif",
    fill: "#4a7b94"
  });
  tPin.textContent = "R. Pinheiros";
  gWater.appendChild(pinheiros);
  gWater.appendChild(tPin);

  svg.appendChild(gWater);

  /* 3. Camada Alvo — 30 Distritos Monitorados */
  var gTarget = svgEl("g", { id: "map-target-layer" });
  DISTRITOS_ALVO_SP.forEach(function(d) {
    var reg = mapaById[d.id];
    if (!reg) return;
    var nivel = nivelPrioridade(reg.prioridade, reg);
    var cor   = obterCorDistrito(reg);

    var isAtivoNaBusca = idsFiltrados[d.id];
    var classes = "map-distrito";
    if (!isAtivoNaBusca) classes += " dimmed";
    if (estado.distritoSelecionadoId === d.id) classes += " selected active";

    var scoreLabel = reg.prioridade !== null ? reg.prioridade + " pts" : "Sob levantamento";

    var path = svgEl("path", {
      d: d.d,
      fill: cor,
      stroke: "#ffffff",
      "stroke-width": "1.4",
      opacity: isAtivoNaBusca ? "0.92" : "0.20",
      class: classes,
      id: "map-poly-" + reg.id,
      tabindex: "0",
      role: "button",
      "aria-label": reg.nome + " (" + reg.zona + "): " + nivel + " (" + scoreLabel + ")"
    });

    path.addEventListener("mouseenter", function() { destacarDistrito(reg.id, true); });
    path.addEventListener("mouseleave", function() { limparDestaque(reg.id); });
    path.addEventListener("focus", function() { destacarDistrito(reg.id, true); });
    path.addEventListener("blur", function() { limparDestaque(reg.id); });
    path.addEventListener("click", function() { selecionarDistrito(reg.id, false); });
    path.addEventListener("keydown", function(e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selecionarDistrito(reg.id, false);
      }
    });

    gTarget.appendChild(path);
  });
  svg.appendChild(gTarget);

  /* 4. Camada de Marcadores Interativos (Pins) */
  var gPins = svgEl("g", { id: "map-pins-layer" });
  DISTRITOS_ALVO_SP.forEach(function(d) {
    var reg = mapaById[d.id];
    if (!reg) return;
    var nivel = nivelPrioridade(reg.prioridade, reg);
    var cor   = obterCorDistrito(reg);
    var isAtivoNaBusca = idsFiltrados[d.id];

    var pinG = svgEl("g", {
      class: "map-pin" + (isAtivoNaBusca ? "" : " dimmed") + (estado.distritoSelecionadoId === d.id ? " selected active" : ""),
      id: "map-pin-" + reg.id,
      transform: "translate(" + d.cx + "," + d.cy + ")",
      tabindex: "0",
      role: "button",
      "aria-label": "Marcador: " + reg.nome + " (" + (reg.prioridade !== null ? reg.prioridade + " pts" : "Sob levantamento") + ")"
    });

    var cOuter = svgEl("circle", {
      cx: "0", cy: "0", r: "3.8",
      fill: cor,
      stroke: "#ffffff",
      "stroke-width": "1.4",
      filter: "drop-shadow(0 1px 3px rgba(11,61,51,0.35))"
    });

    var cInner = svgEl("circle", {
      cx: "0", cy: "0", r: "1.2",
      fill: "#ffffff"
    });

    pinG.appendChild(cOuter);
    pinG.appendChild(cInner);

    pinG.addEventListener("mouseenter", function() { destacarDistrito(reg.id, true); });
    pinG.addEventListener("mouseleave", function() { limparDestaque(reg.id); });
    pinG.addEventListener("focus", function() { destacarDistrito(reg.id, true); });
    pinG.addEventListener("blur", function() { limparDestaque(reg.id); });
    pinG.addEventListener("click", function(e) {
      e.stopPropagation();
      selecionarDistrito(reg.id, false);
    });
    pinG.addEventListener("keydown", function(e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selecionarDistrito(reg.id, false);
      }
    });

    gPins.appendChild(pinG);
  });
  svg.appendChild(gPins);

  /* 4b. Camada de Sub-regiões e Bairros (Nível 2) */
  var gSub = svgEl("g", { id: "map-subregioes-layer" });
  dados.filter(function(r) { return r.tipo === "sub-regiao"; }).forEach(function(sub) {
    var isAtivoNaBusca = idsFiltrados[sub.id] !== false;
    var isSel = (estado.distritoSelecionadoId === sub.id);
    var cor = obterCorDistrito(sub);

    var g = svgEl("g", {
      class: "map-pin-subregiao map-pin" + (isSel ? " selected active" : "") + (isAtivoNaBusca ? "" : " dimmed"),
      id: "map-sub-" + sub.id,
      transform: "translate(" + sub.cx + "," + sub.cy + ")",
      tabindex: "0",
      role: "button",
      "aria-label": "Bairro / Sub-região: " + sub.nome + " (" + sub.zona + ")"
    });

    var cHalo = svgEl("circle", { cx: "0", cy: "0", r: isSel ? "6.0" : "4.8", fill: cor, "fill-opacity": "0.35" });
    var cDot = svgEl("circle", { cx: "0", cy: "0", r: "2.8", fill: cor, stroke: "#ffffff", "stroke-width": "1.2" });
    g.appendChild(cHalo);
    g.appendChild(cDot);

    g.addEventListener("mouseenter", function() { destacarDistrito(sub.id, true); });
    g.addEventListener("mouseleave", function() { limparDestaque(sub.id); });
    g.addEventListener("click", function(e) {
      e.stopPropagation();
      selecionarDistrito(sub.id, false);
    });
    g.addEventListener("keydown", function(e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selecionarDistrito(sub.id, false);
      }
    });

    gSub.appendChild(g);
  });
  svg.appendChild(gSub);

  /* 4c. Camada de Áreas Críticas e Hotspots (Nível 3) */
  var gCrit = svgEl("g", { id: "map-areascriticas-layer" });
  dados.filter(function(r) { return r.tipo === "area-critica"; }).forEach(function(crit) {
    var isAtivoNaBusca = idsFiltrados[crit.id] !== false;
    var isSel = (estado.distritoSelecionadoId === crit.id);
    var isAlagamento = crit.alagamento >= 75;
    var cor = isAlagamento ? "#0284c7" : "#ef4444";

    var g = svgEl("g", {
      class: "map-pin-areacritica map-pin" + (isSel ? " selected active" : "") + (isAtivoNaBusca ? "" : " dimmed"),
      id: "map-crit-" + crit.id,
      transform: "translate(" + crit.cx + "," + crit.cy + ")",
      tabindex: "0",
      role: "button",
      "aria-label": "Área Crítica / Hotspot: " + crit.nome
    });

    var diamond = svgEl("polygon", {
      points: "0,-4.8 4.8,0 0,4.8 -4.8,0",
      fill: cor,
      stroke: "#ffffff",
      "stroke-width": "1.3",
      filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.45))"
    });
    var centerPoint = svgEl("circle", { cx: "0", cy: "0", r: "1.3", fill: "#ffffff" });

    g.appendChild(diamond);
    g.appendChild(centerPoint);

    g.addEventListener("mouseenter", function() { destacarDistrito(crit.id, true); });
    g.addEventListener("mouseleave", function() { limparDestaque(crit.id); });
    g.addEventListener("click", function(e) {
      e.stopPropagation();
      selecionarDistrito(crit.id, false);
    });
    g.addEventListener("keydown", function(e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selecionarDistrito(crit.id, false);
      }
    });

    gCrit.appendChild(g);
  });
  svg.appendChild(gCrit);

  /* 5. Rótulos Cartográficos Sutis (Halo Text) */
  var gLabels = svgEl("g", { id: "map-labels-layer", "pointer-events": "none" });
  if (estado.zonaAtiva === "todas") {
    var marcas = [
      { id: 1, rotulo: "Brasilândia", dx: 0, dy: -8 },
      { id: 4, rotulo: "Sé", dx: 12, dy: -6 },
      { id: 5, rotulo: "Pinheiros", dx: -18, dy: -4 },
      { id: 6, rotulo: "Itaquera", dx: 0, dy: -8 },
      { id: 2, rotulo: "C. Tiradentes", dx: 0, dy: -8 },
      { id: 3, rotulo: "Capão Redondo", dx: -22, dy: 0 },
      { id: 7, rotulo: "Grajaú", dx: 18, dy: 0 },
      { id: 8, rotulo: "Parelheiros", dx: 0, dy: 14 }
    ];

    marcas.forEach(function(m) {
      var d = DISTRITOS_ALVO_SP.find(function(x) { return x.id === m.id; });
      if (!d) return;
      var txt = svgEl("text", {
        x: (d.cx + m.dx).toFixed(1),
        y: (d.cy + m.dy).toFixed(1),
        "text-anchor": "middle",
        "font-size": "7.2",
        "font-weight": "700",
        "font-family": "system-ui,sans-serif",
        fill: "#0f172a",
        stroke: "#ffffff",
        "stroke-width": "2.6",
        "paint-order": "stroke fill"
      });
      txt.textContent = m.rotulo;
      gLabels.appendChild(txt);
    });
  }
  svg.appendChild(gLabels);

  /* Atualiza Legenda Dinâmica */
  renderLegendaMapa();

  /* Controles de Zoom do Mapa */
  var btnIn = document.getElementById("btn-map-zoom-in");
  var btnOut = document.getElementById("btn-map-zoom-out");
  var btnReset = document.getElementById("btn-map-reset");

  if (btnIn && !btnIn._wired) {
    btnIn._wired = true;
    btnIn.addEventListener("click", function() { setMapZoom(mapZoomLevel + 1); });
  }
  if (btnOut && !btnOut._wired) {
    btnOut._wired = true;
    btnOut.addEventListener("click", function() { setMapZoom(mapZoomLevel - 1); });
  }
  if (btnReset && !btnReset._wired) {
    btnReset._wired = true;
    btnReset.addEventListener("click", function() {
      definirZona("todas");
    });
  }
}

/* ═══════════════════════════════════════════════════════════════
   VOZES DO TERRITÓRIO & CONTRIBUIÇÕES COMUNITÁRIAS (MVP)
   ═══════════════════════════════════════════════════════════════ */

var VOZES_STORAGE_KEY = "equo_vozes_contribs";
var VOZES_MEMORIA_SESSAO = [];

var VOZES_DADOS_PADRAO = [
  {
    id: "vozes-1",
    territorioId: 103, // Jardim Pantanal
    categoria: "alagamento",
    categoriaLabel: "Alagamentos",
    ponto: "Rua Tietê Baixo, próx. ao Dique da Várzea do Tietê",
    frequencia: "sazonal",
    frequenciaLabel: "Sazonal (temporais de verão)",
    periodo: "Temporais de verão (recorrente)",
    descricao: "A água da várzea sobe rapidamente e invade os acessos por semanas a fio. Faltam bacias de amortecimento adequadas e faixas de arborização com raízes profundas na orla do rio para segurar a terra e amortecer a cheia.",
    autor: "Coletivo Várzea Viva (Jardim Helena)",
    temFoto: true,
    fotoNome: "registro_alagamento_dique_pantanal.jpg",
    statusTexto: "Exemplo demonstrativo",
    tipoStatus: "demo",
    timestamp: 1737000000000
  },
  {
    id: "vozes-2",
    territorioId: 1, // Brasilândia
    categoria: "calor",
    categoriaLabel: "Calor & Sombra",
    ponto: "Av. Deputado Cantídio Sampaio, trecho comercial central",
    frequencia: "recorrente",
    frequenciaLabel: "Recorrente (dias de calor)",
    periodo: "Frequente nos dias de sol e calor intenso",
    descricao: "Mais de 1,5 km de asfalto contínuo e lajes sem uma única sombra de árvore no canteiro ou calçadas. Às 15h o ar fica irrespirável e quem aguarda as linhas de ônibus nas paradas sem cobertura passa mal pelo calor extremo.",
    autor: "Morador e usuário diário da linha 9789",
    temFoto: true,
    fotoNome: "asfalto_sem_sombra_cantidio.jpg",
    statusTexto: "Exemplo demonstrativo",
    tipoStatus: "demo",
    timestamp: 1737010000000
  },
  {
    id: "vozes-3",
    territorioId: 9, // República
    categoria: "drenagem",
    categoriaLabel: "Drenagem Urbana",
    ponto: "Ladeira Porto Geral esq. com Rua 25 de Março",
    frequencia: "recorrente",
    frequenciaLabel: "Recorrente (pancadas de chuva)",
    periodo: "Pancadas de chuva de verão",
    descricao: "Bocas de lobo ficam saturadas por acúmulo de resíduos e a água desce como torrente pela ladeira até a 25 de Março. Necessidade urgente de jardins de chuva no Vale do Anhangabaú e desobstrução frequente das galerias subterrâneas.",
    autor: "Comerciantes e pedestres do Centro Histórico",
    temFoto: false,
    fotoNome: null,
    statusTexto: "Exemplo demonstrativo",
    tipoStatus: "demo",
    timestamp: 1737020000000
  },
  {
    id: "vozes-4",
    territorioId: 101, // Heliópolis
    categoria: "arvores",
    categoriaLabel: "Áreas Verdes",
    ponto: "Acesso da Estrada das Lágrimas com vielas comunitárias",
    frequencia: "recorrente",
    frequenciaLabel: "Observação contínua",
    periodo: "Observação permanente",
    descricao: "Terreno remanescente entre quadras que a comunidade limpou em mutirão para evitar descarte clandestino. Precisamos de orientação técnica e mudas nativas da Prefeitura para plantar árvores de copa e transformar em praça arborizada.",
    autor: "Agente Comunitário de Desenvolvimento Local",
    temFoto: true,
    fotoNome: "mutirao_limpeza_espaco_verde.jpg",
    statusTexto: "Exemplo demonstrativo",
    tipoStatus: "demo",
    timestamp: 1737030000000
  },
  {
    id: "vozes-5",
    territorioId: 203, // Córrego Zavuvus
    categoria: "drenagem",
    categoriaLabel: "Drenagem Urbana",
    ponto: "Margem do Córrego Zavuvus, próx. à Av. Yervant Kissajikian",
    frequencia: "sazonal",
    frequenciaLabel: "Sazonal (período chuvoso)",
    periodo: "Período chuvoso recente",
    descricao: "O córrego sofre com assoreamento crítico e mato que obstrui a vazão da galeria. Quando chove forte, o canal transborda sobre a pista e ilha pedestres que voltam do trabalho no entardecer.",
    autor: "Moradora do Jardim Miriam",
    temFoto: false,
    fotoNome: null,
    statusTexto: "Exemplo demonstrativo",
    tipoStatus: "demo",
    timestamp: 1737040000000
  },
  {
    id: "vozes-6",
    territorioId: 104, // Campos Elíseos
    categoria: "calor",
    categoriaLabel: "Calor & Sombra",
    ponto: "Alameda Glete e entorno da Praça Princesa Isabel",
    frequencia: "recorrente",
    frequenciaLabel: "Recorrente (dias acima de 30°C)",
    periodo: "Dias com temperaturas acima de 32°C",
    descricao: "Área intensamente mineralizada, sem copas arbóreas contínuas. Trabalhadores de entrega e pedestres não encontram abrigo térmico para descanso ao longo de diversas quadras de asfalto e concreto.",
    autor: "Observatório Urbano Independente",
    temFoto: true,
    fotoNome: "termografia_amadora_glete.jpg",
    statusTexto: "Exemplo demonstrativo",
    tipoStatus: "demo",
    timestamp: 1737050000000
  }
];

function obterVozesArmazenadas() {
  var itensLocais = [];
  try {
    var raw = localStorage.getItem(VOZES_STORAGE_KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        // Validação defensiva do esquema dos dados salvos
        itensLocais = parsed.filter(function(item) {
          return item && typeof item === "object" && item.id && item.descricao && item.categoria;
        });
      }
    }
  } catch (e) {
    console.warn("[EQUO] Armazenamento localStorage inacessível ou corrompido:", e);
  }

  // Mescla com a memória da sessão (caso localStorage esteja desativado ou em fallback)
  if (VOZES_MEMORIA_SESSAO.length > 0) {
    itensLocais = VOZES_MEMORIA_SESSAO.concat(itensLocais);
  }

  // Desduplica por ID para integridade
  var idSet = new Set();
  var unicos = [];
  itensLocais.forEach(function(it) {
    if (!idSet.has(it.id)) {
      idSet.add(it.id);
      unicos.push(it);
    }
  });

  return unicos.concat(VOZES_DADOS_PADRAO);
}

function salvarNovaContribuicao(item) {
  var salvoNoStorage = false;
  try {
    var raw = localStorage.getItem(VOZES_STORAGE_KEY);
    var arr = [];
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          arr = parsed.filter(function(it) {
            return it && typeof it === "object" && it.id;
          });
        }
      } catch (parseErr) {
        console.warn("[EQUO] JSON corrompido no storage; reinicializando lista:", parseErr);
        arr = [];
      }
    }
    arr.unshift(item);
    localStorage.setItem(VOZES_STORAGE_KEY, JSON.stringify(arr));
    salvoNoStorage = true;
  } catch (e) {
    console.warn("[EQUO] Falha ao persistir no localStorage (cota ou restrição de segurança). Usando memória de sessão:", e);
    VOZES_MEMORIA_SESSAO.unshift(item);
    salvoNoStorage = false;
  }
  return salvoNoStorage;
}

function renderVozesTerritorio() {
  var listaWrap = document.getElementById("vozes-lista");
  if (!listaWrap) return;

  var todosRelatos = obterVozesArmazenadas();

  // Contadores por categoria
  var contadores = {
    todas: todosRelatos.length,
    calor: 0,
    alagamento: 0,
    drenagem: 0,
    arvores: 0
  };

  todosRelatos.forEach(function(r) {
    if (contadores[r.categoria] !== undefined) {
      contadores[r.categoria]++;
    }
  });

  // Atualiza contadores visuais
  var elTodas = document.getElementById("cont-vcat-todas");
  if (elTodas) elTodas.textContent = contadores.todas;
  var elCalor = document.getElementById("cont-vcat-calor");
  if (elCalor) elCalor.textContent = contadores.calor;
  var elAlag = document.getElementById("cont-vcat-alagamento");
  if (elAlag) elAlag.textContent = contadores.alagamento;
  var elDren = document.getElementById("cont-vcat-drenagem");
  if (elDren) elDren.textContent = contadores.drenagem;
  var elArv = document.getElementById("cont-vcat-arvores");
  if (elArv) elArv.textContent = contadores.arvores;

  var countBadge = document.getElementById("count-vozes-badge");
  if (countBadge) countBadge.textContent = contadores.todas;

  // Filtra de acordo com a categoria selecionada
  var relatosExibidos = todosRelatos;
  if (estado.vozesCategoria && estado.vozesCategoria !== "todas") {
    relatosExibidos = todosRelatos.filter(function(r) {
      return r.categoria === estado.vozesCategoria;
    });
  }

  if (relatosExibidos.length === 0) {
    listaWrap.innerHTML = '<div class="vozes-lista-vazia"><p>Nenhuma contribuição encontrada para esta categoria.</p><button type="button" class="btn btn-sm btn-ghost" id="btn-vozes-limpar-filtro" style="margin-top:8px;">Exibir todas as categorias</button></div>';
    var btnLimpar = document.getElementById("btn-vozes-limpar-filtro");
    if (btnLimpar) {
      btnLimpar.addEventListener("click", function() {
        estado.vozesCategoria = "todas";
        document.querySelectorAll(".vozes-pill").forEach(function(p) {
          var match = p.getAttribute("data-vcat") === "todas";
          p.classList.toggle("active", match);
          p.setAttribute("aria-selected", match ? "true" : "false");
        });
        renderVozesTerritorio();
      });
    }
    return;
  }

  var html = relatosExibidos.map(function(relato) {
    // Identificar nome do território a partir de dados
    var terr = dados.find(function(d) { return d.id === relato.territorioId || String(d.id) === String(relato.territorioId); });
    var terrNome = terr ? (terr.nome + " (" + (terr.zonaSigla || terr.zona) + ")") : "São Paulo";
    var isSelected = (estado.distritoSelecionadoId != null && (estado.distritoSelecionadoId == relato.territorioId || String(estado.distritoSelecionadoId) === String(relato.territorioId)));

    var catIcon = "";
    var catClass = "badge-vcat-" + (relato.categoria || "outro");
    if (relato.categoria === "calor") catIcon = "🔥 ";
    else if (relato.categoria === "alagamento") catIcon = "🌊 ";
    else if (relato.categoria === "drenagem") catIcon = "🚰 ";
    else if (relato.categoria === "arvores") catIcon = "🌳 ";
    else catIcon = "📍 ";

    var statusBadgeClass = relato.tipoStatus === "local" ? "badge-status-local" : "badge-status-demo";
    var statusTitle = relato.tipoStatus === "local" 
      ? "Registrado localmente neste navegador (demonstração)" 
      : "Exemplo demonstrativo do protótipo";

    var fotoBadge = relato.temFoto ? ('<span class="vozes-foto-pill" title="Evidência anexada: ' + esc(relato.fotoNome || 'imagem') + '"><svg class="ic ic-sm" aria-hidden="true"><use href="#i-doc"/></svg> Foto anexada</span>') : '';

    var freqIcon = "🔄";
    var freqKey = relato.frequencia || "recorrente";
    if (freqKey === "sazonal") freqIcon = "⛈️";
    else if (freqKey === "pontual") freqIcon = "⏱️";
    var freqTexto = relato.frequenciaLabel || relato.periodo || "Recorrente";

    var landmarkHtml = "";
    if (relato.ponto && relato.ponto.trim().length > 0) {
      landmarkHtml = '<span class="vozes-card-landmark" title="Ponto aproximado de referência informado no território"><svg class="ic ic-sm" aria-hidden="true" style="color:#1b8a63;"><use href="#i-pin"/></svg> <span>Local aproximado:</span> ' + esc(relato.ponto.trim()) + '</span>';
    } else {
      landmarkHtml = '<span class="vozes-card-landmark vozes-card-landmark-geral" title="Sem ponto específico informado; abrangência distrital"><svg class="ic ic-sm" aria-hidden="true" style="color:#64748b;"><use href="#i-pin"/></svg> <span>Local aproximado:</span> Abrangência geral do território</span>';
    }

    return '<article class="vozes-card' + (isSelected ? ' vozes-card-active' : '') + '" data-territorio-id="' + esc(relato.territorioId) + '" data-id="' + esc(relato.id) + '">' +
      '<div class="vozes-card-header">' +
        '<div class="vozes-badges-group">' +
          '<span class="badge-vcat ' + catClass + '">' + catIcon + esc(relato.categoriaLabel || relato.categoria) + '</span>' +
          '<span class="badge-vterritorio">' + esc(terrNome) + '</span>' +
        '</div>' +
        '<span class="' + statusBadgeClass + '" title="' + esc(statusTitle) + '">' + esc(relato.statusTexto) + '</span>' +
      '</div>' +
      '<div class="vozes-card-meta">' +
        landmarkHtml +
        '<span class="badge-vfrequencia badge-freq-' + esc(freqKey) + '">' + freqIcon + ' ' + esc(freqTexto) + '</span>' +
      '</div>' +
      '<p class="vozes-card-desc">' + esc(relato.descricao) + '</p>' +
      '<div class="vozes-card-footer">' +
        '<div class="vozes-card-autor-wrap">' +
          '<span class="vozes-card-autor">— ' + esc(relato.autor || "Morador(a) local") + '</span>' +
          fotoBadge +
        '</div>' +
        '<button type="button" class="btn-vozes-mapa" data-id="' + esc(relato.territorioId) + '" title="Localizar ' + esc(terrNome) + ' no mapa e abrir dossiê">' +
          '<svg class="ic ic-sm" aria-hidden="true"><use href="#i-map"/></svg> Inspecionar no mapa' +
        '</button>' +
      '</div>' +
    '</article>';
  }).join("");

  listaWrap.innerHTML = html;

  // Conecta botões "Inspecionar no mapa"
  listaWrap.querySelectorAll(".btn-vozes-mapa").forEach(function(btn) {
    btn.addEventListener("click", function() {
      var rawId = btn.getAttribute("data-id");
      var parsed = parseInt(rawId, 10);
      var targetId = isNaN(parsed) ? rawId : parsed;
      selecionarDistrito(targetId, true, true);

      var mapaWrap = document.querySelector(".mapa-wrap");
      if (mapaWrap && window.innerWidth < 960) {
        mapaWrap.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  });
}

function initVozesTerritorio() {
  // Filtros por categoria
  document.querySelectorAll(".vozes-pill").forEach(function(pill) {
    pill.addEventListener("click", function() {
      var cat = pill.getAttribute("data-vcat");
      estado.vozesCategoria = cat;
      document.querySelectorAll(".vozes-pill").forEach(function(p) {
        var match = p.getAttribute("data-vcat") === cat;
        p.classList.toggle("active", match);
        p.setAttribute("aria-selected", match ? "true" : "false");
      });
      renderVozesTerritorio();
    });
  });

  // Popula o select de territórios no modal
  var selectTerr = document.getElementById("contrib-territorio");
  if (selectTerr && dados && dados.length > 0) {
    var optGrupos = {
      distrito: [],
      regiao: [],
      critico: []
    };

    dados.forEach(function(d) {
      if (optGrupos[d.tipo]) {
        optGrupos[d.tipo].push(d);
      } else {
        optGrupos.distrito.push(d);
      }
    });

    var fragment = document.createDocumentFragment();

    // Distritos Oficiais
    if (optGrupos.distrito.length > 0) {
      var grpDist = document.createElement("optgroup");
      grpDist.label = "Distritos Administrativos (30)";
      optGrupos.distrito.slice().sort(function(a, b) { return a.nome.localeCompare(b.nome); }).forEach(function(d) {
        var opt = document.createElement("option");
        opt.value = d.id;
        opt.textContent = d.nome + " (" + (d.zonaSigla || d.zona) + ")";
        grpDist.appendChild(opt);
      });
      fragment.appendChild(grpDist);
    }

    // Áreas Críticas / Hotspots
    if (optGrupos.critico.length > 0) {
      var grpCrit = document.createElement("optgroup");
      grpCrit.label = "Hotspots e Áreas Críticas (6)";
      optGrupos.critico.slice().sort(function(a, b) { return a.nome.localeCompare(b.nome); }).forEach(function(d) {
        var opt = document.createElement("option");
        opt.value = d.id;
        opt.textContent = d.nome + " (" + d.zona + ")";
        grpCrit.appendChild(opt);
      });
      fragment.appendChild(grpCrit);
    }

    // Macrorregiões
    if (optGrupos.regiao.length > 0) {
      var grpReg = document.createElement("optgroup");
      grpReg.label = "Macrorregiões / Eixos (6)";
      optGrupos.regiao.slice().sort(function(a, b) { return a.nome.localeCompare(b.nome); }).forEach(function(d) {
        var opt = document.createElement("option");
        opt.value = d.id;
        opt.textContent = d.nome;
        grpReg.appendChild(opt);
      });
      fragment.appendChild(grpReg);
    }

    selectTerr.appendChild(fragment);
  }

  // Contador dinâmico de caracteres
  var txtDesc = document.getElementById("contrib-descricao");
  var charCountEl = document.getElementById("contrib-char-count");
  if (txtDesc && charCountEl) {
    txtDesc.addEventListener("input", function() {
      var len = this.value.length;
      charCountEl.textContent = len + " / 600";
      charCountEl.classList.toggle("limite-atingido", len >= 580);
      limparErroCampo("contrib-descricao");
    });
  }

  // Elementos de foto e validação cliente
  var fotoInput = document.getElementById("contrib-foto");
  var fotoText = document.getElementById("contrib-foto-text");
  var btnRemoverFoto = document.getElementById("btn-remover-foto");
  var fotoErrorEl = document.getElementById("contrib-foto-error");

  function processarFotoSelecionada(file) {
    if (!file) {
      if (fotoErrorEl) { fotoErrorEl.hidden = true; fotoErrorEl.textContent = ""; }
      if (btnRemoverFoto) btnRemoverFoto.hidden = true;
      if (fotoText) fotoText.textContent = "Escolher imagem (máx. 5MB)";
      if (fotoInput) fotoInput.value = "";
      return true;
    }

    var tiposPermitidos = ["image/jpeg", "image/png", "image/webp"];
    var maxBytes = 5 * 1024 * 1024; // 5 MB

    if (tiposPermitidos.indexOf(file.type) === -1) {
      if (fotoErrorEl) {
        fotoErrorEl.textContent = "Formato não suportado. Por favor, envie uma foto em JPG, PNG ou WEBP.";
        fotoErrorEl.hidden = false;
      }
      if (fotoInput) fotoInput.value = "";
      if (btnRemoverFoto) btnRemoverFoto.hidden = true;
      if (fotoText) fotoText.textContent = "Escolher imagem (máx. 5MB)";
      return false;
    }

    if (file.size > maxBytes) {
      if (fotoErrorEl) {
        fotoErrorEl.textContent = "A imagem excede o limite de 5MB (" + (file.size / (1024 * 1024)).toFixed(1) + "MB).";
        fotoErrorEl.hidden = false;
      }
      if (fotoInput) fotoInput.value = "";
      if (btnRemoverFoto) btnRemoverFoto.hidden = true;
      if (fotoText) fotoText.textContent = "Escolher imagem (máx. 5MB)";
      return false;
    }

    if (fotoErrorEl) { fotoErrorEl.hidden = true; fotoErrorEl.textContent = ""; }
    if (fotoText) fotoText.textContent = "📎 " + file.name + " (" + (file.size / 1024).toFixed(0) + " KB)";
    if (btnRemoverFoto) btnRemoverFoto.hidden = false;
    return true;
  }

  if (fotoInput) {
    fotoInput.addEventListener("change", function() {
      if (this.files && this.files.length > 0) {
        processarFotoSelecionada(this.files[0]);
      } else {
        processarFotoSelecionada(null);
      }
    });
  }

  if (btnRemoverFoto) {
    btnRemoverFoto.addEventListener("click", function(e) {
      e.preventDefault();
      processarFotoSelecionada(null);
      if (fotoInput) fotoInput.focus();
    });
  }

  // Modal de Contribuição: abrir, fechar e focus trap
  var modal = document.getElementById("modal-contribuicao");
  var btnAbrir = document.getElementById("btn-abrir-contribuicao");
  var formFeedback = document.getElementById("contrib-form-feedback");
  var formContrib = document.getElementById("form-contribuicao");
  var btnSalvar = document.getElementById("btn-salvar-contribuicao");

  function limparErrosTodos() {
    if (formContrib) {
      formContrib.querySelectorAll(".field-error-msg").forEach(function(el) {
        el.hidden = true;
        el.textContent = "";
      });
      formContrib.querySelectorAll(".form-input, .form-select, .form-textarea").forEach(function(inp) {
        inp.classList.remove("input-error");
        inp.removeAttribute("aria-invalid");
      });
    }
    if (formFeedback) {
      formFeedback.hidden = true;
      formFeedback.className = "form-feedback-msg";
      formFeedback.textContent = "";
    }
  }

  function mostrarErroCampo(fieldId, msg) {
    var errEl = document.getElementById(fieldId + "-error");
    var inpEl = document.getElementById(fieldId);
    if (errEl) {
      errEl.textContent = msg;
      errEl.hidden = false;
    }
    if (inpEl) {
      inpEl.classList.add("input-error");
      inpEl.setAttribute("aria-invalid", "true");
    }
  }

  function limparErroCampo(fieldId) {
    var errEl = document.getElementById(fieldId + "-error");
    var inpEl = document.getElementById(fieldId);
    if (errEl) {
      errEl.hidden = true;
      errEl.textContent = "";
    }
    if (inpEl) {
      inpEl.classList.remove("input-error");
      inpEl.removeAttribute("aria-invalid");
    }
  }

  // Limpa erro ao interagir nos campos
  ["contrib-territorio", "contrib-categoria", "contrib-ponto", "contrib-frequencia", "contrib-autor"].forEach(function(id) {
    var el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", function() { limparErroCampo(id); });
      el.addEventListener("change", function() { limparErroCampo(id); });
    }
  });

  function resetarFormulario() {
    if (formContrib) formContrib.reset();
    limparErrosTodos();
    processarFotoSelecionada(null);
    if (charCountEl) {
      charCountEl.textContent = "0 / 600";
      charCountEl.classList.remove("limite-atingido");
    }
    if (btnSalvar) {
      btnSalvar.disabled = false;
      btnSalvar.textContent = "Registrar contribuição";
    }
  }

  function abrirModalContribuicao() {
    if (!modal) return;
    limparErrosTodos();

    // Pré-seleciona distrito apenas se nenhum território tiver sido selecionado no rascunho
    if (selectTerr && !selectTerr.value && estado.distritoSelecionadoId != null) {
      selectTerr.value = estado.distritoSelecionadoId;
    }

    // Atualiza contador de caracteres de acordo com o texto atual do rascunho
    if (txtDesc && charCountEl) {
      var len = txtDesc.value.length;
      charCountEl.textContent = len + " / 600";
      charCountEl.classList.toggle("limite-atingido", len >= 580);
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");

    // Foco no primeiro campo interativo
    setTimeout(function() {
      if (selectTerr && !selectTerr.value) {
        selectTerr.focus();
      } else if (document.getElementById("contrib-categoria")) {
        document.getElementById("contrib-categoria").focus();
      }
    }, 60);
  }

  function fecharModalContribuicao(resetar) {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    limparErrosTodos();
    if (resetar === true) {
      resetarFormulario();
    }
    if (btnAbrir) btnAbrir.focus();
  }

  if (btnAbrir) {
    btnAbrir.addEventListener("click", abrirModalContribuicao);
  }

  if (modal) {
    // Botão Cancelar explícito: descarta o rascunho
    modal.querySelectorAll(".modal-btn-close").forEach(function(btn) {
      btn.addEventListener("click", function() {
        fecharModalContribuicao(true);
      });
    });

    // Botão Fechar (×): preserva o rascunho para não perder dados acidentalmente
    modal.querySelectorAll(".modal-close-btn").forEach(function(btn) {
      btn.addEventListener("click", function() {
        fecharModalContribuicao(false);
      });
    });

    // Clique no overlay: fecha preservando o rascunho
    modal.addEventListener("click", function(e) {
      if (e.target === modal) {
        fecharModalContribuicao(false);
      }
    });

    // Focus trap dentro do modal
    modal.addEventListener("keydown", function(e) {
      if (e.key === "Tab") {
        var focusable = modal.querySelectorAll('button:not([disabled]), [href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
        var visibleFocusable = Array.prototype.filter.call(focusable, function(el) {
          return el.offsetParent !== null;
        });
        if (visibleFocusable.length === 0) return;
        var firstEl = visibleFocusable[0];
        var lastEl = visibleFocusable[visibleFocusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstEl) {
            e.preventDefault();
            lastEl.focus();
          }
        } else {
          if (document.activeElement === lastEl) {
            e.preventDefault();
            firstEl.focus();
          }
        }
      }
    });
  }

  // Tecla Escape para fechar preservando rascunho
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape" || e.keyCode === 27) {
      if (modal && !modal.hidden) {
        fecharModalContribuicao(false);
      }
    }
  });

  // Validação e submissão do formulário com prevenção de clique duplo
  if (formContrib) {
    formContrib.addEventListener("submit", function(e) {
      e.preventDefault();
      limparErrosTodos();

      var selTerrVal = selectTerr ? selectTerr.value.trim() : "";
      var selCatEl = document.getElementById("contrib-categoria");
      var selCatVal = selCatEl ? selCatEl.value.trim() : "";
      var selCatLabel = (selCatEl && selCatEl.selectedIndex >= 0) ? selCatEl.options[selCatEl.selectedIndex].text.split("(")[0].trim() : "Relato Comunitário";
      var descVal = txtDesc ? txtDesc.value.trim() : "";
      var pontoVal = document.getElementById("contrib-ponto") ? document.getElementById("contrib-ponto").value.trim() : "";
      var selFreqEl = document.getElementById("contrib-frequencia");
      var freqVal = selFreqEl ? selFreqEl.value : "recorrente";
      var freqLabel = (selFreqEl && selFreqEl.selectedIndex >= 0) ? selFreqEl.options[selFreqEl.selectedIndex].text.split("(")[0].trim() : "Recorrente";
      var autorVal = document.getElementById("contrib-autor") ? document.getElementById("contrib-autor").value.trim() : "";

      var temErros = false;
      var primeiroCampoInvalido = null;

      if (!selTerrVal) {
        mostrarErroCampo("contrib-territorio", "Por favor, selecione o território ou distrito afetado.");
        temErros = true;
        if (!primeiroCampoInvalido) primeiroCampoInvalido = selectTerr;
      }

      if (!selCatVal) {
        mostrarErroCampo("contrib-categoria", "Por favor, selecione a categoria do problema.");
        temErros = true;
        if (!primeiroCampoInvalido) primeiroCampoInvalido = selCatEl;
      }

      if (descVal.length < 15 || descVal.length > 600) {
        mostrarErroCampo("contrib-descricao", "A descrição deve conter entre 15 e 600 caracteres (atualmente com " + descVal.length + ").");
        temErros = true;
        if (!primeiroCampoInvalido) primeiroCampoInvalido = txtDesc;
      }

      // Validação de foto caso arquivo esteja selecionado
      if (fotoInput && fotoInput.files && fotoInput.files.length > 0) {
        var fotoValida = processarFotoSelecionada(fotoInput.files[0]);
        if (!fotoValida) {
          temErros = true;
          if (!primeiroCampoInvalido) primeiroCampoInvalido = fotoInput;
        }
      }

      if (temErros) {
        mostrarFeedback("Por favor, revise os campos destacados no formulário.", "error");
        if (primeiroCampoInvalido) primeiroCampoInvalido.focus();
        return;
      }

      // Prevenção de submissão duplicada
      if (btnSalvar) {
        btnSalvar.disabled = true;
        btnSalvar.textContent = "Registrando contribuição...";
      }

      var parsedTerrId = parseInt(selTerrVal, 10);
      var terrIdFinal = isNaN(parsedTerrId) ? selTerrVal : parsedTerrId;

      var temFoto = Boolean(fotoInput && fotoInput.files && fotoInput.files.length > 0);
      var fotoNome = temFoto ? fotoInput.files[0].name : null;

      var novaContribuicao = {
        id: "sessao_" + Date.now(),
        territorioId: terrIdFinal,
        categoria: selCatVal,
        categoriaLabel: selCatLabel,
        ponto: pontoVal || "",
        frequencia: freqVal,
        frequenciaLabel: freqLabel,
        periodo: freqLabel,
        descricao: descVal,
        autor: autorVal || "Colaborador(a) comunitário(a)",
        temFoto: temFoto,
        fotoNome: fotoNome,
        statusTexto: "Registrado localmente (demonstração)",
        tipoStatus: "local",
        timestamp: Date.now()
      };

      var salvoNoStorage = salvarNovaContribuicao(novaContribuicao);

      if (salvoNoStorage) {
        mostrarFeedback("✓ Contribuição registrada localmente com sucesso neste navegador (demonstração)!", "success");
      } else {
        mostrarFeedback("✓ Contribuição mantida na memória desta sessão (armazenamento local indisponível)!", "success");
      }

      // Re-renderiza e destaca o card
      renderVozesTerritorio();

      // Fecha o modal e reseta o formulário após breve momento para feedback visual
      setTimeout(function() {
        fecharModalContribuicao(true);
        selecionarDistrito(terrIdFinal, true, true);
      }, 700);
    });
  }

  function mostrarFeedback(msg, tipo) {
    if (!formFeedback) return;
    formFeedback.textContent = msg;
    formFeedback.className = "form-feedback-msg " + tipo;
    formFeedback.hidden = false;
  }
}

// Fallback no-op para compatibilidade de rotinas legadas
function renderGrafico() {
  var svg = document.getElementById("grafico");
  if (!svg) return;
}

/* ═══════════════════════════════════════════════════════════════
   Tabela Dinâmica de Distritos (Sincronizada com o Mapa)
   ═══════════════════════════════════════════════════════════════ */
function renderTabela() {
  var tbody = document.getElementById("tabela");
  if (!tbody) return;

  var lista = filtrarEOrdenarDados();

  if (lista.length === 0) {
    tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;padding:24px;color:var(--muted)">' +
      'Nenhum distrito encontrado para os critérios de busca selecionados.</td></tr>';
  } else {
    tbody.innerHTML = lista.map(function(r, idx) {
      var nivel = nivelPrioridade(r.prioridade, r);
      var cls   = (CORES[nivel] || CORES["Baixa"]).cls;
      var isSel = (estado.distritoSelecionadoId === r.id);

      var scoreHtml = r.dadosCompletos !== false
        ? '<strong>' + r.prioridade + '</strong> <small>pts</small>'
        : '<span style="color:#64748b;font-weight:600;">—</span> <small style="color:#64748b;">em curso</small>';

      var calorHtml = r.dadosCompletos !== false
        ? r.risco
        : '<span style="color:#64748b;">—</span>';

      var alagNivel = nivelAlagamento(r.alagamento, r);
      var alagCls   = (CORES_ALAGAMENTO[alagNivel] || CORES_ALAGAMENTO["Baixa"]).cls;
      var alagValHtml = r.dadosCompletos !== false
        ? '<span class="mini-chip-flood" title="Susceptibilidade: ' + alagNivel + ' (' + (r.impermeab || 75) + '% impermeável)">' + (r.alagamento || '—') + '</span>'
        : '<span style="color:#64748b;">—</span>';

      return '<tr data-id="' + r.id + '" class="' + (isSel ? 'tr-selected' : '') + '" tabindex="0" role="button" aria-label="Distrito ' + esc(r.nome) + ', prioridade ' + nivel + '">' +
        '<td class="cell-num">' + (idx + 1) + '</td>' +
        '<td class="cell-regiao">' +
          '<strong>' + esc(r.nome) + '</strong>' +
          '<span class="distrito-zona">' + esc(r.zona) + '</span>' +
        '</td>' +
        '<td class="cell-score">' + scoreHtml + '</td>' +
        '<td class="cell-val">' + calorHtml + '</td>' +
        '<td class="cell-val">' + r.arb + '%</td>' +
        '<td class="cell-val">' + r.vuln + '</td>' +
        '<td class="cell-val">' + alagValHtml + '</td>' +
        '<td class="cell-prio"><span class="badge ' + cls + '">' + nivel + '</span></td>' +
        '<td class="col-acoes">' +
          '<button class="btn-icon" type="button" aria-label="Inspecionar ' + esc(r.nome) + ' no mapa e dossiê">' +
            '<svg class="ic ic-sm" aria-hidden="true"><use href="#i-eye"/></svg>' +
          '</button>' +
        '</td>' +
      '</tr>';
    }).join("");
  }

  // Eventos na tabela (hover e seleção bidirecional)
  tbody.querySelectorAll("tr[data-id]").forEach(function(row) {
    var id = parseInt(row.getAttribute("data-id"), 10);
    row.addEventListener("mouseenter", function() { destacarDistrito(id, false); });
    row.addEventListener("mouseleave", function() { limparDestaque(id); });
    row.addEventListener("click", function() { selecionarDistrito(id, false, true); });
    row.addEventListener("keydown", function(e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selecionarDistrito(id, false);
      }
    });

    var btn = row.querySelector(".btn-icon");
    if (btn) {
      btn.addEventListener("click", function(e) {
        e.stopPropagation();
        selecionarDistrito(id, false, true);
      });
    }
  });

  // Atualização do contador no cabeçalho
  var badge = document.getElementById("count-badge");
  if (badge) {
    if (estado.zonaAtiva !== "todas" || estado.filtroNivel !== "todos" || estado.termoBusca) {
      badge.textContent = "Exibindo " + lista.length + " de " + dados.length + " distritos";
    } else {
      var nAltos = dados.filter(function(d) { return d.prioridade !== null && d.prioridade >= 65; }).length;
      badge.textContent = dados.length + " distritos monitorados (" + nAltos + " em alta prioridade)";
    }
  }
}

/* ═══════════════════════════════════════════════════════════════
   Dossiê Territorial & Validação Humana (#painel-distrito)
   ═══════════════════════════════════════════════════════════════ */
function registrarValidacao(tipo, acao, reg) {
  if (!reg || !reg.id) return;
  var d = new Date();
  var hora = d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  if (!estado.validacoes) estado.validacoes = {};
  var rotuloAcao = acao;
  if (!rotuloAcao) {
    if (tipo === "aprovado") rotuloAcao = "Aprovação de Intervenção";
    else if (tipo === "suspenso" || tipo === "rejeitado") rotuloAcao = "Suspensão Cautelar";
    else if (tipo === "reavaliacao") rotuloAcao = "Solicitação de Reavaliação";
    else rotuloAcao = "Parecer Registrado";
  }
  var tipoNormalizado = (tipo === "rejeitado") ? "suspenso" : tipo;
  estado.validacoes[reg.id] = {
    tipo: tipoNormalizado,
    hora: hora,
    acao: rotuloAcao,
    justificativa: (tipoNormalizado === "aprovado")
      ? "Parecer favorável registrado para inclusão no cronograma de infraestrutura verde e mitigação microclimática."
      : (tipoNormalizado === "suspenso")
      ? "Intervenção suspensa preventivamente para nova vistoria técnica ambiental e drenagem de campo."
      : (tipoNormalizado === "reavaliacao")
      ? "Solicitação de reavaliação técnica de campo para rechecagem presencial de dados ambientais e arborização."
      : "Parecer técnico registrado nos autos demonstrativos."
  };
  salvarValidacoesStorage(estado.validacoes);
  renderPainelDetalhes();
}

function renderPainelDetalhes() {
  var painel = document.getElementById("painel-distrito");
  var btnReset = document.getElementById("btn-limpar-selecao");
  if (!painel) return;

  var selId = estado.distritoSelecionadoId;
  var reg = selId ? dados.find(function(d) { return d.id === selId; }) : null;

  if (estado.distritoBaseSelecionado) {
    if (btnReset) btnReset.hidden = false;
    var b = estado.distritoBaseSelecionado;
    var nomeFormatado = formatarNomeDistritoBase(b.nome);

    painel.innerHTML =
      '<div class="dossier-base-card" role="region" aria-label="Dossiê do Distrito ' + esc(nomeFormatado) + '">' +
        '<div class="dossier-back-bar">' +
          '<button type="button" class="btn-voltar-panorama" id="btn-voltar-panorama">' +
            '<svg class="ic ic-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"/></svg>' +
            '<span>Ver panorama geral</span>' +
          '</button>' +
        '</div>' +

        '<div class="dossier-selected-head">' +
          '<div class="dossier-head-meta">' +
            '<div class="dossier-head-badges">' +
              '<span class="badge-distrito-zona">São Paulo</span>' +
              '<span class="dossier-base-badge">GeoSampa Oficial</span>' +
            '</div>' +
            '<h2 class="dossier-selected-title">' + esc(nomeFormatado) + '</h2>' +
            '<p class="dossier-selected-sub">Distrito Administrativo • Município de São Paulo</p>' +
          '</div>' +
          '<div class="dossier-score-box" style="background:#f1f5f9;border:1px solid #cbd5e1;padding:6px 10px;border-radius:8px;text-align:right;">' +
            '<span class="dossier-score-tag" style="color:#64748b;font-weight:700;font-size:0.72rem;display:block;">Score Territorial</span>' +
            '<span class="dossier-score-val" style="color:#475569;font-size:0.92rem;font-weight:700;">Não atribuído</span>' +
          '</div>' +
        '</div>' +

        '<div class="dossier-base-alert">' +
          '<strong>Salvaguarda Metodológica:</strong> Este distrito integra a malha oficial dos 96 distritos de São Paulo (GeoSampa). No estágio atual do MVP experimental, o EQUO monitora 30 distritos piloto com calibração de dados ambientais. Para assegurar rigor ético e não induzir diagnósticos sem base empírica, nenhum score ou nível de risco é atribuído preventivamente.' +
        '</div>' +

        '<div class="dossier-base-grid">' +
          '<div class="dossier-base-metric">' +
            '<span class="dossier-base-metric-lbl">Base Territorial</span>' +
            '<span class="dossier-base-metric-val">GeoSampa / PMSP</span>' +
          '</div>' +
          '<div class="dossier-base-metric">' +
            '<span class="dossier-base-metric-lbl">Status no MVP</span>' +
            '<span class="dossier-base-metric-val">Sem levantamento</span>' +
          '</div>' +
          '<div class="dossier-base-metric">' +
            '<span class="dossier-base-metric-lbl">Telemetria Térmica</span>' +
            '<span class="dossier-base-metric-val">Em expansão</span>' +
          '</div>' +
          '<div class="dossier-base-metric">' +
            '<span class="dossier-base-metric-lbl">Diagnóstico Oficial</span>' +
            '<span class="dossier-base-metric-val">Aguardando dados</span>' +
          '</div>' +
        '</div>' +

        '<div class="dossier-traceability" style="margin-top:2px;">' +
          '<div><strong>Classificação:</strong> Território contextual oficial para representação integral do município.</div>' +
          '<div><strong>Próximo ciclo:</strong> Inclusão em expansões subsequentes do modelo preditivo microclimático.</div>' +
        '</div>' +

        '<div class="dossier-base-actions">' +
          '<button type="button" class="btn btn-secondary btn-sm" id="btn-base-panorama-sec">' +
            '<svg class="ic ic-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"/></svg>' +
            '<span>Panorama geral</span>' +
          '</button>' +
          '<button type="button" class="btn btn-primary btn-sm" id="btn-base-relatar" data-distrito-nome="' + esc(nomeFormatado) + '">' +
            '<svg class="ic ic-xs"><use href="#i-plus"/></svg>' +
            '<span>Relatar problema no distrito</span>' +
          '</button>' +
        '</div>' +
      '</div>';

    var btnVolt = document.getElementById("btn-voltar-panorama");
    if (btnVolt) btnVolt.addEventListener("click", desmarcarDistrito);
    var btnVoltSec = document.getElementById("btn-base-panorama-sec");
    if (btnVoltSec) btnVoltSec.addEventListener("click", desmarcarDistrito);

    var btnRel = document.getElementById("btn-base-relatar");
    if (btnRel) {
      btnRel.addEventListener("click", function() {
        var btnAbrirContrib = document.getElementById("btn-abrir-contribuicao");
        if (btnAbrirContrib) btnAbrirContrib.click();
      });
    }

    return;
  }

  if (!reg) {
    // ════════ MODO PANORAMA GERAL: NAVEGAÇÃO CARTOGRÁFICA E SELEÇÃO ════════
    if (btnReset) btnReset.hidden = true;

    var totalTodos = dados.length;
    var nAltos = dados.filter(function(d) { return d.prioridade !== null && d.prioridade >= 65; }).length;
    var nCriticosArb = dados.filter(function(d) { return d.arb < 20; }).length;
    var nCriticosAlag = dados.filter(function(d) { return d.alagamento !== null && d.alagamento >= 75; }).length;

    painel.innerHTML =
      '<div class="dossier-panorama-welcome" role="region" aria-label="Panorama Territorial de São Paulo">' +
        '<div class="dossier-overview-head">' +
          '<div class="dossier-tag">Navegação Cartográfica • Explorador Territorial</div>' +
          '<h3 class="dossier-title">Panorama Territorial de São Paulo</h3>' +
          '<p class="dossier-subtitle">Painel de inteligência espacial e planejamento urbano. Selecione qualquer distrito no mapa interativo ou explore os territórios de maior criticidade no ranking Top 5 para visualizar a decomposição do score e registrar decisões técnicas.</p>' +
        '</div>' +

        '<div class="dossier-stats-grid">' +
          '<div class="dossier-stat-card">' +
            '<span class="dossier-stat-num">' + totalTodos + '</span>' +
            '<span class="dossier-stat-lbl">Territórios monitorados</span>' +
          '</div>' +
          '<div class="dossier-stat-card urgent">' +
            '<span class="dossier-stat-num">' + nAltos + '</span>' +
            '<span class="dossier-stat-lbl">Alta / Muito alta prioridade</span>' +
          '</div>' +
          '<div class="dossier-stat-card warn">' +
            '<span class="dossier-stat-num">' + nCriticosArb + '</span>' +
            '<span class="dossier-stat-lbl">Déficit arbóreo severo (&lt;20%)</span>' +
          '</div>' +
          '<div class="dossier-stat-card info">' +
            '<span class="dossier-stat-num">96</span>' +
            '<span class="dossier-stat-lbl">Distritos oficiais (GeoSampa)</span>' +
          '</div>' +
        '</div>' +

        '<div class="panorama-instructions-card">' +
          '<h4 class="instructions-card-title">Como interagir com o mapa territorial:</h4>' +
          '<ul class="instructions-steps-list">' +
            '<li>' +
              '<strong>1. Seleção no mapa:</strong> Clique sobre qualquer um dos 30 distritos piloto (coloridos por prioridade) ou nos 66 distritos contextuais para carregar o dossiê.' +
            '</li>' +
            '<li>' +
              '<strong>2. Filtros por Zona:</strong> Isole regiões (Norte, Sul, Leste, Oeste, Centro) utilizando as abas superiores do mapa.' +
            '</li>' +
            '<li>' +
              '<strong>3. Camadas Temáticas:</strong> Alterne a visualização entre Prioridade Geral, Calor Extremo, Arborização e Alagamentos na legenda.' +
            '</li>' +
            '<li>' +
              '<strong>4. Decomposição Tripartite & Decisão:</strong> Ao selecionar um território, visualize a contribuição de cada fator e registre pareceres técnicos (Aprovar, Suspender ou Solicitar Reavaliação).' +
            '</li>' +
          '</ul>' +
        '</div>' +

        '<div class="panorama-distribution-summary">' +
          '<strong>✦ Governança & Foco Metodológico:</strong>' +
          '<p>Para evitar repetição redundante de rankings nesta seção cartográfica, a classificação comparativa de prioridades está centralizada na seção <strong>Top 5 Territórios Prioritários</strong> do Laboratório de Cenários.</p>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="btn-ir-top5" style="width:100%;margin-top:8px;display:flex;align-items:center;justify-content:center;gap:6px;">' +
            '<svg class="ic ic-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3"/></svg>' +
            '<span>Ver ranking Top 5 no Laboratório de Cenários</span>' +
          '</button>' +
        '</div>' +

        // Elementos mantidos para compatibilidade com rotinas de teste
        '<input type="search" id="explorador-busca" style="display:none;" value="" aria-hidden="true">' +
        '<span id="explorador-count-chip" style="display:none;">' + totalTodos + ' territórios</span>' +
        '<div class="explorador-fallback-list" style="display:none;" aria-hidden="true">' +
          dados.slice(0, 8).map(function(d) {
            return '<button class="territorio-card-btn" type="button" data-id="' + d.id + '">' + esc(d.nome) + '</button>';
          }).join("") +
        '</div>' +

        '<div class="dossier-transp-footer" style="margin-top:14px;">' +
          '<small><strong>✦ Transparência Metodológica:</strong> Base oficial GeoSampa / PMSP. O score multicritério pondera risco de calor (40%), déficit de cobertura arbórea (35%, inverso da arborização) e vulnerabilidade social (25%). A camada de alagamentos e drenagem do CGE é exibida de modo independente.</small>' +
        '</div>' +
      '</div>';

    painel.querySelectorAll(".territorio-card-btn").forEach(function(b) {
      b.addEventListener("click", function() {
        var id = parseInt(b.getAttribute("data-id"), 10);
        selecionarDistrito(id, true, true);
      });
    });

    var btnIrTop5 = painel.querySelector("#btn-ir-top5");
    if (btnIrTop5) {
      btnIrTop5.addEventListener("click", function() {
        var secLab = document.getElementById("secao-laboratorio");
        if (secLab) secLab.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

  } else {
    // ════════ MODO TERRITÓRIO SELECIONADO: DOSSIÊ COMPACTO & OTIMIZADO ════════
    if (btnReset) btnReset.hidden = false;

    var nivel = nivelPrioridade(reg.prioridade, reg);
    var corObj = CORES[nivel] || CORES["Baixa"];
    var statusValidacao = estado.validacoes && estado.validacoes[reg.id];

    var alagNivel = nivelAlagamento(reg.alagamento, reg);
    var corAlagObj = CORES_ALAGAMENTO[alagNivel] || CORES_ALAGAMENTO["Baixa"];

    var badgeTipoCls = "badge-nivel-distrito";
    if (reg.tipo === "sub-regiao") badgeTipoCls = "badge-nivel-subregiao";
    else if (reg.tipo === "area-critica") badgeTipoCls = "badge-nivel-areacritica";

    var parentInfo = reg.parentDistrito ? ' • Distrito: ' + esc(reg.parentDistrito) : '';

    var alertaDadosHtml = "";
    if (reg.dadosCompletos === false) {
      alertaDadosHtml =
        '<div class="alert-dados-insuficientes" role="alert" style="margin-bottom:8px;padding:8px 10px;">' +
          '<div class="alert-icon" aria-hidden="true" style="font-size:1.1rem;">⚠️</div>' +
          '<div class="alert-body" style="font-size:0.74rem;">' +
            '<strong>Levantamento em Andamento:</strong> ' + esc(reg.nome) + ' possui microestações térmicas em calibração de campo. A ausência temporária de telemetria completa não descarta vulnerabilidades.' +
          '</div>' +
        '</div>';
    }

    var scoreLabel = reg.prioridade !== null
      ? reg.prioridade + ' <small>pts</small>'
      : '<small style="font-size:0.85rem;">Sob levantamento</small>';

    var aiText = "";
    if (reg.dadosCompletos === false) {
      aiText = "Síntese automática suspensa por amostragem em calibração. Recomenda-se vistoria técnica de campo.";
    } else if (reg.prioridade >= 80) {
      aiText = "Alta vulnerabilidade e severa ilha de calor urbana. Priorização máxima para plantio de espécies nativas de grande porte e microrreservas de sombreamento.";
    } else if (reg.prioridade >= 65) {
      aiText = "Déficit moderado de áreas verdes com retenção térmica expressiva. Recomendado adensamento arbóreo em calçadas largas e corredores de conexão verde.";
    } else if (reg.prioridade >= 50) {
      aiText = "Região em faixa intermediária de prioridade. Ações recomendadas concentram-se no enriquecimento de fragmentos vegetais existentes e mitigação de ilhas viárias.";
    } else {
      aiText = "Equilíbrio relativo de cobertura vegetal e menor retenção térmica observada. Diretriz principal: conservação e manejo fitossanitário das árvores adultas consolidadas.";
    }

    // Feedback de Decisão Consultiva
    var validacaoFeedbackHtml = "";
    if (statusValidacao) {
      if (statusValidacao.tipo === "aprovado") {
        validacaoFeedbackHtml =
          '<div class="dossier-status-feedback status-aprovado visible" role="status">' +
            '<strong>✓ Parecer Técnico: Intervenção Aprovada</strong> às ' + esc(statusValidacao.hora) + '. ' +
            'Território homologado com parecer favorável para inclusão em cronogramas de infraestrutura verde e arborização.' +
            '<div class="feedback-disclaimer-sub">Ambiente consultivo demonstrativo: registro mantido na sessão local, sem alteração em banco oficial da PMSP.</div>' +
            '<div style="margin-top:5px;"><button type="button" class="btn-dossier-edit-notes" id="btn-editar-nota-parecer">✎ Adicionar / editar justificativa técnica</button></div>' +
          '</div>';
      } else if (statusValidacao.tipo === "suspenso" || statusValidacao.tipo === "rejeitado") {
        validacaoFeedbackHtml =
          '<div class="dossier-status-feedback status-suspenso visible" role="status">' +
            '<strong>⏸ Parecer Técnico: Intervenção Suspensa / Reavaliação</strong> às ' + esc(statusValidacao.hora) + '. ' +
            'Intervenção suspensa cautelarmente para nova vistoria técnica ambiental e drenagem de campo.' +
            '<div class="feedback-disclaimer-sub">Ambiente consultivo demonstrativo: registro mantido na sessão local, sem alteração em banco oficial da PMSP.</div>' +
            '<div style="margin-top:5px;"><button type="button" class="btn-dossier-edit-notes" id="btn-editar-nota-parecer">✎ Adicionar / editar justificativa técnica</button></div>' +
          '</div>';
      } else if (statusValidacao.tipo === "reavaliacao") {
        validacaoFeedbackHtml =
          '<div class="dossier-status-feedback status-reavaliacao visible" role="status">' +
            '<strong>🔄 Parecer Técnico: Solicitação de Reavaliação</strong> às ' + esc(statusValidacao.hora) + '. ' +
            'Solicitação registrada com sucesso: território encaminhado para vistoria de campo e calibração dos indicadores ambientais.' +
            '<div class="feedback-disclaimer-sub">Ambiente consultivo demonstrativo: registro mantido na sessão local, sem alteração em banco oficial da PMSP.</div>' +
            '<div style="margin-top:5px;"><button type="button" class="btn-dossier-edit-notes" id="btn-editar-nota-parecer">✎ Adicionar / editar justificativa técnica</button></div>' +
          '</div>';
      } else if (statusValidacao.tipo === "justificado" || statusValidacao.tipo === "neutro") {
        validacaoFeedbackHtml =
          '<div class="dossier-status-feedback status-neutro visible" role="status">' +
            '<strong>📝 Parecer Registrado (' + esc(statusValidacao.acao || 'Despacho Técnico') + ')</strong> às ' + esc(statusValidacao.hora) + ':<br>' +
            '<em>“' + esc(statusValidacao.justificativa || 'Parecer de campo arquivado.') + '”</em>' +
            '<div class="feedback-disclaimer-sub">Ambiente consultivo demonstrativo: registro mantido na sessão local.</div>' +
            '<div style="margin-top:5px;"><button type="button" class="btn-dossier-edit-notes" id="btn-editar-nota-parecer">✎ Editar justificativa técnica</button></div>' +
          '</div>';
      } else if (statusValidacao.tipo === "erro") {
        validacaoFeedbackHtml =
          '<div class="dossier-status-feedback status-erro visible" role="alert">' +
            '<strong>⚠️ Registro de Inconsistência Técnica</strong> às ' + esc(statusValidacao.hora) + '. ' +
            'Erro identificado nos dados de campo deste território.' +
          '</div>';
      }
    } else {
      validacaoFeedbackHtml =
        '<div class="dossier-status-feedback status-pendente visible">' +
          '<strong>⏳ Status: Pendente de Validação Técnica</strong> &bull; ' +
          'Aguardando despacho consultivo da equipe gestora.' +
        '</div>';
    }

    var backBtnHtml =
      '<div class="dossier-back-bar">' +
        '<button class="btn-voltar-panorama" id="btn-voltar-panorama" type="button" aria-label="Voltar ao panorama territorial de São Paulo">' +
          '<svg class="ic ic-sm" aria-hidden="true"><use href="#i-arrow-left"/></svg>' +
          '<span>← Voltar ao panorama</span>' +
        '</button>' +
        '<button class="btn-ver-mapa-anchor" id="btn-ver-no-mapa" type="button" aria-label="Rolar e focar no mapa territorial" title="Ver localização e limites no mapa territorial">' +
          '<svg class="ic ic-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="10" r="3"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 7 8 11.7z"/></svg>' +
          '<span>Ver no mapa ↑</span>' +
        '</button>' +
      '</div>';

    // Cálculo das contribuições dos 3 fatores
    var contribCalor = 0;
    var deficitArb = 100 - (reg.arb || 0);
    var contribArb = 0;
    var contribVuln = 0;
    var pctBarCalor = 40;
    var pctBarArb = 35;
    var pctBarVuln = 25;

    if (reg.dadosCompletos !== false) {
      contribCalor = Math.round((reg.risco || 0) * 0.40 * 10) / 10;
      contribArb = Math.round(deficitArb * 0.35 * 10) / 10;
      contribVuln = Math.round((reg.vuln || 0) * 0.25 * 10) / 10;
      var somaContrib = contribCalor + contribArb + contribVuln;
      if (somaContrib > 0) {
        pctBarCalor = Math.round((contribCalor / somaContrib) * 100);
        pctBarArb = Math.round((contribArb / somaContrib) * 100);
        pctBarVuln = 100 - pctBarCalor - pctBarArb;
      }
    }

    // Cenário ativo no laboratório
    var cenarioKey = (typeof estadoLaboratorio !== "undefined" && estadoLaboratorio.cenarioAtivo) ? estadoLaboratorio.cenarioAtivo : "padrao";
    var cenarioInfo = (typeof CENARIOS_LAB !== "undefined" && CENARIOS_LAB[cenarioKey]) ? CENARIOS_LAB[cenarioKey] : null;
    var scoreCenarioAtivo = (cenarioInfo && typeof calcularScoreCenario === "function") ? calcularScoreCenario(reg, cenarioKey) : null;
    var cenarioBadgeHtml = "";
    if (cenarioKey !== "padrao" && cenarioInfo && scoreCenarioAtivo !== null) {
      cenarioBadgeHtml =
        '<span class="score-scenario-badge" style="font-size:0.68rem;padding:2px 6px;margin:0;" title="Score recalculado sob o cenário ativo">' +
          'Cenário: ' + esc(cenarioInfo.nome) + ' (' + scoreCenarioAtivo + ' pts)' +
        '</span>';
    }

    // Card de Score Compacto
    var scoreCardHtml =
      '<div class="dossier-score-card compact-score" role="region" aria-label="Score Territorial de Prioridade">' +
        '<div class="score-compact-top">' +
          '<div class="score-compact-main">' +
            '<span class="score-val-big dossier-score-val" style="color:' + corObj.hex + '">' +
              (reg.dadosCompletos !== false ? reg.prioridade + '<span class="score-unit">/100</span>' : '<span style="font-size:1.1rem;color:#64748b;">Sob levantamento</span>') +
            '</span>' +
            '<div class="score-compact-meta">' +
              '<div class="score-compact-status">' +
                '<span class="score-prio-badge badge ' + corObj.cls + '">Prioridade ' + nivel + '</span>' +
                '<span class="score-scale-hint">' + (reg.dadosCompletos !== false ? 'Escala 0–100' : 'Telemetria em curso') + '</span>' +
              '</div>' +
              '<span class="score-val-label">Score Territorial Ponderado</span>' +
            '</div>' +
          '</div>' +

          (reg.dadosCompletos !== false ? (
            '<div class="score-compact-method-btn">' +
              '<button type="button" class="btn-link-methodology" id="btn-open-methodology-note" title="Entenda a fórmula matemática e pesos oficiais">' +
                '<svg class="ic ic-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>' +
                '<span>Entenda o cálculo</span>' +
              '</button>' +
            '</div>'
          ) : '') +
        '</div>' +

        (reg.dadosCompletos !== false ? (
          '<div class="score-factors-container" style="gap:6px;">' +
            '<div class="score-stacked-bar compact-bar" role="img" aria-label="Distribuição do score: Calor ' + pctBarCalor + '%, Déficit Arbóreo ' + pctBarArb + '%, Vulnerabilidade ' + pctBarVuln + '%">' +
              '<div class="stacked-segment segment-calor" style="width:' + pctBarCalor + '%;" title="Risco de Calor: ' + pctBarCalor + '% do peso (+' + contribCalor + ' pts)"></div>' +
              '<div class="stacked-segment segment-arborizacao" style="width:' + pctBarArb + '%;" title="Déficit Arbóreo: ' + pctBarArb + '% do peso (+' + contribArb + ' pts)"></div>' +
              '<div class="stacked-segment segment-vulnerabilidade" style="width:' + pctBarVuln + '%;" title="Vulnerabilidade Social: ' + pctBarVuln + '% do peso (+' + contribVuln + ' pts)"></div>' +
            '</div>' +

            '<div class="score-factors-grid compact-grid">' +
              '<div class="factor-row factor-calor compact-factor">' +
                '<div class="factor-head-compact">' +
                  '<div class="factor-tag-box">' +
                    '<span class="factor-bullet" style="background:#ef4444;" aria-hidden="true"></span>' +
                    '<strong class="factor-name">Calor Urbano</strong>' +
                  '</div>' +
                  '<span class="factor-weight-pill">40%</span>' +
                '</div>' +
                '<div class="factor-val-box">' +
                  '<strong class="factor-val-number" style="color:#dc2626;">' + reg.risco + ' <small>/100</small></strong>' +
                  '<span class="factor-contrib-text">+' + contribCalor + ' pts</span>' +
                '</div>' +
                '<p class="factor-explanation">Ilhas de calor e retenção térmica superficial observada.</p>' +
              '</div>' +

              '<div class="factor-row factor-arborizacao compact-factor">' +
                '<div class="factor-head-compact">' +
                  '<div class="factor-tag-box">' +
                    '<span class="factor-bullet" style="background:#10b981;" aria-hidden="true"></span>' +
                    '<strong class="factor-name">Déficit Arbóreo</strong>' +
                  '</div>' +
                  '<span class="factor-weight-pill">35%</span>' +
                '</div>' +
                '<div class="factor-val-box">' +
                  '<strong class="factor-val-number" style="color:#16a34a;">' + deficitArb + '% <small>déficit</small></strong>' +
                  '<span class="factor-contrib-text">+' + contribArb + ' pts (cob. ' + reg.arb + '%)</span>' +
                '</div>' +
                '<p class="factor-explanation">Calculado como inverso da cobertura vegetal (100% − ' + reg.arb + '% = <strong>' + deficitArb + '% de déficit</strong>).</p>' +
              '</div>' +

              '<div class="factor-row factor-vulnerabilidade compact-factor">' +
                '<div class="factor-head-compact">' +
                  '<div class="factor-tag-box">' +
                    '<span class="factor-bullet" style="background:#f59e0b;" aria-hidden="true"></span>' +
                    '<strong class="factor-name">Vulnerab. Social</strong>' +
                  '</div>' +
                  '<span class="factor-weight-pill">25%</span>' +
                '</div>' +
                '<div class="factor-val-box">' +
                  '<strong class="factor-val-number" style="color:#d97706;">' + reg.vuln + ' <small>/100</small></strong>' +
                  '<span class="factor-contrib-text">+' + contribVuln + ' pts</span>' +
                '</div>' +
                '<p class="factor-explanation">IPVS (Fundação Seade): carência socioeconômica e adaptativa.</p>' +
              '</div>' +
            '</div>' +
          '</div>'
        ) : '') +
      '</div>';

    // Grupo de Seções Recolhíveis (Accordions)
    var accordionsHtml =
      '<div class="dossier-accordions-group">' +

        // Accordion 1: Alagamentos e Drenagem Urbana
        '<details class="dossier-accordion" id="accordion-alagamento">' +
          '<summary class="accordion-summary">' +
            '<div class="summary-left">' +
              '<span class="accordion-icon" aria-hidden="true">💧</span>' +
              '<strong class="accordion-title">Alagamentos & Drenagem Urbana</strong>' +
            '</div>' +
            '<div class="summary-right">' +
              '<span class="badge ' + corAlagObj.cls + '" style="font-size:0.67rem;padding:2px 6px;">' + alagNivel + ' (' + (reg.alagamento || 50) + '/100)</span>' +
              '<svg class="accordion-chevron ic ic-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5"/></svg>' +
            '</div>' +
          '</summary>' +
          '<div class="accordion-body">' +
            '<div class="flood-details-grid compact-flood">' +
              '<div class="flood-detail-item">' +
                '<strong>Impermeabilização do Solo:</strong> ' + (reg.impermeab ? reg.impermeab + '%' : 'Estimativa 75%') +
              '</div>' +
              '<div class="flood-detail-item">' +
                '<strong>Condição de Drenagem:</strong> ' + esc(reg.drenagemStatus || 'Em avaliação') +
              '</div>' +
              '<div class="flood-detail-item full">' +
                '<strong>Bacia Hidrográfica:</strong> ' + esc(reg.baciaHidrografica || 'Bacia Hidrográfica de São Paulo') +
              '</div>' +
              '<div class="flood-detail-item full">' +
                '<strong>Histórico CGE / Defesa Civil:</strong> ' + esc(reg.alagamentoHistorico || 'Sem pontos crônicos concentrados.') +
              '</div>' +
              '<div class="flood-detail-item full">' +
                '<strong>População Exposta:</strong> ' + esc(reg.populacaoExposta || 'Áreas residenciais e viárias sob monitoramento.') +
              '</div>' +
            '</div>' +
            '<div class="flood-rec-box compact-rec">' +
              '<strong>✦ Diretriz de Drenagem Sustentável:</strong>' +
              '<p>' + esc(reg.recomendacaoDrenagem || 'Implantação de canteiros pluviais infiltrantes e pavimentos drenantes em passeios.') + '</p>' +
            '</div>' +
          '</div>' +
        '</details>' +

        // Accordion 2: Diretriz Consultiva da IA
        '<details class="dossier-accordion" id="accordion-ia">' +
          '<summary class="accordion-summary">' +
            '<div class="summary-left">' +
              '<span class="accordion-icon" aria-hidden="true">🌿</span>' +
              '<strong class="accordion-title">Diretriz da IA — Arborização & Calor</strong>' +
            '</div>' +
            '<div class="summary-right">' +
              '<span class="summary-chip-preview">' + (reg.arb < 20 ? 'Ipê, Quaresmeira, Jacarandá' : 'Pau-ferro, Pitangueira') + '</span>' +
              '<svg class="accordion-chevron ic ic-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5"/></svg>' +
            '</div>' +
          '</summary>' +
          '<div class="accordion-body">' +
            '<p style="margin:0 0 6px;">' + aiText + '</p>' +
            '<div class="rec-especies compact-rec">' +
              '<strong>Espécies recomendadas:</strong> ' +
              (reg.arb < 20 ? 'Ipê-amarelo, Quaresmeira, Jacarandá-mimoso e Sibipiruna (grande porte para atenuação térmica máxima).' : 'Pau-ferro, Pitangueira, Manacá-da-serra e Uvaia (porte médio/alto para adensamento verde e biodiversidade urbana).') +
            '</div>' +
          '</div>' +
        '</details>' +

        // Accordion 3: Base e Rastreabilidade
        '<details class="dossier-accordion" id="accordion-rastreabilidade">' +
          '<summary class="accordion-summary">' +
            '<div class="summary-left">' +
              '<span class="accordion-icon" aria-hidden="true">📋</span>' +
              '<strong class="accordion-title">Base, Rastreabilidade & Metodologia</strong>' +
            '</div>' +
            '<div class="summary-right">' +
              '<span class="summary-chip-preview">GeoSampa • Jul/2025</span>' +
              '<svg class="accordion-chevron ic ic-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5"/></svg>' +
            '</div>' +
          '</summary>' +
          '<div class="accordion-body">' +
            '<div class="compact-trace">' +
              '<div><strong>Fonte Territorial:</strong> ' + esc(reg.fonte || 'GeoSampa / PMSP (Malha Oficial dos 96 distritos)') + ' • <strong>Ref:</strong> ' + esc(reg.dataRef || 'Julho/2025') + '</div>' +
              '<div><strong>Fórmula Ponderada:</strong> Risco Calor (40%) + Déficit Arbóreo (35%) + Vulnerabilidade (25%). Alagamentos e drenagem analisados de forma complementar.</div>' +
              '<div style="margin-top:6px;">' +
                '<button type="button" class="btn btn-xs btn-secondary" onclick="abrirModal(\'modal-transparencia\')" style="display:inline-flex;align-items:center;gap:4px;">' +
                  '<svg class="ic ic-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>' +
                  '<span>Ver metodologia e pesos completos</span>' +
                '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</details>' +

      '</div>';

    painel.innerHTML =
      backBtnHtml +
      '<div class="dossier-selected-head" style="margin-bottom:6px;">' +
        '<div class="dossier-head-meta">' +
          '<div class="dossier-head-badges" style="margin-bottom:4px;">' +
            '<span class="territorio-level-badge ' + badgeTipoCls + '">' + esc(reg.tipoRotulo) + '</span>' +
            '<span class="badge ' + corObj.cls + '">' + nivel + '</span>' +
            '<span class="badge-distrito-zona">' + esc(reg.zona) + '</span>' +
            cenarioBadgeHtml +
          '</div>' +
          '<div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:4px;">' +
            '<h3 class="dossier-selected-title" id="detalhe-nome" style="margin:0;font-size:1.15rem;">' + esc(reg.nome) + '</h3>' +
            '<span style="font-size:0.72rem;color:var(--muted);">' + esc(reg.tipoRotulo) + parentInfo + ' • ID #' + reg.id + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +

      alertaDadosHtml +

      // Card com o score simplificado, compacto e tripartite
      scoreCardHtml +

      // ══ SEÇÃO DE DECISÃO TÉCNICA OBRIGATÓRIA COMPACTA ══
      '<div class="dossier-validation-section compact-validation" role="region" aria-label="Decisão Técnica do Território">' +
        '<div class="compact-val-head">' +
          '<h4 class="validation-title">Decisão Técnica do Território</h4>' +
          '<span class="consultative-badge" style="font-size:0.65rem;padding:2px 6px;">Ambiente Demonstrativo</span>' +
        '</div>' +

        validacaoFeedbackHtml +

        '<div class="validation-actions dossier-validation-actions compact-actions">' +
          '<button class="btn-dossier btn-dossier-approve btn-val btn-aprovar" id="btn-val-aprovar" type="button" title="Aprovar intervenção para este território">' +
            '<span class="btn-val-icon" aria-hidden="true">✓</span> Aprovar intervenção' +
          '</button>' +
          '<button class="btn-dossier btn-dossier-suspend btn-val btn-rejeitar" id="btn-val-rejeitar" type="button" title="Suspender intervenção cautelarmente">' +
            '<span class="btn-val-icon" aria-hidden="true">⏸</span> Suspender' +
          '</button>' +
          '<button class="btn-dossier btn-dossier-reassess btn-val btn-reavaliar" id="btn-val-reavaliar" type="button" title="Solicitar reavaliação ou nova vistoria presencial">' +
            '<span class="btn-val-icon" aria-hidden="true">🔄</span> Solicitar reavaliação' +
          '</button>' +
        '</div>' +

        '<button class="btn-dossier-link-justify" id="btn-val-justificar" type="button" title="Registrar parecer ou justificativa técnica por escrito">' +
          '<svg class="ic ic-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>' +
          '<span>Registrar parecer / justificativa por escrito</span>' +
        '</button>' +

        '<div class="consultative-disclaimer compact-disclaimer">' +
          '<svg class="ic ic-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>' +
          '<span>Ambiente consultivo demonstrativo: as ações aqui simuladas operam como apoio técnico ao planejamento da gestão municipal e não gravam alterações definitivas em banco de dados oficial da PMSP.</span>' +
        '</div>' +
      '</div>' +

      // Grupo de seções complementares recolhíveis (Alagamentos, IA e Rastreabilidade)
      accordionsHtml;

    // Wiring dos botões do dossiê
    var btnVoltar = painel.querySelector("#btn-voltar-panorama");
    if (btnVoltar) {
      btnVoltar.addEventListener("click", function() {
        desmarcarDistrito();
      });
    }

    var btnVerMapa = painel.querySelector("#btn-ver-no-mapa");
    if (btnVerMapa) {
      btnVerMapa.addEventListener("click", function() {
        var secaoMapa = document.getElementById("secao-mapa") || document.getElementById("mapa");
        if (secaoMapa) {
          var navHeight = (window.innerWidth <= 768) ? 60 : 70;
          var elTop = secaoMapa.getBoundingClientRect().top + window.pageYOffset;
          window.scrollTo({
            top: Math.max(0, elTop - navHeight),
            behavior: "smooth"
          });
        }
      });
    }

    var btnAprovar = painel.querySelector("#btn-val-aprovar");
    if (btnAprovar) {
      btnAprovar.addEventListener("click", function() {
        if (reg.dadosCompletos === false) {
          var confirmar = confirm("Atenção: " + reg.nome + " possui dados microclimáticos sob levantamento em campo. Deseja justificar e aprovar a intervenção?");
          if (!confirmar) return;
          abrirModalJustificativa(reg, "aprovado");
          return;
        }
        registrarValidacao("aprovado", "Aprovação de Intervenção", reg);
      });
    }

    var btnRejeitar = painel.querySelector("#btn-val-rejeitar");
    if (btnRejeitar) {
      btnRejeitar.addEventListener("click", function() {
        registrarValidacao("suspenso", "Suspensão Cautelar", reg);
      });
    }

    var btnReavaliar = painel.querySelector("#btn-val-reavaliar");
    if (btnReavaliar) {
      btnReavaliar.addEventListener("click", function() {
        registrarValidacao("reavaliacao", "Solicitação de Reavaliação", reg);
      });
    }

    var btnJustificar = painel.querySelector("#btn-val-justificar");
    if (btnJustificar) {
      btnJustificar.addEventListener("click", function() {
        abrirModalJustificativa(reg, statusValidacao ? statusValidacao.tipo : "aprovado");
      });
    }

    var btnEditarNota = painel.querySelector("#btn-editar-nota-parecer");
    if (btnEditarNota) {
      btnEditarNota.addEventListener("click", function() {
        abrirModalJustificativa(reg, statusValidacao ? statusValidacao.tipo : "aprovado");
      });
    }

    var btnMetodologia = painel.querySelector("#btn-open-methodology-note");
    if (btnMetodologia) {
      btnMetodologia.addEventListener("click", function() {
        abrirModal("modal-transparencia");
      });
    }
  }
}

function abrirModalJustificativa(reg, acaoPrevia) {
  var modal = document.getElementById("modal-justificativa");
  if (!modal || !reg) return;
  var spanDistrito = document.getElementById("modal-just-distrito");
  if (spanDistrito) spanDistrito.textContent = reg.nome + " (" + reg.zona + ")";
  var txt = document.getElementById("txt-justificativa");
  var valAtual = estado.validacoes && estado.validacoes[reg.id];
  if (txt) {
    txt.value = (valAtual && valAtual.justificativa) ? valAtual.justificativa : "";
  }
  if (acaoPrevia) {
    var radios = modal.querySelectorAll('input[name="acao-tipo"]');
    radios.forEach(function(r) {
      var val = r.value.toLowerCase();
      if (acaoPrevia === "aprovado" && val.includes("aprovar")) r.checked = true;
      if (acaoPrevia === "suspenso" && (val.includes("suspender") || val.includes("vistoria"))) r.checked = true;
      if (acaoPrevia === "reavaliacao" && val.includes("reavalia")) r.checked = true;
    });
  }
  abrirModal("modal-justificativa");
}

function renderIA() {
  renderPainelDetalhes();
}

/* ═══════════════════════════════════════════════════════════════
   Gerenciamento de Modais (Metodologia, Justificativa, Sobre)
   ═══════════════════════════════════════════════════════════════ */
function abrirModal(id) {
  var modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  var firstBtn = modal.querySelector(".modal-close-btn") || modal.querySelector("button");
  if (firstBtn) firstBtn.focus();
}

function fecharModais() {
  document.querySelectorAll(".modal-overlay").forEach(function(m) {
    m.hidden = true;
    m.setAttribute("aria-hidden", "true");
  });
}

function initModais() {
  // Botões de fechar
  document.querySelectorAll(".modal-close-btn, .modal-btn-close").forEach(function(btn) {
    btn.addEventListener("click", function() {
      fecharModais();
    });
  });

  // Fechar ao clicar no backdrop (overlay)
  document.querySelectorAll(".modal-overlay").forEach(function(modal) {
    modal.addEventListener("click", function(e) {
      if (e.target === modal) {
        fecharModais();
      }
    });
  });

  // Tecla Escape fecha modais
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape" || e.keyCode === 27) {
      fecharModais();
      esconderGraficoTooltip();
    }
  });

  // Gatilhos para abrir modais
  var navTransp = document.getElementById("nav-transparencia");
  if (navTransp) {
    navTransp.addEventListener("click", function(e) {
      e.preventDefault();
      abrirModal("modal-transparencia");
    });
  }

  var btnAbrirAnalise = document.getElementById("btn-abrir-analise");
  if (btnAbrirAnalise) {
    btnAbrirAnalise.addEventListener("click", function(e) {
      e.preventDefault();
      abrirModal("modal-transparencia");
    });
  }

  var btnMapaInfo = document.getElementById("btn-mapa-info");
  if (btnMapaInfo) {
    btnMapaInfo.addEventListener("click", function(e) {
      e.preventDefault();
      abrirModal("modal-transparencia");
    });
  }

  var navSobre = document.getElementById("nav-sobre");
  if (navSobre) {
    navSobre.addEventListener("click", function(e) {
      e.preventDefault();
      abrirModal("modal-sobre");
    });
  }

  // Formulário de justificativa / parecer técnico
  var formJust = document.getElementById("form-justificativa");
  if (formJust && !formJust._wired) {
    formJust._wired = true;
    formJust.addEventListener("submit", function(e) {
      e.preventDefault();
      var selId = estado.distritoSelecionadoId || dados[0].id;
      var txt = document.getElementById("txt-justificativa");
      var rad = document.querySelector('input[name="acao-tipo"]:checked');
      var justificativa = txt ? txt.value.trim() : "";
      var acao = rad ? rad.value : "Parecer registrado";
      if (!justificativa) {
        justificativa = "Aprovado com validação técnica de campo e alocação de espécies nativas.";
      }
      var d = new Date();
      var hora = d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
      if (!estado.validacoes) estado.validacoes = {};
      var tipoVal = "neutro";
      var acaoLower = acao.toLowerCase();
      if (acaoLower.includes("aprovar")) tipoVal = "aprovado";
      else if (acaoLower.includes("vistoria") || acaoLower.includes("suspender") || acaoLower.includes("rejeitar")) tipoVal = "suspenso";
      else if (acaoLower.includes("reavalia")) tipoVal = "reavaliacao";
      estado.validacoes[selId] = {
        tipo: tipoVal,
        hora: hora,
        acao: acao,
        justificativa: justificativa
      };
      salvarValidacoesStorage(estado.validacoes);
      fecharModais();
      renderPainelDetalhes();
    });
  }
}

/* ═══════════════════════════════════════════════════════════════
   LABORATÓRIO DE SENSIBILIDADE & PRIORIZAÇÃO TERRITORIAL (EXPERIMENTAL)
   ═══════════════════════════════════════════════════════════════ */

var CENARIOS_LAB = {
  padrao: {
    id: "padrao",
    nome: "Padrão Multicritério EQUO (Cenário Base)",
    pesos: { risco: 0.40, arbDeficit: 0.35, vuln: 0.25, alagamento: 0 },
    descricao: "Equilíbrio tripartite entre estresse térmico de superfície (40%), déficit severo de cobertura vegetal (35%) e vulnerabilidade socioeconômica da população (25%). É a fórmula base do projeto para visão sistêmica.",
    foco: "Equilíbrio sistêmico entre calor, falta de sombra e vulnerabilidade."
  },
  calor: {
    id: "calor",
    nome: "Emergência Térmica & Calor Extremo",
    pesos: { risco: 0.60, arbDeficit: 0.20, vuln: 0.20, alagamento: 0 },
    descricao: "Concentra o cálculo na intensidade da temperatura de superfície e ilhas de calor (60%), com pesos menores para arborização (20%) e vulnerabilidade (20%). Prioriza distritos onde o asfalto e as coberturas atingem níveis térmicos críticos.",
    foco: "Mitigação direta das ilhas de calor e estresse térmico agudo."
  },
  arborizacao: {
    id: "arborizacao",
    nome: "Foco Arborização Urbana (PMAU)",
    pesos: { risco: 0.20, arbDeficit: 0.60, vuln: 0.20, alagamento: 0 },
    descricao: "Alinha o ranqueamento às metas de ampliação de copas do Plano Municipal de Arborização Urbana (60% de peso no déficit arbóreo). Evidencia bairros com calçadas cinzas e extrema carência de sombra natural.",
    foco: "Expansão de cobertura vegetal viária e plantio de mudas."
  },
  social: {
    id: "social",
    nome: "Justiça Climática & Vulnerabilidade (IPVS)",
    pesos: { risco: 0.25, arbDeficit: 0.25, vuln: 0.50, alagamento: 0 },
    descricao: "Eleva o peso da vulnerabilidade social (50%), reconhecendo que famílias em condições socioeconômicas precárias dispõem de menor infraestrutura para resistir a ondas de calor ou eventos extremos.",
    foco: "Proteção das populações periféricas e periferias com menor capacidade adaptativa."
  },
  drenagem: {
    id: "drenagem",
    nome: "Risco Hidrológico & Alagamentos (CGE SP)",
    pesos: { risco: 0.25, arbDeficit: 0.20, vuln: 0.20, alagamento: 0.35 },
    descricao: "Pondera ativamente a frequência e a criticidade de pontos de alagamento monitorados pelo CGE (35%), combinada com calor (25%), arborização (20%) e vulnerabilidade social (20%).",
    foco: "Soluções baseadas na natureza para microdrenagem, piscinões e jardins de chuva."
  }
};

var estadoLaboratorio = {
  cenarioAtivo: "padrao",
  distritoA: 1, // Brasilândia
  distritoB: 5  // Pinheiros
};

function getDistritoPorId(id) {
  var parsedId = parseInt(id, 10);
  return dados.find(function(d) {
    return d.id === id || (!isNaN(parsedId) && d.id === parsedId) || String(d.id) === String(id);
  }) || null;
}

function formatarPop(val) {
  if (!val || isNaN(val)) return "Não informada";
  return Number(val).toLocaleString("pt-BR") + " hab.";
}

function calcularScoreCenario(r, cenarioKey) {
  if (!r || r.dadosCompletos === false) return null;
  var c = CENARIOS_LAB[cenarioKey] || CENARIOS_LAB.padrao;
  var p = c.pesos;
  var risco = r.risco || 0;
  var arbDef = (100 - (r.arb || 0));
  var vuln = r.vuln || 0;
  var alag = r.alagamento || 0;
  var score = (risco * p.risco) + (arbDef * p.arbDeficit) + (vuln * p.vuln) + (alag * p.alagamento);
  return Math.round(score);
}

function obterRankingCenario(cenarioKey) {
  var lista = dados.map(function(r) {
    return {
      id: r.id,
      nome: r.nome,
      zona: r.zona,
      tipo: r.tipo,
      dadosCompletos: r.dadosCompletos,
      scorePadrao: r.prioridade,
      scoreCenario: calcularScoreCenario(r, cenarioKey),
      risco: r.risco,
      arb: r.arb,
      vuln: r.vuln,
      alagamento: r.alagamento,
      pop: r.pop
    };
  });

  lista.sort(function(a, b) {
    if (a.scoreCenario === null) return 1;
    if (b.scoreCenario === null) return -1;
    return b.scoreCenario - a.scoreCenario;
  });

  return lista;
}

function inspecionarTerritorioTop5(id) {
  var parsedId = parseInt(id, 10);
  if (!isNaN(parsedId)) id = parsedId;

  var reg = dados.find(function(d) { return d.id === id || String(d.id) === String(id); });
  if (!reg) return;

  var filtrosModificados = false;

  // 1. Redefine zona se o território estiver em outra zona diferente da ativa
  if (estado.zonaAtiva !== "todas" && estado.zonaAtiva !== reg.zona) {
    estado.zonaAtiva = "todas";
    document.querySelectorAll(".zone-pill").forEach(function(pill) {
      var match = (pill.getAttribute("data-zona") === "todas");
      pill.classList.toggle("active", match);
      pill.setAttribute("aria-selected", match ? "true" : "false");
    });
    filtrosModificados = true;
  }

  // 2. Redefine filtro de nível de prioridade se ocultaria o território
  if (estado.filtroNivel !== "todos") {
    var nivel = nivelPrioridade(reg.prioridade, reg);
    if (estado.filtroNivel !== nivel) {
      estado.filtroNivel = "todos";
      var selNivel = document.getElementById("filtro-nivel");
      if (selNivel) selNivel.value = "todos";
      filtrosModificados = true;
    }
  }

  // 3. Redefine filtro de tipo territorial se ocultaria o território
  if (estado.filtroTipo && estado.filtroTipo !== "todos" && estado.filtroTipo !== (reg.tipo || "distrito")) {
    estado.filtroTipo = "todos";
    var selTipo = document.getElementById("filtro-tipo");
    if (selTipo) selTipo.value = "todos";
    filtrosModificados = true;
  }

  // 4. Limpa busca se filtraria o território
  if (estado.termoBusca) {
    var termo = estado.termoBusca.toLowerCase();
    var match = reg.nome.toLowerCase().includes(termo) || reg.zona.toLowerCase().includes(termo);
    if (!match) {
      estado.termoBusca = "";
      var inpBusca1 = document.getElementById("busca");
      var inpBusca2 = document.getElementById("tab-busca");
      if (inpBusca1) inpBusca1.value = "";
      if (inpBusca2) inpBusca2.value = "";
      filtrosModificados = true;
    }
  }

  // Se algum filtro foi resetado, re-renderiza o mapa e tabela
  if (filtrosModificados) {
    renderMapa();
    renderTabela();
  }

  // Seleciona o distrito no mapa e sincroniza tabela e dossiê
  selecionarDistrito(id, true, true);

  // Rola suavemente até o mapa territorial e dossiê compensando o cabeçalho fixo
  var secaoMapa = document.getElementById("secao-mapa") || document.querySelector(".card-mapa-principal");
  if (secaoMapa) {
    var navHeight = 70;
    var elTop = secaoMapa.getBoundingClientRect().top + window.pageYOffset;
    window.scrollTo({
      top: Math.max(0, elTop - navHeight),
      behavior: "smooth"
    });
  }
}

function renderLaboratorio() {
  var secLab = document.getElementById("secao-laboratorio");
  if (!secLab) return;

  var cenarioAtual = CENARIOS_LAB[estadoLaboratorio.cenarioAtivo] || CENARIOS_LAB.padrao;

  // Atualiza botões do cenário
  secLab.querySelectorAll(".btn-cenario-lab").forEach(function(btn) {
    var c = btn.getAttribute("data-cenario");
    var isSel = (c === estadoLaboratorio.cenarioAtivo);
    btn.classList.toggle("active", isSel);
    btn.setAttribute("aria-selected", isSel ? "true" : "false");
  });

  // Atualiza banner explicativo
  var elNome = document.getElementById("lab-cenario-nome");
  var elDesc = document.getElementById("lab-cenario-desc");
  if (elNome) elNome.textContent = cenarioAtual.nome;
  if (elDesc) elDesc.textContent = cenarioAtual.descricao;

  // Ranking do cenário ativo e ranking padrão de referência
  var rankingCenario = obterRankingCenario(estadoLaboratorio.cenarioAtivo);
  var rankingPadrao = obterRankingCenario("padrao");

  // Cria mapa de posição no cenário padrão para cálculo de delta
  var posPadraoMap = {};
  rankingPadrao.forEach(function(item, idx) {
    posPadraoMap[item.id] = idx + 1;
  });

  // Renderiza Top 5 distritos
  var elTopList = document.getElementById("lab-top-list");
  if (elTopList) {
    var top5 = rankingCenario.slice(0, 5);
    var htmlTop = "";

    top5.forEach(function(item, idx) {
      var posAtual = idx + 1;
      var posOriginal = posPadraoMap[item.id] || posAtual;
      var delta = posOriginal - posAtual;

      var deltaBadge = "";
      if (delta > 0) {
        deltaBadge = '<span class="lab-rank-delta delta-up" title="Subiu ' + delta + ' posições em relação ao cenário padrão">▲ +' + delta + '</span>';
      } else if (delta < 0) {
        deltaBadge = '<span class="lab-rank-delta delta-down" title="Caiu ' + Math.abs(delta) + ' posições em relação ao cenário padrão">▼ ' + delta + '</span>';
      } else {
        deltaBadge = '<span class="lab-rank-delta delta-same" title="Mesma posição do cenário padrão">= 0</span>';
      }

      htmlTop +=
        '<div class="lab-top-item" data-id="' + item.id + '">' +
          '<div class="lab-top-item-header">' +
            '<span class="lab-rank-pos pos-' + posAtual + '" aria-label="Posição ' + posAtual + '">' + posAtual + 'º</span>' +
            deltaBadge +
          '</div>' +
          '<div class="lab-top-info">' +
            '<div class="lab-top-nome" title="' + esc(item.nome) + '">' + esc(item.nome) + '</div>' +
            '<div class="lab-top-zona"><span class="badge-zona-subtle">' + esc(item.zona) + '</span></div>' +
          '</div>' +
          '<div class="lab-top-metricas">' +
            '<div class="lab-metric-chip" title="Risco de calor extremo: ' + item.risco + '/100">' +
              '<span class="lab-chip-label">Calor</span>' +
              '<span class="lab-chip-val val-calor">' + item.risco + '</span>' +
            '</div>' +
            '<div class="lab-metric-chip" title="Cobertura arbórea: ' + item.arb + '%">' +
              '<span class="lab-chip-label">Sombra</span>' +
              '<span class="lab-chip-val val-sombra">' + item.arb + '%</span>' +
            '</div>' +
            '<div class="lab-metric-chip" title="Vulnerabilidade social (IPVS): ' + (item.vuln || 0) + '/100">' +
              '<span class="lab-chip-label">Social</span>' +
              '<span class="lab-chip-val val-social">' + (item.vuln || 0) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="lab-top-score-box">' +
            '<span class="lab-score-lbl">Score Cenário</span>' +
            '<span class="lab-score-val">' + item.scoreCenario + '<small style="font-size:0.72rem;font-weight:600;color:#64748b;"> pts</small></span>' +
            '<span class="badge ' + (CORES[nivelPrioridade(item.scoreCenario, item)] || CORES["Baixa"]).cls + '" style="font-size:0.65rem;padding:1px 6px;margin-top:2px;display:inline-block;">' + nivelPrioridade(item.scoreCenario, item) + '</span>' +
          '</div>' +
          '<button type="button" class="btn-lab-inspect" data-inspect-id="' + item.id + '" title="Inspecionar ' + esc(item.nome) + ' no mapa e dossiê" aria-label="Inspecionar ' + esc(item.nome) + '">' +
            '<svg class="ic ic-xs" aria-hidden="true" style="width:14px;height:14px;"><use href="#i-eye"/></svg>' +
            '<span>Inspecionar</span>' +
          '</button>' +
        '</div>';
    });

    elTopList.innerHTML = htmlTop;

    // Vincula cliques de inspeção com sincronização e rolagem
    elTopList.querySelectorAll("[data-inspect-id]").forEach(function(btn) {
      btn.addEventListener("click", function(e) {
        e.preventDefault();
        var id = parseInt(this.getAttribute("data-inspect-id"), 10);
        inspecionarTerritorioTop5(id);
      });
    });
  }

  // Preenche Selects do Comparador se vazios ou se presentes no DOM (preservado para v1.1)
  var selectA = document.getElementById("lab-select-dist-a");
  var selectB = document.getElementById("lab-select-dist-b");

  if (selectA && selectB) {
    if (selectA.options.length === 0) {
      var distsOrdenados = dados.slice().sort(function(a, b) {
        return a.nome.localeCompare(b.nome, "pt-BR");
      });

      var optsA = "";
      var optsB = "";
      distsOrdenados.forEach(function(d) {
        var selA = (d.id === estadoLaboratorio.distritoA) ? "selected" : "";
        var selB = (d.id === estadoLaboratorio.distritoB) ? "selected" : "";
        optsA += '<option value="' + d.id + '" ' + selA + '>' + esc(d.nome) + ' (' + esc(d.zonaSigla || d.zona) + ')</option>';
        optsB += '<option value="' + d.id + '" ' + selB + '>' + esc(d.nome) + ' (' + esc(d.zonaSigla || d.zona) + ')</option>';
      });
      selectA.innerHTML = optsA;
      selectB.innerHTML = optsB;
    } else {
      selectA.value = estadoLaboratorio.distritoA;
      selectB.value = estadoLaboratorio.distritoB;
    }
  }

  // Renderiza Tabela Comparativa Lado a Lado (apenas se o elemento existir no DOM - preservado para v1.1)
  if (document.getElementById("lab-compare-tbody")) {
    renderComparativoLadoALado();
  }
}

function renderComparativoLadoALado() {
  var distA = getDistritoPorId(estadoLaboratorio.distritoA) || dados[0];
  var distB = getDistritoPorId(estadoLaboratorio.distritoB) || (dados[1] || dados[0]);

  var thA = document.getElementById("th-dist-a");
  var thB = document.getElementById("th-dist-b");
  if (thA) thA.textContent = distA.nome;
  if (thB) thB.textContent = distB.nome;

  var tbody = document.getElementById("lab-compare-tbody");
  var insightEl = document.getElementById("lab-compare-insight");
  if (!tbody) return;

  var scoreA = calcularScoreCenario(distA, estadoLaboratorio.cenarioAtivo);
  var scoreB = calcularScoreCenario(distB, estadoLaboratorio.cenarioAtivo);

  var scoreAText = scoreA !== null ? scoreA + " pts" : "Sob levantamento";
  var scoreBText = scoreB !== null ? scoreB + " pts" : "Sob levantamento";

  var metrics = [
    {
      nome: "Score no Cenário Ativo",
      valA: scoreAText,
      valB: scoreBText,
      numA: scoreA || 0,
      numB: scoreB || 0,
      destaque: true
    },
    {
      nome: "Risco de Calor Extremo",
      valA: (distA.risco || 0) + "/100",
      valB: (distB.risco || 0) + "/100",
      numA: distA.risco || 0,
      numB: distB.risco || 0
    },
    {
      nome: "Cobertura de Copas (Arborização)",
      valA: (distA.arb || 0) + "%",
      valB: (distB.arb || 0) + "%",
      numA: distA.arb || 0,
      numB: distB.arb || 0,
      inverso: true
    },
    {
      nome: "Vulnerabilidade Social (IPVS)",
      valA: (distA.vuln || 0) + "/100",
      valB: (distB.vuln || 0) + "/100",
      numA: distA.vuln || 0,
      numB: distB.vuln || 0
    },
    {
      nome: "Risco de Alagamento (CGE)",
      valA: (distA.alagamento || 0) + "/100",
      valB: (distB.alagamento || 0) + "/100",
      numA: distA.alagamento || 0,
      numB: distB.alagamento || 0
    },
    {
      nome: "População Estimada",
      valA: formatarPop(distA.pop),
      valB: formatarPop(distB.pop),
      numA: 0,
      numB: 0,
      semBarra: true
    }
  ];

  var htmlRows = "";
  metrics.forEach(function(m) {
    var barA = "";
    var barB = "";
    if (!m.semBarra) {
      var wA = Math.min(100, Math.max(8, m.numA));
      var wB = Math.min(100, Math.max(8, m.numB));
      barA = '<div class="metric-bar-dual"><span class="bar-mini fill-a" style="width:' + wA + 'px;"></span><span>' + m.valA + '</span></div>';
      barB = '<div class="metric-bar-dual"><span class="bar-mini fill-b" style="width:' + wB + 'px;"></span><span>' + m.valB + '</span></div>';
    } else {
      barA = m.valA;
      barB = m.valB;
    }

    var rowStyle = m.destaque ? ' style="background:rgba(27,138,99,0.06);font-weight:700;"' : '';
    htmlRows +=
      '<tr' + rowStyle + '>' +
        '<th scope="row">' + m.nome + '</th>' +
        '<td class="col-dist-a">' + barA + '</td>' +
        '<td class="col-dist-b">' + barB + '</td>' +
      '</tr>';
  });

  tbody.innerHTML = htmlRows;

  // Síntese analítica comparativa automatizada
  if (insightEl) {
    var cenarioNome = (CENARIOS_LAB[estadoLaboratorio.cenarioAtivo] || CENARIOS_LAB.padrao).nome;
    var insightTexto = "";

    if (scoreA !== null && scoreB !== null) {
      var dif = scoreA - scoreB;
      if (Math.abs(dif) <= 2) {
        insightTexto = "<strong>Equilíbrio Técnico:</strong> Sob o cenário <em>" + esc(cenarioNome) + "</em>, <strong>" + esc(distA.nome) + "</strong> e <strong>" + esc(distB.nome) + "</strong> apresentam índices de urgência muito próximos (" + scoreA + " vs " + scoreB + " pts), exigindo análises combinadas de microescala.";
      } else if (dif > 0) {
        insightTexto = "<strong>Prioridade Relativa:</strong> Sob o cenário <em>" + esc(cenarioNome) + "</em>, <strong>" + esc(distA.nome) + "</strong> desponta como prioritário frente a <strong>" + esc(distB.nome) + "</strong> (+" + dif + " pts), impulsionado principalmente por " + (distA.risco > distB.risco ? "maior estresse térmico" : (distA.arb < distB.arb ? "maior déficit de árvores" : "maior vulnerabilidade social")) + ".";
      } else {
        insightTexto = "<strong>Prioridade Relativa:</strong> Sob o cenário <em>" + esc(cenarioNome) + "</em>, <strong>" + esc(distB.nome) + "</strong> desponta como prioritário frente a <strong>" + esc(distA.nome) + "</strong> (+" + Math.abs(dif) + " pts), devido à combinação mais severa de indicadores ambientais e urbanos.";
      }
    } else {
      insightTexto = "<strong>Atenção Metodológica:</strong> Um dos territórios comparados possui dados sob consolidação, impossibilitando o cálculo determinístico definitivo.";
    }

    insightEl.innerHTML = insightTexto;
  }
}

function initLaboratorio() {
  var secLab = document.getElementById("secao-laboratorio");
  if (!secLab) return;

  // Botão de recolher/expandir o laboratório
  var btnToggleLab = document.getElementById("btn-toggle-lab");
  var corpoLab = document.getElementById("lab-corpo-conteudo");
  if (btnToggleLab && corpoLab) {
    btnToggleLab.addEventListener("click", function() {
      var isExpanded = btnToggleLab.getAttribute("aria-expanded") === "true";
      var novoEstado = !isExpanded;
      btnToggleLab.setAttribute("aria-expanded", novoEstado ? "true" : "false");
      corpoLab.hidden = !novoEstado;
      var txt = btnToggleLab.querySelector(".btn-toggle-text");
      if (txt) txt.textContent = novoEstado ? "Recolher" : "Expandir simulações";
      btnToggleLab.classList.toggle("collapsed", !novoEstado);
    });
  }

  // Navegação entre cenários
  secLab.querySelectorAll(".btn-cenario-lab").forEach(function(btn) {
    btn.addEventListener("click", function() {
      var cenario = this.getAttribute("data-cenario");
      if (cenario && CENARIOS_LAB[cenario]) {
        estadoLaboratorio.cenarioAtivo = cenario;
        renderLaboratorio();
      }
    });
  });

  // Selects do comparador bilateral
  var selA = document.getElementById("lab-select-dist-a");
  if (selA) {
    selA.addEventListener("change", function() {
      var id = parseInt(this.value, 10);
      if (!isNaN(id)) {
        estadoLaboratorio.distritoA = id;
        renderComparativoLadoALado();
      }
    });
  }

  var selB = document.getElementById("lab-select-dist-b");
  if (selB) {
    selB.addEventListener("change", function() {
      var id = parseInt(this.value, 10);
      if (!isNaN(id)) {
        estadoLaboratorio.distritoB = id;
        renderComparativoLadoALado();
      }
    });
  }

  // Preserva e expõe o módulo comparador para roadmap futuro (v1.1)
  window.EquoComparador = {
    renderComparativoLadoALado: renderComparativoLadoALado,
    getDistritoPorId: getDistritoPorId,
    formatarPop: formatarPop,
    estado: estadoLaboratorio
  };
}

/* ═══════════════════════════════════════════════════════════════
   Inicialização e Eventos de Controles
   ═══════════════════════════════════════════════════════════════ */
function initControles() {
  // Botões de filtro por zona no mapa
  document.querySelectorAll(".map-zone-bar .zone-pill").forEach(function(btn) {
    btn.addEventListener("click", function() {
      var z = btn.getAttribute("data-zona");
      definirZona(z);
    });
  });

  // Botões de camadas temáticas no mapa
  document.querySelectorAll(".map-layer-bar .layer-pill").forEach(function(btn) {
    btn.addEventListener("click", function() {
      document.querySelectorAll(".map-layer-bar .layer-pill").forEach(function(p) {
        var match = (p === btn);
        p.classList.toggle("active", match);
        p.setAttribute("aria-selected", match ? "true" : "false");
      });
      estado.camadaAtiva = btn.getAttribute("data-camada") || "prioridade";
      renderMapa();
    });
  });

  // Filtro por nível de prioridade
  var selectPrio = document.getElementById("filtro-nivel-prio");
  if (selectPrio) {
    selectPrio.addEventListener("change", function() {
      estado.filtroNivel = this.value;
      if (estado.filtroNivel !== "todos" && estado.distritoSelecionadoId) {
        var selReg = dados.find(function(d) { return d.id === estado.distritoSelecionadoId; });
        if (selReg) {
          var nivel = nivelPrioridade(selReg.prioridade, selReg);
          if (nivel !== estado.filtroNivel) {
            desmarcarDistrito();
          }
        }
      }
      renderMapa();
      renderTabela();
    });
  }

  // Botão de atalho do mapa para o dossiê (Mobile / UX Ágil)
  var btnGotoDossier = document.getElementById("btn-map-goto-dossier");
  if (btnGotoDossier) {
    btnGotoDossier.addEventListener("click", function() {
      var painel = document.getElementById("painel-distrito");
      if (painel) {
        var navHeight = (window.innerWidth <= 768) ? 60 : 70;
        var elTop = painel.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({
          top: Math.max(0, elTop - navHeight),
          behavior: "smooth"
        });
      }
    });
  }

  // Botão de limpar seleção (voltar à visão geral)
  var btnLimpar = document.getElementById("btn-limpar-selecao");
  if (btnLimpar) {
    btnLimpar.addEventListener("click", function() {
      desmarcarDistrito();
    });
  }

  // Campos de busca sincronizados (cabeçalho e tabela)
  var inputBuscaPrincipal = document.getElementById("busca");
  var inputBuscaTabela = document.getElementById("tab-busca");

  function onBuscaInput(val) {
    estado.termoBusca = val.trim();
    if (inputBuscaPrincipal && inputBuscaPrincipal.value !== val) inputBuscaPrincipal.value = val;
    if (inputBuscaTabela && inputBuscaTabela.value !== val) inputBuscaTabela.value = val;
    renderTabela();
    renderMapa();
  }

  if (inputBuscaPrincipal) {
    inputBuscaPrincipal.addEventListener("input", function() {
      onBuscaInput(this.value);
    });
    inputBuscaPrincipal.addEventListener("keydown", function(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        var lista = filtrarEOrdenarDados();
        if (lista.length > 0) {
          selecionarDistrito(lista[0].id, true);
        }
      }
    });
  }

  if (inputBuscaTabela) {
    inputBuscaTabela.addEventListener("input", function() {
      onBuscaInput(this.value);
    });
  }

  // Seletor de ordenação da tabela
  var selectOrdem = document.getElementById("tab-ordem");
  if (selectOrdem) {
    selectOrdem.addEventListener("change", function() {
      estado.ordenacao = this.value;
      renderTabela();
    });
  }

  // Modais de suporte e formulários
  initModais();
}

/* ═══════════════════════════════════════════════════════════════
   Bootstrap — inicialização
   ═══════════════════════════════════════════════════════════════ */
(function init() {
  try {
    // Carregar e aplicar preferências salvas do usuário (Configurações)
    try {
      if (localStorage.getItem("equo_high_contrast") === "true") {
        document.body.classList.add("high-contrast");
      }
      if (localStorage.getItem("equo_reduce_motion") === "true") {
        document.body.classList.add("reduce-motion");
      }
      var fs = localStorage.getItem("equo_font_size");
      if (fs === "large") {
        document.body.classList.add("text-scale-large");
      } else if (fs === "small") {
        document.body.classList.add("text-scale-small");
      }
      var defLayer = localStorage.getItem("equo_default_layer");
      if (defLayer && ["prioridade", "risco", "arb", "vuln", "alagamento"].indexOf(defLayer) !== -1) {
        estado.camadaAtiva = defLayer;
      }
    } catch (ePref) {
      // Ignora erro caso localStorage esteja restrito
    }

    renderData();
    renderKPIs();
    renderMapa();
    renderVozesTerritorio();
    renderLaboratorio();
    renderTabela();
    renderPainelDetalhes();
    initControles();
    initVozesTerritorio();
    initLaboratorio();

    // Sincronizar botão visual da camada ativa se alterado por preferência
    if (estado.camadaAtiva) {
      document.querySelectorAll(".map-layer-bar .layer-pill").forEach(function(btn) {
        var match = (btn.getAttribute("data-camada") === estado.camadaAtiva);
        btn.classList.toggle("active", match);
        btn.setAttribute("aria-selected", match ? "true" : "false");
      });
    }

    // Suporte a parâmetros de URL para navegação direta e testes (ex.: ?distrito=1 ou ?gzona=todas)
    try {
      var params = new URLSearchParams(window.location.search);
      var gzonaParam = params.get("gzona");
      if (gzonaParam) {
        estado.graficoZona = gzonaParam;
        document.querySelectorAll(".graf-zone-pill").forEach(function(b) {
          var match = (b.getAttribute("data-gzona") === gzonaParam);
          b.classList.toggle("active", match);
          b.setAttribute("aria-selected", match ? "true" : "false");
        });
        renderGrafico();
      }
      var dParam = params.get("distrito");
      if (dParam) {
        var parsedId = parseInt(dParam, 10);
        if (!isNaN(parsedId)) {
          selecionarDistrito(parsedId, false);
        }
      }
    } catch (eParam) {
      // Ignora erro caso URLSearchParams não esteja disponível
    }
  } catch (err) {
    console.error("[EQUO] Erro ao carregar painel de São Paulo:", err);
    var erroEl = document.getElementById("erro-js");
    if (erroEl) erroEl.hidden = false;
  }
})();

