/**
 * Textos do site em 3 idiomas: português (original do casal), inglês e
 * árabe (traduções feitas pelo Claude — vale uma revisão de alguém nativo,
 * principalmente no árabe). Nomes de lugares, bairros e marcas não são
 * traduzidos.
 *
 * Rotas: "/" = português, "/en" = inglês, "/ar" = árabe (da direita pra
 * esquerda, `dir="rtl"`, fontes árabes — ver app/globals.css).
 */

export type Locale = "pt" | "en" | "ar";

export const LOCALES: { id: Locale; name: string; short: string; href: string; lang: string; dir: "ltr" | "rtl" }[] = [
  { id: "pt", name: "Português", short: "PT", href: "/", lang: "pt-BR", dir: "ltr" },
  { id: "en", name: "English", short: "EN", href: "/en", lang: "en", dir: "ltr" },
  { id: "ar", name: "العربية", short: "ع", href: "/ar", lang: "ar", dir: "rtl" },
];

export function localeInfo(locale: Locale) {
  return LOCALES.find((l) => l.id === locale)!;
}

type Place = { name: string; desc: string };
type Group = { title: string; places: Place[] };

export type Dictionary = {
  meta: { title: string; description: string };
  hero: { h1: string; loading: string; ready: string; scroll: string };
  nav: {
    historia: string;
    evento: string;
    dresscode: string;
    presentes: string;
    hospedagem: string;
    dicas: string;
    comoChegar: string;
    galeria: string;
    rsvp: string;
    openMenu: string;
    home: string;
    language: string;
  };
  story: { eyebrow: string; title: string; chapters: [string, string, string, string, string]; closing: string };
  event: {
    eyebrow: string;
    title: string;
    lead: string;
    where: string;
    /** títulos das sub-seções "Onde será" e "Itinerário" + selo de aviso */
    whereTitle: string;
    importantLabel: string;
    facadeAlt: string;
    venue: [string, string];
    address: [string, string];
    maps: string;
    waze: string;
    calendar: string;
    /** card "Reserve a data": título e nota */
    saveTitle: string;
    countdown: { many: [string, string]; one: [string, string]; today: string };
    saveNote: string;
    calendarTitle: string;
    calendarDetails: string;
    parkingTitle: string;
    parking: string;
    accessTitle: string;
    access: string;
    itineraryTitle: string;
    itinerary: { time: string; title: string; note: string }[];
    quoteTitle: string;
    quote: string;
  };
  dress: {
    eyebrow: string;
    title: string;
    lead: string;
    herTitle: string;
    her: [string, string];
    himTitle: string;
    him: [string, string];
    paletteTitle: string;
    paletteLead: string;
    families: Record<"amarelo" | "pessego" | "terracota" | "caramelo" | "salvia" | "linho" | "ardosia", string>;
    paletteGroup: string;
    paletteHint: string;
    paletteRange: string;
    base: string;
    lighter: string;
    darker: string;
    askTitle: string;
    avoidName: string;
    avoidWhy: string;
    climate: string;
  };
  gift: {
    title: string;
    sub: string;
    lead: string;
    cta: string;
    pageTitle: string;
    back: string;
    newTab: string;
    newTabLabel: string;
    fallback: string;
    iframeTitle: string;
  };
  /** Chamada "Confirmar presença" (antes do Dress code e no rodapé) e a página /confirmacao-de-presenca. */
  rsvp: {
    title: string;
    lead: string;
    cta: string;
    pageTitle: string;
    newTabLabel: string;
    fallback: string;
    iframeTitle: string;
  };
  /** Card "Em breve: fotos do pré-wedding" (sem botão). */
  prewedding: { title: string; sub: string; lead: string };
  /** Mapa "Onde ficar e aproveitar" (#hospedagem): filtros, cards e controles. */
  around: {
    eyebrow: string;
    title: string;
    lead: string;
    filters: { all: string; hotel: string; cafe: string; restaurante: string; shopping: string; beleza: string };
    venue: string;
    /** "{km}" é trocado pela distância, ex.: "1,2 km". */
    distance: string;
    straight: string;
    route: string;
    mapLabel: string;
    zoomIn: string;
    zoomOut: string;
    recenter: string;
    hotelDesc: Record<string, string>;
    notesTitle: string;
    noteFoodTitle: string;
    /** Página de cada lugar (/lugares/<id>). "{name}" é trocado pelo nome do lugar. */
    detail: {
      back: string;
      open: string;
      showOnMap: string;
      openMaps: string;
      more: string;
      metaTitle: string;
      metaDescription: string;
      /** Cardápio (quando o lugar tem). "{date}" vira o mês da foto do cardápio; "{n}", o número de itens. */
      menuTitle: string;
      menuFood: string;
      menuDrinks: string;
      menuNote: string;
      menuCount: string;
    };
  };
  stay: {
    eyebrow: string;
    title: string;
    lead: string;
    airbnbTitle: string;
    airbnb: string;
    landmarksTitle: string;
    landmarks: string[];
    hotelsTitle: string;
    hotelsLead: string;
    arriveEyebrow: string;
    arriveTitle: string;
    /** Seletor "Como você vai chegar?" + trajeto de metrô de cada chegada (ver lib/content/metro.ts). */
    arrival: {
      question: string;
      lead: string;
      tabs: Record<"congonhas" | "guarulhos" | "tiete", string>;
      routes: Record<
        "congonhas" | "guarulhos" | "tiete",
        {
          title: string;
          lead: string;
          origin: string;
          originSub: string;
          steps: string[];
          time: string;
          /** Dica em texto miúdo (vazia quando o aviso vai no card "Importante"). */
          tip: string;
          /** Avisos no card "Importante" (mesmo do Onde será). */
          alerts?: { icon: "clock" | "car" | "ticket"; title: string; text: string }[];
          /** Dicas no card "Bom saber" (mesmo visual, rótulo com "i"). */
          notes?: { icon: "clock" | "car" | "ticket"; title: string; text: string }[];
        }
      >;
      importantLabel: string;
      goodLabel: string;
      /** Rótulos do mapa. "{origin}", "{line}" e "{n}" são trocados. */
      metro: {
        mapLabel: string;
        lines: Record<"l1" | "l5" | "l13" | "l17", string>;
        toward: string;
        board: string;
        transfer: string;
        transferSub: string;
        getOff: string;
        getOffSub: string;
        stops: string;
        ride: string;
      };
    };
  };
  tips: {
    eyebrow: string;
    title: string;
    lead: string;
    food: [Group, Group, Group];
    foodNote: string;
    beautyEyebrow: string;
    beautyTitle: string;
    beautyLead: string;
    beauty: [Group, Group];
    beautyNote: string;
  };
  /** `credit`: texto antes do link "Caáju Design Ltda." no rodapé fininho. */
  footer: { title: string; signature: string; credit: string };
};

