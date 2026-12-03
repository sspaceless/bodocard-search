import assert from 'node:assert/strict'

export const multicategoryTag = 'Мультикатегорійний'

const tagsByPartner = new Map<string, readonly string[]>()

function assign(names: string, ...tags: string[]) {
  for (const name of names.split('|')) {
    assert(!tagsByPartner.has(name), `Duplicate editorial rule for ${name}`)
    tagsByPartner.set(name, [...new Set(tags)])
  }
}

assign('ROZETKA|Алло', multicategoryTag, 'маркетплейс')
assign('Епіцентр|Нова Лінія', multicategoryTag, 'будівельний гіпермаркет', 'ремонт і сад')
assign('Ашан|METRO', multicategoryTag, 'гіпермаркет', 'продукти й непродовольчі товари')
assign('Аврора|TA-DA!', multicategoryTag, 'дискаунтер', 'товари щоденного вжитку')
assign('Comfy|Фокстрот', 'Електроніка та побутова техніка', 'смартфони', 'комп’ютери', 'побутова техніка')
assign('VARUS|NOVUS|Сільпо|Фора|THRASH! ТРАШ!', 'Продуктові супермаркети', 'Продукти та напої', 'товари щоденного вжитку')
assign('EVA|Watsons|blisk', 'Косметика та побутова хімія', 'догляд за собою', 'гігієна', 'побутова хімія')
assign('Poruch', 'Подарунки та ігри', 'набори для творчості', 'персоналізовані подарунки')
assign('Освітній центр «Я І МОЯ ШКОЛА»', 'Освіта та курси', 'дитячі програми', 'навчання педагогів')
assign('Buno', 'Кава, чай та кавове обладнання', 'Кава', 'аксесуари для заварювання')
assign('CHEGO', 'Ювелірні прикраси', 'ручна робота', 'кераміка')
assign('KATERYNA', 'Послуги особистої безпеки', 'підписка', 'виклик охорони')
assign('MA|Chicco|Baloven|Mag Baby', 'Дитячі товари та товари для мам')
assign('OKKO|WOG', 'АЗС та пальне')
assign('Подорожник', 'Аптека', 'ліки', 'медичні товари')
assign('TEAHOUSE|Tea Online|kulturrra|Мій Чай|Matcher', 'Чай та аксесуари для заварювання')
assign('Leo Coffee', 'Кава')
assign('Hanting Season', 'Білизна та домашній одяг')
assign('Don Pion|LoraShen', 'Квіти та флористика')
assign('Yaxell|Arcos|Le Gourmet', 'Посуд і кухонне приладдя')
assign('Садовий центр (Епіцентр)|Campo & Fiori Store', 'Садівництво та рослини')
assign('Кераміка центр (Епіцентр)', 'Плитка та оздоблення')
assign('Центр меблів (Епіцентр)', 'Меблі')
assign('Шпулька', 'Шиття та рукоділля')
assign('Автомолл (Епіцентр)', 'Автотовари')
assign('Секунда|Lekos|ЦЕ ТЕ (Епіцентр)', 'Годинники')
assign("Гомін|Локаль|П'яна вишня", 'Ресторани, кафе та бари')
assign('COLLABA. СИР ТА ВИНО|WINETIME', 'Вино та делікатеси')
assign('Бліндаж|Military (Епіцентр)|Воєнторг ДіСі|TimeForRescue', 'Тактичне спорядження')
assign('Fielmann', 'Оптика', 'окуляри', 'лінзи')
assign('Best buy Case', 'Аксесуари для смартфонів')
assign('Vinyla', 'Вінілові платівки та аудіотехніка')
assign('Soundmag|Портатив', 'Аудіотехніка', 'навушники')
assign('LaNota|Muzikant.ua', 'Музичні інструменти та обладнання')
assign('Karabas|Concert.ua', 'Квитки на події')
assign('Планета Кіно', 'Кінотеатр')
assign('Akvarel|Librarium|Віват, канцелярія!|BUJOBOX|panda market', 'Канцелярія та товари для творчості')
assign('Bombatgame|GAMELAND|Geekach|Ігромаг|PlayRoom', 'Настільні ігри')
assign('EPUB|readbox|Balka Book|ArtHuss|Наш Формат', 'Книжки')
assign('Book memories.baby', 'Дитячі фотоальбоми та книги спогадів')
assign('Будинок іграшок|Епік (Епіцентр)|Woodentoys', 'Дитячі іграшки')
assign('Hiitworks|APOLLO NEXT', 'Фітнес-клуби')
assign('Велопланета', 'Велосипеди та велоспорядження')
assign('Proteinchik|proteininlviv', 'Спортивне харчування')
assign('Tattoo044', 'Тату-студія')
assign('Dr. Zapolska Clinic|Lasergood|TK Laser|U&beauty|Студія Молодості|Anywell Self Care Club', 'Косметологія та послуги краси')
assign('358aromatics|Aroma Buro|Poetry Home|Bibliotheque de parfum|Lʼaroma Boutique', 'Парфумерія та аромати для дому')
assign('Bedroom|Penelope bedroom|Leglo|moona|Shovkovo|Мрії Марії', 'Домашній текстиль')
assign('DeLaMark', 'Побутова хімія та засоби гігієни')
assign('KAPSULA|Cultoni', 'Одяг, аксесуари та товари для дому')
assign('Famo|A-SHOP', 'Модні аксесуари та біжутерія')

