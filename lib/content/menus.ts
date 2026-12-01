import type { Locale } from "@/lib/i18n/dictionaries";

/**
 * Cardápios dos lugares (página /lugares/<id>), transcritos das fotos do
 * cardápio impresso que o Manu mandou. Itens tapados por adesivo no
 * cardápio ficaram de fora. Os nomes dos pratos não se traduzem (como os
 * nomes dos lugares); a descrição vem nos 3 idiomas.
 */

type T = Record<Locale, string>;

export interface MenuItem {
  name: string;
  /** Preço em reais. Com `prices`, o item tem mais de um tamanho. */
  price?: number;
  prices?: { label: T; value: number }[];
  desc?: T;
}

export interface MenuSection {
  id: string;
  title: T;
  /** Linha de apoio da categoria (ex.: sabores das caipirinhas). */
  note?: T;
  items: MenuItem[];
}

export interface Menu {
  /** Mês em que o cardápio foi fotografado, ex.: "2026-10". */
  checked: string;
  /** Recado antes das categorias (ex.: o buffet do Bella Julieta). */
  intro?: T;
  food: MenuSection[];
  drinks: MenuSection[];
}

const t = (pt: string, en: string, ar: string): T => ({ pt, en, ar });
const item = (name: string, price: number, desc?: T): MenuItem => ({ name, price, desc });