const pt: Dictionary = {
  meta: {
    title: "Gabriela & Emanuel — Nosso casamento",
    description: "Confirme presença, envie uma foto ou mensagem e conheça os detalhes da nossa celebração.",
  },
  hero: {
    h1: "Gabriela & Emanuel — vamos nos casar em 17 de abril de 2027",
    loading: "Preparando a pintura:",
    ready: "Pronto",
    scroll: "Role para baixo",
  },
  nav: {
    historia: "Nossa história",
    evento: "O grande dia",
    dresscode: "Dresscode",
    presentes: "Presenteie",
    hospedagem: "Hospedagem e dicas",
    dicas: "Dicas da região",
    comoChegar: "Como chegar",
    galeria: "Galeria",
    rsvp: "RSVP",
    openMenu: "Abrir menu",
    home: "Gabriela & Emanuel — voltar ao início",
    language: "Idioma",
  },
  story: {
    eyebrow: "Nossa história",
    title: "O amor deu uma volta ao mundo para encontrar a gente.",
    chapters: [
      "Nossa história começou com um desencontro: estivemos em Cape Town, mas enquanto um voltava para casa, o outro acabava de chegar. Ainda não era a nossa hora.",
      "De lá, trouxemos uma grande amiga em comum, que depois nos apresentou do jeito mais despretensioso possível: em um grupo criado por acidente no Instagram. Ela talvez não soubesse, mas estava inaugurando uma carreira de cupido.",
      "Uma conversa puxou outra, a curiosidade virou vontade de estar perto e um convite para viajar com amigos ganhou outros encantos. Entre um café, um passeio e um beijo antes do forró, começamos a descobrir o que nenhum dos dois tinha planejado.",
      "Vieram as viagens para se ver, a saudade e as conversas sinceras que foram abrindo espaço para o amor. Até que estar juntos deixou de ser o plano para o próximo fim de semana e virou o plano para a vida.",
      "O endereço passou a ser o mesmo, os sonhos ganharam um “nós” e, em poucos meses, o casamento já tinha data. Para um começo tão despretensioso, até que aquele grupo rendeu.",
    ],
    closing: "Agora, queremos reunir quem a gente ama para celebrar essa história e viver com vocês um pedacinho dela.",
  },
  event: {
    eyebrow: "O grande dia",
    title: "Nosso encontro está marcado",
    lead: "Sábado, 17 de abril de 2027",
    where: "Onde",
    whereTitle: "Onde será",
    importantLabel: "Importante",
    facadeAlt: "Fachada do condomínio Square, com duas torres e palmeiras na entrada",
    venue: ["Ed. Square 2", "Salão de Festas, Andar “L”"],
    address: ["Rua Luís Correia de Melo, 86", "Chácara Santo Antônio · São Paulo · CEP 04726-220"],
    maps: "Google Maps",
    waze: "Waze",
    calendar: "Salvar na agenda",
    saveTitle: "Reserve a data",
    countdown: { many: ["Faltam", "dias"], one: ["Falta", "dia"], today: "É hoje!" },
    saveNote: "A partir das 15h30, em São Paulo. Salve na sua agenda e venha celebrar com a gente!",
    calendarTitle: "Casamento Gabriela & Emanuel",
    calendarDetails: "15h30 chegada · 16h cerimônia · 16h30 recepção · 21h30 encerramento",
    parkingTitle: "Estacionamento",
    parking: "O estacionamento é na rua e as vagas podem ser disputadas. Se puder, venha de carro de aplicativo.",
    accessTitle: "Acesso",
    access: "O casamento será em um condomínio. Enviaremos as orientações de entrada mais perto da data.",
    itineraryTitle: "Itinerário",
    itinerary: [
      { time: "15h30", title: "Chegada dos convidados", note: "Chegue com calma pra se acomodar antes da cerimônia." },
      { time: "16h", title: "Cerimônia", note: "O momento do sim." },
      { time: "16h30", title: "Recepção e celebração", note: "Boa comida, boas conversas, música e abraços." },
      { time: "21h30", title: "Encerramento", note: "Fim da festa — e o começo de muitas lembranças." },
    ],
    quoteTitle: "Boa comida, boas conversas e pessoas queridas.",
    quote:
      "Sonhamos com uma celebração pequena, acolhedora e com tempo para estar junto de verdade. Vai ter música, risadas, abraços e espaço para novos encontros.",
  },
  dress: {
    eyebrow: "Dress code",
    title: "Esporte fino",
    lead: "Queremos todo mundo lindo, confortável e com vontade de dançar. Pense em tecidos leves e elegantes, que combinem com um fim de tarde de outono em São Paulo.",
    herTitle: "Para elas",
    her: [
      "Vestidos midi ou longos, macacões e conjuntos de alfaiataria. Tecidos fluidos, como seda, crepe, linho e viscose, caem muito bem.",
      "No pé, vale o que deixar você dançar a noite toda: salto bloco, sandália ou sapatilha.",
    ],
    himTitle: "Para eles",
    him: [
      "Calça de alfaiataria ou de sarja com camisa social ou de linho. O blazer é bem-vindo e a gravata é opcional.",
      "Sapato social, loafer ou mocassim. A bermuda e o tênis ficam para outro dia.",
    ],
    paletteTitle: "A paleta do nosso dia",
    paletteLead:
      "Tons suaves e terrosos, como numa aquarela. Escolha uma cor e brinque com os tons dela: do mais claro ao mais escuro, todos combinam com a gente.",
    families: {
      amarelo: "Amarelo",
      pessego: "Pêssego",
      terracota: "Terracota",
      caramelo: "Caramelo",
      salvia: "Sálvia",
      linho: "Linho",
      ardosia: "Ardósia",
    },
    paletteGroup: "Cores da paleta",
    paletteHint: "Toque numa cor para ver os tons, do mais claro ao mais escuro.",
    paletteRange: "do mais claro ao mais escuro",
    base: "base",
    lighter: "mais claro",
    darker: "mais escuro",
    askTitle: "Pedimos com carinho",
    avoidName: "Branco e off-white",
    avoidWhy: "ficam para a noiva",
    climate: "Em abril, as noites em São Paulo costumam ser mais fresquinhas: leve um casaquinho ou uma pashmina.",
  },
  prewedding: {
    title: "Pré-wedding",
    sub: "Em breve",
    lead: "Estamos preparando as fotos do nosso pré-wedding com muito carinho. Logo, logo elas aparecem por aqui!",
  },
  gift: {
    title: "Presenteie os noivos",
    sub: "Lista de presentes",
    lead: "Sua presença é o nosso maior presente. Mas, se quiser nos mimar, preparamos uma lista com muito carinho.",
    cta: "Ver lista de presentes",
    pageTitle: "Lista de presentes",
    back: "Voltar",
    newTab: "Abrir em outra aba",
    newTabLabel: "Abrir a lista em outra aba",
    fallback: "Se a lista não aparecer, use “Abrir em outra aba” lá em cima.",
    iframeTitle: "Lista de presentes de Gabriela & Emanuel",
  },
  rsvp: {
    title: "Você vem viver esse dia com a gente?",
    lead: "Estamos preparando tudo com muito carinho e queremos saber se podemos contar com você.",
    cta: "Confirmar presença",
    pageTitle: "Confirmação de presença",
    newTabLabel: "Abrir a confirmação em outra aba",
    fallback: "Se o formulário não aparecer, use “Abrir em outra aba” lá em cima.",
    iframeTitle: "Confirmação de presença no casamento de Gabriela & Emanuel",
  },
  around: {
    eyebrow: "Hospedagem e dicas",
    title: "Onde ficar e aproveitar",
    lead: "O salão fica na Chácara Santo Antônio, Zona Sul de São Paulo. No mapa estão os lugares que separamos por perto: onde se hospedar, tomar um café, comer, passear no shopping e se arrumar para a festa.",
    filters: { all: "Todos", hotel: "Hotéis", cafe: "Cafés e padarias", restaurante: "Restaurantes", shopping: "Shoppings", beleza: "Salões e barbearias" },
    venue: "Nosso casamento",
    distance: "{km} do salão",
    straight: "em linha reta",
    route: "Ver rota",
    mapLabel: "Mapa da região do casamento com os lugares recomendados",
    zoomIn: "Aproximar",
    zoomOut: "Afastar",
    recenter: "Voltar para o salão",
    hotelDesc: {
      intercity: "Hotel executivo na Av. das Nações Unidas, perto da estação Granja Julieta.",
      transamerica: "Hotel executivo no próprio bairro do casamento.",
      novotel: "Hotel na região da Berrini, com restaurante e boa estrutura.",
      ibis: "Opção econômica ao lado do MorumbiShopping.",
    },
    notesTitle: "Bom saber",
    noteFoodTitle: "Horários e delivery",
    detail: {
      back: "Voltar",
      open: "Ver detalhes de {name}",
      showOnMap: "Mostrar no mapa",
      openMaps: "Abrir no Google Maps",
      more: "Outras opções por perto",
      metaTitle: "{name} — Gabriela & Emanuel",
      metaDescription: "{name}: uma das dicas de Gabriela & Emanuel perto do salão do casamento, com mapa e rota.",
      menuTitle: "Cardápio",
      menuFood: "Para comer",
      menuDrinks: "Para beber",
      menuNote: "Valores do cardápio impresso em {date}, podem mudar.",
      menuCount: "{n} itens",
    },
  },
  stay: {
    eyebrow: "Hospedagem",
    title: "Onde se hospedar",
    lead: "Nosso casamento será na Zona Sul de São Paulo, na Rua Luís Correia de Melo. Para ficar por perto, procure hospedagens nestes bairros:",
    airbnbTitle: "Airbnb",
    airbnb: "Na busca pelo Airbnb, use o mapa e confira o trajeto até o endereço do casamento antes de reservar.",
    landmarksTitle: "Referências da região",
    landmarks: [
      "MorumbiShopping",
      "Shopping Parque da Cidade",
      "Carrefour da Avenida das Nações Unidas",
      "Estação Granja Julieta — Linha 9–Esmeralda",
      "Estação Alto da Boa Vista — Linha 5–Lilás",
    ],
    hotelsTitle: "Prefere ficar em hotel?",
    hotelsLead: "Algumas opções na região para consultar:",
    arriveEyebrow: "Como chegar",
    arriveTitle: "Chegando em São Paulo",
    arrival: {
      question: "Como você vai chegar?",
      importantLabel: "Importante",
      goodLabel: "Bom saber",
      lead: "Escolha por onde você chega em São Paulo e veja o caminho de metrô até pertinho do casamento. Se puder escolher o voo, prefira Congonhas: é o aeroporto mais perto de nós.",
      tabs: { congonhas: "Aeroporto de Congonhas", guarulhos: "Aeroporto de Guarulhos", tiete: "Rodoviária do Tietê" },
      routes: {
        congonhas: {
          title: "De avião, por Congonhas",
          lead: "O aeroporto mais pertinho do casamento, com monotrilho saindo do próprio aeroporto e uma baldeação só:",
          origin: "Aeroporto de Congonhas",
          originSub: "Siga as placas do Metrô até a estação",
          steps: [
            "No desembarque, siga as placas do Metrô até a estação Aeroporto de Congonhas, da Linha 17-Ouro (o monotrilho).",
            "Embarque sentido Morumbi e desça em Campo Belo (3 estações).",
            "Em Campo Belo, faça a baldeação para a Linha 5-Lilás, sentido Capão Redondo.",
            "Desça em Alto da Boa Vista (3 estações).",
            "De lá, pegue um Uber ou 99 até sua hospedagem.",
          ],
          time: "Cerca de 30 min de metrô",
          tip: "",
          alerts: [
            {
              icon: "clock",
              title: "Horário da Linha 17-Ouro",
              text: "A linha é nova (abriu em 2026) e começou funcionando só das 10h às 15h. Confira o horário antes de viajar: se o seu voo chegar fora dele, venha de carro.",
            },
            { icon: "car", title: "De Uber ou 99", text: "Direto do aeroporto até a região do casamento são uns 20 a 30 minutos." },
          ],
        },
        guarulhos: {
          title: "De avião, por Guarulhos",
          lead: "Fica mais longe, mas dá pra vir de trem e metrô, com duas baldeações:",
          origin: "Aeroporto de Guarulhos",
          originSub: "Aeromóvel ou ônibus gratuito até a estação",
          steps: [
            "Dos terminais, pegue o Aeromóvel ou o ônibus gratuito até a estação Aeroporto-Guarulhos, da CPTM.",
            "Embarque no Expresso Aeroporto (Linha 13-Jade) e desça na Luz (cerca de 35 min).",
            "Na Luz, faça a baldeação para a Linha 1-Azul, sentido Jabaquara, e desça em Santa Cruz (9 estações).",
            "Em Santa Cruz, troque para a Linha 5-Lilás, sentido Capão Redondo, e desça em Alto da Boa Vista (8 estações).",
            "De lá, pegue um Uber ou 99 até sua hospedagem.",
          ],
          time: "Cerca de 1h30 a 2h",
          tip: "",
          notes: [
            { icon: "clock", title: "Expresso Aeroporto", text: "Sai de hora em hora: confira os horários no site da CPTM antes de embarcar." },
            { icon: "car", title: "Com muita mala", text: "Uber ou 99 pode compensar: de 1h a 1h30 até a região do casamento, dependendo do trânsito." },
          ],
        },
        tiete: {
          title: "De ônibus, pela Rodoviária do Tietê",
          lead: "Dá pra vir de metrô até pertinho da gente, com uma baldeação só:",
          origin: "Rodoviária do Tietê",
          originSub: "Passarela até o metrô",
          steps: [
            "Na rodoviária, siga as placas do Metrô: a estação Portuguesa-Tietê é ligada ao terminal por uma passarela.",
            "Pegue a Linha 1-Azul, sentido Jabaquara, e desça em Santa Cruz (12 estações).",
            "Em Santa Cruz, siga as placas da Linha 5-Lilás e embarque sentido Capão Redondo. A baldeação é dentro da estação, sem pagar de novo.",
            "Desça em Alto da Boa Vista (8 estações).",
            "De lá, pegue um Uber ou 99 até sua hospedagem.",
          ],
          time: "Cerca de 45 min de metrô",
          tip: "",
          notes: [
            { icon: "ticket", title: "Bilhete", text: "Compre nas bilheterias ou nos totens da estação Portuguesa-Tietê." },
            { icon: "clock", title: "Horário de pico", text: "Se estiver com malas, evite das 7h às 9h e das 17h às 19h." },
          ],
        },
      },
      metro: {
        mapLabel: "Mapa do trajeto de {origin} até a estação Alto da Boa Vista",
        lines: { l1: "Linha 1 · Azul", l5: "Linha 5 · Lilás", l13: "Expresso Aeroporto · Linha 13", l17: "Linha 17 · Ouro" },
        toward: "sentido",
        board: "Embarque aqui",
        transfer: "Baldeação",
        transferSub: "Troque para a {line}",
        getOff: "Desça aqui",
        getOffSub: "Mais perto do casamento",
        stops: "{n} estações",
        ride: "Uber ou 99 até a hospedagem",
      },
    },
  },
  tips: {
    eyebrow: "Dicas da região",
    title: "Onde comer por perto",
    lead: "Para quem chegar antes ou ficar mais alguns dias, aqui vão algumas dicas para comer por perto!",
    food: [
      {
        title: "Restaurantes e botecos",
        places: [
          {
            name: "Casarão de Minas",
            desc: "Comida mineira para comer no local ou pedir pelo iFood. Nossa dica: os pratos executivos são bem servidos e, dependendo da fome, dão para duas pessoas!",
          },
          { name: "Dumas Parrillaria", desc: "Para quem gosta de comida de bar e espetinhos." },
          { name: "Parrillaria Bella Julieta", desc: "Parrilla com carnes na brasa, pertinho do salão." },
          { name: "Mate Doce", desc: "Churrascaria e chopperia com pratos individuais, carnes para dividir, porções e pizzas." },
          { name: "Boteco Vila Cruzeiro", desc: "Uma opção para petiscar e conversar sem pressa." },
          { name: "Boteco São Paulo — Vila Cruzeiro", desc: "Outra alternativa de boteco no bairro." },
        ],
      },
      {
        title: "Café da manhã ou um lanche",
        places: [
          { name: "Padaria Flor das Américas", desc: "Para tomar um café e fazer uma pausa para um lanche." },
          {
            name: "Giga Atacado",
            desc: "Além de mercado, tem padaria. Prático para tomar um café e aproveitar para comprar o que precisar para a hospedagem.",
          },
        ],
      },
      {
        title: "Shoppings e praças de alimentação",
        places: [
          { name: "Shopping Parque da Cidade", desc: "Opções de refeições, lanches e cafés." },
          { name: "MorumbiShopping", desc: "Praça de alimentação e uma variedade de restaurantes." },
          { name: "Shopping Market Place", desc: "Praça de alimentação e restaurantes, pertinho do MorumbiShopping." },
        ],
      },
    ],
    foodNote:
      "Confira os horários antes de sair e, para pedidos por delivery, a disponibilidade de entrega no endereço da sua hospedagem.",
    beautyEyebrow: "Salões de beleza e barbearias",
    beautyTitle: "Uma ajuda com a produção",
    beautyLead: "Quer uma ajuda com a produção para o casamento? Separamos algumas opções na região para consultar e agendar!",
    beauty: [
      {
        title: "Cabelo, maquiagem e unhas",
        places: [
          { name: "Ritualle", desc: "Vila Cruzeiro — salão de beleza e estética na região." },
          { name: "Gerferson Lima", desc: "Granja Julieta — salão especializado em cabelos e mechas, na Rua Booker Pittman, 57." },
          {
            name: "Jacques Janine",
            desc: "Granja Julieta — escova, penteados, maquiagem, manicure e pedicure. Também oferece corte masculino e barba.",
          },
          { name: "Espaço Dharma", desc: "Vila Cruzeiro — serviços de cabelo, escova, manicure e pedicure. Também conta com barbearia." },
        ],
      },
      {
        title: "Barbearias",
        places: [
          { name: "Tarantino", desc: "Chácara Santo Antônio — corte de cabelo, barba e visagismo." },
          { name: "Corleone", desc: "MorumbiShopping — corte de cabelo e cuidados com a barba." },
        ],
      },
    ],
    beautyNote:
      "Agende com antecedência e confirme os serviços, valores e tempo de atendimento. Nosso encontro começa às 15h30, então reserve uma folguinha para se vestir e chegar com calma! 🤍",
  },
  footer: { title: "Esperamos vocês para celebrar com a gente!", signature: "Com amor, Gabi e Manu", credit: "Site desenvolvido por" },
};