assign("Baldinini (Ultrashop)|Boss (Ultrashop)|Guess (Ultrashop)|HUGO (Ultrashop)|KIXX (Ultrashop)|Karl Lagerfeld (Ultrashop)|Levi's (Ultrashop)|Ultrashop", 'Одяг та взуття')
assign('Calvin Klein (MD Fashion)|Calvin Klein Jeans (MD Fashion)|Diesel  (MD Fashion)|G-Star Row (MD Fashion)|Gant (MD Fashion)|Karl Lagerfeld (MD Fashion)|MD Fashion|MD Fashion Outlet|PRPY (MD Fashion)|Tommy Hilfiger (MD Fashion)|Walker (MD Fashion)|Garne|One by One|StreetWear|Seven Mountains', 'Одяг та взуття')
assign('Under Armour (MD Fashion)|Marathon|PUMA|Mad|Freever|DF. ORIGINAL|DN8', 'Спортивний одяг і взуття')
assign('Jack Wolfskin|Gorgany|shambala', 'Туризм та спорядження', 'одяг для активного відпочинку')
assign('Favore', 'Продукти та напої')
assign('SUE|Львівська Мануфактура Мила та натуральної косметики', 'Косметика та парфумерія')
assign('MON MOU', 'Товари для дому та догляду за собою')
assign('Hochu Brand', 'Одяг та взуття')
assign('Grill Point', 'Грилі та аксесуари')
assign('13PERFUMES|Moon&Rune', 'Парфумерія')
assign('Kiddie chic', 'Дитячий одяг')
assign('MindMe', 'Здоров’я та велнес')

