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
assign('VARUS|NOVUS|Сільпо|Фора|THRASH! ТРАШ!', 'Продуктові супермаркети', 'продукти й напої', 'товари щоденного вжитку')
assign('EVA|Watsons|blisk', 'Косметика та побутова хімія', 'догляд за собою', 'гігієна', 'побутова хімія')
assign('Poruch', 'Подарунки та ігри', 'набори для творчості', 'персоналізовані подарунки')
assign('Освітній центр «Я І МОЯ ШКОЛА»', 'Освіта та курси', 'дитячі програми', 'навчання педагогів')
assign('Buno', 'Кава, чай та кавове обладнання', 'кава', 'аксесуари для заварювання')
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

export const editorialTags: ReadonlyMap<string, readonly string[]> = tagsByPartner
export const displayLabels: ReadonlyMap<string, string> = new Map()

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