const en: Dictionary = {
  meta: {
    title: "Gabriela & Emanuel — Our wedding",
    description: "RSVP, send us a photo or a message and find all the details of our celebration.",
  },
  hero: {
    h1: "Gabriela & Emanuel — we're getting married on April 17, 2027",
    loading: "Preparing the painting:",
    ready: "Ready",
    scroll: "Scroll down",
  },
  nav: {
    historia: "Our story",
    evento: "The big day",
    dresscode: "Dress code",
    presentes: "Gifts",
    hospedagem: "Stay & tips",
    dicas: "Local tips",
    comoChegar: "Getting here",
    galeria: "Gallery",
    rsvp: "RSVP",
    openMenu: "Open menu",
    home: "Gabriela & Emanuel — back to the top",
    language: "Language",
  },
  story: {
    eyebrow: "Our story",
    title: "Love went around the world to find us.",
    chapters: [
      "Our story began with a near miss: we were both in Cape Town, but as one of us was heading home, the other had just arrived. It wasn't our time yet.",
      "From there, we brought home a dear friend in common, who later introduced us in the most unassuming way possible: in a group chat created by accident on Instagram. She may not have known it, but she was starting a career as a cupid.",
      "One conversation led to another, curiosity turned into wanting to be close, and an invitation to travel with friends took on a new charm. Between a coffee, a stroll and a kiss before the forró, we began to discover something neither of us had planned.",
      "Then came the trips to see each other, the missing each other, and the honest conversations that made room for love. Until being together stopped being the plan for next weekend and became the plan for life.",
      "We moved in together, our dreams became “ours” and, within a few months, the wedding had a date. For such an unassuming beginning, that group chat really paid off.",
    ],
    closing: "Now we want to gather the people we love to celebrate this story and share a little piece of it with you.",
  },
  event: {
    eyebrow: "The big day",
    title: "Save the date",
    lead: "Saturday, April 17, 2027",
    where: "Where",
    whereTitle: "Where it will be",
    importantLabel: "Important",
    facadeAlt: "Front of the Square condominium, with two towers and palm trees at the entrance",
    venue: ["Ed. Square 2", "Party Hall, Floor “L”"],
    address: ["Rua Luís Correia de Melo, 86", "Chácara Santo Antônio · São Paulo · Brazil · 04726-220"],
    maps: "Google Maps",
    waze: "Waze",
    calendar: "Add to calendar",
    saveTitle: "Save the date",
    countdown: { many: ["", "days to go"], one: ["", "day to go"], today: "It's today!" },
    saveNote: "From 3:30 pm, in São Paulo. Add it to your calendar and come celebrate with us!",
    calendarTitle: "Gabriela & Emanuel's wedding",
    calendarDetails: "3:30 pm arrival · 4 pm ceremony · 4:30 pm reception · 9:30 pm farewell",
    parkingTitle: "Parking",
    parking: "Parking is on the street and spots can be hard to find. If you can, come by Uber or 99.",
    accessTitle: "Access",
    access: "The wedding will take place in a residential building. We'll send the entry instructions closer to the date.",
    itineraryTitle: "Schedule",
    itinerary: [
      { time: "3:30 pm", title: "Guests arrive", note: "Arrive with time to settle in before the ceremony." },
      { time: "4:00 pm", title: "Ceremony", note: "The moment we say “I do”." },
      { time: "4:30 pm", title: "Reception & celebration", note: "Good food, good conversation, music and hugs." },
      { time: "9:30 pm", title: "Farewell", note: "The end of the party — and the start of many memories." },
    ],
    quoteTitle: "Good food, good conversation and people we love.",
    quote:
      "We dreamed of a small, warm celebration, with time to truly be together. There will be music, laughter, hugs and room for new friendships.",
  },
  dress: {
    eyebrow: "Dress code",
    title: "Smart casual",
    lead: "We want everyone to feel beautiful, comfortable and ready to dance. Think light, elegant fabrics that suit a late autumn afternoon in São Paulo.",
    herTitle: "For her",
    her: [
      "Midi or long dresses, jumpsuits and tailored sets. Flowing fabrics such as silk, crêpe, linen and viscose work beautifully.",
      "For shoes, choose whatever lets you dance all night: block heels, sandals or flats.",
    ],
    himTitle: "For him",
    him: [
      "Tailored or chino trousers with a dress shirt or a linen shirt. A blazer is welcome and a tie is optional.",
      "Dress shoes, loafers or moccasins. Save the shorts and sneakers for another day.",
    ],
    paletteTitle: "The palette of our day",
    paletteLead:
      "Soft, earthy tones, like a watercolor. Pick a color and play with its shades: from the lightest to the darkest, they all go with us.",
    families: {
      amarelo: "Yellow",
      pessego: "Peach",
      terracota: "Terracotta",
      caramelo: "Caramel",
      salvia: "Sage",
      linho: "Linen",
      ardosia: "Slate",
    },
    paletteGroup: "Palette colors",
    paletteHint: "Tap a color to see its shades, from lightest to darkest.",
    paletteRange: "from lightest to darkest",
    base: "base",
    lighter: "lighter",
    darker: "darker",
    askTitle: "A kind request",
    avoidName: "White and off-white",
    avoidWhy: "are for the bride",
    climate: "In April, evenings in São Paulo tend to be cool: bring a light jacket or a pashmina.",
  },
  prewedding: {
    title: "Pre-wedding",
    sub: "Coming soon",
    lead: "We are lovingly preparing our pre-wedding photos. They will be here very soon!",
  },
  gift: {
    title: "Gifts for the couple",
    sub: "Gift registry",
    lead: "Your presence is the greatest gift of all. But if you'd like to spoil us, we've put together a registry with lots of love.",
    cta: "See the gift registry",
    pageTitle: "Gift registry",
    back: "Back",
    newTab: "Open in a new tab",
    newTabLabel: "Open the registry in a new tab",
    fallback: "If the registry doesn't show up, use “Open in a new tab” above.",
    iframeTitle: "Gabriela & Emanuel's gift registry",
  },
  rsvp: {
    title: "Will you share this day with us?",
    lead: "We're preparing everything with lots of love and would love to know if we can count on you.",
    cta: "RSVP",
    pageTitle: "RSVP",
    newTabLabel: "Open the RSVP form in a new tab",
    fallback: "If the form doesn't show up, use “Open in a new tab” above.",
    iframeTitle: "RSVP for Gabriela & Emanuel's wedding",
  },
  around: {
    eyebrow: "Stay & local tips",
    title: "Where to stay and enjoy",
    lead: "The venue is in Chácara Santo Antônio, in the South Zone of São Paulo. The map shows the places we picked nearby: where to stay, grab a coffee, eat, go to the mall and get ready for the party.",
    filters: { all: "All", hotel: "Hotels", cafe: "Cafés & bakeries", restaurante: "Restaurants", shopping: "Malls", beleza: "Salons & barbers" },
    venue: "Our wedding",
    distance: "{km} from the venue",
    straight: "as the crow flies",
    route: "Directions",
    mapLabel: "Map of the wedding area with our recommended places",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    recenter: "Back to the venue",
    hotelDesc: {
      intercity: "Business hotel on Av. das Nações Unidas, near Granja Julieta station.",
      transamerica: "Business hotel in the wedding's own neighborhood.",
      novotel: "Hotel in the Berrini area, with a restaurant and good facilities.",
      ibis: "Budget option right next to MorumbiShopping.",
    },
    notesTitle: "Good to know",
    noteFoodTitle: "Opening hours & delivery",
    detail: {
      back: "Back",
      open: "See details for {name}",
      showOnMap: "Show on the map",
      openMaps: "Open in Google Maps",
      more: "Other options nearby",
      metaTitle: "{name} — Gabriela & Emanuel",
      metaDescription: "{name}: one of Gabriela & Emanuel's tips near the wedding venue, with a map and directions.",
      menuTitle: "Menu",
      menuFood: "To eat",
      menuDrinks: "To drink",
      menuNote: "Prices from the printed menu ({date}) and in Brazilian reais; they may change. Dish names are kept in Portuguese, as on the menu.",
      menuCount: "{n} items",
    },
  },
  stay: {
    eyebrow: "Where to stay",
    title: "Where to stay",
    lead: "Our wedding will be in the South Zone of São Paulo, on Rua Luís Correia de Melo. To stay nearby, look for places in these neighborhoods:",
    airbnbTitle: "Airbnb",
    airbnb: "When searching on Airbnb, use the map and check the route to the wedding address before booking.",
    landmarksTitle: "Landmarks in the area",
    landmarks: [
      "MorumbiShopping",
      "Shopping Parque da Cidade",
      "Carrefour on Avenida das Nações Unidas",
      "Granja Julieta station — Line 9–Emerald",
      "Alto da Boa Vista station — Line 5–Lilac",
    ],
    hotelsTitle: "Prefer a hotel?",
    hotelsLead: "A few options in the area:",
    arriveEyebrow: "Getting here",
    arriveTitle: "Arriving in São Paulo",
    arrival: {
      question: "How are you arriving?",
      importantLabel: "Important",
      goodLabel: "Good to know",
      lead: "Pick where you arrive in São Paulo and see the subway route to right near the wedding. If you can choose your flight, go for Congonhas: it's the airport closest to us.",
      tabs: { congonhas: "Congonhas Airport", guarulhos: "Guarulhos Airport", tiete: "Tietê Bus Terminal" },
      routes: {
        congonhas: {
          title: "By plane, via Congonhas",
          lead: "The airport closest to the wedding, with a monorail leaving from the airport itself and just one transfer:",
          origin: "Congonhas Airport",
          originSub: "Follow the Metrô signs to the station",
          steps: [
            "At arrivals, follow the Metrô signs to Aeroporto de Congonhas station, on Line 17-Gold (the monorail).",
            "Board towards Morumbi and get off at Campo Belo (3 stations).",
            "At Campo Belo, transfer to Line 5-Lilac towards Capão Redondo.",
            "Get off at Alto da Boa Vista (3 stations).",
            "From there, take an Uber or 99 to where you're staying.",
          ],
          time: "About 30 min by subway",
          tip: "",
          alerts: [
            {
              icon: "clock",
              title: "Line 17-Gold hours",
              text: "The line is new (opened in 2026) and started running only from 10am to 3pm. Check its hours before you travel: if your flight lands outside them, come by car.",
            },
            { icon: "car", title: "By Uber or 99", text: "Straight from the airport to the wedding area takes about 20 to 30 minutes." },
          ],
        },
        guarulhos: {
          title: "By plane, via Guarulhos",
          lead: "It's farther away, but you can come by train and subway, with two transfers:",
          origin: "Guarulhos Airport",
          originSub: "Aeromóvel people mover or free shuttle to the station",
          steps: [
            "From the terminals, take the Aeromóvel or the free shuttle bus to the CPTM Aeroporto-Guarulhos station.",
            "Board the Airport Express (Line 13-Jade) and get off at Luz (about 35 min).",
            "At Luz, transfer to Line 1-Blue towards Jabaquara and get off at Santa Cruz (9 stations).",
            "At Santa Cruz, switch to Line 5-Lilac towards Capão Redondo and get off at Alto da Boa Vista (8 stations).",
            "From there, take an Uber or 99 to where you're staying.",
          ],
          time: "About 1h30 to 2h",
          tip: "",
          notes: [
            { icon: "clock", title: "Airport Express", text: "It leaves every hour: check the times on the CPTM website before you go." },
            { icon: "car", title: "Lots of luggage?", text: "An Uber or 99 may be worth it: 1h to 1h30 to the wedding area, depending on traffic." },
          ],
        },
        tiete: {
          title: "By bus, via the Tietê Terminal",
          lead: "You can take the subway almost all the way to us, with just one transfer:",
          origin: "Tietê Bus Terminal",
          originSub: "Walkway to the subway",
          steps: [
            "At the terminal, follow the Metrô signs: Portuguesa-Tietê station is connected to the terminal by a walkway.",
            "Take Line 1-Blue towards Jabaquara and get off at Santa Cruz (12 stations).",
            "At Santa Cruz, follow the Line 5-Lilac signs and board towards Capão Redondo. The transfer is inside the station, no extra fare.",
            "Get off at Alto da Boa Vista (8 stations).",
            "From there, take an Uber or 99 to where you're staying.",
          ],
          time: "About 45 min by subway",
          tip: "",
          notes: [
            { icon: "ticket", title: "Ticket", text: "Buy it at the ticket office or machines at Portuguesa-Tietê station." },
            { icon: "clock", title: "Rush hour", text: "If you have luggage, avoid 7–9am and 5–7pm." },
          ],
        },
      },
      metro: {
        mapLabel: "Route map from {origin} to Alto da Boa Vista station",
        lines: { l1: "Line 1 · Blue", l5: "Line 5 · Lilac", l13: "Airport Express · Line 13", l17: "Line 17 · Gold" },
        toward: "towards",
        board: "Board here",
        transfer: "Transfer",
        transferSub: "Switch to {line}",
        getOff: "Get off here",
        getOffSub: "Closest to the wedding",
        stops: "{n} stations",
        ride: "Uber or 99 to where you're staying",
      },
    },
  },
  tips: {
    eyebrow: "Local tips",
    title: "Where to eat nearby",
    lead: "For those arriving early or staying a few extra days, here are some tips on where to eat nearby!",
    food: [
      {
        title: "Restaurants & bars",
        places: [
          {
            name: "Casarão de Minas",
            desc: "Food from Minas Gerais to eat in or order on iFood. Our tip: the lunch specials are generous and, depending on how hungry you are, can feed two!",
          },
          { name: "Dumas Parrillaria", desc: "For fans of bar food and skewers." },
          { name: "Parrillaria Bella Julieta", desc: "A grill house with flame-cooked meats, very close to the venue." },
          { name: "Mate Doce", desc: "A steakhouse and draft-beer bar with single plates, meats to share, bar snacks and pizzas." },
          { name: "Boteco Vila Cruzeiro", desc: "A spot for snacks and unhurried conversation." },
          { name: "Boteco São Paulo — Vila Cruzeiro", desc: "Another neighborhood bar option." },
        ],
      },
      {
        title: "Breakfast or a snack",
        places: [
          { name: "Padaria Flor das Américas", desc: "A bakery for a coffee and a snack break." },
          {
            name: "Giga Atacado",
            desc: "A supermarket with a bakery. Handy for a coffee and for picking up anything you need for your stay.",
          },
        ],
      },
      {
        title: "Malls & food courts",
        places: [
          { name: "Shopping Parque da Cidade", desc: "Meals, snacks and coffee shops." },
          { name: "MorumbiShopping", desc: "A food court and a variety of restaurants." },
          { name: "Shopping Market Place", desc: "A food court and restaurants, right next to MorumbiShopping." },
        ],
      },
    ],
    foodNote: "Check opening hours before heading out and, for delivery orders, whether they deliver to your address.",
    beautyEyebrow: "Beauty salons & barbershops",
    beautyTitle: "A little help getting ready",
    beautyLead: "Want some help getting ready for the wedding? Here are a few options in the area to check out and book!",
    beauty: [
      {
        title: "Hair, makeup & nails",
        places: [
          { name: "Ritualle", desc: "Vila Cruzeiro — beauty and aesthetics salon in the area." },
          { name: "Gerferson Lima", desc: "Granja Julieta — salon specialized in hair and highlights, at Rua Booker Pittman, 57." },
          {
            name: "Jacques Janine",
            desc: "Granja Julieta — blow-dry, hairstyling, makeup, manicure and pedicure. Also offers men's haircuts and beard trims.",
          },
          { name: "Espaço Dharma", desc: "Vila Cruzeiro — hair, blow-dry, manicure and pedicure. Also has a barbershop." },
        ],
      },
      {
        title: "Barbershops",
        places: [
          { name: "Tarantino", desc: "Chácara Santo Antônio — haircuts, beard and grooming consultancy." },
          { name: "Corleone", desc: "MorumbiShopping — haircuts and beard care." },
        ],
      },
    ],
    beautyNote:
      "Book in advance and confirm services, prices and how long it takes. Our celebration starts at 3:30 pm, so leave yourself some time to get dressed and arrive calmly! 🤍",
  },
  footer: { title: "We can't wait to celebrate with you!", signature: "With love, Gabi and Manu", credit: "Website developed by" },
};