const BOTECO_SP: Menu = {
  checked: "2026-10",
  food: [
    {
      id: "saladas",
      title: t("Saladas", "Salads", "سلطات"),
      items: [
        item("Salada Caesar", 49.9, t("Alface americana, frango grelhado, parmesão, croutons e molho caesar.", "Iceberg lettuce, grilled chicken, parmesan, croutons and caesar dressing.", "خس، دجاج مشوي، بارميزان، خبز محمّص وصلصة سيزر.")),
        item("Salada verde", 44.9, t("Mix de folhas verdes, palmito em conserva, tomate e cebola roxa.", "Mixed greens, hearts of palm, tomato and red onion.", "تشكيلة أوراق خضراء، قلب النخيل، طماطم وبصل أحمر.")),
      ],
    },
    {
      id: "porcoes",
      title: t("Porções e petiscos", "Bar snacks & sharing plates", "مقبلات وأطباق للمشاركة"),
      items: [
        item("Batata Botequim", 63.9, t("Fritas crocantes cobertas com cupim desfiado e fonduta de queijos.", "Crispy fries topped with pulled beef hump and cheese fondue.", "بطاطا مقلية مقرمشة مع لحم مفتّت وفوندو الأجبان.")),
        item("Batata frita", 42.9, t("Porção de batata frita.", "French fries.", "بطاطا مقلية.")),
        item("Batata frita com bacon e cheddar", 54.9, t("Fritas com bacon e cheddar.", "Fries with bacon and cheddar.", "بطاطا مقلية مع لحم مقدد وشيدر.")),
        item("Polenta com parmesão", 42.9, t("Polenta frita com parmesão.", "Fried polenta with parmesan.", "بولينتا مقلية مع بارميزان.")),
        item("Frango à passarinho", 68.9, t("Frango frito em pedaços. Acompanha polenta e maionese da casa.", "Fried chicken bites, with polenta and house mayo.", "قطع دجاج مقلية، مع بولينتا ومايونيز المطعم.")),
        item("Isca de frango", 69.9, t("Tirinhas de frango empanadas. Acompanha molho da casa.", "Breaded chicken strips with house sauce.", "شرائح دجاج مقرمشة مع صلصة المطعم.")),
        item("Isca de peixe", 79.9, t("Tirinhas de peixe empanadas. Acompanha maionese verde.", "Breaded fish strips with green mayo.", "شرائح سمك مقرمشة مع مايونيز بالأعشاب.")),
        item("Torresmo de rolo Botequim", 78.9, t("Torresmo de barriga enrolada. Acompanha geleia de pimenta.", "Rolled crispy pork belly, with pepper jelly.", "بطن خنزير ملفوف مقرمش مع مربى الفلفل.")),
        {
          name: "Pastel",
          prices: [
            { label: t("10 unidades", "10 pieces", "١٠ قطع"), value: 68.9 },
            { label: t("5 unidades", "5 pieces", "٥ قطع"), value: 35.9 },
          ],
          desc: t("Carne, queijo e palmito com catupiry.", "Fried pastries: beef, cheese, and heart of palm with cream cheese.", "فطائر مقلية: لحم، جبن، وقلب النخيل مع جبنة كريمية."),
        },
        item("Provoleta", 46.9, t("Provolone grelhado na chapa, finalizado com chimichurri e tomatinhos assados.", "Grilled provolone with chimichurri and roasted cherry tomatoes.", "جبن بروفولوني مشوي مع تشيميتشوري وطماطم كرزية مشوية.")),
        item("Provolone à milanesa", 74.9, t("Cubos de provolone derretidos por dentro e crocantes por fora.", "Breaded provolone cubes, melty inside and crispy outside.", "مكعبات بروفولوني مقرمشة من الخارج وذائبة من الداخل.")),
        item("Bruschettas Botequim", 46.9, t("Pão italiano com tomatinhos confitados, muçarela derretida e pesto (4 unidades).", "Italian bread with confit cherry tomatoes, melted mozzarella and pesto (4 pieces).", "خبز إيطالي مع طماطم كرزية مطهوة، موزاريلا ذائبة وبيستو (٤ قطع).")),
        item("Canapés de carpaccio", 59.9, t("Canapés com parmesão ralado, molho mostarda com alcaparras e cebola roxa.", "Carpaccio canapés with grated parmesan, mustard-caper sauce and red onion.", "كانابيه كارباتشيو مع بارميزان، صلصة الخردل والكبر وبصل أحمر.")),
        item("Carpaccio", 57.9, t("Finas fatias de carne, cebola roxa, lascas de parmesão e molho de alcaparras. Acompanha torradas.", "Thin slices of beef, red onion, parmesan shavings and caper sauce, with toast.", "شرائح لحم رقيقة، بصل أحمر، رقائق بارميزان وصلصة الكبر، مع خبز محمّص.")),
        item("Porção de mini burger", 52.9, t("4 mini burgers angus com queijo cheddar. Acompanha maionese verde.", "4 angus mini burgers with cheddar and green mayo.", "٤ برغر صغيرة من لحم أنغوس مع شيدر ومايونيز بالأعشاب.")),
      ],
    },
    {
      id: "carnes-boteco",
      title: t("Carnes de boteco", "Pub-style meats", "لحوم على طريقة البار"),
      items: [
        item("Picanha aperitivo", 146.9, t("500 g de picanha temperada e grelhada. Acompanha pão, vinagrete e farofa.", "500 g seasoned grilled picanha (top sirloin cap), with bread, vinaigrette and farofa.", "٥٠٠ غ بيكانيا (غطاء الردف) متبلة ومشوية، مع خبز وصلصة الخل وفاروفا.")),
        item("Fraldinha ao molho Dijon", 155.9, t("Fraldinha grelhada ao molho mostarda Dijon, com pão, vinagrete e farofa.", "Grilled flank steak in Dijon mustard sauce, with bread, vinaigrette and farofa.", "شريحة لحم الخاصرة المشوية بصلصة خردل ديجون، مع خبز وصلصة الخل وفاروفا.")),
        item("Filé mignon gratinado com gorgonzola", 166.9, t("Acompanha pães.", "Beef tenderloin au gratin with gorgonzola, served with bread.", "فيليه بقري مغطى بجبن الغورغونزولا، مع الخبز.")),
        item("Filé mignon gratinado com catupiry e parmesão", 169.9, t("Acompanha pães.", "Beef tenderloin au gratin with cream cheese and parmesan, served with bread.", "فيليه بقري مغطى بجبنة كريمية وبارميزان، مع الخبز.")),
        item("Filé mignon acebolado", 141.9, t("Com cebola. Acompanha pães.", "Beef tenderloin with sautéed onions, served with bread.", "فيليه بقري مع بصل مشوّح، مع الخبز.")),
        item("Calabresa acebolada", 69.9, t("Linguiça calabresa com cebola. Acompanha mandioca frita, farofa, vinagrete e pão.", "Smoked sausage with onions, fried cassava, farofa, vinaigrette and bread.", "نقانق مدخنة مع بصل، مع كسافا مقلية وفاروفا وصلصة الخل وخبز.")),
        item("Bife da casa", 64.9, t("Molho à base de shoyu, limão e mel, com um toque de pimenta.", "House steak in a soy, lime and honey sauce with a hint of chili.", "شريحة لحم المطعم بصلصة الصويا والليمون والعسل مع لمسة فلفل.")),
      ],
    },
    {
      id: "individuais",
      title: t("Pratos individuais", "Individual dishes", "أطباق فردية"),
      items: [
        item("Ancho angus", 69.9, t("Servido com arroz branco e fritas.", "Angus ribeye with white rice and fries.", "ريب آي أنغوس مع أرز أبيض وبطاطا مقلية.")),
        item("Bife ancho grelhado", 59.9, t("Com risoto de parmesão.", "Grilled ribeye with parmesan risotto.", "ريب آي مشوي مع ريزوتو البارميزان.")),
      ],
    },
    {
      id: "compartilhar",
      title: t("Para compartilhar (2 a 3 pessoas)", "To share (2 to 3 people)", "للمشاركة (٢ إلى ٣ أشخاص)"),
      items: [
        item("Cupim casqueirado na telha", 189.9, t("Cupim assado por 4 horas no tempero da casa e casqueirado na churrasqueira. Acompanha arroz biro-biro, mandioca na manteiga, pão, vinagrete e farofa.", "Beef hump slow-roasted for 4 hours and crisped on the grill, with biro-biro rice, buttered cassava, bread, vinaigrette and farofa.", "لحم السنام مشوي ببطء ٤ ساعات ومحمّر على الشواية، مع أرز بيرو بيرو وكسافا بالزبدة وخبز وصلصة الخل وفاروفا.")),
        item("Filé mignon à parmegiana", 188.9, t("Acompanha arroz branco e batata frita.", "Breaded tenderloin parmigiana with white rice and fries.", "فيليه بارميجانا مع أرز أبيض وبطاطا مقلية.")),
        item("Bife ancho angus", 184.9, t("Com arroz biro-biro, batata rústica, vinagrete e farofa.", "Angus ribeye with biro-biro rice, rustic potatoes, vinaigrette and farofa.", "ريب آي أنغوس مع أرز بيرو بيرو وبطاطا ريفية وصلصة الخل وفاروفا.")),
        item("Bife ancho com crosta de alho e parmesão", 189.9, t("Bife ancho angus com arroz branco, fritas, vinagrete e farofa.", "Angus ribeye with a garlic-parmesan crust, white rice, fries, vinaigrette and farofa.", "ريب آي أنغوس بقشرة الثوم والبارميزان، مع أرز أبيض وبطاطا مقلية وصلصة الخل وفاروفا.")),
        item("Fraldinha angus red na brasa", 188.9, t("Acompanha arroz branco, batata frita, pão, vinagrete e farofa.", "Charcoal-grilled angus flank steak with white rice, fries, bread, vinaigrette and farofa.", "خاصرة أنغوس على الفحم مع أرز أبيض وبطاطا مقلية وخبز وصلصة الخل وفاروفا.")),
        item("Picanha na brasa", 215.9, t("Acompanha arroz biro-biro, batata rústica, pão, vinagrete e farofa.", "Charcoal-grilled picanha with biro-biro rice, rustic potatoes, bread, vinaigrette and farofa.", "بيكانيا على الفحم مع أرز بيرو بيرو وبطاطا ريفية وخبز وصلصة الخل وفاروفا.")),
        item("Picanha no aligot", 235.9, t("Picanha com purê aligot. Acompanha arroz biro-biro, batata rústica, vinagrete e farofa.", "Picanha with cheesy aligot mash, biro-biro rice, rustic potatoes, vinaigrette and farofa.", "بيكانيا مع بطاطا أليغو بالجبن وأرز بيرو بيرو وبطاطا ريفية وصلصة الخل وفاروفا.")),
        item("Picanha no réchaud", 169.9, t("Acompanha farofa, vinagrete e pão.", "Picanha served on a tabletop burner, with farofa, vinaigrette and bread.", "بيكانيا تُقدَّم على موقد صغير، مع فاروفا وصلصة الخل وخبز.")),
        item("Picanha de sol no réchaud", 179.9, t("Acompanha mandioca frita, manteiga de garrafa, pão, vinagrete e cebola.", "Sun-dried picanha on a tabletop burner, with fried cassava, clarified butter, bread, vinaigrette and onion.", "بيكانيا مجففة تُقدَّم على موقد صغير، مع كسافا مقلية وسمن وخبز وصلصة الخل وبصل.")),
        item("Tábua mista de carnes", 194.9, t("Picanha, linguiça toscana, tulipa de frango e queijo coalho. Acompanha pão de alho, arroz branco, vinagrete e farofa.", "Picanha, Tuscan sausage, chicken wings and grilled cheese, with garlic bread, white rice, vinaigrette and farofa.", "بيكانيا ونقانق توسكانية وأجنحة دجاج وجبن مشوي، مع خبز بالثوم وأرز أبيض وصلصة الخل وفاروفا.")),
        item("Joelho de porco defumado e frito", 198.9, t("Acompanha mandioca cozida e chucrute.", "Smoked and fried pork knuckle with boiled cassava and sauerkraut.", "ركبة خنزير مدخنة ومقلية مع كسافا مسلوقة وملفوف مخلل.")),
      ],
    },
    {
      id: "lanches",
      title: t("Burgers e lanches", "Burgers & sandwiches", "برغر وسندويشات"),
      items: [
        item("Lanche Botequim", 59.9, t("Filé mignon, muçarela, maionese da casa, cebola roxa, rúcula, bacon e azeitonas na baguete. Acompanha fritas.", "Tenderloin, mozzarella, house mayo, red onion, arugula, bacon and olives on a baguette, with fries.", "فيليه وموزاريلا ومايونيز المطعم وبصل أحمر وجرجير ولحم مقدد وزيتون في باغيت، مع بطاطا مقلية.")),
        item("Lanche de cupim", 54.9, t("Lascas de cupim casqueirado, muçarela derretida, rúcula, cebola roxa e maionese da casa na baguete. Acompanha fritas.", "Crispy beef hump, melted mozzarella, arugula, red onion and house mayo on a baguette, with fries.", "لحم السنام المحمّر وموزاريلا ذائبة وجرجير وبصل أحمر ومايونيز المطعم في باغيت، مع بطاطا مقلية.")),
        item("Burger cheddar e bacon", 44.9, t("Burger angus de 160 g, cheddar derretido, bacon e maionese da casa no pão brioche. Acompanha fritas.", "160 g angus burger, melted cheddar, bacon and house mayo on brioche, with fries.", "برغر أنغوس ١٦٠ غ مع شيدر ذائب ولحم مقدد ومايونيز المطعم في خبز بريوش، مع بطاطا مقلية.")),
        item("Burger salad Botequim", 44.9, t("Burger angus de 160 g, cheddar derretido, alface, tomate, cebola roxa e maionese da casa no pão brioche. Acompanha fritas.", "160 g angus burger, melted cheddar, lettuce, tomato, red onion and house mayo on brioche, with fries.", "برغر أنغوس ١٦٠ غ مع شيدر ذائب وخس وطماطم وبصل أحمر ومايونيز المطعم في خبز بريوش، مع بطاطا مقلية.")),
      ],
    },
    {
      id: "sobremesas",
      title: t("Sobremesas", "Desserts", "حلويات"),
      items: [
        item("Pudim Botequim", 23.9, t("Pudim de leite da casa.", "House caramel flan.", "كريم كراميل المطعم.")),
        item("Petit gâteau de chocolate", 32.9, t("Chocolate ao leite com cacau, sorvete de creme e morango.", "Milk chocolate lava cake with vanilla ice cream and strawberry.", "كعكة الشوكولاتة الذائبة مع آيس كريم الفانيليا والفراولة.")),
        item("Brownie com sorvete", 34.9, t("Chocolate 50% cacau, nozes, sorvete de creme e chocolate, com ganache quentinha.", "50% cocoa brownie with walnuts, vanilla and chocolate ice cream and warm ganache.", "براوني ٥٠٪ كاكاو مع جوز وآيس كريم فانيليا وشوكولاتة وغاناش دافئ.")),
        item("Creme de papaya", 29.9, t("Creme de mamão papaya finalizado com licor de cassis.", "Papaya cream topped with cassis liqueur.", "كريمة البابايا مع ليكيور الكشمش الأسود.")),
        item("Sundae", 24.9, t("Sorvetes de morango, chocolate e creme, com calda de frutas vermelhas ou ganache de chocolate e farofa de Ovomaltine.", "Strawberry, chocolate and vanilla ice cream with berry sauce or chocolate ganache and Ovomaltine crumble.", "آيس كريم فراولة وشوكولاتة وفانيليا مع صلصة التوت أو غاناش الشوكولاتة وفتات أوفومالتين.")),
      ],
    },
  ],
  drinks: [
    {
      id: "caipirinhas",
      title: t("Caipirinhas", "Caipirinhas", "كايبيرينيا"),
      note: t(
        "Sabores: kiwi com frutas vermelhas, pitaya com abacaxi, manga com maracujá, tangerina com maracujá, banana com limão e canela, melancia com maracujá, morango com framboesa e amora, limão com rapadura, três limões, lima-da-pérsia, tangerina com pimenta rosa, tangerina com gengibre, caju com geleia de pimenta, abacaxi com framboesa, uva com maracujá e hortelã, abacaxi com gengibre e tangerina com limão. O preço muda com a bebida escolhida:",
        "Flavors: kiwi & berries, pitaya & pineapple, mango & passion fruit, tangerine & passion fruit, banana, lime & cinnamon, watermelon & passion fruit, strawberry, raspberry & blackberry, lime & raw cane sugar, three limes, Persian lime, tangerine & pink pepper, tangerine & ginger, cashew fruit & pepper jelly, pineapple & raspberry, grape, passion fruit & mint, pineapple & ginger, and tangerine & lime. Price depends on the spirit:",
        "النكهات: كيوي مع التوت، بيتايا مع أناناس، مانجو مع باشن فروت، يوسفي مع باشن فروت، موز وليمون وقرفة، بطيخ مع باشن فروت، فراولة وتوت، ليمون مع سكر القصب، ثلاثة أنواع ليمون، ليمون فارسي، يوسفي مع فلفل وردي، يوسفي مع زنجبيل، كاجو مع مربى الفلفل، أناناس مع توت العليق، عنب وباشن فروت ونعناع، أناناس مع زنجبيل، ويوسفي مع ليمون. السعر حسب المشروب:",
      ),
      items: [
        item("Aguardente", 30.9),
        item("Cachaça especial", 35.9, t("Seleta ou Salinas.", "Seleta or Salinas cachaça.", "كاشاسا سيليتا أو ساليناس.")),
        item("Cachaça Espírito de Minas", 38.9),
        item("Saquê", 32.9, t("Saquê.", "Sake.", "ساكي.")),
        item("Vodka exclusiva Botequim", 31.9),
        item("Vodka Smirnoff", 34.9),
        item("Vodka Absolut", 39.9),
        item("Caipirinha dupla", 53.9, t("Duas caipirinhas.", "Two caipirinhas.", "كأسان من الكايبيرينيا.")),
        item("Maracujack", 46.9, t("Jack Daniel's, maracujá e um toque de pimenta tabasco.", "Jack Daniel's, passion fruit and a dash of Tabasco.", "جاك دانيلز وباشن فروت ولمسة تاباسكو.")),
        item("Caipirinha de Malibu", 35.9, t("Malibu, abacaxi, maracujá e hortelã.", "Malibu, pineapple, passion fruit and mint.", "ماليبو وأناناس وباشن فروت ونعناع.")),
        item("Caipirinha Ballena", 48.9, t("Ballena, frutas vermelhas e limão siciliano.", "Ballena, berries and lemon.", "باينا وتوت وليمون حامض.")),
      ],
    },
    {
      id: "gins",
      title: t("Gins", "Gin & tonics", "جن"),
      note: t(
        "Sabores: strawberry, frutas vermelhas, pitaya, limão siciliano, citrus, tropical, melancia, maçã do amor e tangerina com limão e Licor 43. Escolha o gin:",
        "Flavors: strawberry, berries, pitaya, lemon, citrus, tropical, watermelon, candy apple, and tangerine with lime and Licor 43. Pick your gin:",
        "النكهات: فراولة، توت، بيتايا، ليمون حامض، حمضيات، استوائي، بطيخ، تفاح بالكراميل، ويوسفي مع ليمون وليكيور 43. اختر الجن:",
      ),
      items: [
        item("Gin nacional", 34.9),
        item("Gin Tanqueray", 41.9),
        item("Gin nacional com Monster ou Red Bull", 41.9, t("Monster mango loco, melancia, tradicional ou tropical.", "With Monster (mango loco, watermelon, original or tropical) or Red Bull.", "مع مونستر (مانجو لوكو، بطيخ، كلاسيكي أو استوائي) أو ريد بول.")),
        item("Gin Tanqueray com Monster ou Red Bull", 49.9, t("Monster mango loco, melancia, tradicional ou tropical.", "With Monster (mango loco, watermelon, original or tropical) or Red Bull.", "مع مونستر (مانجو لوكو، بطيخ، كلاسيكي أو استوائي) أو ريد بول.")),
        item("Gin com toque de Licor 43", 54.9),
      ],
    },
    {
      id: "drinks",
      title: t("Drinks", "Cocktails", "كوكتيلات"),
      items: [
        item("Banho Botequim", 45.9, t("Rum branco, rum de coco, água de coco, leite de coco, leite condensado, um toque de amarula e chantilly.", "White rum, coconut rum, coconut water, coconut milk, condensed milk, a touch of Amarula and whipped cream.", "رم أبيض ورم جوز الهند وماء وحليب جوز الهند وحليب مكثف ولمسة أمارولا وكريمة مخفوقة.")),
        item("Coronita", 47.9, t("Tequila prata, limão, licor de laranja, sal e Coronita.", "Silver tequila, lime, orange liqueur, salt and a Coronita.", "تيكيلا فضية وليمون وليكيور البرتقال وملح وكورونيتا.")),
        item("Moscow mule", 38.9, t("Gengibre, limão, vodka e espuma de gengibre.", "Ginger, lime, vodka and ginger foam.", "زنجبيل وليمون وفودكا ورغوة الزنجبيل.")),
        item("Bloody Mary", 35.9, t("Suco de tomate, vodka, molho inglês e pimenta.", "Tomato juice, vodka, Worcestershire sauce and pepper.", "عصير طماطم وفودكا وصلصة ورسيسترشاير وفلفل.")),
        item("Cosmopolitan", 36.9, t("Vodka, Cointreau, limão e cranberry.", "Vodka, Cointreau, lime and cranberry.", "فودكا وكوانترو وليمون وتوت بري.")),
        item("Dry martini", 33.9, t("Gin, vermute seco e azeitona.", "Gin, dry vermouth and olive.", "جن وفيرموث جاف وزيتونة.")),
        item("Mojito", 35.9, t("Rum, hortelã, limão e soda.", "Rum, mint, lime and soda.", "رم ونعناع وليمون وصودا.")),
        item("Alexander", 32.9, t("Conhaque, licor de cacau, creme de leite e canela.", "Brandy, cacao liqueur, cream and cinnamon.", "براندي وليكيور الكاكاو وكريمة وقرفة.")),
        item("Lagoa azul", 32.9, t("Vodka, limão, curaçau blue e soda limonada.", "Vodka, lime, blue curaçao and lemon soda.", "فودكا وليمون وبلو كوراساو وصودا الليمون.")),
        item("Piña colada", 34.9, t("Rum prata, leite de coco, leite condensado e abacaxi.", "Silver rum, coconut milk, condensed milk and pineapple.", "رم فضي وحليب جوز الهند وحليب مكثف وأناناس.")),
        item("Cuba libre", 34.9, t("Rum Bacardi, limão e Coca-Cola.", "Bacardi rum, lime and Coca-Cola.", "رم باكاردي وليمون وكوكاكولا.")),
        item("Sex on the beach", 34.9, t("Vodka, licor de pêssego, suco de laranja e xarope de groselha.", "Vodka, peach liqueur, orange juice and grenadine.", "فودكا وليكيور الخوخ وعصير برتقال وشراب الرمان.")),
        item("Margarita", 36.9, t("Tequila prata, Cointreau, limão e sal na borda do copo.", "Silver tequila, Cointreau, lime and a salted rim.", "تيكيلا فضية وكوانترو وليمون وحافة مملحة.")),
        item("Espanhola", 34.9, t("Abacaxi, leite condensado e vinho tinto.", "Pineapple, condensed milk and red wine.", "أناناس وحليب مكثف ونبيذ أحمر.")),
        item("Whiskey sour", 38.9, t("Whisky, limão e açúcar.", "Whisky, lemon and sugar.", "ويسكي وليمون وسكر.")),
        item("Aperol spritz", 38.9, t("Aperol, prosecco, água com gás e laranja.", "Aperol, prosecco, sparkling water and orange.", "أبيرول وبروسيكو ومياه غازية وبرتقال.")),
        item("Negroni", 43.9, t("Campari, vermute rosso e gin.", "Campari, sweet vermouth and gin.", "كامباري وفيرموث أحمر وجن.")),
        item("Negroni café", 46.9, t("Campari, gin, vermute rosso e café espresso.", "Campari, gin, sweet vermouth and espresso.", "كامباري وجن وفيرموث أحمر وإسبريسو.")),
        item("Boulevardier", 46.9, t("Campari, vermute e Jack Daniel's.", "Campari, vermouth and Jack Daniel's.", "كامباري وفيرموث وجاك دانيلز.")),
        item("Carajillo", 42.9, t("Licor 43 e café espresso.", "Licor 43 and espresso.", "ليكيور 43 وإسبريسو.")),
        item("Fitzgerald", 39.9, t("Gin Tanqueray, limão siciliano, angostura e xarope simples.", "Tanqueray gin, lemon, Angostura bitters and simple syrup.", "جن تانكري وليمون حامض وأنغوستورا وشراب السكر.")),
        item("Clericot (1,5 litro)", 124.9, t("Espumante, frutas, gin, soda, licor de laranja e licor de pêssego.", "1.5 L: sparkling wine, fruit, gin, soda, orange liqueur and peach liqueur.", "١٫٥ لتر: نبيذ فوار وفواكه وجن وصودا وليكيور البرتقال وليكيور الخوخ.")),
        item("Sangria (1,5 litro)", 119.9, t("Vinho tinto, frutas, gin, soda, licor de laranja e licor de pêssego.", "1.5 L: red wine, fruit, gin, soda, orange liqueur and peach liqueur.", "١٫٥ لتر: نبيذ أحمر وفواكه وجن وصودا وليكيور البرتقال وليكيور الخوخ.")),
      ],
    },
    {
      id: "chopp",
      title: t("Chopp e cervejas", "Draft & bottled beer", "بيرة"),
      items: [
        {
          name: "Chopp Brahma",
          prices: [
            { label: t("300 ml", "300 ml", "٣٠٠ مل"), value: 13.5 },
            { label: t("650 ml", "650 ml", "٦٥٠ مل"), value: 21.9 },
          ],
        },
        {
          name: "Chopp Heineken",
          prices: [
            { label: t("300 ml", "300 ml", "٣٠٠ مل"), value: 13.9 },
            { label: t("650 ml", "650 ml", "٦٥٠ مل"), value: 22.9 },
          ],
        },
        item("Heineken 600 ml", 21.9, t("Garrafa.", "Bottle.", "زجاجة.")),
        item("Original 600 ml", 20.9, t("Garrafa.", "Bottle.", "زجاجة.")),
        item("Heineken long neck", 16.9),
        item("Heineken 0,0% long neck", 16.9, t("Sem álcool.", "Alcohol-free.", "بدون كحول.")),
        item("Sol long neck", 16.9),
        item("Sol Zero long neck", 16.9, t("Sem álcool.", "Alcohol-free.", "بدون كحول.")),
        item("Stella Artois long neck", 16.9),
        item("Cerpa long neck", 17.9),
        item("Lagunitas 355 ml", 19.9),
      ],
    },
    {
      id: "doses",
      title: t("Doses", "Shots & spirits", "جرعات"),
      items: [
        item("Cachaça Seleta", 19.9),
        item("Cachaça Salinas", 19.9),
        item("Cachaça Espírito de Minas", 25.9),
        item("Vodka Smirnoff", 22.9),
        item("Vodka Absolut", 28.9),
        item("Red Label", 34.9),
        item("Black Label", 39.9),
        item("Jack Daniel's", 36.9),
        item("Buchanan's", 41.9),
        item("Gin Tanqueray", 33.9),
        item("Tequila José Cuervo ouro", 30.9),
        item("Tequila José Cuervo prata", 30.9),
        item("Campari", 25.9),
        item("Carpano", 32.9),
        item("Cointreau", 29.9),
        item("Licor 43", 36.9),
        item("Jägermeister", 30.9),
        item("Ballena", 32.9),
        item("Steinhäger Schlichte", 32.9),
        item("Conhaque Domecq", 24.9),
        item("Martini", 23.9),
      ],
    },
    {
      id: "garrafas",
      title: t("Garrafas", "Bottles", "زجاجات"),
      items: [
        item("Red Label", 270),
        item("Black Label", 370),
        item("Gold Label", 540),
        item("Blue Label", 1690),
        item("Jack Daniel's", 330),
        item("Chivas", 345),
        item("Buchanan's", 420),
        item("Smirnoff", 220),
        item("Absolut", 320),
        item("Tanqueray", 340),
        item("Tequila José Cuervo ouro", 295),
        item("Tequila José Cuervo prata", 295),
        item("Campari", 260),
        item("Licor 43", 360),
        item("Jägermeister", 280),
        item("Ballena", 340),
      ],
    },
    {
      id: "sem-alcool",
      title: t("Sem álcool", "Non-alcoholic", "مشروبات بدون كحول"),
      items: [
        item("Limonade de morango com pimenta rosa", 18.9, t("Limão, morango e pimenta rosa.", "Strawberry lemonade with pink pepper.", "ليموناضة الفراولة مع الفلفل الوردي.")),
        item("Sucos naturais", 14.9, t("Laranja, abacaxi, abacaxi com hortelã, limão, morango e maracujá.", "Fresh juices: orange, pineapple, pineapple & mint, lime, strawberry and passion fruit.", "عصائر طازجة: برتقال، أناناس، أناناس بالنعناع، ليمون، فراولة وباشن فروت.")),
        item("Sucos especiais", 19.9, t("Monte o seu com até 2 frutas.", "Build your own with up to 2 fruits.", "اختر حتى فاكهتين.")),
        item("Soda italiana", 19.9, t("Maçã verde ou frutas vermelhas.", "Italian soda: green apple or berries.", "صودا إيطالية: تفاح أخضر أو توت.")),
        item("Refrigerantes", 9.9, t("Coca-Cola, Coca-Cola Zero, Fanta laranja, Fanta guaraná e Sprite.", "Soft drinks: Coca-Cola, Coke Zero, Fanta orange, Fanta guaraná and Sprite.", "مشروبات غازية: كوكاكولا، كوكاكولا زيرو، فانتا برتقال، فانتا غوارانا وسبرايت.")),
        item("Schweppes", 10.9, t("Tônica ou citrus.", "Tonic or citrus.", "تونيك أو حمضيات.")),
        item("Água", 7.9, t("Com ou sem gás.", "Still or sparkling water.", "ماء عادي أو فوار.")),
        item("Água de coco", 12.9, t("Água de coco.", "Coconut water.", "ماء جوز الهند.")),
        item("Monster", 16.9, t("Tradicional, mango loco ou melancia.", "Original, mango loco or watermelon.", "كلاسيكي، مانجو لوكو أو بطيخ.")),
        item("Red Bull", 21.9),
        item("Café espresso", 9.9, t("Café espresso.", "Espresso.", "إسبريسو.")),
      ],
    },
  ],
};