assign('(Story) Script', 'Канцелярія та товари для творчості')
assign('2KOLYORY', 'Одяг та взуття', 'Дитячий одяг')
assign('91LAB|AINSAINS|ANDRE TAN|ARBER|ARGO|AVIATOR|Amoslook|Aviatsiya Halychyny', 'Одяг та взуття')
assign('Brands.ua|DARI CO|Dr. Martens|FloveTouch|GEPUR|Gino Figini|Impero Group|In White', 'Одяг та взуття')
assign('Kasandra|LOOKIE Atelier|Lee Cooper|Liu Jo|MANGO (ARGO)|MO.ODSTOREE|Minnim|Must Have', 'Одяг та взуття')
assign('O.TAJE|PINKO|Papaya|RITO|SIL\'|SIX ZEROS|SKRIPKA|SVARGA', 'Одяг та взуття')
assign('Scotch & Soda|Stefano Collection|United Colors of Benetton|VOVK|Voronin|Wear Me|Woaw.ua|byMe', 'Одяг та взуття')
assign('deep|gard|kiki|Вишиваночка.ua|КОRА|ЛУГ|Модний Доктор|JJSQUEE', 'Одяг та взуття')
assign('PIRNAY|Rovero|The Base|dubhumans', 'Одяг та взуття')
assign('Ні грама драми', 'Одяг та взуття', 'Модні аксесуари та біжутерія')
assign('ACNELAB+', 'Косметика та парфумерія', 'догляд за собою')
assign('AS Laboratory|Arganica Naturals|BLACKTOUCH|BOGIKA|Barbers|Body:made|DD Wonder|Dermalogica', 'Косметика та парфумерія')
assign('ELEMIS|ELLA BACHE|Grown Alchemist|Hollyskin|Joko Blend|JuicyBeauty|KRKR|Kemon', 'Косметика та парфумерія')
assign('L\'Occitane|LUNNITSA|LUSH|La Biosthetique|MALLOW Silk|MARIE FRESH COSMETICS|MELANI|Mon Cheri', 'Косметика та парфумерія')
assign('Mr.SCRUBBER|PTASHKIN SAD|Philip Martins|Pinky|Purles|ROBEAUTY|Re.Care|Roverhair', 'Косметика та парфумерія')
assign('Shelly|Springo|Tink|Vintage beauty|Vitality’s|Voenso|White Sprut|WoBs', 'Косметика та парфумерія')
assign('ZOLA|bomond|mamash|nowateen|JOLY:LAB', 'Косметика та парфумерія')
assign('Minimi|Tink k!ds|TooFruit', 'Косметика та парфумерія', 'Дитячі товари та товари для мам')
assign('AP Education', 'Освіта та курси', 'дитячі програми')
assign('All Right|AntiSchool|English Student|Hillel IT School|SHABADOO|Talented|Культурний Проект', 'Освіта та курси')
assign('AURUM jewelry|Black&White Jewelry|GOLD.UA|Katria|LOVE YOU|Maroda|PANDORA|PENINSULA', 'Ювелірні прикраси')
assign('SOVA|TOUS|ZARINA|ZAZAZU JEWELRY|Zbird|Столична Ювелірна Фабрика|FORMI|Miracle', 'Ювелірні прикраси')
assign('Yastreb|Youko Jewelry|rimmart', 'Ювелірні прикраси')
assign('Cote & Jeunot', 'Ювелірні прикраси', 'ручна робота')
assign('Asia Foods|BY SADOVSKIY|FIZI|Moti House|Space Food|Spell Chocolate|nutsbox.ua|Вогняр', 'Продукти та напої')
assign('Сльози вегана|Смак Життя|Чистий смак', 'Продукти та напої')
assign('BAYADERA.UA|BIOLOGIST|OKWINE', 'Вино та делікатеси')
assign('BEE LOYYA|Keep Form|beze|YaKUSH', 'Посуд і кухонне приладдя')
assign('Деко (Епіцентр)', 'Посуд і кухонне приладдя', 'Домашній текстиль')
assign('Bagland|Bagtone|Blanknote|EROMIN|Elaliza|FULI|Gudzyk|HIDEMONT', 'Модні аксесуари та біжутерія')
assign('INCARNE|KENT&AVER|MOE-MOE|OBIIMY|Poelle|Royal Bracelets|Runa Bags|Samsonite', 'Модні аксесуари та біжутерія')
assign('Bagman|BlackWood|Briar|The Blub|The Wings|Zapalo|bisu|Клямра', 'Модні аксесуари та біжутерія')
assign('Calvin Klein Underwear (MD Fashion)|Giulia|Intimo|KLEO|KOHANA|LA MARE|Levity|Manset', 'Білизна та домашній одяг')
assign('My benefit lingerie|Safarova|Suavite|U-R-SO|Viychuk|Women\'secret|Zhilyova|brabrabra', 'Білизна та домашній одяг')
assign('rubi|smth-underwear', 'Білизна та домашній одяг')
assign('Dogs & Burgers|Gastrofamily|Grand Cafe Leopolis|Milk Cafe|Mushlya|Spezzo|TRUE PRICE|Tbiliso', 'Ресторани, кафе та бари')
assign('Vatra|il Molino|БПШ|Барсук|Буффаліно|Білий Налив|Велика Трійка. Три країни, три страви, три смаки|Гасова лямпа', 'Ресторани, кафе та бари')
assign('Дах|Діана. Кав’ярня просто неба|Кавалєр. Тут і тепер|Канапа|Канапка Бар|Криївка|Львівські пляцки|Любчик', 'Ресторани, кафе та бари')
assign('Мазох-cafe|Найдорожча ресторація Галичини|Остання Барикада|Пані Фріда|Пструг, хліб та вино|Реберня|Ресторація м\'яса та справедливості|Сушия', 'Ресторани, кафе та бари')
assign('Львівська копальня кави', 'Ресторани, кафе та бари', 'Кава')
assign('М\'ясторія', 'Ресторани, кафе та бари', 'Продукти та напої')
assign('Gifty', 'Подарунки та ігри', 'Канцелярія та товари для творчості')
assign('Home Club|JYSK', 'Меблі', 'Домашній текстиль')
assign('enjoy|HIS', 'Меблі')
assign('INTERSPORT (Епіцентр)', 'Спортивний одяг і взуття')
assign('Impero Barbers', 'Косметологія та послуги краси')
assign('Ksuu Store', 'Електроніка та побутова техніка')
assign('Monpacie', 'Шиття та рукоділля')
assign('Nevia', 'Домашній текстиль')
assign('Lotus Home', 'Домашній текстиль', 'Білизна та домашній одяг')
assign('Race Expert', 'Спортивне харчування')
assign('The Elixir|awaytoday', 'Парфумерія')
assign('WOOD MOOD', 'Парфумерія та аромати для дому')
assign('honest products', 'Косметика та побутова хімія')
assign('ІБІС', 'Туризм та спорядження')
assign('Видавництво Старого Лева|Віхола|Книголав|Книжковий Лев', 'Книжки')
assign('Дзиґа', 'Квитки на події')
assign('Le bebe boutique', 'Дитячі товари та товари для мам')
assign('Майстер Спорту', 'Велосипеди та велоспорядження', 'Туризм та спорядження')