const ar: Dictionary = {
  meta: {
    title: "Gabriela & Emanuel — حفل زفافنا",
    description: "أكّدوا حضوركم وتعرّفوا على كل تفاصيل احتفالنا.",
  },
  hero: {
    h1: "Gabriela & Emanuel — سنتزوّج في 17 أبريل 2027",
    loading: "نُحضّر اللوحة:",
    ready: "جاهز",
    scroll: "مرّر للأسفل",
  },
  nav: {
    historia: "قصتنا",
    evento: "اليوم الكبير",
    dresscode: "قواعد اللباس",
    presentes: "الهدايا",
    hospedagem: "الإقامة والنصائح",
    dicas: "نصائح المنطقة",
    comoChegar: "كيف تصلون",
    galeria: "المعرض",
    rsvp: "تأكيد الحضور",
    openMenu: "فتح القائمة",
    home: "Gabriela & Emanuel — العودة إلى البداية",
    language: "اللغة",
  },
  story: {
    eyebrow: "قصتنا",
    title: "دار الحبّ حول العالم ليجدنا.",
    chapters: [
      "بدأت قصتنا بلقاءٍ لم يكتمل: كنّا كلانا في Cape Town، لكن بينما كان أحدنا عائدًا إلى البيت، كان الآخر قد وصل للتوّ. لم يكن الوقت قد حان بعد.",
      "ومن هناك عدنا بصديقةٍ عزيزة مشتركة، عرّفتنا على بعضنا لاحقًا بأبسط طريقةٍ ممكنة: في مجموعةٍ أُنشئت بالصدفة على إنستغرام. ربما لم تكن تعلم، لكنها كانت تبدأ مسيرتها كـ«كيوبيد».",
      "جرّت محادثةٌ محادثةً أخرى، وتحوّل الفضول إلى رغبةٍ في القرب، واكتسبت دعوةٌ للسفر مع الأصدقاء سحرًا جديدًا. بين فنجان قهوة ونزهةٍ وقُبلةٍ قبل رقصة الفورّو، بدأنا نكتشف ما لم يخطّط له أيٌّ منّا.",
      "ثم جاءت الرحلات لنرى بعضنا، والشوق، والأحاديث الصادقة التي أفسحت مكانًا للحبّ. حتى لم يعد أن نكون معًا خطةً لعطلة نهاية الأسبوع القادمة، بل صار خطة العمر.",
      "صار عنواننا واحدًا، وأصبحت أحلامنا «أحلامنا نحن»، وخلال أشهرٍ قليلة صار للزفاف موعد. لبدايةٍ بهذه البساطة، يبدو أن تلك المجموعة أثمرت حقًّا.",
    ],
    closing: "والآن نريد أن نجمع من نحبّهم لنحتفل بهذه القصة ونعيش معكم جزءًا صغيرًا منها.",
  },
  event: {
    eyebrow: "اليوم الكبير",
    title: "موعدنا محدَّد",
    lead: "السبت، 17 أبريل 2027",
    where: "المكان",
    whereTitle: "أين سيكون",
    importantLabel: "مهم",
    facadeAlt: "واجهة مجمّع سكوير، ببرجين وأشجار نخيل عند المدخل",
    venue: ["مبنى Square 2", "قاعة الحفلات، الطابق «L»"],
    address: ["Rua Luís Correia de Melo, 86", "Chácara Santo Antônio · São Paulo · البرازيل"],
    maps: "خرائط Google",
    waze: "Waze",
    calendar: "أضِف إلى التقويم",
    saveTitle: "احفظوا الموعد",
    countdown: { many: ["باقي", "يومًا"], one: ["باقي", "يوم"], today: "إنه اليوم!" },
    saveNote: "ابتداءً من الساعة 3:30 م، في São Paulo. أضيفوه إلى تقويمكم وتعالوا نحتفل معًا!",
    calendarTitle: "زفاف Gabriela & Emanuel",
    calendarDetails: "3:30 م الوصول · 4:00 م المراسم · 4:30 م الاستقبال · 9:30 م الختام",
    parkingTitle: "مواقف السيارات",
    parking: "المواقف في الشارع وقد يصعب إيجاد مكان. إن أمكن، تعالوا بسيارة أجرة عبر التطبيق.",
    accessTitle: "الدخول",
    access: "سيُقام الزفاف داخل مجمّعٍ سكني. سنرسل تعليمات الدخول قبل الموعد بقليل.",
    itineraryTitle: "برنامج اليوم",
    itinerary: [
      { time: "3:30 م", title: "وصول الضيوف", note: "تعالوا مبكرًا قليلًا لتستقرّوا قبل المراسم." },
      { time: "4:00 م", title: "المراسم", note: "لحظة «نعم»." },
      { time: "4:30 م", title: "الاستقبال والاحتفال", note: "طعامٌ طيّب، وأحاديث جميلة، وموسيقى، وأحضان." },
      { time: "9:30 م", title: "الختام", note: "نهاية الحفل — وبداية ذكرياتٍ كثيرة." },
    ],
    quoteTitle: "طعامٌ طيّب، وأحاديث جميلة، وأناسٌ نحبّهم.",
    quote: "حلمنا باحتفالٍ صغيرٍ ودافئ، فيه متّسعٌ من الوقت لنكون معًا حقًّا. ستكون هناك موسيقى وضحكات وأحضان ومساحةٌ للقاءاتٍ جديدة.",
  },
  dress: {
    eyebrow: "قواعد اللباس",
    title: "أنيق غير رسمي",
    lead: "نريد أن يشعر الجميع بالجمال والراحة والرغبة في الرقص. اختاروا أقمشةً خفيفةً وأنيقة تناسب عصرَ يومٍ خريفيّ في São Paulo.",
    herTitle: "لها",
    her: [
      "فساتين متوسطة الطول أو طويلة، أو أفرولات، أو أطقم مفصّلة. الأقمشة الانسيابية مثل الحرير والكريب والكتان والفسكوز تبدو رائعة.",
      "أما الحذاء، فاختاري ما يتيح لكِ الرقص طوال الليل: كعبًا عريضًا أو صندلًا أو حذاءً مسطّحًا.",
    ],
    himTitle: "له",
    him: [
      "بنطال مفصّل أو قطني مع قميصٍ رسمي أو من الكتان. السترة مرحَّبٌ بها وربطة العنق اختيارية.",
      "حذاء رسمي أو لوفر أو موكاسان. أما السراويل القصيرة والأحذية الرياضية فلتبقَ ليومٍ آخر.",
    ],
    paletteTitle: "ألوان يومنا",
    paletteLead: "درجاتٌ هادئة وترابية، كأنها لوحةٌ مائية. اختاروا لونًا واستمتعوا بدرجاته: من الأفتح إلى الأغمق، كلّها تنسجم معنا.",
    families: {
      amarelo: "أصفر",
      pessego: "خوخي",
      terracota: "طيني",
      caramelo: "كراميل",
      salvia: "أخضر مريمي",
      linho: "كتّاني",
      ardosia: "أردوازي",
    },
    paletteGroup: "ألوان اللوحة",
    paletteHint: "المسوا لونًا لرؤية درجاته، من الأفتح إلى الأغمق.",
    paletteRange: "من الأفتح إلى الأغمق",
    base: "الأساس",
    lighter: "أفتح",
    darker: "أغمق",
    askTitle: "رجاءٌ بمحبّة",
    avoidName: "الأبيض والأوف وايت",
    avoidWhy: "للعروس",
    climate: "في أبريل تكون أمسيات São Paulo منعشةً عادةً: أحضروا سترةً خفيفة أو شالًا.",
  },
  prewedding: {
    title: "صور ما قبل الزفاف",
    sub: "قريبًا",
    lead: "نُحضّر صور ما قبل الزفاف بكل حب، وستكون هنا قريبًا جدًا!",
  },
  gift: {
    title: "هدية للعروسين",
    sub: "قائمة الهدايا",
    lead: "حضوركم هو أجمل هدية لنا. وإن أحببتم تدليلنا، فقد أعددنا قائمةً بكل حب.",
    cta: "عرض قائمة الهدايا",
    pageTitle: "قائمة الهدايا",
    back: "رجوع",
    newTab: "فتح في علامة تبويب جديدة",
    newTabLabel: "فتح القائمة في علامة تبويب جديدة",
    fallback: "إن لم تظهر القائمة، استخدموا «فتح في علامة تبويب جديدة» في الأعلى.",
    iframeTitle: "قائمة هدايا Gabriela & Emanuel",
  },
  rsvp: {
    title: "هل ستعيش هذا اليوم معنا؟",
    lead: "نُعِدّ كل شيء بكثير من الحب، ونودّ أن نعرف إن كان بإمكاننا الاعتماد على حضورك.",
    cta: "تأكيد الحضور",
    pageTitle: "تأكيد الحضور",
    newTabLabel: "فتح نموذج تأكيد الحضور في علامة تبويب جديدة",
    fallback: "إن لم يظهر النموذج، استخدموا «فتح في علامة تبويب جديدة» في الأعلى.",
    iframeTitle: "تأكيد الحضور في حفل زفاف Gabriela & Emanuel",
  },
  around: {
    eyebrow: "الإقامة ونصائح المنطقة",
    title: "أين تقيمون وتستمتعون",
    lead: "تقع القاعة في حي Chácara Santo Antônio في المنطقة الجنوبية من São Paulo. على الخريطة الأماكن التي اخترناها بالقرب: للإقامة، وشرب القهوة، والأكل، والتسوّق، والاستعداد للحفل.",
    filters: { all: "الكل", hotel: "فنادق", cafe: "مقاهٍ ومخابز", restaurante: "مطاعم", shopping: "مراكز تسوّق", beleza: "صالونات وحلاقون" },
    venue: "حفل زفافنا",
    distance: "{km} من القاعة",
    straight: "بخط مستقيم",
    route: "الاتجاهات",
    mapLabel: "خريطة منطقة الزفاف مع الأماكن التي نوصي بها",
    zoomIn: "تكبير",
    zoomOut: "تصغير",
    recenter: "العودة إلى القاعة",
    hotelDesc: {
      intercity: "فندق أعمال في Av. das Nações Unidas قرب محطة Granja Julieta.",
      transamerica: "فندق أعمال في حي الزفاف نفسه.",
      novotel: "فندق في منطقة Berrini مع مطعم ومرافق جيدة.",
      ibis: "خيار اقتصادي بجوار MorumbiShopping.",
    },
    notesTitle: "من المفيد معرفته",
    noteFoodTitle: "المواعيد والتوصيل",
    detail: {
      back: "رجوع",
      open: "تفاصيل {name}",
      showOnMap: "إظهار على الخريطة",
      openMaps: "فتح في Google Maps",
      more: "خيارات أخرى قريبة",
      metaTitle: "{name} — Gabriela & Emanuel",
      metaDescription: "{name}: من توصيات Gabriela و Emanuel قرب قاعة الزفاف، مع الخريطة والاتجاهات.",
      menuTitle: "قائمة الطعام",
      menuFood: "للأكل",
      menuDrinks: "للشرب",
      menuNote: "الأسعار من القائمة المطبوعة ({date}) بالريال البرازيلي، وقد تتغير. أسماء الأطباق بالبرتغالية كما في القائمة.",
      menuCount: "الأصناف: {n}",
    },
  },
  stay: {
    eyebrow: "الإقامة",
    title: "أين تقيمون",
    lead: "سيُقام زفافنا في المنطقة الجنوبية من São Paulo، في شارع Rua Luís Correia de Melo. للإقامة بالقرب، ابحثوا عن سكنٍ في هذه الأحياء:",
    airbnbTitle: "Airbnb",
    airbnb: "عند البحث في Airbnb، استخدموا الخريطة وتحقّقوا من المسافة إلى عنوان الزفاف قبل الحجز.",
    landmarksTitle: "معالم في المنطقة",
    landmarks: [
      "MorumbiShopping",
      "Shopping Parque da Cidade",
      "كارفور في Avenida das Nações Unidas",
      "محطة Granja Julieta — الخط 9 (الزمرّدي)",
      "محطة Alto da Boa Vista — الخط 5 (الليلكي)",
    ],
    hotelsTitle: "تفضّلون الفندق؟",
    hotelsLead: "بعض الخيارات في المنطقة:",
    arriveEyebrow: "كيف تصلون",
    arriveTitle: "الوصول إلى São Paulo",
    arrival: {
      question: "كيف ستصلون؟",
      importantLabel: "مهم",
      goodLabel: "من المفيد معرفته",
      lead: "اختاروا مكان وصولكم إلى São Paulo وشاهدوا طريق المترو حتى مكان قريب من الزفاف. وإن استطعتم اختيار الرحلة، ففضّلوا مطار Congonhas: فهو الأقرب إلينا.",
      tabs: { congonhas: "مطار Congonhas", guarulhos: "مطار Guarulhos", tiete: "محطة حافلات Tietê" },
      routes: {
        congonhas: {
          title: "بالطائرة عبر Congonhas",
          lead: "المطار الأقرب إلى الزفاف، مع قطار أحادي السكة ينطلق من المطار نفسه وتبديل واحد فقط:",
          origin: "مطار Congonhas",
          originSub: "اتبعوا لافتات المترو حتى المحطة",
          steps: [
            "عند الوصول، اتبعوا لافتات المترو حتى محطة Aeroporto de Congonhas على الخط 17 (الذهبي، القطار أحادي السكة).",
            "اركبوا باتجاه Morumbi وانزلوا في Campo Belo (3 محطات).",
            "في Campo Belo، انتقلوا إلى الخط 5 (الليلكي) باتجاه Capão Redondo.",
            "انزلوا في Alto da Boa Vista (3 محطات).",
            "ومن هناك خذوا Uber أو 99 إلى مكان إقامتكم.",
          ],
          time: "نحو 30 دقيقة بالمترو",
          tip: "",
          alerts: [
            {
              icon: "clock",
              title: "مواعيد الخط 17 (الذهبي)",
              text: "الخط جديد (افتُتح في 2026) وبدأ العمل من 10 صباحًا إلى 3 عصرًا فقط. تحقّقوا من مواعيده قبل السفر: إن وصلت رحلتكم خارجها، فتعالوا بالسيارة.",
            },
            { icon: "car", title: "بـ Uber أو 99", text: "من المطار مباشرةً إلى منطقة الزفاف نحو 20 إلى 30 دقيقة." },
          ],
        },
        guarulhos: {
          title: "بالطائرة عبر Guarulhos",
          lead: "المطار أبعد، لكن يمكنكم القدوم بالقطار والمترو مع تبديلين:",
          origin: "مطار Guarulhos",
          originSub: "Aeromóvel أو الحافلة المجانية حتى المحطة",
          steps: [
            "من مباني الركاب، خذوا Aeromóvel أو الحافلة المجانية إلى محطة Aeroporto-Guarulhos التابعة لـ CPTM.",
            "اركبوا قطار المطار السريع (الخط 13، اليشمي) وانزلوا في Luz (نحو 35 دقيقة).",
            "في Luz، انتقلوا إلى الخط 1 (الأزرق) باتجاه Jabaquara وانزلوا في Santa Cruz (9 محطات).",
            "في Santa Cruz، انتقلوا إلى الخط 5 (الليلكي) باتجاه Capão Redondo وانزلوا في Alto da Boa Vista (8 محطات).",
            "ومن هناك خذوا Uber أو 99 إلى مكان إقامتكم.",
          ],
          time: "نحو ساعة ونصف إلى ساعتين",
          tip: "",
          notes: [
            { icon: "clock", title: "قطار المطار السريع", text: "ينطلق كل ساعة: تحقّقوا من المواعيد على موقع CPTM قبل الانطلاق." },
            { icon: "car", title: "حقائب كثيرة؟", text: "قد يكون Uber أو 99 أنسب: من ساعة إلى ساعة ونصف حتى منطقة الزفاف بحسب الازدحام." },
          ],
        },
        tiete: {
          title: "بالحافلة عبر محطة Tietê",
          lead: "يمكنكم أخذ المترو حتى مكان قريب منّا، مع تبديل واحد فقط:",
          origin: "محطة حافلات Tietê",
          originSub: "ممرّ علوي إلى المترو",
          steps: [
            "في المحطة، اتبعوا لافتات المترو: محطة Portuguesa-Tietê متصلة بالمحطة بممرّ علوي.",
            "خذوا الخط 1 (الأزرق) باتجاه Jabaquara وانزلوا في Santa Cruz (12 محطة).",
            "في Santa Cruz، اتبعوا لافتات الخط 5 (الليلكي) واركبوا باتجاه Capão Redondo. التبديل داخل المحطة ودون دفع أجرة جديدة.",
            "انزلوا في Alto da Boa Vista (8 محطات).",
            "ومن هناك خذوا Uber أو 99 إلى مكان إقامتكم.",
          ],
          time: "نحو 45 دقيقة بالمترو",
          tip: "",
          notes: [
            { icon: "ticket", title: "التذكرة", text: "اشتروها من شبابيك التذاكر أو الأجهزة في محطة Portuguesa-Tietê." },
            { icon: "clock", title: "أوقات الذروة", text: "إن كانت معكم حقائب، فتجنّبوا 7–9 صباحًا و5–7 مساءً." },
          ],
        },
      },
      metro: {
        mapLabel: "خريطة الطريق من {origin} إلى محطة Alto da Boa Vista",
        lines: { l1: "الخط 1 · الأزرق", l5: "الخط 5 · الليلكي", l13: "قطار المطار · الخط 13", l17: "الخط 17 · الذهبي" },
        toward: "باتجاه",
        board: "اركبوا هنا",
        transfer: "تبديل",
        transferSub: "انتقلوا إلى {line}",
        getOff: "انزلوا هنا",
        getOffSub: "الأقرب إلى الزفاف",
        stops: "{n} محطات",
        ride: "Uber أو 99 إلى مكان الإقامة",
      },
    },
  },
  tips: {
    eyebrow: "نصائح المنطقة",
    title: "أين تأكلون بالقرب",
    lead: "لمن يصل مبكرًا أو يبقى بضعة أيام إضافية، إليكم بعض الأماكن لتناول الطعام بالقرب!",
    food: [
      {
        title: "مطاعم ومقاهٍ شعبية",
        places: [
          {
            name: "Casarão de Minas",
            desc: "مطبخ ولاية ميناس جيرايس، للأكل في المكان أو الطلب عبر iFood. نصيحتنا: وجبات الغداء سخية وقد تكفي شخصين!",
          },
          { name: "Dumas Parrillaria", desc: "لمحبّي أطباق المقاهي والأسياخ المشوية." },
          { name: "Parrillaria Bella Julieta", desc: "مطعم مشويات على الفحم، قريب جدًا من القاعة." },
          { name: "Mate Doce", desc: "مطعم مشويات وبار بيرة مع أطباق فردية ولحوم للمشاركة ومقبلات وبيتزا." },
          { name: "Boteco Vila Cruzeiro", desc: "مكانٌ للمقبّلات والحديث على مهل." },
          { name: "Boteco São Paulo — Vila Cruzeiro", desc: "خيارٌ آخر في الحيّ." },
        ],
      },
      {
        title: "فطور أو وجبة خفيفة",
        places: [
          { name: "Padaria Flor das Américas", desc: "مخبزٌ لفنجان قهوة واستراحةٍ مع وجبةٍ خفيفة." },
          { name: "Giga Atacado", desc: "سوبرماركت فيه مخبز. عمليّ لشرب القهوة وشراء ما تحتاجونه لإقامتكم." },
        ],
      },
      {
        title: "مراكز تسوّق وساحات طعام",
        places: [
          { name: "Shopping Parque da Cidade", desc: "وجبات ووجبات خفيفة ومقاهٍ." },
          { name: "MorumbiShopping", desc: "ساحة طعام ومجموعة متنوّعة من المطاعم." },
          { name: "Shopping Market Place", desc: "ساحة طعام ومطاعم، بالقرب من MorumbiShopping." },
        ],
      },
    ],
    foodNote: "تحقّقوا من مواعيد العمل قبل الخروج، ومن إمكانية التوصيل إلى عنوان إقامتكم عند الطلب.",
    beautyEyebrow: "صالونات تجميل وحلاقة",
    beautyTitle: "مساعدة في التجهّز",
    beautyLead: "تحتاجون مساعدة في التجهّز للزفاف؟ اخترنا لكم بعض الأماكن في المنطقة للاستفسار والحجز!",
    beauty: [
      {
        title: "شعر ومكياج وأظافر",
        places: [
          { name: "Ritualle", desc: "Vila Cruzeiro — صالون تجميل وعناية." },
          { name: "Gerferson Lima", desc: "Granja Julieta — صالون متخصّص في الشعر والخصلات، Rua Booker Pittman, 57." },
          { name: "Jacques Janine", desc: "Granja Julieta — تصفيف ومكياج وعناية بالأظافر. ويقدّم أيضًا قصّ الشعر للرجال وتهذيب اللحية." },
          { name: "Espaço Dharma", desc: "Vila Cruzeiro — شعر وتصفيف وعناية بالأظافر، وفيه أيضًا ركنٌ للحلاقة." },
        ],
      },
      {
        title: "صالونات حلاقة",
        places: [
          { name: "Tarantino", desc: "Chácara Santo Antônio — قصّ الشعر واللحية واستشارات المظهر." },
          { name: "Corleone", desc: "MorumbiShopping — قصّ الشعر والعناية باللحية." },
        ],
      },
    ],
    beautyNote: "احجزوا مسبقًا وتأكّدوا من الخدمات والأسعار ومدّة الموعد. يبدأ لقاؤنا في الثالثة والنصف عصرًا، فخصّصوا وقتًا كافيًا لتتجهّزوا وتصلوا بهدوء! 🤍",
  },
  footer: { title: "ننتظركم لنحتفل معًا!", signature: "مع الحب، Gabi و Manu", credit: "تصميم وتطوير الموقع:" },
};

export const DICTIONARIES: Record<Locale, Dictionary> = { pt, en, ar };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