const sizes = (...p: [T, number][]): { label: T; value: number }[] => p.map(([label, value]) => ({ label, value }));
const SIDES_PT = "Acompanha arroz, feijão e fritas.";

const BELLA_JULIETA: Menu = {
  checked: "2026-11",
  intro: t(
    "No piso superior tem um buffet: ilha de saladas (legumes, grãos, sushi, ceviche, antepastos, carpaccio e pães), buffet quente com churrasco premium direto da churrasqueira (carnes ao molho, suínas, parmegianas, salmão, bacalhau, gratinados, risotos e massas da casa) e sobremesas. O cardápio abaixo é o do salão.",
    "Upstairs there is a buffet: a salad bar (vegetables, grains, sushi, ceviche, antipasti, carpaccio and breads), a hot buffet with premium barbecue straight from the grill (braised meats, pork, parmigianas, salmon, salt cod, gratins, risottos and house-made pasta) and desserts. The menu below is for the main dining room.",
    "في الطابق العلوي بوفيه: ركن سلطات (خضار، حبوب، سوشي، سيفيتشي، مقبلات، كارباتشيو وخبز)، وبوفيه ساخن مع مشاوي فاخرة من الشواية مباشرة (لحوم بالصلصة، لحم خنزير، بارميجانا، سلمون، بكالاو، غراتان، ريزوتو ومعكرونة منزلية) وحلويات. القائمة أدناه خاصة بالصالة.",
  ),
  food: [
    {
      id: "chef",
      title: t("Sugestões do chef", "Chef's suggestions", "اقتراحات الشيف"),
      items: [
        item("Risoto de alho-poró com chorizo na brasa", 79.9, t("De entrada, um mix de salada.", "Leek risotto with charcoal-grilled sirloin steak; starts with a mixed salad.", "ريزوتو الكراث مع ستيك تشوريزو مشوي على الفحم، يبدأ بسلطة مشكلة.")),
        item("Alcatra à parmegiana para 2 pessoas", 99.9, t("Com arroz e batata frita.", "Breaded rump steak parmigiana for 2, with rice and fries.", "ستيك الردف بارميجانا لشخصين، مع أرز وبطاطا مقلية.")),
        item("Talharim alho e óleo com baby beef", 49.9, t("Talharim no alho e azeite com baby beef.", "Garlic and olive oil tagliatelle with baby beef steak.", "تالياتيلي بالثوم وزيت الزيتون مع ستيك بيبي بيف.")),
        item("Salmão grelhado com purê e legumes", 59.9, t("Salmão grelhado, purê de batata e legumes.", "Grilled salmon with mashed potatoes and vegetables.", "سلمون مشوي مع بطاطا مهروسة وخضار.")),
        {
          name: "Feijoada",
          prices: sizes(
            [t("Mini", "Mini", "صغيرة"), 48.9],
            [t("Mini light", "Mini light", "صغيرة لايت"), 49.9],
            [t("Grande", "Large", "كبيرة"), 89.9],
            [t("Grande light", "Large light", "كبيرة لايت"), 91.9],
          ),
          desc: t("Feijoada completa; a versão light é mais leve.", "Brazil's black bean and pork stew; the light version is leaner.", "يخنة الفاصولياء السوداء مع لحم الخنزير، والنسخة اللايت أخف."),
        },
      ],
    },
    {
      id: "sabado",
      title: t("Pratos de sábado", "Saturday specials", "أطباق السبت"),
      note: t(
        "Só aos sábados. Acompanham um tipo de arroz (branco, carreteiro ou baião de dois), uma fritura (mandioca cremosa, batata à dorê, rústica ou frita), vinagrete e farofa.",
        "Saturdays only. Served with one rice (white, carreteiro or baião de dois), one fried side (creamy cassava, battered, rustic or French fries), vinaigrette and farofa.",
        "أيام السبت فقط. تُقدَّم مع نوع أرز (أبيض، كاريتيرو أو بايّاو دي دويس)، ونوع مقليات (كسافا كريمية، بطاطا بالبيض، ريفية أو مقلية)، وصلصة الخل وفاروفا.",
      ),
      items: [
        {
          name: "Picanha angus",
          prices: sizes([t("2 pessoas (600 g)", "2 people (600 g)", "شخصان (٦٠٠ غ)"), 225.9], [t("3 pessoas (900 g)", "3 people (900 g)", "٣ أشخاص (٩٠٠ غ)"), 298]),
          desc: t("Picanha angus na brasa.", "Charcoal-grilled angus picanha (top sirloin cap).", "بيكانيا أنغوس (غطاء الردف) على الفحم."),
        },
        {
          name: "Chorizo grill",
          prices: sizes([t("2 pessoas (700 g)", "2 people (700 g)", "شخصان (٧٠٠ غ)"), 210], [t("3 pessoas (900 g)", "3 people (900 g)", "٣ أشخاص (٩٠٠ غ)"), 280]),
          desc: t("Bife chorizo na brasa.", "Charcoal-grilled sirloin (bife de chorizo).", "ستيك تشوريزو على الفحم."),
        },
      ],
    },
    {
      id: "parrilla",
      title: t("À la carte na parrilla", "À la carte from the grill", "مشاوي حسب الطلب"),
      note: t(
        "Escolha 2 acompanhamentos: arroz, arroz com brócolis, purê, mix de legumes, batata frita ou ovo.",
        "Choose 2 sides: rice, rice with broccoli, mashed potatoes, mixed vegetables, fries or egg.",
        "اختر طبقين جانبيين: أرز، أرز بالبروكلي، بطاطا مهروسة، خضار مشكلة، بطاطا مقلية أو بيضة.",
      ),
      items: [
        item("Baby beef 240 g", 66.9),
        item("Entrecôte 250 g", 69.9),
        item("Medalhão de mignon 240 g", 89.9, t("Medalhão de filé mignon.", "Beef tenderloin medallion.", "ميدالية فيليه بقري.")),
        item("Picanha 280 g", 79.9, t("Picanha na brasa.", "Grilled picanha (top sirloin cap).", "بيكانيا (غطاء الردف) مشوية.")),
        item("Bife chorizo 300 g", 75.9, t("Bife de chorizo.", "Sirloin steak.", "ستيك سيرلوين.")),
        item("Bife ancho 280 g", 74.9, t("Bife ancho.", "Ribeye steak.", "ستيك ريب آي.")),
        item("Contra filé 250 g", 67.9, t("Contra filé.", "Striploin steak.", "ستيك الخاصرة القصيرة.")),
        item("Filé mignon 240 g", 83.9, t("Filé mignon.", "Beef tenderloin.", "فيليه بقري.")),
        item("Salmão 220 g", 79.9, t("Salmão grelhado.", "Grilled salmon.", "سلمون مشوي.")),
        item("Filé de tilápia", 55.9, t("Filé de tilápia grelhado.", "Grilled tilapia fillet.", "فيليه بلطي مشوي.")),
      ],
    },
    {
      id: "executivos",
      title: t("Pratos executivos", "Set lunch plates", "أطباق الغداء"),
      note: t(
        "Todos acompanham arroz, feijão, salada, farofa e batata frita.",
        "All come with rice, beans, salad, farofa and fries.",
        "كلها مع أرز وفاصولياء وسلطة وفاروفا وبطاطا مقلية.",
      ),
      items: [
        item("Mini contra filé", 49.9, t("Contra filé.", "Small striploin steak.", "ستيك خاصرة صغير.")),
        item("Bife de alcatra", 56.9, t("Bife de alcatra.", "Rump steak.", "ستيك الردف.")),
        item("Carne de panela à Bella", 47.9, t("Carne cozida na panela, receita da casa.", "House pot roast.", "لحم مطهو في القدر على طريقة المطعم.")),
        item("Filé de frango", 47.9, t("Filé de frango grelhado.", "Grilled chicken breast.", "صدر دجاج مشوي.")),
        item("Filé de coxa", 47.9, t("Coxa de frango desossada grelhada.", "Grilled boneless chicken thigh.", "فخذ دجاج مشوي منزوع العظم.")),
        item("Picanha suína", 47.9, t("Picanha de porco grelhada.", "Grilled pork rump cap.", "شريحة لحم خنزير مشوية.")),
        item("Linguiça toscana", 47.9, t("Linguiça toscana grelhada.", "Grilled Tuscan sausage.", "نقانق توسكانية مشوية.")),
        item("Linguiça calabresa", 47.9, t("Linguiça calabresa grelhada.", "Grilled smoked sausage.", "نقانق مدخنة مشوية.")),
      ],
    },
    {
      id: "parmegianas",
      title: t("Parmegianas e milanesas", "Parmigianas & milanesas", "بارميجانا وميلانيزا"),
      note: t(
        "Parmegianas acompanham arroz e fritas. Milanesas são empanadas na farinha panko e vêm com 3 acompanhamentos: arroz, arroz com brócolis, mix de legumes, purê, feijão, batata frita ou salada.",
        "Parmigianas come with rice and fries. Milanesas are breaded in panko and come with 3 sides: rice, rice with broccoli, mixed vegetables, mashed potatoes, beans, fries or salad.",
        "البارميجانا مع أرز وبطاطا مقلية. الميلانيزا مغطاة بفتات البانكو وتأتي مع ٣ أطباق جانبية: أرز، أرز بالبروكلي، خضار مشكلة، بطاطا مهروسة، فاصولياء، بطاطا مقلية أو سلطة.",
      ),
      items: [
        item("Parmegiana de filé mignon", 85.9),
        item("Parmegiana de baby beef", 56.9),
        item("Parmegiana de filé de alcatra", 55.9),
        item("Parmegiana de filé de frango", 54.9),
        item("Parmegiana de contra filé", 57.9),
        item("Milanesa de filé mignon", 84.9),
        item("Milanesa de baby beef", 55.9),
        item("Milanesa de filé de tilápia", 56.9),
        item("Milanesa de filé de frango", 54.9),
        item("Milanesa de contra filé", 56.9),
      ],
    },
    {
      id: "risotos",
      title: t("Risotos", "Risottos", "ريزوتو"),
      note: t(
        "Escolha uma proteína: chorizo, ancho, salmão, filé de tilápia, filé de frango, contra filé, alcatra ou baby beef.",
        "Choose one protein: sirloin, ribeye, salmon, tilapia, chicken breast, striploin, rump steak or baby beef.",
        "اختر نوع بروتين: سيرلوين، ريب آي، سلمون، بلطي، صدر دجاج، خاصرة، ردف أو بيبي بيف.",
      ),
      items: [
        item("Risoto de alho-poró", 79.9, t("Alho-poró.", "Leek risotto.", "ريزوتو الكراث.")),
        item("Risoto de parmesão", 79.9, t("Parmesão.", "Parmesan risotto.", "ريزوتو البارميزان.")),
        item("Risoto 4 queijos", 79.9, t("Quatro queijos.", "Four-cheese risotto.", "ريزوتو الأجبان الأربعة.")),
        item("Risoto de tomate seco", 79.9, t("Tomate seco.", "Sun-dried tomato risotto.", "ريزوتو الطماطم المجففة.")),
        item("Risoto marguerita", 79.9, t("Tomate, muçarela e manjericão.", "Tomato, mozzarella and basil risotto.", "ريزوتو بالطماطم والموزاريلا والريحان.")),
        item("Risoto à parmegiana", 79.9, t("Molho de tomate e queijo gratinado.", "Risotto with tomato sauce and melted cheese.", "ريزوتو بصلصة الطماطم والجبن الذائب.")),
      ],
    },
    {
      id: "massas",
      title: t("Massas", "Pasta", "معكرونة"),
      note: t(
        "Escolha uma proteína: filé de alcatra, filé de coxa, contra filé, filé de frango, frango à milanesa ou baby beef à milanesa.",
        "Choose one protein: rump steak, chicken thigh, striploin, chicken breast, breaded chicken or breaded baby beef.",
        "اختر نوع بروتين: ستيك الردف، فخذ دجاج، خاصرة، صدر دجاج، دجاج مقرمش أو بيبي بيف مقرمش.",
      ),
      items: [
        item("Espaguete ao molho pomodoro", 59.9, t("Molho de tomate fresco.", "Spaghetti with fresh tomato sauce.", "سباغيتي بصلصة الطماطم الطازجة.")),
        item("Talharim à bolonhesa", 59.9, t("Molho de carne.", "Tagliatelle with meat sauce.", "تالياتيلي بصلصة اللحم.")),
        item("Penne ao molho funghi", 59.9, t("Molho de cogumelos.", "Penne with mushroom sauce.", "بيني بصلصة الفطر.")),
        item("Fettuccine à carbonara", 59.9, t("Ovos, queijo e bacon.", "Fettuccine with egg, cheese and bacon.", "فيتوتشيني بالبيض والجبن ولحم مقدد.")),
      ],
    },
    {
      id: "saladas",
      title: t("Saladas e omeletes", "Salads & omelets", "سلطات وعجة"),
      note: t(
        "Nas saladas, acrescente uma proteína por R$ 18,90 (filé de frango, filé de coxa, mini contra filé, bife de alcatra, picanha suína ou tilápia). Os omeletes acompanham arroz, fritas ou salada.",
        "Add a protein to any salad for R$ 18.90 (chicken breast, chicken thigh, small striploin, rump steak, pork rump or tilapia). Omelets come with rice, fries or salad.",
        "أضف بروتينًا لأي سلطة مقابل ١٨٫٩٠ ريال (صدر دجاج، فخذ دجاج، خاصرة صغيرة، ستيك الردف، لحم خنزير أو بلطي). العجة مع أرز أو بطاطا مقلية أو سلطة.",
      ),
      items: [
        item("Caesar", 55.9, t("Alface americana, croutons, bacon e parmesão ao molho caesar.", "Iceberg lettuce, croutons, bacon and parmesan with caesar dressing.", "خس وخبز محمّص ولحم مقدد وبارميزان مع صلصة سيزر.")),
        item("La Bella", 54.9, t("Mix de folhas, tomate cereja, ovo, cenoura, batata palha, molho de mostarda com mel e telha de parmesão.", "Mixed greens, cherry tomatoes, egg, carrot, shoestring potatoes, honey mustard and a parmesan crisp.", "أوراق خضراء وطماطم كرزية وبيض وجزر وبطاطا رفيعة وصلصة الخردل بالعسل ورقاقة بارميزان.")),
        item("Salada La Berrine", 53.9, t("Mix de folhas, palmito grelhado, cebola roxa, tomate, manga, torradinhas, lascas de parmesão e molho balsâmico.", "Mixed greens, grilled heart of palm, red onion, tomato, mango, croutons, parmesan shavings and balsamic dressing.", "أوراق خضراء وقلب نخيل مشوي وبصل أحمر وطماطم ومانجو وخبز محمّص ورقائق بارميزان وصلصة البلسميك.")),
        item("Omelete Bella", 46.9, t("Queijo, presunto, bacon, cebola e tomate.", "Cheese, ham, bacon, onion and tomato omelet.", "عجة بالجبن ولحم الخنزير المطبوخ ولحم مقدد وبصل وطماطم.")),
        item("Omelete à moda do chef", 47.9, t("Frango desfiado, queijo, milho, tomate, azeitona e palmito.", "Shredded chicken, cheese, corn, tomato, olives and heart of palm omelet.", "عجة بالدجاج المفتّت والجبن والذرة والطماطم والزيتون وقلب النخيل.")),
        item("Omelete Granja Julieta", 48.9, t("Salmão, cebola, cream cheese e alho-poró.", "Salmon, onion, cream cheese and leek omelet.", "عجة بالسلمون والبصل والجبنة الكريمية والكراث.")),
        item("Omelete vegetariano", 45.9, t("Cogumelo, brócolis e cebolinha.", "Mushroom, broccoli and chive omelet.", "عجة بالفطر والبروكلي والثوم المعمر.")),
      ],
    },
    {
      id: "vegetariano",
      title: t("Menu vegetariano", "Vegetarian menu", "قائمة نباتية"),
      items: [
        item("Omelete", 45.9, t("Cogumelo, cebolinha e muçarela.", "Mushroom, chive and mozzarella omelet.", "عجة بالفطر والثوم المعمر والموزاريلا.")),
        item("À parmegiana", 46.9, t("Berinjela ou abobrinha crocante. Acompanha arroz 7 grãos e batata frita.", "Crispy eggplant or zucchini parmigiana, with 7-grain rice and fries.", "باذنجان أو كوسا مقرمشة بارميجانا، مع أرز ٧ حبوب وبطاطا مقلية.")),
        item("À milanesa", 45.9, t("Berinjela ou abobrinha crocante. Acompanha arroz 7 grãos e batata frita.", "Breaded crispy eggplant or zucchini, with 7-grain rice and fries.", "باذنجان أو كوسا مقرمشة، مع أرز ٧ حبوب وبطاطا مقلية.")),
        item("Risoto", 59.9, t("Risoto de cogumelo selvagem com arroz 7 grãos.", "Wild mushroom risotto with 7-grain rice.", "ريزوتو الفطر البري بأرز ٧ حبوب.")),
        item("Massa", 55.9, t("Espaguete sem glúten ao pomodoro e basílico.", "Gluten-free spaghetti with tomato and basil.", "سباغيتي خالية من الغلوتين بالطماطم والريحان.")),
      ],
    },
    {
      id: "kids",
      title: t("Kids", "Kids", "للأطفال"),
      items: [
        item("Filezinho de filé mignon", 49.9, t(SIDES_PT, "Small tenderloin steak with rice, beans and fries.", "فيليه بقري صغير مع أرز وفاصولياء وبطاطا مقلية.")),
        item("Filezinho de frango", 43.9, t(SIDES_PT, "Small chicken breast with rice, beans and fries.", "صدر دجاج صغير مع أرز وفاصولياء وبطاطا مقلية.")),
        item("Espaguete", 45.9, t("Tirinhas de frango ou carne, molho sugo ou branco.", "Spaghetti with chicken or beef strips, tomato or white sauce.", "سباغيتي مع شرائح دجاج أو لحم، بصلصة الطماطم أو الصلصة البيضاء.")),
      ],
    },
    {
      id: "lanches",
      title: t("Lanches tradicionais", "Classic sandwiches", "سندويشات كلاسيكية"),
      note: t(
        "O \"X\" é o lanche com queijo: X-Burger é o cheeseburger.",
        "\"X\" means cheese: an X-Burger is a cheeseburger.",
        "حرف \"X\" يعني الجبن: X-Burger هو برغر بالجبن.",
      ),
      items: [
        item("X-Burger", 26.9),
        item("X-Salada", 29.9, t("Com alface e tomate.", "With lettuce and tomato.", "مع خس وطماطم.")),
        item("X-Bacon", 29.9, t("Com bacon.", "With bacon.", "مع لحم مقدد.")),
        item("X-Vinagrete", 29.9, t("Com vinagrete.", "With vinaigrette salsa.", "مع صلصة الخل.")),
        item("X-Egg", 29.9, t("Com ovo.", "With egg.", "مع بيضة.")),
        item("X-Tudo", 39.9, t("Com tudo.", "With everything.", "مع كل شيء.")),
        item("X-Filé de frango", 26.9, t("Com filé de frango.", "With chicken breast.", "مع صدر دجاج.")),
        item("X-Picanha", 37.9, t("Com picanha.", "With picanha steak.", "مع بيكانيا.")),
        item("X-Filé mignon", 37.9, t("Com filé mignon.", "With tenderloin.", "مع فيليه بقري.")),
        item("X-Calabresa", 26.9, t("Com calabresa.", "With smoked sausage.", "مع نقانق مدخنة.")),
        item("Salame com queijo", 26.9),
        item("Salame", 25.9),
        item("Queijo branco com tomate e orégano", 26.9),
        item("Churrasco com queijo e vinagrete", 29.9, t("Carne grelhada.", "Grilled beef with cheese and vinaigrette.", "لحم مشوي مع جبن وصلصة الخل.")),
        item("Peito de peru com queijo branco", 26.9),
        item("Misto quente", 19.9, t("Presunto e queijo na chapa.", "Toasted ham and cheese.", "توست بالجبن ولحم الخنزير المطبوخ.")),
        item("Queijo quente", 19.9, t("Queijo na chapa.", "Toasted cheese sandwich.", "توست بالجبن.")),
        item("Bauru", 19.9, t("Presunto, queijo e tomate.", "Ham, cheese and tomato.", "لحم خنزير مطبوخ وجبن وطماطم.")),
        item("Americano", 23.9, t("Presunto, queijo, ovo, alface e tomate.", "Ham, cheese, egg, lettuce and tomato.", "لحم خنزير مطبوخ وجبن وبيض وخس وطماطم.")),
        item("Provolone quente", 26.9, t("Provolone na chapa.", "Toasted provolone sandwich.", "توست بجبن البروفولوني.")),
      ],
    },
    {
      id: "lanches-especiais",
      title: t("Lanches especiais", "Specialty sandwiches", "سندويشات خاصة"),
      note: t(
        "Os naturais vêm no pão de forma integral. Na ciabatta e no prato, adicional de fritas por R$ 12,90; os no prato podem vir no pão francês ou na ciabatta.",
        "The light sandwiches come on whole-wheat bread. For ciabatta and plated sandwiches, fries are R$ 12.90 extra; plated ones come on a French roll or ciabatta.",
        "السندويشات الخفيفة بخبز القمح الكامل. للسيباتا والسندويشات في الطبق، البطاطا المقلية بـ١٢٫٩٠ ريال إضافية، وتُقدَّم بخبز فرنسي أو سيباتا.",
      ),
      items: [
        item("Bella Outono (natural)", 38.9, t("Salame, queijo minas, pasta de azeitona, alface e tomate.", "Salami, fresh white cheese, olive spread, lettuce and tomato.", "سلامي وجبن أبيض طازج ومعجون الزيتون وخس وطماطم.")),
        item("Bella Primavera (natural)", 36.9, t("Queijo minas, peito de peru, tomate, orégano, alface e aioli.", "Fresh white cheese, turkey breast, tomato, oregano, lettuce and aioli.", "جبن أبيض طازج وصدر ديك رومي وطماطم وأوريغانو وخس وأيولي.")),
        item("Bella Inverno (natural)", 38.9, t("Muçarela de búfala, pepino, tomate, rúcula e pesto de manjericão.", "Buffalo mozzarella, cucumber, tomato, arugula and basil pesto.", "موزاريلا الجاموس وخيار وطماطم وجرجير وبيستو الريحان.")),
        item("Costela bovina desfiada (ciabatta)", 49.9, t("Cheddar, bacon e crispy de cebola.", "Pulled beef rib with cheddar, bacon and crispy onion.", "ضلع بقري مفتّت مع شيدر ولحم مقدد وبصل مقرمش.")),
        item("Calabresa fatiada (ciabatta)", 45.9, t("Muçarela, vinagrete rústico e salada.", "Sliced smoked sausage, mozzarella, rustic vinaigrette and salad.", "نقانق مدخنة مقطعة مع موزاريلا وصلصة الخل وسلطة.")),
        item("Rosbife (ciabatta)", 58.9, t("Queijo, pickles, rúcula e mostarda com mel.", "Roast beef, cheese, pickles, arugula and honey mustard.", "روستو لحم بقري مع جبن ومخلل وجرجير وخردل بالعسل.")),
        item("Abobrinha grelhada (ciabatta)", 48.9, t("Tomate seco, muçarela de búfala, rúcula, pesto e manjericão.", "Grilled zucchini, sun-dried tomato, buffalo mozzarella, arugula, pesto and basil.", "كوسا مشوية مع طماطم مجففة وموزاريلا الجاموس وجرجير وبيستو وريحان.")),
        item("À milanesa de mignon (ciabatta)", 52.9, t("Pomodoro, muçarela e rúcula.", "Breaded tenderloin with tomato sauce, mozzarella and arugula.", "فيليه مقرمش مع صلصة الطماطم وموزاريلا وجرجير.")),
        item("Bella Estação (no prato)", 54.9, t("Paillard de filé mignon, queijo prato, presunto, ovo frito e salada (alface e tomate).", "Thin tenderloin steak, cheese, ham, fried egg and salad (lettuce and tomato).", "شريحة فيليه رقيقة وجبن ولحم خنزير مطبوخ وبيض مقلي وسلطة (خس وطماطم).")),
        item("Bella Julieta (no prato)", 53.9, t("Contra filé, muçarela, bacon, ovo, cebola na chapa e salada (alface e tomate).", "Striploin, mozzarella, bacon, egg, grilled onion and salad (lettuce and tomato).", "خاصرة وموزاريلا ولحم مقدد وبيض وبصل مشوي وسلطة (خس وطماطم).")),
        item("Bella Morumbi (no prato)", 49.9, t("Escalope de frango, queijo minas, peito de peru, ovo e salada (alface e tomate).", "Chicken escalope, fresh white cheese, turkey breast, egg and salad (lettuce and tomato).", "إسكالوب دجاج وجبن أبيض طازج وصدر ديك رومي وبيض وسلطة (خس وطماطم).")),
      ],
    },
    {
      id: "beirutes",
      title: t("Beirutes e combos", "Beirutes & combos", "بيروتي وكومبو"),
      note: t(
        "Beirute é o sanduíche no pão sírio; todos acompanham fritas. Os combos vêm com batata frita, maionese da casa e milk shake, água ou refrigerante de lata.",
        "A beirute is a sandwich on pita bread; all come with fries. Combos come with fries, house mayo and a milkshake, water or canned soda.",
        "البيروتي سندويش بخبز عربي، وكلها مع بطاطا مقلية. الكومبو مع بطاطا مقلية ومايونيز المطعم وميلك شيك أو ماء أو مشروب غازي.",
      ),
      items: [
        item("Hebraica", 56.9, t("Queijo, presunto, bacon, cebola e tomate.", "Cheese, ham, bacon, onion and tomato.", "جبن ولحم خنزير مطبوخ ولحم مقدد وبصل وطماطم.")),
        item("Villa Olímpia", 58.9, t("Filé mignon, provolone, ovo, tomate, alface e aioli.", "Tenderloin, provolone, egg, tomato, lettuce and aioli.", "فيليه وبروفولوني وبيض وطماطم وخس وأيولي.")),
        item("Berrini", 52.9, t("Filé de frango, parmesão, catupiry e aioli.", "Chicken breast, parmesan, cream cheese and aioli.", "صدر دجاج وبارميزان وجبنة كريمية وأيولي.")),
        item("Cidade Jardins Veg", 54.9, t("Abobrinha e berinjela grelhadas, muçarela de búfala, tomate seco, rúcula e pesto de manjericão.", "Grilled zucchini and eggplant, buffalo mozzarella, sun-dried tomato, arugula and basil pesto.", "كوسا وباذنجان مشويان وموزاريلا الجاموس وطماطم مجففة وجرجير وبيستو الريحان.")),
        item("Combo 1: X-bacon com cebola caramelizada e provolone crocante", 53.9, t("Com fritas e bebida.", "Bacon cheeseburger with caramelized onion and crispy provolone, fries and a drink.", "برغر بالجبن ولحم مقدد مع بصل مكرمل وبروفولوني مقرمش، بطاطا ومشروب.")),
        item("Combo 2: X-bacon salada egg", 53.9, t("Com fritas e bebida.", "Bacon cheeseburger with salad and egg, fries and a drink.", "برغر بالجبن ولحم مقدد مع سلطة وبيض، بطاطا ومشروب.")),
        item("Combo 3: X-churrasco com salada", 53.9, t("Com fritas e bebida.", "Grilled beef sandwich with cheese and salad, fries and a drink.", "سندويش لحم مشوي بالجبن والسلطة، بطاطا ومشروب.")),
        item("Combo 4: Beirute de alcatra com salada, bacon, ovo e queijo", 53.9, t("Com fritas e bebida.", "Rump steak pita with salad, bacon, egg and cheese, fries and a drink.", "بيروتي ستيك الردف مع سلطة ولحم مقدد وبيض وجبن، بطاطا ومشروب.")),
        item("Combo 5: Beirute de frango com salada, catupiry, champignon e queijo", 53.9, t("Com fritas e bebida.", "Chicken pita with salad, cream cheese, mushrooms and cheese, fries and a drink.", "بيروتي دجاج مع سلطة وجبنة كريمية وفطر وجبن، بطاطا ومشروب.")),
        item("Combo 6: Beirute de queijo branco, peito de peru, muçarela de búfala e salada", 53.9, t("Com fritas e bebida.", "Pita with white cheese, turkey breast, buffalo mozzarella and salad, fries and a drink.", "بيروتي بالجبن الأبيض وصدر ديك رومي وموزاريلا الجاموس وسلطة، بطاطا ومشروب.")),
      ],
    },
    {
      id: "guarnicoes",
      title: t("Guarnições", "Sides", "أطباق جانبية"),
      items: [
        item("Feijão", 11.9, t("Feijão.", "Beans.", "فاصولياء.")),
        item("Arroz", 12.9, t("Arroz branco.", "White rice.", "أرز أبيض.")),
        item("Arroz 7 grãos", 13.9, t("Arroz integral 7 grãos.", "7-grain rice.", "أرز ٧ حبوب.")),
        item("Ovo", 5.9, t("Ovo frito.", "Fried egg.", "بيضة مقلية.")),
        item("Fritas", 15.9, t("Batata frita.", "French fries.", "بطاطا مقلية.")),
        item("Batata rústica", 12.9, t("Batata rústica.", "Rustic potatoes.", "بطاطا ريفية.")),
        item("Mandioca cremosa frita", 15.9, t("Mandioca frita.", "Fried creamy cassava.", "كسافا كريمية مقلية.")),
        item("Purê de batata", 15.9, t("Purê de batata.", "Mashed potatoes.", "بطاطا مهروسة.")),
        item("Legumes na manteiga", 15.9, t("Legumes na manteiga.", "Buttered vegetables.", "خضار بالزبدة.")),
        item("Banana à milanesa", 5.9, t("Banana empanada.", "Breaded fried banana.", "موز مقلي مقرمش.")),
        item("Salada", 15.9, t("Salada.", "Side salad.", "سلطة جانبية.")),
        item("Omelete", 33.9, t("Omelete.", "Omelet.", "عجة.")),
        item("Contra filé", 34.9, t("Porção de contra filé.", "Striploin steak.", "ستيك الخاصرة.")),
        item("Picanha suína", 27.9, t("Porção de picanha de porco.", "Pork rump cap.", "شريحة لحم خنزير.")),
        item("Filé de peixe", 33.9, t("Porção de peixe.", "Fish fillet.", "فيليه سمك.")),
        item("Alcatra", 33.9, t("Porção de alcatra.", "Rump steak.", "ستيك الردف.")),
        item("Picanha", 55.9, t("Porção de picanha.", "Picanha steak.", "ستيك بيكانيا.")),
        item("Salmão", 55.9, t("Porção de salmão.", "Salmon.", "سلمون.")),
      ],
    },
    {
      id: "sobremesas",
      title: t("Sobremesas e açaí", "Desserts & açaí", "حلويات وأساي"),
      items: [
        item("Creme de papaya", 26.9, t("Creme de mamão papaya.", "Papaya cream.", "كريمة البابايا.")),
        item("Petit gâteau", 27.9, t("Bolinho de chocolate com recheio cremoso.", "Chocolate lava cake.", "كعكة الشوكولاتة الذائبة.")),
        item("Torta cabocla", 25.9, t("Coco, leite de coco, leite condensado e creme de leite.", "Coconut pie with coconut milk, condensed milk and cream.", "فطيرة جوز الهند بحليب جوز الهند والحليب المكثف والكريمة.")),
        item("Pudim", 15.9, t("Pudim de leite.", "Caramel flan.", "كريم كراميل.")),
        item("Cheesecake", 28.9, t("Com calda de frutas vermelhas.", "With berry sauce.", "مع صلصة التوت.")),
        item("Mousse de chocolate belga", 25.9, t("Chocolate belga.", "Belgian chocolate mousse.", "موس الشوكولاتة البلجيكية.")),
        item("Açaí natural", 24.9, t("Açaí na tigela.", "Açaí bowl.", "وعاء أساي.")),
        item("Açaí com granola", 26.9, t("Açaí na tigela com granola.", "Açaí bowl with granola.", "وعاء أساي مع غرانولا.")),
        item("Açaí com 1 fruta e granola", 27.9, t("Açaí na tigela com uma fruta e granola.", "Açaí bowl with 1 fruit and granola.", "وعاء أساي مع فاكهة واحدة وغرانولا.")),
        item("Açaí com 2 frutas e granola", 29.9, t("Açaí na tigela com duas frutas e granola.", "Açaí bowl with 2 fruits and granola.", "وعاء أساي مع فاكهتين وغرانولا.")),
        item("Açaí completo", 33.9, t("Com calda de frutas vermelhas.", "Açaí bowl with everything and berry sauce.", "وعاء أساي كامل مع صلصة التوت.")),
      ],
    },
  ],
  drinks: [
    {
      id: "sucos",
      title: t("Sucos", "Juices", "عصائر"),
      note: t("Sucos naturais da fruta.", "Fresh fruit juices (names in Portuguese).", "عصائر فواكه طازجة (الأسماء بالبرتغالية)."),
      items: [
        item("Laranja", 14.9, t("Laranja.", "Orange.", "برتقال.")),
        item("Maracujá", 14.9, t("Maracujá.", "Passion fruit.", "باشن فروت.")),
        item("Melancia", 14.9, t("Melancia.", "Watermelon.", "بطيخ.")),
        item("Limão", 14.9, t("Limão.", "Lime.", "ليمون.")),
        item("Manga", 14.9, t("Manga.", "Mango.", "مانجو.")),
        item("Morango", 14.9, t("Morango.", "Strawberry.", "فراولة.")),
        item("Acerola", 14.9, t("Acerola.", "Acerola cherry.", "أسيرولا.")),
        item("Beterraba", 14.9, t("Beterraba.", "Beetroot.", "شمندر.")),
        item("Goiaba", 14.9, t("Goiaba.", "Guava.", "جوافة.")),
        item("Caju", 14.9, t("Caju.", "Cashew fruit.", "فاكهة الكاجو.")),
        item("Kiwi", 14.9, t("Kiwi.", "Kiwi.", "كيوي.")),
        item("Açaí com melancia", 18.9, t("Açaí com melancia.", "Açaí and watermelon.", "أساي مع بطيخ.")),
        item("Uva verde com limão", 18.9, t("Uva verde com limão.", "Green grape and lime.", "عنب أخضر مع ليمون.")),
        item("Abacaxi com hortelã", 18.9, t("Abacaxi com hortelã.", "Pineapple and mint.", "أناناس بالنعناع.")),
        item("Morango com laranja", 18.9, t("Morango com laranja.", "Strawberry and orange.", "فراولة مع برتقال.")),
        item("Acerola com laranja", 18.9, t("Acerola com laranja.", "Acerola and orange.", "أسيرولا مع برتقال.")),
        item("Melancia suíça", 18.9, t("Melancia batida com limão.", "Watermelon blended with lime.", "بطيخ مخفوق مع ليمون.")),
        item("Pera com limão siciliano", 18.9, t("Pera com limão siciliano.", "Pear and lemon.", "إجاص مع ليمون حامض.")),
        item("Limonada suíça", 18.9, t("Limão batido com casca e leite condensado.", "Brazilian lemonade blended with condensed milk.", "ليموناضة برازيلية مخفوقة مع حليب مكثف.")),
        item("Sodas italianas", 18.9, t("Maçã verde ou limão siciliano.", "Italian soda: green apple or lemon.", "صودا إيطالية: تفاح أخضر أو ليمون حامض.")),
      ],
    },
    {
      id: "especiais",
      title: t("Sucos especiais e detox", "Special & detox juices", "عصائر خاصة وديتوكس"),
      items: [
        item("Amora", 19.9, t("Amora.", "Blackberry.", "توت أسود.")),
        item("Blueberry com abacaxi", 19.9, t("Blueberry com abacaxi.", "Blueberry and pineapple.", "توت أزرق مع أناناس.")),
        item("Framboesa", 19.9, t("Framboesa.", "Raspberry.", "توت العليق.")),
        item("Frutas verdes", 19.9, t("Mix de frutas verdes.", "Green fruit mix.", "مزيج فواكه خضراء.")),
        item("Frutas vermelhas", 19.9, t("Mix de frutas vermelhas.", "Berry mix.", "مزيج التوت.")),
        item("Da fazenda", 19.9, t("Caju, cajá e maracujá.", "Cashew fruit, hog plum and passion fruit.", "كاجو وكاجا وباشن فروت.")),
        item("Detox melancia", 18.9, t("Melancia, gengibre, pepino e couve.", "Watermelon, ginger, cucumber and kale.", "بطيخ وزنجبيل وخيار وكرنب.")),
        item("Detox abacaxi", 17.9, t("Abacaxi, limão, capim-santo, gengibre e beterraba.", "Pineapple, lime, lemongrass, ginger and beetroot.", "أناناس وليمون وعشبة الليمون وزنجبيل وشمندر.")),
        item("Detox laranja", 17.9, t("Suco de laranja, abacaxi, couve e hortelã.", "Orange juice, pineapple, kale and mint.", "عصير برتقال وأناناس وكرنب ونعناع.")),
        item("Detox água de coco", 21.9, t("Água de coco, gengibre, maçã, couve e cenoura.", "Coconut water, ginger, apple, kale and carrot.", "ماء جوز الهند وزنجبيل وتفاح وكرنب وجزر.")),
      ],
    },
    {
      id: "vitaminas",
      title: t("Vitaminas", "Smoothies", "سموذي"),
      note: t(
        "Escolha 2 frutas (mamão, manga, banana, morango, maçã, abacaxi, abacate, laranja, kiwi ou maracujá), com leite integral ou iogurte desnatado. Adicionais por R$ 5,90: leite em pó, whey, chocolate, baunilha ou mais 1 fruta.",
        "Choose 2 fruits (papaya, mango, banana, strawberry, apple, pineapple, avocado, orange, kiwi or passion fruit), with whole milk or low-fat yogurt. Extras for R$ 5.90: powdered milk, whey, chocolate, vanilla or 1 more fruit.",
        "اختر فاكهتين (بابايا، مانجو، موز، فراولة، تفاح، أناناس، أفوكادو، برتقال، كيوي أو باشن فروت) مع حليب كامل الدسم أو زبادي قليل الدسم. إضافات بـ٥٫٩٠ ريال: حليب مجفف، واي بروتين، شوكولاتة، فانيليا أو فاكهة إضافية.",
      ),
      items: [item("Vitamina", 18.9, t("Duas frutas batidas com leite ou iogurte.", "Two fruits blended with milk or yogurt.", "فاكهتان مخفوقتان مع حليب أو زبادي."))],
    },
    {
      id: "bebidas",
      title: t("Bebidas variadas", "Other drinks", "مشروبات أخرى"),
      items: [
        item("Água sem gás 500 ml", 6.5, t("Água sem gás.", "Still water.", "ماء عادي.")),
        item("Água com gás 500 ml", 6.9, t("Água com gás.", "Sparkling water.", "ماء فوار.")),
        item("Água Prata sem gás", 8.5, t("Água mineral Prata.", "Prata still mineral water.", "مياه براتا المعدنية.")),
        item("Água Prata com gás", 8.9, t("Água mineral Prata com gás.", "Prata sparkling mineral water.", "مياه براتا المعدنية الفوارة.")),
        item("Água garrafa 1,5 L", 10.5, t("Garrafa de 1,5 litro.", "1.5 L bottled water.", "زجاجة ماء ١٫٥ لتر.")),
        item("Refrigerante lata", 9.5, t("Lata.", "Canned soda.", "مشروب غازي في علبة.")),
        item("Coca-Cola KS", 8.9, t("Garrafinha de vidro.", "Small glass bottle.", "زجاجة صغيرة.")),
        item("Refrigerante 600 ml", 14.9, t("Garrafa de 600 ml.", "600 ml bottle of soda.", "مشروب غازي ٦٠٠ مل.")),
        item("Coca-Cola 1 L", 17.9, t("Garrafa de 1 litro.", "1 L bottle.", "زجاجة ١ لتر.")),
        item("H2OH!", 10.9, t("Água levemente gaseificada com limão.", "Lightly sparkling lemon water.", "ماء فوار خفيف بالليمون.")),
      ],
    },
  ],
};

export const MENUS: Record<string, Menu> = {
  "boteco-sp": BOTECO_SP,
  "bella-julieta": BELLA_JULIETA,
};

export function getMenu(placeId: string): Menu | undefined {
  return MENUS[placeId];
}