assign('Arti|Калина', 'Одяг та взуття')
assign('Natureal', 'Косметика та парфумерія')
assign('Morza|VERBENA', 'Модні аксесуари та біжутерія')
assign('MВM MY HOME', 'Домашній текстиль', 'Посуд і кухонне приладдя')
assign('scowth', 'Білизна та домашній одяг')
assign('FERRO', 'Ювелірні прикраси')
assign('AquaSmile|Bark&Go|Dog.com.ua|E-ZOO|Harley&Cho|Lars&Co|Say Meow', 'Зоотовари')
assign('Flamma', 'Електрокаміни')
assign('Neon-Center', 'Зовнішня реклама')
assign('THE LIGHTER', 'Фотоосвітлення')
assign('BabyRock|Охота на овець', 'Ресторани, кафе та бари')
assign('HEY BECCA', 'Спортивний одяг і взуття')
assign('OnlyHair|Very Very Zen|[M]₂O', 'Косметика та парфумерія')
assign('Styly.sh', 'Одяг та взуття')
assign('The Homest', 'Парфумерія та аромати для дому')
assign('КЮЗ', 'Ювелірні прикраси')
assign('Acheri', 'Модні аксесуари та біжутерія')

export const editorialTags: ReadonlyMap<string, readonly string[]> = tagsByPartner
export const displayLabels: ReadonlyMap<string, string> = new Map([
  ['Styly.sh', 'STYLYSH'],
  ['The Homest', 'THE HOMEST'],
  ['КЮЗ', 'Київський ювелірний завод'],
  ['Arti', 'ARTI'],
  ['MВM MY HOME', 'MBM HOME'],
  ['VERBENA', 'Verbena'],
  ['scowth', 'SCOWTH'],
  ['AINSAINS', 'ainsains'],
  ['AS Laboratory', 'A\'s Laboratory'],
  ['All Right', 'AllRight'],
  ['AntiSchool', 'АнтиШкола'],
  ['Bagtone', 'BagTone'],
  ['BlackWood', 'BLACKWOOD Atelier'],
  ['Blanknote', 'BlankNote'],
  ['Brands.ua', 'BRANDS.UA'],
  ['Briar', 'BRIAR'],
  ['Cote & Jeunot', 'Côte & Jeunot'],
  ['DD Wonder', 'DD WONDER'],
  ['Dogs & Burgers', 'Dogs&Burgers'],
  ['ELLA BACHE', 'ELLA BACHÉ'],
  ['EROMIN', 'ERǑMIN HATS'],
  ['Giulia', 'GIULIA'],
  ['Gudzyk', 'GUDZYK'],
  ['HIS', 'HIS.UA'],
  ['Hollyskin', 'HOLLYSKIN'],
  ['Impero Group', 'IMPERO'],
  ['Intimo', 'INTIMO'],
  ['Levity', 'LEVITY'],
  ['MARIE FRESH COSMETICS', 'Marie Fresh Cosmetics'],
  ['MELANI', 'МЕЛАНІ'],
  ['MOE-MOE', 'MOE'],
  ['Manset', 'MAN\'s SET'],
  ['Maroda', 'MARODA jewelry'],
  ['Minimi', 'MiniMi'],
  ['Minnim', 'minnim'],
  ['Mon Cheri', 'Mon Chéri'],
  ['Monpacie', 'Монпасьє'],
  ['Must Have', 'MustHave'],
  ['Purles', 'Purlés'],
  ['Re.Care', 'RE.CARE'],
  ['Runa Bags', 'Runa.Bags'],
  ['SIL\'', 'sil wear'],
  ['SIX ZEROS', 'SixZeros'],
  ['Suavite', 'SUAVITÉ'],
  ['The Base', 'BASE'],
  ['Vintage beauty', 'VBeauty'],
  ['Wear Me', 'WearMe'],
  ['Woaw.ua', 'WOAW'],
  ['YaKUSH', 'YAKUSH Living'],
  ['Zhilyova', 'ZHILYOVA'],
  ['beze', 'BEZE'],
  ['bisu', 'BISU'],
  ['bomond', 'БОМОНД'],
  ['enjoy', 'ENJOY'],
  ['il Molino', 'ilMolino'],
  ['kiki', 'KIKI'],
  ['mamash', 'MAMASH'],
  ['nowateen', 'Nowateen'],
  ['smth-underwear', 'SMTH.'],
  ['Діана. Кав’ярня просто неба', 'Діана. Кавʼярня просто неба'],
  ['КОRА', 'KORA'],
  ['Книголав', '#книголав'],
  ['ЛУГ', 'Луг'],
  ['Мазох-cafe', 'Мазох. Готель та кафе'],
  ['Чистий смак', 'Чистий Смак'],
])

export const extraSources: Readonly<Record<string, string | undefined>> = {
    'ROZETKA':'https://rozetka.com.ua/',
    'Алло':'https://allo.ua/ua/about-us',
    'Poruch':'https://poruch.store/',
    'Освітній центр «Я І МОЯ ШКОЛА»':'https://meandmyschool.ua/about/',
    'CHEGO':'https://www.chegojewelry.com/',
    'Buno':'https://buno.com.ua/',
    'KATERYNA':'https://kateryna.care/',
    'MA':'https://ma.com.ua/ua/dlya-mam-1/odezhda-dlya-beremennykh',
}
