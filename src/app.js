{
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---------- i18n ---------- */
let LANG=store.get('ui-lang','lat');if(!['lat','cyr','ru'].includes(LANG))LANG='lat';
const RU={"Retsept tahlilchisi": "Анализ рецептов", "Lotin": "Lotin", "Retsept va analizlarni rasmga oling — har bir dori va har bir ko'rsatkich xotirjam, to'liq tushuntiriladi. Dorilarni jadval bo'yicha ichib, belgilab boring.": "Сфотографируйте рецепт или анализы — каждое лекарство и каждый показатель будут спокойно и подробно объяснены. Принимайте лекарства по графику и отмечайте приём.", "Retsept": "Рецепт", "Analizlar": "Анализы", "Dori jadvali": "График приёма", "Bemor:": "Пациент:", "Bemor": "Пациент", "ma'lumot kiritilmagan — bosing": "данные не заполнены — нажмите", "Nomsiz": "Без имени", "+ Oila a'zosi": "+ Член семьи", "Kim (ism yoki \"Onam\", \"O'g'lim\")": "Кто (имя или «Мама», «Сын»)", "Jinsi": "Пол", "Tanlang": "Выберите", "Ayol": "Женщина", "Erkak": "Мужчина", "ayol": "женщина", "erkak": "мужчина", "Yoshi": "Возраст", "Vazni, kg": "Вес, кг", "Homiladorlik / emizish": "Беременность / кормление грудью", "Yo'q": "Нет", "Homilador — 1-trimestr (1–13 hafta)": "Беременность — 1 триместр (1–13 нед.)", "Homilador — 2-trimestr (14–27 hafta)": "Беременность — 2 триместр (14–27 нед.)", "Homilador — 3-trimestr (28+ hafta)": "Беременность — 3 триместр (28+ нед.)", "Homiladorlik rejalashtirilmoqda": "Планирует беременность", "Emizmoqda": "Кормит грудью", "Bilmayman / tekshirilmagan": "Не знаю / не проверялось", "Allergiyasi (dori, ovqat)": "Аллергия (лекарства, еда)", "Surunkali kasalliklari": "Хронические болезни", "Doimiy ichadigan boshqa dorilar, vitaminlar": "Постоянно принимаемые лекарства, витамины", "Bu odamni o'chirish": "Удалить этого человека", "Har bir oila a'zosi uchun alohida profil. Tahlil tanlangan odam uchun qilinadi.": "Отдельный профиль для каждого члена семьи. Анализ делается для выбранного человека.", "Bolaga dori dozasi vazn bo'yicha hisoblanadi — vaznni albatta yozing.": "Дозу для ребёнка считают по весу — обязательно укажите вес.", "Retseptni rasmga oling yoki yuklang": "Сфотографируйте или загрузите рецепт", "Bosing yoki rasmni shu yerga tashlang. Bir nechta rasm mumkin.": "Нажмите или перетащите фото сюда. Можно несколько фото.", "Yoki dorilarni yozing (nomi, dozasi, qanday ichish)": "Или впишите лекарства (название, доза, как принимать)", "Shifokor qo'ygan tashxis yoki shikoyat": "Диагноз врача или жалобы", "Dorilarga ajratilgan pul, so'm (ixtiyoriy)": "Бюджет на лекарства, сум (необязательно)", "Narxini bilsangiz, dori yoniga yozing (masalan: \"Amoksiklav — 65 000\"). Pul yetmasa, qaysi dorini birinchi olish kerakligi aytiladi.": "Если знаете цену, напишите рядом с лекарством (например: «Амоксиклав — 65 000»). Если денег не хватает, подскажем, что купить в первую очередь.", "Ikki marta tekshirish — ikkinchi mutaxassis sifatida qayta ko'rib chiqadi (aniqroq, lekin 2 barobar uzoqroq)": "Двойная проверка — второй специалист пересматривает анализ (точнее, но в 2 раза дольше)", "Retseptni tahlil qilish": "Проанализировать рецепт", "Dorilar 4 darajaga bo'linadi": "Лекарства делятся на 4 уровня", "Asosiy": "Основное", "Kasallikning o'zini davolaydi. Xalqaro ko'rsatmalarda bor. O'zboshimchalik bilan to'xtatilmaydi.": "Лечит саму болезнь. Есть в международных рекомендациях. Нельзя отменять самостоятельно.", "Yordamchi": "Вспомогательное", "Belgilarni yengillashtiradi (isitma, og'riq, yo'tal). Foydali, lekin kerak bo'lganda ichiladi.": "Облегчает симптомы (температура, боль, кашель). Полезно, но принимается по необходимости.", "Shubhali — isboti kam": "Сомнительное — мало доказательств", "Jiddiy tadqiqotlarda foydasi isbotlanmagan. Ko'pincha \"qo'shimcha\" qilib yoziladi. Shifokordan nima uchun kerakligini so'rang.": "Польза не доказана в серьёзных исследованиях. Часто назначается «в дополнение». Спросите врача, зачем оно нужно.", "Keraksiz yoki xavfli": "Лишнее или опасное", "Takror modda, bu holatga mos emas, yoki homiladorlik/allergiya bilan xavfli. Shifokor bilan albatta gaplashing.": "Повтор вещества, не подходит к этому состоянию или опасно при беременности/аллергии. Обязательно поговорите с врачом.", "Muhim:": "Важно:", "bu vosita shifokorni almashtirmaydi. Antibiotik, gormon, qon bosimi, qand, qalqonsimon bez va qon suyultiruvchi dorilarni o'zingiz to'xtatmang.": "этот инструмент не заменяет врача. Не отменяйте сами антибиотики, гормоны, препараты от давления, сахара, для щитовидной железы и разжижающие кровь.", "Darhol 103:": "Срочно звоните 103:", "nafas qisishi, yuz/lab shishishi, butun tanaga toshma, hushdan ketish, kuchli qon ketishi, homiladorlikda kuchli og'riq yoki qon kelishi, tushmaydigan 39.5°C+ isitma, tirishish.": "одышка, отёк лица/губ, сыпь по всему телу, потеря сознания, сильное кровотечение, сильная боль или кровь при беременности, не снижающаяся температура 39.5°C+, судороги.", "Oldingi retseptlar": "Прошлые рецепты", "Hali yo'q.": "Пока нет.", "Ko'p yoziladigan, lekin isboti kam dorilar": "Часто назначаемые, но малодоказательные лекарства", "Dalillarga asoslangan tibbiyot (Cochrane, JSST, Yevropa/AQSh ko'rsatmalari) bo'yicha. Bu dorilar \"zahar\" degani emas — ko'pincha foydasi isbotlanmagan va pul sarfi.": "По данным доказательной медицины (Cochrane, ВОЗ, рекомендации Европы/США). Это не значит, что они «яд» — чаще их польза просто не доказана, а это трата денег.", "Arbidol (umifenovir)": "Арбидол (умифеновир)", "Gripp/ORVI bo'yicha ishonchli xalqaro tadqiqotlar yo'q, JSST va Yevropa ko'rsatmalarida tavsiya etilmaydi.": "Надёжных международных исследований при гриппе/ОРВИ нет, ВОЗ и европейские рекомендации его не советуют.", "Kagocel, Ingavirin": "Кагоцел, Ингавирин", "Faqat MDH mamlakatlarida ro'yxatdan o'tgan. Xalqaro sifatli tadqiqotlar yo'q.": "Зарегистрированы только в странах СНГ. Качественных международных исследований нет.", "Anaferon, Ergoferon, Afobazol va \"relizaktiv\" dorilar": "Анаферон, Эргоферон, Афобазол и «релиз-активные» препараты", "Gomeopatik darajada suyultirilgan, faol modda deyarli yo'q. Platsebodan farqi isbotlanmagan.": "Разведены до гомеопатического уровня, действующего вещества почти нет. Отличие от плацебо не доказано.", "Tsikloferon, Polioksidoniy, \"immunitet ko'taruvchilar\"": "Циклоферон, Полиоксидоний, «иммуностимуляторы»", "Oddiy shamollashda immunitetni \"ko'tarishi\" isbotlanmagan.": "То, что они «поднимают иммунитет» при простуде, не доказано.", "Aktovegin": "Актовегин", "Buzoq qoni ekstrakti. AQSh va ko'p Yevropa davlatlarida ro'yxatdan o'tmagan. Isbot kam.": "Экстракт крови телят. Не зарегистрирован в США и многих странах Европы. Доказательств мало.", "Serebrolizin, Meksidol, Tsitoflavin": "Церебролизин, Мексидол, Цитофлавин", "Miya/qon tomir uchun yoziladi. Cochrane sharhlari foydani ko'rsatmagan.": "Назначают «для мозга/сосудов». Обзоры Cochrane пользы не показали.", "Pirasetam (Nootropil), Glitsin, Pantogam": "Пирацетам (Ноотропил), Глицин, Пантогам", "Nootroplar. Xotira, charchoq, bosh og'rig'ida foydasi isbotlanmagan.": "Ноотропы. Польза при проблемах с памятью, усталости, головной боли не доказана.", "Kavinton (vinpotsetin)": "Кавинтон (винпоцетин)", "Isbot yetarli emas. Homiladorlikda xavfli bo'lishi mumkin (AQSh FDA ogohlantirgan).": "Доказательств недостаточно. Может быть опасен при беременности (предупреждение FDA США).", "Essensiale, Fosfogliv va \"jigar himoyachilari\"": "Эссенциале, Фосфоглив и «гепатопротекторы»", "Jigarni \"himoya qilishi\" sifatli tadqiqotlarda isbotlanmagan.": "«Защита печени» не доказана в качественных исследованиях.", "Riboksin, Mildronat, Panangin (tahlilsiz)": "Рибоксин, Милдронат, Панангин (без анализов)", "Kaliy/magniy yetishmasligi tahlil bilan tasdiqlanmasa, odatda shart emas.": "Если нехватка калия/магния не подтверждена анализом, обычно не нужны.", "Vobenzim": "Вобэнзим", "Fermentlar aralashmasi. Yallig'lanishda foydasi isbotlanmagan.": "Смесь ферментов. Польза при воспалении не доказана.", "Ossilokoksinum, Traumeel va gomeopatiya": "Оциллококцинум, Траумель и гомеопатия", "Platsebodan farqi yo'q.": "Не отличаются от плацебо.", "Probiotiklar (Linex, Bifiform) har antibiotik bilan": "Пробиотики (Линекс, Бифиформ) к каждому антибиотику", "Faqat ayrim holatlarda foydasi bor. Har doim shart emas.": "Польза есть лишь в отдельных случаях. Не всегда нужны.", "Homiladorlikda \"profilaktik\" Xofitol, Kurantil, Aktovegin": "«Профилактические» Хофитол, Курантил, Актовегин при беременности", "Belgisiz, tahlilsiz yozilsa — foydasi isbotlanmagan. Homiladorlikda har bir ortiqcha dori — ortiqcha xavf.": "Если назначены без симптомов и анализов — польза не доказана. При беременности каждое лишнее лекарство — лишний риск.", "Vitamin to'plamlari (tahlilsiz)": "Комплексы витаминов (без анализов)", "Homiladorlikda foliy kislota va yod (kerak bo'lsa temir, D vitamin) — isbotlangan. Qolganlari tahlilga qarab.": "При беременности доказаны фолиевая кислота и йод (при необходимости железо, витамин D). Остальное — по анализам.", "Retseptda \"qo'shimcha sotish\" belgilari": "Признаки «допродажи» в рецепте", "Oddiy kasallikka 5+ dori": "5+ лекарств при простой болезни", "Shamollash yoki tomoq og'rig'iga 6–10 xil dori — odatda ortiqcha. Asosiysi 1–3 ta bo'ladi.": "6–10 лекарств при простуде или боли в горле — обычно лишнее. Основных бывает 1–3.", "Faqat ma'lum dorixona yoki brend": "Только определённая аптека или бренд", "\"Faqat shu dorixonadan oling\" — ehtiyot bo'ling. Ta'sir moddasi bir xil arzon analog bo'lishi mumkin.": "«Покупайте только в этой аптеке» — будьте осторожны. Может быть дешёвый аналог с тем же действующим веществом.", "Virusga antibiotik": "Антибиотик при вирусе", "ORVI, gripp, oddiy shamollashda antibiotik foyda bermaydi. Faqat bakterial infeksiya tasdiqlansa.": "При ОРВИ, гриппе, простуде антибиотик не помогает. Только при подтверждённой бактериальной инфекции.", "Oddiy holatga tomchi (kapelnitsa) yoki ukol": "Капельница или уколы в простом случае", "Ichib bo'ladigan dori yetarli bo'lsa ham tomchi tavsiya qilinsa — sababini so'rang.": "Если советуют капельницу, хотя хватило бы таблеток, — спросите причину.", "\"Immunitet\", \"jigar\", \"qon tomir\" qo'shimchalari": "Добавки «для иммунитета», «печени», «сосудов»", "Asosiy davo yoniga qo'shib yoziladi. Ko'pincha isboti kam.": "Назначаются в дополнение к основному лечению. Часто малодоказательны.", "Bir xil moddaning ikki nomi": "Два названия одного вещества", "Masalan, Paratsetamol + Teraflyu (ichida paratsetamol bor). Dozani oshirib yuboradi — xavfli.": "Например, Парацетамол + Терафлю (в нём тоже парацетамол). Приводит к передозировке — опасно.", "Analiz natijalari": "Результаты анализов", "Analiz varag'ini rasmga oling yoki yuklang": "Сфотографируйте или загрузите бланк анализа", "Qon, siydik, gormon, bioximiya, koagulogramma, UZI xulosasi, homiladorlik skriningi. Bir nechta rasm mumkin.": "Кровь, моча, гормоны, биохимия, коагулограмма, заключение УЗИ, скрининг беременности. Можно несколько фото.", "Yoki natijalarni yozing": "Или впишите результаты", "Analiz sanasi": "Дата анализа", "Nima uchun topshirilgan": "Зачем сдавали", "Oxirgi retsept bilan solishtirish (dorilar analizga mosmi)": "Сравнить с последним рецептом (подходят ли лекарства к анализам)", "Analizni tahlil qilish": "Проанализировать анализы", "Ko'rsatkichlar qanday belgilanadi": "Как отмечаются показатели", "Me'yorda": "В норме", "Xavotirga o'rin yo'q.": "Повода для беспокойства нет.", "Chegarada yoki biroz chetda": "На границе или чуть вне нормы", "Ko'pincha xavfsiz. Kuzatish yoki takroriy analiz kerak bo'lishi mumkin.": "Чаще безопасно. Может понадобиться наблюдение или повторный анализ.", "Shifokorga ko'rsatish kerak": "Нужно показать врачу", "Me'yordan aniq farq bor — keyingi qabulda muhokama qiling.": "Есть явное отклонение — обсудите на следующем приёме.", "Tez orada shifokor": "Скорее к врачу", "Jiddiy farq. Kechiktirmasdan shifokorga murojaat qiling.": "Серьёзное отклонение. Обратитесь к врачу без промедления.", "Bilish foydali:": "Полезно знать:", "har bir laboratoriyaning me'yori biroz farq qiladi — varaqdagi me'yor asosiy. Homiladorlikda ko'p ko'rsatkichlar (gemoglobin, TTG, leykotsit, ishqoriy fosfataza) boshqacha bo'ladi — bu hisobga olinadi.": "нормы в разных лабораториях немного отличаются — главная та, что на бланке. При беременности многие показатели (гемоглобин, ТТГ, лейкоциты, щелочная фосфатаза) другие — это учитывается.", "Oldingi analizlar": "Прошлые анализы", "‹ Oldingi": "‹ Назад", "Bugun": "Сегодня", "Keyingi ›": "Вперёд ›", "Hozircha ma'lumotlar faqat shu brauzerda saqlanmoqda.": "Пока данные хранятся только в этом браузере.", "Ma'lumotlar hisobingizda saqlanadi — boshqa qurilmada ham ko'rinadi.": "Данные хранятся в вашем аккаунте — видны и на другом устройстве.", "Saqlangan ma'lumotlar yuklanmoqda...": "Загружаем сохранённые данные...", "Saqlangan ma'lumotlarga hozircha ulanib bo'lmadi — ko'rsatilgan ma'lumot eski bo'lishi mumkin.": "Пока не удалось подключиться к сохранённым данным — показанное может быть устаревшим.", "Telefon eslatmasi: bu sahifa o'zi signal bera olmaydi. Telefonda har bir ichish vaqtiga budilnik qo'yib, vaqti kelganda shu yerda belgilang.": "Напоминание: эта страница сама не подаёт сигнал. Поставьте будильник на телефоне на каждое время приёма и отмечайте здесь.", "Dori kurslari": "Курсы лечения", "Hali dori qo'shilmagan. Retsept tahlilidan keyin \"Jadvalga qo'shish\" tugmasini bosing yoki \"Dori qo'shish\" orqali qo'lda kiriting.": "Лекарства ещё не добавлены. После анализа рецепта нажмите «Добавить в график» или введите вручную через «Добавить лекарство».", "Dori qo'shish": "Добавить лекарство", "Dorini o'zgartirish": "Изменить лекарство", "Kim uchun": "Для кого", "Dori nomi": "Название", "Dozasi": "Доза", "Ichish vaqtlari": "Время приёма", "Ovqat bilan": "Связь с едой", "Farqi yo'q": "Неважно", "Ovqatdan oldin": "До еды", "Ovqat paytida": "Во время еды", "Ovqatdan keyin": "После еды", "Och qoringa": "Натощак", "Boshlanish sanasi": "Дата начала", "Necha kun": "Сколько дней", "Faqat kerak bo'lganda (isitma, og'riq)": "Только при необходимости (температура, боль)", "Sutkada ko'pi bilan necha marta": "Не более раз в сутки", "Izoh": "Примечание", "Saqlash": "Сохранить", "Bekor qilish": "Отмена", "Tahlil sun'iy intellekt tomonidan tayyorlanadi va xato bo'lishi mumkin. Yakuniy qaror — shifokor bilan. Shoshilinch holatda: 103.": "Анализ готовит искусственный интеллект, он может ошибаться. Окончательное решение — за врачом. В экстренном случае: 103.", "Til": "Язык", "Bo'limlar": "Разделы", "Oila a'zolari": "Члены семьи", "Masalan: Onam": "Например: Мама", "yil yoki 8 oy": "лет или 8 мес", "bolalarga majburiy": "для детей обязательно", "Masalan: penitsillinga toshma chiqqan": "Например: сыпь на пенициллин", "Masalan: qon bosimi, qandli diabet, prostata, gastrit, astma": "Например: давление, диабет, простата, гастрит, астма", "Masalan: Lizinopril 10 mg, Metformin 500 mg": "Например: Лизиноприл 10 мг, Метформин 500 мг", "Retsept rasmini yuklash": "Загрузить фото рецепта", "Analiz rasmini yuklash": "Загрузить фото анализа", "Masalan:\nAmoksiklav 875/125 mg — kuniga 2 mahal, 7 kun\nArbidol 200 mg — kuniga 4 mahal\nLinex — 3 mahal": "Например:\nАмоксиклав 875/125 мг — 2 раза в день, 7 дней\nАрбидол 200 мг — 4 раза в день\nЛинекс — 3 раза", "Masalan: tomoq og'rig'i, isitma 38.5, 3 kundan beri": "Например: боль в горле, температура 38.5, 3 дня", "Masalan: 300 000": "Например: 300 000", "Masalan:\nGemoglobin 98 g/l (me'yor 120–150)\nFerritin 8 ng/ml\nTTG 3.8 mIU/l": "Например:\nГемоглобин 98 г/л (норма 120–150)\nФерритин 8 нг/мл\nТТГ 3.8 мМЕ/л", "Masalan: holsizlik, rejali tekshiruv": "Например: слабость, плановое обследование", "Oldingi kun": "Предыдущий день", "Keyingi kun": "Следующий день", "Amoksiklav": "Амоксиклав", "875/125 mg, 1 tabletka": "875/125 мг, 1 таблетка", "bo'sh = doimiy": "пусто = постоянно", "masalan 4": "например 4", "Masalan: suv bilan, sutsiz": "Например: с водой, без молока", "Tayyor. Natija pastda.": "Готово. Результат ниже.", "Tarixni tozalash": "Очистить историю", "Retsept tahlili": "Анализ рецепта", "Bu belgilar paydo bo'lsa — darhol shifokor yoki 103:": "При этих признаках — сразу к врачу или 103:", "Bu belgilar bo'lsa — darhol shifokor yoki 103:": "При этих признаках — сразу к врачу или 103:", "Umumiy baho.": "Общая оценка.", "Tashxisga mosligi.": "Соответствие диагнозу.", "Ikkinchi tekshiruv:": "Вторая проверка:", "Pul yetmasa — qaysi dorini birinchi olish kerak": "Если денег не хватает — что купить в первую очередь", "Tartib dorining foydasi va bemor holatiga qarab tuzilgan, narxiga qarab emas. Dorixonadagi narxni yozsangiz, jami hisoblanadi.": "Порядок составлен по пользе лекарства и состоянию пациента, а не по цене. Впишите цены из аптеки — посчитаем итог.", "Albatta oling": "Купить обязательно", "Pul bo'lsa oling": "Купить, если есть деньги", "Shart emas bo'lishi mumkin": "Может быть не нужно", "Narxi, so'm": "Цена, сум", "1-navbat dorilar": "Лекарства 1-й очереди", "Hammasi": "Всего", "Byudjet": "Бюджет", "Yetmaydi": "Не хватает", "Ortib qoladi": "Останется", "Qizil chiziqdan keyingi dorilar byudjetga sig'madi. Avval 1-navbatdagilarni oling.": "Лекарства за красной чертой не вошли в бюджет. Сначала купите лекарства 1-й очереди.", "Dori jadvaliga qo'shish": "Добавить в график приёма", "Belgilangan dorilar bugundan boshlab jadvalga tushadi. Keyin vaqt va kunlarni o'zgartirish mumkin. \"Shubhali\" dorilarni shifokor bilan kelishib olib tashlang.": "Отмеченные лекарства попадут в график с сегодняшнего дня. Время и дни можно потом изменить. «Сомнительные» убирайте, согласовав с врачом.", "Jadvalga qo'shish": "Добавить в график", "Jadvalni ochish": "Открыть график", "Dori jadvali ": "График приёма", "Bu tahlilda jadval yo'q. Dorilarni \"Dori jadvali\" bo'limida qo'lda qo'shing.": "В этом анализе нет графика. Добавьте лекарства вручную в разделе «График приёма».", "Har bir dori": "Каждое лекарство", "Nega shu daraja:": "Почему такой уровень:", "Nega kerak — ilmiy asos": "Зачем нужно — научное обоснование", "Nega kerak bo'lmasligi mumkin": "Почему может быть не нужно", "Uning o'rniga:": "Вместо него:", "Bir xil tarkibli analoglar (O'zbekiston)": "Аналоги с тем же составом (Узбекистан)", "Nima qiladi": "Что делает", "Nima uchun yozilgan": "Зачем назначено", "Doza": "Доза", "Qanday ichish": "Как принимать", "Homiladorlik / emizish ": "Беременность / кормление", "Nojo'ya ta'sirlar": "Побочные эффекты", "Ehtiyot": "Осторожно", "Shifokordan so'rang": "Спросите врача", "Dorilarning o'zaro ta'siri": "Взаимодействие лекарств", "Takrorlanayotgan dorilar": "Повторяющиеся лекарства", "Ortiqcha yozish belgilari": "Признаки лишних назначений", "Shifokorga beriladigan savollar": "Вопросы врачу", "Shifokorga savollar": "Вопросы врачу", "Savollarni nusxalash": "Скопировать вопросы", "Aniq o'qilmagan joylar": "Неразборчивые места", "Tahlil ishonchliligi": "Надёжность анализа", "Savolingiz bormi?": "Есть вопрос?", "Shu natija bo'yicha istalgan savolni bering.": "Задайте любой вопрос по этому результату.", "Savol": "Вопрос", "Yuborish": "Отправить", "Nusxalandi": "Скопировано", "Nusxalab bo'lmadi": "Не удалось скопировать", "Analiz tahlili": "Разбор анализов", "Xavotir yo'q": "Нет повода для беспокойства", "Kuzatish": "Наблюдать", "Shifokorga ko'rsatish": "Показать врачу", "Umumiy xulosa.": "Общий вывод.", "Har bir ko'rsatkich": "Каждый показатель", "Nimani bildiradi": "Что означает", "Birgalikda nima ko'rinadi": "Что видно в совокупности", "Retsept bilan mosligi": "Соответствие рецепту", "Mantiqiy qo'shimcha tekshiruvlar": "Разумные дополнительные обследования", "Natijaga ta'sir qilgan bo'lishi mumkin": "Могло повлиять на результат", "Chegarada": "На границе", "Past": "Низкий", "Yuqori": "Высокий", "Keyingi doza": "Следующий приём", "Ichildi": "Принято", "Bekor": "Отмена", "Ichdim": "Принял(а)", "Kerak bo'lganda ichiladigan": "Принимаемые при необходимости", "Bugun ichilmagan": "Сегодня не принималось", "O'zgartirish": "Изменить", "O'chirish": "Удалить", "Rostdan o'chirilsinmi?": "Точно удалить?", "Bu kunga rejalashtirilgan doza yo'q.": "На этот день приёмов нет.", "Kerak bo'lganda": "При необходимости", "doimiy": "постоянно", "kurs tugagan": "курс окончен", "hali boshlanmagan": "ещё не начат", "ichilmagan": "не принято", "sutkalik me'yorga yetdi — boshqa ichmang, kerak bo'lsa shifokorga": "достигнут суточный лимит — больше не принимайте, при необходимости к врачу", "Bugungi barcha dozalar ichildi": "Все приёмы на сегодня выполнены", "Barakalla!": "Отлично!", "Avval retsept rasmini yuklang yoki dorilarni yozing.": "Сначала загрузите фото рецепта или впишите лекарства.", "Avval analiz rasmini yuklang yoki natijalarni yozing.": "Сначала загрузите фото анализа или впишите результаты.", "Tahlil uchun bu sahifani Claude ichida oching (claude.ai).": "Для анализа откройте эту страницу в Claude (claude.ai).", "Bu ko'rinishda rasm qabul qilinmaydi — matn bilan yozing.": "Здесь фото не принимаются — впишите текстом.", "Juda ko'p so'rov. Bir oz kutib qayta urinib ko'ring.": "Слишком много запросов. Подождите и попробуйте снова.", "Claude'dan foydalanishga ruxsat berilmadi.": "Доступ к Claude не разрешён.", "Javobni o'qib bo'lmadi. Qayta urinib ko'ring.": "Не удалось прочитать ответ. Попробуйте снова.", "Javob olinmadi. Qayta urinib ko'ring.": "Ответ не получен. Попробуйте снова.", "Tahlil qilinmoqda — chuqur tekshiruv 1–2 daqiqa olishi mumkin...": "Идёт анализ — подробная проверка может занять 1–2 минуты...", "1-bosqich: tahlil qilinmoqda...": "Этап 1: идёт анализ...", "2-bosqich: ikkinchi mutaxassis tekshirmoqda...": "Этап 2: проверяет второй специалист...", "Ikkinchi tekshiruv bajarilmadi — natija bir bosqichli.": "Вторая проверка не выполнена — результат одноэтапный.", "Vaqtlarni 08:00, 20:00 ko'rinishida yozing.": "Укажите время в виде 08:00, 20:00.", "Xotira to'ldi — eski kurslarni o'chiring.": "Память заполнена — удалите старые курсы.", "O'zgartirildi.": "Изменено.", "Qo'shildi.": "Добавлено.", "O'chirish ": "Удалить"};
const KEEP=/^(Cochrane|FDA|EMA|NICE|Claude|claude|ai|PWA|HH|MM|JSON|INN|OGTT|eGFR|TTG|D)$/;
function cyr(t){return t.replace(/[A-Za-z]+(?:['’‘ʻʼ`][A-Za-z]+)*['’‘ʻʼ`]?/g,w=>{if(KEEP.test(w))return w;
 const up=w[0]!==w[0].toLowerCase(),all=w.length>1&&w===w.toUpperCase();let x=w.toLowerCase().replace(/[’‘ʻʼ`]/g,"'");
 let o='';for(let i=0;i<x.length;i++){const c=x[i],n=x[i+1],pv=i?x[i-1]:'';
  if(c==='o'&&n==="'"){o+='ў';i++;continue}if(c==='g'&&n==="'"){o+='ғ';i++;continue}
  if(c==='s'&&n==='h'){o+='ш';i++;continue}if(c==='c'&&n==='h'){o+='ч';i++;continue}
  if(c==='y'&&n==='o'&&x[i+2]!=="'"){o+='ё';i++;continue}if(c==='y'&&n==='u'){o+='ю';i++;continue}if(c==='y'&&n==='a'){o+='я';i++;continue}if(c==='y'&&n==='e'){o+='е';i++;continue}
  if(c==='t'&&n==='s'&&i>0){o+='ц';i++;continue}
  if(c==='e'){o+=(!i||'aeiou\''.includes(pv))?'э':'е';continue}
  if(c==="'"){o+=i?'ъ':'';continue}
  o+=({a:'а',b:'б',c:'с',d:'д',f:'ф',g:'г',h:'ҳ',i:'и',j:'ж',k:'к',l:'л',m:'м',n:'н',o:'о',p:'п',q:'қ',r:'р',s:'с',t:'т',u:'у',v:'в',w:'в',x:'х',y:'й',z:'з'})[c]||c}
 if(all)return o.toUpperCase();return up?o[0].toUpperCase()+o.slice(1):o})}
const MONRU=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const PAT=[ // dynamic strings: [regex, ru replacer]
 [/^(\d+)-(yanvar|fevral|mart|aprel|may|iyun|iyul|avgust|sentyabr|oktyabr|noyabr|dekabr)$/,(m,d,mo)=>d+' '+MONRU[['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentyabr','oktyabr','noyabr','dekabr'].indexOf(mo)]],
 [/^Bugun, (.+)$/,(m,a)=>'Сегодня, '+tr(a)],
 [/^(.+) dan$/,(m,a)=>'с '+tr(a)],
];
const foreign=w=>/ph|th|ck|w|ch[lr]|c(?!h)/i.test(w);
function nl(t){return t.replace(/[A-Za-z]+(?:['’‘ʻʼ`][A-Za-z]+)*['’‘ʻʼ`]?/g,w=>{if(KEEP.test(w)||foreign(w))return w;
 return w.replace(/([OoGg])['’‘ʻ`]/g,(m,c)=>({O:'Ö',o:'ö',G:'Ğ',g:'ğ'})[c]).replace(/S[Hh]/g,'Ş').replace(/sh/g,'ş').replace(/C[Hh]/g,'Ç').replace(/ch/g,'ç')})}
function tr(t){if(LANG==='lat')return /[A-Za-z]/.test(t)?nl(t):t;const k=t.trim();if(!k||!/[A-Za-z]/.test(k))return t;
 const pre=t.slice(0,t.indexOf(k)),post=t.slice(t.indexOf(k)+k.length);
 if(LANG==='ru'){if(RU[k]!=null)return pre+RU[k]+post;for(const [re,f] of PAT){if(re.test(k))return pre+k.replace(re,f)+post}
  for(const [re,f] of PATRU){if(re.test(k))return pre+k.replace(re,f)+post}
  if(k.includes(' · '))return pre+k.split(' · ').map(tr).join(' · ')+post;return t}
 if(!UI.has(k)&&k.includes(' · '))return pre+k.split(' · ').map(tr).join(' · ')+post;
 return pre+(UI.has(k)||PATRU.some(([re])=>re.test(k))||PAT.some(([re])=>re.test(k))?cyr(k):k)+post}
const PATRU=[
[/^(\d+) ta butun va (yarmi|[34] dan [123] qismi)$/,(m,a,b)=>a+(a==='1'?' целая и ':' целых и ')+({'yarmi':'половина','4 dan 1 qismi':'четверть','3 dan 1 qismi':'треть','3 dan 2 qismi':'две трети','4 dan 3 qismi':'три четверти'}[b]||b)],
[/^(\d+) tadan (\d+) tasi ichirildi$/,(m,a,b)=>'Дано '+b+' из '+a],
[/^(\d+)-dori, jami (\d+) ta$/,(m,a,b)=>a+'-е лекарство из '+b],
[/^(\d)-savol, jami 5 ta$/,(m,a)=>'Вопрос '+a+' из 5'],
[/^Jami (\d+) ta, (\d+) tasi ichirildi$/,(m,a,b)=>'Всего '+a+', дано '+b],
[/^Keyingisi soat ([\d:]+) da$/,(m,a)=>'Следующее в '+a],
[/^ichirildi ([\d:]+)$/,(m,a)=>'дано в '+a],
[/^Bu dori bugun ([\d:]+) da berilgan\.$/,(m,a)=>'Это лекарство уже давали сегодня в '+a+'.'],
[/^Sutkada ko'pi bilan (\d+) marta$/,(m,a)=>'Не более '+a+' раз в сутки'],
[/^([\d,]+) (tabletka|kapsula|ml|tomchi)$/,(m,a,u)=>a+' '+({tabletka:'таб.',kapsula:'капс.',ml:'мл',tomchi:'кап.'})[u]],
[/^(\d[\d ]*) so'm$/,m=>m.replace(/ so'm$/,' сум')],
[/^Narxi: (.+) \(taxminan\)$/,(m,a)=>'Цена: '+({arzon:'низкая',"o'rta":'средняя',qimmat:'высокая'}[a]||a)+' (примерно)'],
[/^(\d+)\. (.+)$/,(m,n,a)=>n+'. '+tr(a)],
[/^Isbot: (.+)$/,(m,a)=>'Доказательность: '+({yuqori:'высокая',"o'rta":'средняя',past:'низкая',"yo'q":'нет'}[a]||a)],
[/^Xavf: (.+)$/,(m,a)=>'Риск: '+({yuqori:'высокий',"o'rta":'средний',past:'низкий'}[a]||a)],
[/^Vaqti o'tgan: (\d+) ta doza$/,(m,n)=>'Пропущено: '+n+' приём(а)'],
[/^(\d+) \/ (\d+) doza ichildi$/,(m,a,b)=>a+' из '+b+' приёмов выполнено'],
[/^(\d+) \/ (\d+) doza ichilgan \((\d+)%\)$/,(m,a,b,c)=>a+' из '+b+' приёмов ('+c+'%)'],
[/^(\d+) ta dori qo'shildi\.$/,(m,n)=>'Добавлено лекарств: '+n+'.'],
[/^ichildi (.+)$/,(m,a)=>'принято '+a],
[/^(\d+)-kun \/ (\d+)$/,(m,a,b)=>a+'-й день из '+b],
[/^(\d+)-kun, doimiy$/,(m,a)=>a+'-й день, постоянно'],
[/^(\d+) kun$/,(m,a)=>a+' дн.'],
[/^Kerak bo'lganda, sutkada ko'pi bilan (\d+) marta$/,(m,a)=>'При необходимости, не более '+a+' раз в сутки'],
[/^Ichilgan: (.+)$/,(m,a)=>'Принято: '+a],
[/^Me'yor: (.+)$/,(m,a)=>'Норма: '+a],
[/^(\d+(?:[.,]\d+)?) yosh$/,(m,a)=>a+' лет'],
[/^(\d+(?:[.,]\d+)?) kg$/,(m,a)=>a+' кг'],
[/^allergiya: (.+)$/,(m,a)=>'аллергия: '+a],
[/^Tahlil yozilmoqda\.\.\. (\d+) belgi$/,(m,a)=>'Пишется анализ... '+a+' симв.'],
[/^1-bosqich: tahlil yozilmoqda\.\.\. (\d+) belgi$/,(m,a)=>'Этап 1: пишется анализ... '+a+' симв.'],
[/^2-bosqich: tekshiruv yozilmoqda\.\.\. (\d+) belgi$/,(m,a)=>'Этап 2: пишется проверка... '+a+' симв.'],
[/^Mavjudligi va narxini dorixonada ta'sir moddasi nomi bilan so'rang: \"(.+)\"\.$/,(m,a)=>'Наличие и цену уточняйте в аптеке по названию действующего вещества: «'+a+'».'],
[/^Rasm (\d+)$/,(m,a)=>'Фото '+a]
];
Object.assign(RU,{"Claude hali ulanmadi. Bir necha soniyadan keyin qayta bosing.":"Claude ещё не подключился. Нажмите снова через несколько секунд.","Bu versiyada PDF emas, rasm yuklang.":"В этой версии загрузите фото, а не PDF.","Yuklab olish bu yerda ishlamaydi.":"Скачивание здесь недоступно.","Retsept va analiz tahlili": "Разбор рецептов и анализов", "Shifokor yozgan dorilar va analizlarni rasmga oling — har biri sodda, ilmiy asosda va xotirjam tushuntiriladi.": "Сфотографируйте назначенные врачом лекарства и анализы — каждое будет объяснено просто, научно и спокойно.", "Rasm yoki PDF. Bosing yoki shu yerga tashlang. 6 tagacha fayl.": "Фото или PDF. Нажмите или перетащите сюда. До 6 файлов.", "Qon, siydik, gormon, bioximiya, koagulogramma, UZI xulosasi, homiladorlik skriningi. Rasm yoki PDF, 6 tagacha fayl.": "Кровь, моча, гормоны, биохимия, коагулограмма, заключение УЗИ, скрининг беременности. Фото или PDF, до 6 файлов.", "Chop etish / PDF": "Печать / PDF", "Ulashish": "Поделиться", "Telefonga eslatma": "Напоминания на телефон", "Bosing — fayl ochilganda telefon kalendari har bir ichish vaqtida eslatadi. Jadval o'zgarsa, qayta qo'shing.": "Нажмите — после открытия файла календарь телефона будет напоминать о каждом приёме. Если график изменится, добавьте заново.", "Telefon kalendariga eslatma qo'shish": "Добавить напоминания в календарь", "Kalendarga qo'shish uchun dori yo'q.": "Нет лекарств для календаря.", "Kalendar fayli tayyor — uni oching.": "Файл календаря готов — откройте его.", "Zaxira nusxa olish": "Сохранить резервную копию", "Zaxiradan tiklash": "Восстановить из копии", "Zaxira tiklandi.": "Копия восстановлена.", "Fayl noto'g'ri.": "Неверный файл.", "Telefonga o'rnatish": "Установить на телефон", "iPhone'da: Safari → Ulashish → «Bosh ekranga qo'shish».": "На iPhone: Safari → Поделиться → «На экран Домой».", "Ma'lumotlaringiz serverda saqlanmaydi: profil va jadval faqat shu qurilmada turadi. Tahlil uchun rasm va matn Anthropic Claude'ga yuboriladi.": "Ваши данные не хранятся на сервере: профиль и график остаются только на этом устройстве. Для анализа фото и текст отправляются в Anthropic Claude.", "Darmon": "Darmon", "— dard-u darmon.": "— от боли к исцелению.", "Ma'lumotlar faqat shu qurilmada saqlanadi. Telefon almashtirsangiz, pastdagi \"Zaxira nusxa\" orqali ko'chiring.": "Данные хранятся только на этом устройстве. При смене телефона перенесите их через «Резервную копию» внизу.", "PDF juda katta (3 MB dan oshmasin).": "PDF слишком большой (не более 3 МБ).", "Internet yo'q. Ulanishni tekshiring.": "Нет интернета. Проверьте подключение.", "Xizmat hozir band. Bir daqiqadan keyin qayta urinib ko'ring.": "Сервис сейчас занят. Попробуйте через минуту.", "Server hali sozlanmagan. Administratorga xabar bering.": "Сервер ещё не настроен. Сообщите администратору.", "Fayllar juda katta. Rasmlar sonini kamaytiring.": "Файлы слишком большие. Уменьшите количество фото.", "Bu so'rovga javob berilmadi. Matnni boshqacha yozib ko'ring.": "На этот запрос ответа нет. Попробуйте сформулировать иначе.", "Javob juda uzun chiqdi. Dorilarni ikki qismga bo'lib yuboring.": "Ответ получился слишком длинным. Отправьте лекарства в двух частях.", "Fayl o'qilmadi. Boshqa rasm yoki PDF yuklang.": "Файл не прочитан. Загрузите другое фото или PDF.", "Retsept rasmini yuklash": "Загрузить фото рецепта"});
Object.assign(RU,{"Ertalab": "Утро", "Peshin": "Обед", "Kechqurun": "Вечер", "Ichirdim": "Дала", "Keyinroq": "Позже", "Bu safar bermayman": "В этот раз не дам", "Qancha": "Сколько", "Ovqat": "Еда", "Ko'rsatilmagan": "Не указано", "Kimga:": "Кому:", "Bugunga dori yo'q": "На сегодня лекарств нет", "Dorini bir marta kiritasiz, keyin vaqti kelganda shu yerda chiqadi.": "Введите лекарство один раз, и оно появится здесь в нужное время.", "Hozircha dori yo'q": "Сейчас лекарств нет", "Bugungi dorilar tugadi": "На сегодня всё", "Ertaga vaqti kelganda yana shu yerda chiqadi.": "Завтра в нужное время лекарства снова появятся здесь.", "ichirildi": "дано", "berilmadi": "не дано", "berilmagan": "не дано вовремя", "kutilmoqda": "ожидается", "Vaqti o'tib ketgan. O'rnini to'ldirish uchun ikki barobar bermang.": "Время прошло. Не давайте двойную дозу, чтобы наверстать.", "Bu dorining keyingi vaqti ham keldi. Ikkalasini birga bermang: bittasini bering, ikkinchisini \"Bu safar bermayman\" deb belgilang.": "Подошло и следующее время этого лекарства. Не давайте обе дозы сразу: дайте одну, вторую отметьте «В этот раз не дам».", "Oradan kam vaqt o'tdi. Qachon berishni shifokordan aniqlang.": "Прошло мало времени. Уточните у врача, когда давать.", "Ketma-ketlikni o'zgartirish": "Изменить порядок", "Tayyor": "Готово", "Yuqoriga": "Выше", "Pastga": "Ниже", "Kerak bo'lganda beriladigan": "Дают при необходимости", "Bugun berilmagan": "Сегодня не давали", "Oxirgisini bekor qilish": "Отменить последнее", "Sutkalik me'yorga yetdi, boshqa bermang. Kerak bo'lsa shifokorga murojaat qiling.": "Достигнут суточный предел, больше не давайте. При необходимости обратитесь к врачу.", "Belgini olib tashlash": "Снять отметку", "Bu dorining vaqti hali kelmagan.": "Время этого лекарства ещё не пришло.", "Vaqtidan oldin ichirdim": "Дала раньше времени", "Yopish": "Закрыть", "Dorining nomi nima?": "Как называется лекарство?", "Masalan: Amoksiklav 875 mg": "Например: Амоксиклав 875 мг", "Qutidagi nomini va mg raqamini yozing.": "Впишите название и число мг с коробки.", "Kimga beriladi?": "Кому давать?", "Bir martada qancha beriladi?": "Сколько давать за один раз?", "Retseptda yozilgan miqdorni tanlang.": "Выберите количество, указанное в рецепте.", "Kamaytirish": "Меньше", "Ko'paytirish": "Больше", "tabletka": "таблетка", "kapsula": "капсула", "ml": "мл", "tomchi": "капля", "Qachon beriladi?": "Когда давать?", "Soat": "Время", "Bir nechtasini tanlash mumkin. Soatni o'zgartirsa bo'ladi.": "Можно выбрать несколько. Время можно изменить.", "Ovqatdan oldinmi yoki keyin?": "До еды или после?", "Necha kun beriladi?": "Сколько дней давать?", "Doimiy": "Постоянно", "Davom etish": "Дальше", "Orqaga": "Назад", "Dori nomini yozing.": "Впишите название.", "Kamida bitta vaqtni tanlang.": "Выберите хотя бы одно время.", "Soatni kiriting.": "Укажите время.", "Bittasini tanlang.": "Выберите один вариант.", "Necha kun ekanini tanlang.": "Выберите количество дней.", "Qo'shildi. Ertadan boshlanadi.": "Добавлено. Начнётся завтра.", "Batafsil kiritish": "Подробная форма", "Hamma dorilar va kurslar": "Все лекарства и курсы", "Dorilar ro'yxati": "Список лекарств", "+ Dori qo'shish": "+ Добавить лекарство"});
Object.assign(RU,{"Dori vaqti": "Время лекарства", "Dori hali belgilanmagan": "Лекарство ещё не отмечено", "Ro'yxatni ochish uchun bosing": "Нажмите, чтобы открыть список", "Eslatma ishlayapti": "Напоминания работают", "Bu vaqtdagi dorilar belgilangan": "Лекарства на это время отмечены", "Eslatmani yoqish": "Включить напоминания", "Sinab ko'rish": "Проверить", "O'chirib qo'yish": "Выключить", "Dori vaqti kelganda telefon signal beradi, ilova yopiq bo'lsa ham.": "Телефон подаст сигнал в нужное время, даже если приложение закрыто.", "Eslatma yoqilgan. Belgilanmagan dorini 30 daqiqadan keyin yana bir marta eslatadi.": "Напоминания включены. Если лекарство не отмечено, через 30 минут напомним ещё раз.", "iPhone'da eslatma uchun avval Darmon'ni bosh ekranga qo'shing: Safari → Ulashish → «Bosh ekranga qo'shish». Keyin uni bosh ekrandan oching va shu yerda yoqing.": "На iPhone сначала добавьте Darmon на главный экран: Safari → Поделиться → «На экран Домой». Затем откройте его оттуда и включите напоминания здесь.", "Eslatma jadvali serverga yetib bormadi. Internetni tekshiring.": "График напоминаний не дошёл до сервера. Проверьте интернет.", "Ruxsat berilmadi. Telefon sozlamalarida Darmon uchun bildirishnomalarga ruxsat bering.": "Разрешение не дано. Разрешите уведомления для Darmon в настройках телефона.", "Eslatma yoqildi.": "Напоминания включены.", "Eslatmani yoqib bo'lmadi. Internetni tekshirib, qayta urining.": "Не удалось включить. Проверьте интернет и попробуйте снова.", "O'chirib bo'lmadi. Internetni tekshirib, qayta urining.": "Не удалось выключить. Проверьте интернет и попробуйте снова.", "Sinov signali yuborildi.": "Пробный сигнал отправлен.", "Sinov signali yuborilmadi. Eslatmani o'chirib, qayta yoqing.": "Пробный сигнал не отправлен. Выключите и снова включите напоминания.", "Eslatma yoqilsa, serverda faqat ichish soatlari va qurilmaning eslatma manzili saqlanadi. Dori nomlari yuborilmaydi.": "Если напоминания включены, на сервере хранятся только часы приёма и адрес устройства для уведомлений. Названия лекарств не отправляются."});
Object.assign(RU,{"Ertalabki dori": "Утреннее лекарство", "Peshingi dori": "Обеденное лекарство", "Kechki dori": "Вечернее лекарство"});
Object.assign(RU,{"Tabletkaning yarmi": "Половина таблетки", "Tabletkaning 4 dan 1 qismi": "Четверть таблетки (1 из 4 частей)", "Tabletkaning 3 dan 1 qismi": "Треть таблетки (1 из 3 частей)", "Tabletkaning 3 dan 2 qismi": "Две трети таблетки (2 из 3 частей)", "Tabletkaning 4 dan 3 qismi": "Три четверти таблетки (3 из 4 частей)", "4 dan 1 qismi": "1 из 4 частей", "3 dan 1 qismi": "1 из 3 частей", "Yarmi": "Половина", "1 ta butun": "1 целая", "1 ta va yarmi": "1 и половина", "2 ta": "2 шт.", "3 ta": "3 шт.", "4 ta": "4 шт.", "Miqdorini tanlang.": "Выберите количество.", "Hamma tabletkani bo'lib bo'lmaydi. Bo'lish mumkinligini shifokor yoki dorixonachidan so'rang.": "Не все таблетки можно делить. Уточните у врача или фармацевта."});
Object.assign(RU,{"+ Ism qo'shish": "+ Добавить имя", "Ism yozilmagan": "Без имени", "Dorisining vaqti keldi": "Пора дать лекарство", "Ismni o'zgartirish": "Изменить имя", "Kimga dori beriladi?": "Кому давать лекарство?", "Ism": "Имя", "Masalan: Amina": "Например: Амина", "Har bir bolaning dorilari, vaqti va miqdori alohida turadi.": "Лекарства, время и доза каждого ребёнка хранятся отдельно.", "Ismni yozing.": "Впишите имя.", "Bu ism bor. Farqlash uchun boshqacha yozing.": "Такое имя уже есть. Напишите иначе, чтобы различать.", "Dorilari ham o'chadi. Rostdanmi?": "Лекарства тоже удалятся. Точно?"});
Object.assign(RU,{"+ Ism": "+ Имя", "Hozir kiritilgan dorilar kimniki bo'lsa, shu odamning ismini yozing.": "Впишите имя того, чьи лекарства сейчас введены.", "Bu profilda ma'lumot bor:": "В этом профиле уже есть данные:", "Boshqa odam qo'shish": "Добавить другого человека"});
const UI=new Set(Object.keys(RU));
const ORIG=new WeakMap();let busy=false;
function trNode(n){if(n.nodeType===3){const p=n.parentElement;if(!p||p.closest('script,style,textarea,[data-ai]'))return;
  if(!ORIG.has(n))ORIG.set(n,n.data);const o=ORIG.get(n),v=tr(o);if(n.data!==v)n.data=v;return}
 if(n.nodeType!==1)return;if(n.matches('script,style,[data-ai]'))return;
 for(const a of ['placeholder','aria-label','title']){if(n.hasAttribute(a)){const key='data-o-'+a;if(!n.hasAttribute(key))n.setAttribute(key,n.getAttribute(a));const v=tr(n.getAttribute(key));if(n.getAttribute(a)!==v)n.setAttribute(a,v)}}
 if(n.tagName==='TEXTAREA')return;for(const c of n.childNodes)trNode(c)}
function trAll(){busy=true;trNode(document.body);const t=document.querySelector('title');if(!t.dataset.o)t.dataset.o=t.textContent;t.textContent=tr(t.dataset.o);busy=false}
new MutationObserver(ms=>{if(busy)return;busy=true;for(const m of ms){if(m.type==='characterData'){const o=ORIG.get(m.target);if(o!=null&&m.target.data===tr(o))continue;ORIG.set(m.target,m.target.data);trNode(m.target)}else m.addedNodes.forEach(trNode)}busy=false}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
function setLang(l){LANG=l;store.set('ui-lang',l);document.documentElement.lang=l==='ru'?'ru':l==='cyr'?'uz-Cyrl':'uz';
 $('lng').value=l;trAll()}
$('lng').onchange=e=>setLang(e.target.value);
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parseD=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const addD=(s,n)=>{const d=parseD(s);d.setDate(d.getDate()+n);return ymd(d)};
const diffD=(a,b)=>Math.round((parseD(b)-parseD(a))/864e5);
const today=()=>ymd(new Date());
const nowHM=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
const MON=['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentyabr','oktyabr','noyabr','dekabr'];
const fmtD=s=>{const d=parseD(s);return d.getDate()+'-'+MON[d.getMonth()]};

/* ---------- routing ---------- */
const VIEWS=['retsept','analiz','jadval'];
function route(){const h=location.hash.slice(1);const v=VIEWS.includes(h)?h:'jadval';
 VIEWS.forEach(x=>$('v-'+x).classList.toggle('hide',x!==v));
 document.querySelectorAll('nav a').forEach(a=>{if(a.getAttribute('href')==='#'+v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 $('profBox').classList.toggle('hide',v==='jadval');document.body.classList.toggle('jv',v==='jadval');if(v==='jadval')drawSched();}
addEventListener('hashchange',route);

/* ---------- static reference ---------- */
const REF=[
['Arbidol (umifenovir)','Gripp/ORVI bo\'yicha ishonchli xalqaro tadqiqotlar yo\'q, JSST va Yevropa ko\'rsatmalarida tavsiya etilmaydi.'],
['Kagocel, Ingavirin','Faqat MDH mamlakatlarida ro\'yxatdan o\'tgan. Xalqaro sifatli tadqiqotlar yo\'q.'],
['Anaferon, Ergoferon, Afobazol va "relizaktiv" dorilar','Gomeopatik darajada suyultirilgan, faol modda deyarli yo\'q. Platsebodan farqi isbotlanmagan.'],
['Tsikloferon, Polioksidoniy, "immunitet ko\'taruvchilar"','Oddiy shamollashda immunitetni "ko\'tarishi" isbotlanmagan.'],
['Aktovegin','Buzoq qoni ekstrakti. AQSh va ko\'p Yevropa davlatlarida ro\'yxatdan o\'tmagan. Isbot kam.'],
['Serebrolizin, Meksidol, Tsitoflavin','Miya/qon tomir uchun yoziladi. Cochrane sharhlari foydani ko\'rsatmagan.'],
['Pirasetam (Nootropil), Glitsin, Pantogam','Nootroplar. Xotira, charchoq, bosh og\'rig\'ida foydasi isbotlanmagan.'],
['Kavinton (vinpotsetin)','Isbot yetarli emas. Homiladorlikda xavfli bo\'lishi mumkin (AQSh FDA ogohlantirgan).'],
['Essensiale, Fosfogliv va "jigar himoyachilari"','Jigarni "himoya qilishi" sifatli tadqiqotlarda isbotlanmagan.'],
['Riboksin, Mildronat, Panangin (tahlilsiz)','Kaliy/magniy yetishmasligi tahlil bilan tasdiqlanmasa, odatda shart emas.'],
['Vobenzim','Fermentlar aralashmasi. Yallig\'lanishda foydasi isbotlanmagan.'],
['Ossilokoksinum, Traumeel va gomeopatiya','Platsebodan farqi yo\'q.'],
['Probiotiklar (Linex, Bifiform) har antibiotik bilan','Faqat ayrim holatlarda foydasi bor. Har doim shart emas.'],
['Homiladorlikda "profilaktik" Xofitol, Kurantil, Aktovegin','Belgisiz, tahlilsiz yozilsa — foydasi isbotlanmagan. Homiladorlikda har bir ortiqcha dori — ortiqcha xavf.'],
['Vitamin to\'plamlari (tahlilsiz)','Homiladorlikda foliy kislota va yod (kerak bo\'lsa temir, D vitamin) — isbotlangan. Qolganlari tahlilga qarab.'],
];
const SIGNS=[
['Oddiy kasallikka 5+ dori','Shamollash yoki tomoq og\'rig\'iga 6–10 xil dori — odatda ortiqcha. Asosiysi 1–3 ta bo\'ladi.'],
['Faqat ma\'lum dorixona yoki brend','"Faqat shu dorixonadan oling" — ehtiyot bo\'ling. Ta\'sir moddasi bir xil arzon analog bo\'lishi mumkin.'],
['Virusga antibiotik','ORVI, gripp, oddiy shamollashda antibiotik foyda bermaydi. Faqat bakterial infeksiya tasdiqlansa.'],
['Oddiy holatga tomchi (kapelnitsa) yoki ukol','Ichib bo\'ladigan dori yetarli bo\'lsa ham tomchi tavsiya qilinsa — sababini so\'rang.'],
['"Immunitet", "jigar", "qon tomir" qo\'shimchalari','Asosiy davo yoniga qo\'shib yoziladi. Ko\'pincha isboti kam.'],
['Bir xil moddaning ikki nomi','Masalan, Paratsetamol + Teraflyu (ichida paratsetamol bor). Dozani oshirib yuboradi — xavfli.'],
];
$('ref').innerHTML=REF.map(r=>`<div><b>${esc(r[0])}</b>${esc(r[1])}</div>`).join('');
$('signs').innerHTML=SIGNS.map(r=>`<div><b>${esc(r[0])}</b>${esc(r[1])}</div>`).join('');

/* ---------- inputs memory ---------- */
const PF=['drugs','dx','budget','labTxt','labWhy'];
const saved=store.get('rx-profile',{});
PF.forEach(k=>{if(saved[k]!=null)$(k).value=saved[k];$(k).addEventListener('input',saveP);$(k).addEventListener('change',saveP)});
function saveP(){const o={...store.get('rx-profile',{})};PF.forEach(k=>o[k]=$(k).value);store.set('rx-profile',o)}

/* family profiles */
const PFLD={ism:'pIsm',jins:'pJins',age:'age',wt:'wt',preg:'preg',allergy:'allergy',chronic:'chronic',other:'other'};
const newId=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
let people=store.get('people',null),act=store.get('people-act',null);
if(!Array.isArray(people)||!people.length){
 const o=saved;const had=['age','wt','preg','allergy','chronic','other'].some(k=>o[k]);
 people=[{id:newId('p'),ism:'',jins:had?'ayol':'',age:o.age||'',wt:o.wt||'',preg:o.preg||'',allergy:o.allergy||'',chronic:o.chronic||'',other:o.other||''}];
 store.set('people',people)}
if(!people.find(x=>x.id===act))act=people[0].id;
const cur=()=>people.find(x=>x.id===act)||people[0];
const whoName=id=>{const x=people.find(p=>p.id===id);return x?(x.ism||'Nomsiz'):''};
function ageInfo(a){a=String(a||'').toLowerCase();const n=parseFloat(a.replace(',','.'));if(!isFinite(n))return {y:null,t:''};
 const y=/oy|ой|мес/.test(a)?n/12:n;
 return {y,t:y<1?'chaqaloq (1 yoshgacha)':y<12?'bola':y<18?'o\'smir':y>=65?'keksa yosh (65+)':'katta yosh'}}
function fillP(){const c=cur();for(const k in PFLD)$(PFLD[k]).value=c[k]||'';showPreg();drawPeople();profSum()}
function showPreg(){const c=cur();const a=ageInfo(c.age).y;const on=c.jins==='ayol'&&(a==null||(a>=10&&a<60));$('pregWrap').classList.toggle('hide',!on);if(!on&&c.preg){c.preg='';$('preg').value=''}}
function drawPeople(){
 $('people').innerHTML=people.map(x=>`<button type="button" data-p="${esc(x.id)}" aria-pressed="${x.id===act}">${esc(x.ism||'Nomsiz')}</button>`).join('')+'<button type="button" class="add" id="pAdd">+ Oila a\'zosi</button>';
 $('people').querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>setAct(b.dataset.p));
 $('pAdd').onclick=()=>{const p={id:newId('p'),ism:'',jins:'',age:'',wt:'',preg:'',allergy:'',chronic:'',other:''};people.push(p);act=p.id;store.set('people-act',act);savePerson(p);fillP();$('pIsm').focus()};
 $('pDel').classList.toggle('hide',people.length<2);$('pDel').textContent='Bu odamni o\'chirish';delete $('pDel').dataset.sure;
}
function profSum(){const c=cur();const a=ageInfo(c.age);
 const s=[c.jins==='ayol'?'ayol':c.jins==='erkak'?'erkak':'',c.age&&(/\d$/.test(c.age.trim())?c.age.trim()+' yosh':c.age.trim()),c.wt&&c.wt+' kg',c.preg,c.allergy&&'allergiya: '+c.allergy,c.chronic].filter(Boolean).join(' · ');
 $('profWho').textContent=(c.ism||'Bemor')+':';
 $('profSum').textContent=s||'ma\'lumot kiritilmagan — bosing';
 $('pNote').textContent=a.y!=null&&a.y<12&&!c.wt?'Bolaga dori dozasi vazn bo\'yicha hisoblanadi — vaznni albatta yozing.':'Har bir oila a\'zosi uchun alohida profil. Tahlil tanlangan odam uchun qilinadi.';
 if(!s)$('profBox').open=true}
const pTimers={};
function savePerson(p){store.set('people',people);clearTimeout(pTimers[p.id]);pTimers[p.id]=setTimeout(()=>{if(db&&pplCol)pplCol.doc(p.id).set({...p}).catch(()=>{})},700)}
for(const k in PFLD){const el=$(PFLD[k]);const h=()=>{const c=cur();c[k]=el.value;if(k==='jins'||k==='age')showPreg();savePerson(c);profSum();if(k==='ism')drawPeople()};el.addEventListener('input',h);el.addEventListener('change',h)}
$('pDel').onclick=()=>{const b=$('pDel');if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Dorilari ham o\'chadi. Rostdanmi?';return}
 const id=act;dropPerson(id);if(db&&pplCol)pplCol.doc(id).delete().catch(()=>{});fillP();drawSched()};
let db=null,medCol=null,takCol=null,pplCol=null;
fillP();
$('labDate').value=today();

/* ---------- images ---------- */
async function shrink(f){
 const url=URL.createObjectURL(f);const im=new Image();
 await new Promise((r,j)=>{im.onload=r;im.onerror=j;im.src=url});
 const m=1800,s=Math.min(1,m/Math.max(im.width,im.height));
 const c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
 c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);
 return new Promise(r=>c.toBlob(b=>r(b),'image/jpeg',.88));
}
function uploader(dropId,fileId,thumbId){
 const list=[],drop=$(dropId),file=$(fileId),th=$(thumbId);
 const draw=()=>{th.innerHTML=list.map((x,i)=>`<figure>${x.pdf?`<span class="pdf">PDF</span>`:`<img src="${x.u}" alt="Rasm ${i+1}">`}<button type="button" data-i="${i}" aria-label="O'chirish">×</button></figure>`).join('');
  th.querySelectorAll('button').forEach(b=>b.onclick=()=>{list.splice(+b.dataset.i,1);draw()})};
 const add=async fl=>{for(const f of fl){if(list.length>=6)break;
  if(f.type==='application/pdf'){if(f.size>3e6){toast('PDF juda katta (3 MB dan oshmasin).');continue}list.push({b:f,pdf:true});continue}
  if(!f.type.startsWith('image/'))continue;try{const b=await shrink(f);list.push({b,u:URL.createObjectURL(b)})}catch(e){}}draw()};
 drop.onclick=()=>file.click();
 drop.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();file.click()}};
 drop.ondragover=e=>{e.preventDefault();drop.classList.add('on')};
 drop.ondragleave=()=>drop.classList.remove('on');
 drop.ondrop=e=>{e.preventDefault();drop.classList.remove('on');add(e.dataTransfer.files)};
 file.onclick=e=>e.stopPropagation();
 file.onchange=()=>{add(file.files);file.value=''};
 return list;
}
const rxImgs=uploader('rxDrop','rxFile','rxThumbs');
const labImgs=uploader('labDrop','labFile','labThumbs');

/* ---------- server (Claude) ---------- */
const b64=blob=>new Promise((r,j)=>{const fr=new FileReader();fr.onload=()=>r(String(fr.result).split(',')[1]);fr.onerror=j;fr.readAsDataURL(blob)});
async function packFiles(list){if(CL)return [];return Promise.all(list.map(async x=>({media_type:x.pdf?'application/pdf':'image/jpeg',data:await b64(x.b)})))}
/* Claude ichida (artifact) yoki o'z serverda ishlash */
const CL=typeof window.claude?.use==='function';let SMP=null,DL=null;
if(CL){window.claude.use('sample').then(s=>SMP=s).catch(()=>{});window.claude.use('downloads').then(d=>DL=d).catch(()=>{})}
async function callClaude(b,onText){
 if(!SMP)throw {code:'no_claude'};const P=window.DARMON_PROMPTS;if(!P)throw {code:'no_claude'};
 const one=(sys,text)=>[{role:'user',content:sys+'\n\n'+text}];let input;
 if(b.kind==='rx')input=one(`${P.BASE}\n\n${P.RX_RULES}\n\n${P.RX_FORMAT}`,b.ctx);
 else if(b.kind==='rx_verify')input=one(`${P.BASE}\n\n${P.RX_RULES}\n\n${P.RX_FORMAT}`,`${b.ctx}\n\n${P.VERIFY}\n\nTEKSHIRILADIGAN TAHLIL:\n${JSON.stringify(b.first||{})}`);
 else if(b.kind==='lab')input=one(`${P.BASE}\n\n${P.LAB_RULES}\n\n${P.LAB_FORMAT}`,b.ctx);
 else input=[{role:'user',content:`${P.BASE}\n\n${P.CHAT}\n\nBEMOR VA OLDINGI TAHLIL:\n${b.ctx}`},{role:'assistant',content:'Tushundim. Savolingizni bering.'},...(b.messages||[])];
 try{const r=await SMP(input,{modelTier:'complex',cache:false,images:b.blobs?.length?b.blobs:undefined,onText:({text})=>onText&&onText(text)});return r.text}
 catch(e){throw {code:e?.code==='rate_limited'?'rate_limited':e?.code==='not_granted'?'not_granted':'api'}}}
async function callAI(payload,onText){
 if(CL)return callClaude(payload,onText);
 const r=await fetch('/api/analyze',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)});
 if(!r.ok){let e={};try{e=await r.json()}catch(x){}throw {code:e.code||(r.status===413?'too_big':'http')}}
 const rd=r.body.getReader(),dec=new TextDecoder();let t='';
 for(;;){const {done,value}=await rd.read();if(done)break;t+=dec.decode(value,{stream:true});const k=t.indexOf('\u0000');onText&&onText(k<0?t:t.slice(0,k))}
 const k=t.indexOf('\u0000ERR:');if(k>=0)throw {code:t.slice(k+5).trim(),text:t.slice(0,k)};
 return t}

function profile(){const c=cur();const a=ageInfo(c.age);
 return `BEMOR: ${c.ism||'ismi ko\'rsatilmagan'}; jinsi: ${c.jins||'ko\'rsatilmagan'}; yoshi: ${c.age||'noma\'lum'}${a.t?' ('+a.t+')':''}; vazni: ${c.wt||'noma\'lum'} kg
${c.jins==='ayol'&&(a.y==null||(a.y>=10&&a.y<60))?`Homiladorlik/emizish: ${c.preg||'yo\'q (bemor aytishicha)'}\n`:''}Allergiya: ${c.allergy||'ma\'lum emas'}
Surunkali kasalliklar: ${c.chronic||'ma\'lum emas'}
Doimiy dorilar: ${c.other||'yo\'q'}
JAVOB TILI: ${({lat:"O'zbekcha, YANGI lotin alifbosi (2026-yil qonuni): oʻ o'rniga ö, gʻ o'rniga ğ, sh o'rniga ş, ch o'rniga ç yoz (masalan: şifokor, öz, çiqarish, ğamxörlik, kasallikni davolaş); tutuq belgisi (') saqlanadi, dori nomlari o'zgarmaydi",cyr:'Ўзбекча, кирилл ёзуви',ru:'Русский'})[LANG]}`}

function parse(t){t=t.trim().replace(/^```(json)?/i,'').replace(/```$/,'');const a=t.indexOf('{'),b=t.lastIndexOf('}');return JSON.parse(t.slice(a,b+1))}
const ERR={rate_limited:'Juda ko\'p so\'rov. Bir oz kutib qayta urinib ko\'ring.',busy:'Xizmat hozir band. Bir daqiqadan keyin qayta urinib ko\'ring.',no_key:'Server hali sozlanmagan. Administratorga xabar bering.',too_big:'Fayllar juda katta. Rasmlar sonini kamaytiring.',refusal:'Bu so\'rovga javob berilmadi. Matnni boshqacha yozib ko\'ring.',max_tokens:'Javob juda uzun chiqdi. Dorilarni ikki qismga bo\'lib yuboring.',bad_input:'Fayl o\'qilmadi. Boshqa rasm yoki PDF yuklang.',no_claude:'Claude hali ulanmadi. Bir necha soniyadan keyin qayta bosing.',not_granted:'Claude\'dan foydalanishga ruxsat berilmadi.',pdf_artifact:'Bu versiyada PDF emas, rasm yuklang.'};
function errText(e){if(!navigator.onLine)return 'Internet yo\'q. Ulanishni tekshiring.';return ERR[e?.code]||'Javobni o\'qib bo\'lmadi. Qayta urinib ko\'ring.'}
function ready(){return true}
async function run(payload,imgs,prog,btn,verify){
 btn.disabled=true;prog.innerHTML='<span class="spin"></span>'+(verify?'1-bosqich: tahlil qilinmoqda...':'Tahlil qilinmoqda — chuqur tekshiruv 1–2 daqiqa olishi mumkin...');
 const onT=lbl=>text=>{prog.innerHTML=`<span class="spin"></span>${lbl} ${text.length} belgi`};
 try{const files=await packFiles(imgs);
  if(CL&&imgs.some(x=>x.pdf))throw {code:'pdf_artifact'};const blobs=imgs.filter(x=>!x.pdf).map(x=>x.b);
  let out=parse(await callAI({...payload,files,blobs},onT(verify?'1-bosqich: tahlil yozilmoqda...':'Tahlil yozilmoqda...')));
  if(verify){prog.innerHTML='<span class="spin"></span>2-bosqich: ikkinchi mutaxassis tekshirmoqda...';
   try{const o2=parse(await callAI({...verify(out),files,blobs},onT('2-bosqich: tekshiruv yozilmoqda...')));if(o2&&Array.isArray(o2.dorilar)&&o2.dorilar.length)out=o2}
   catch(e){out.tekshiruv='Ikkinchi tekshiruv bajarilmadi — natija bir bosqichli.'}}
  prog.textContent='Tayyor. Natija pastda.';return out}
 catch(e){prog.textContent=errText(e);return null}
 finally{btn.disabled=false}}

const list=a=>Array.isArray(a)&&a.length?`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'';
const p=(k,v)=>v?`<p><span class="k">${k}</span>${esc(v)}</p>`:'';

/* chat helper */
function chatBox(host,ctxFn){
 const chat=[];
 host.insertAdjacentHTML('beforeend',`<section class="box"><h2>Savolingiz bormi?</h2><p class="small">Shu natija bo'yicha istalgan savolni bering.</p><div class="msgs"></div><label>Savol<textarea class="q" style="min-height:70px"></textarea></label><button type="button" class="askb" style="margin-top:10px">Yuborish</button></section>`);
 const m=host.querySelector('.msgs'),q=host.querySelector('.q'),b=host.querySelector('.askb');
 const draw=()=>{m.innerHTML=chat.map(c=>`<div class="msg ${c.role==='user'?'u':'a'}"${c.role==='user'?' data-ai':''}>${esc(c.content)}</div>`).join('')};
 b.onclick=async()=>{const t=q.value.trim();if(!t)return;b.disabled=true;chat.push({role:'user',content:t},{role:'assistant',content:'...'});draw();q.value='';
  try{const r=await callAI({kind:'chat',ctx:ctxFn(),messages:chat.slice(0,-1)},text=>{chat[chat.length-1].content=text;draw()});chat[chat.length-1].content=r}
  catch(e){chat[chat.length-1].content=e?.code&&ERR[e.code]?ERR[e.code]:'Javob olinmadi. Qayta urinib ko\'ring.'}
  draw();b.disabled=false};
}

/* history helper */
function hist(key,boxId,onOpen){
 const draw=()=>{const h=store.get(key,[]);const box=$(boxId);if(!h.length){box.textContent='Hali yo\'q.';return}
  box.innerHTML=h.map((x,i)=>`<button class="sec" data-i="${i}">${esc(x.t)}${x.dx?' — '+esc(String(x.dx).slice(0,30)):''}</button>`).join('')+'<br><button class="sec" data-c="1">Tarixni tozalash</button>';
  box.querySelectorAll('button[data-i]').forEach(b=>b.onclick=()=>onOpen(h[+b.dataset.i]));
  box.querySelector('[data-c]').onclick=()=>{store.set(key,[]);draw()}};
 draw();
 return {add(x){const h=store.get(key,[]);h.unshift(x);store.set(key,h.slice(0,15));draw()}};
}

/* ---------- RETSEPT ---------- */
let rx=null,rxCtx='';
const LV={asosiy:'Asosiy',yordamchi:'Yordamchi',shubhali:'Shubhali — isboti kam',keraksiz:'Keraksiz yoki xavfli'};
const LN={asosiy:1,yordamchi:2,shubhali:3,keraksiz:4};
const EV={'yuqori':100,"o'rta":66,'past':33,"yo'q":6};
const rxH=hist('rx-hist','rxHist',x=>{rx=x.r;rxCtx=x.ctx;renderRx(rx);$('rxOut').scrollIntoView({behavior:'smooth'})});

$('rxGo').onclick=async()=>{
 const prog=$('rxProg');
 if(!$('drugs').value.trim()&&!rxImgs.length){prog.textContent='Avval retsept rasmini yuklang yoki dorilarni yozing.';return}
 if(!ready(prog,rxImgs))return;
 const ctx=`${profile()}\nTashxis/shikoyat: ${$('dx').value.trim()||'yozilmagan'}\nDorilarga ajratilgan pul: ${$('budget').value.trim()?$('budget').value.trim()+' so\'m':'aytilmagan'}\n\nRETSEPTDAGI DORILAR (matn):\n${$('drugs').value.trim()||'(matn yo\'q — rasmdan o\'qing)'}${rxImgs.length?`\nRetsept rasmlari/PDF ilova qilingan: ${rxImgs.length} ta. Barcha dorilarni diqqat bilan o'qing.`:''}`;
 const verify=$('rxCheck').checked?(first=>({kind:'rx_verify',ctx,first})):null;
 const forPid=act;const r=await run({kind:'rx',ctx},rxImgs,prog,$('rxGo'),verify);
 if(!r)return;r._pid=forPid;rx=r;rxCtx=ctx;
 rxH.add({t:new Date().toLocaleString('uz-UZ'),dx:[cur().ism,$('dx').value].filter(Boolean).join(': '),ctx,r});store.set('rx-last',{ctx,r});
 renderRx(r);$('rxOut').scrollIntoView({behavior:'smooth'});
};

const UV={1:['Albatta oling',1],2:['Pul bo\'lsa oling',2],3:['Shart emas bo\'lishi mumkin',3]};
const num=v=>Number(String(v??'').replace(/[^\d]/g,''))||0;
const sum=n=>n.toLocaleString('ru-RU').replace(/,/g,' ')+' so\'m';
function planBox(r){
 const box=$('planBox');if(!box)return;
 const plan=(r.xarid_rejasi?.length?r.xarid_rejasi:(r.dorilar||[]).map(x=>({nomi:x.nomi,ustuvorlik:x.ustuvorlik,sabab:x.daraja_sababi}))).slice();
 const dr=n=>(r.dorilar||[]).find(x=>x.nomi===n)||{};
 const prices=store.get('rx-prices',{});
 const draw=()=>{
  const bud=num($('budget').value);let run=0;
  const rows=plan.map((x,i)=>{const u=UV[x.ustuvorlik]||UV[2];const pr=num(prices[x.nomi]);run+=pr;const over=bud&&pr&&run>bud;
   return `<div class="prow${over?' over':''}"><span class="pn">${i+1}</span><div><b>${esc(x.nomi)}</b> <span class="tag u${u[1]}">${esc(u[0])}</span>${dr(x.nomi).narx_toifasi&&dr(x.nomi).narx_toifasi!=='noma\'lum'?`<span class="tag g0">Narxi: ${esc(dr(x.nomi).narx_toifasi)} (taxminan)</span>`:''}<div class="small">${esc(x.sabab)}</div></div>
   <label class="pin"><span class="small">Narxi, so'm</span><input inputmode="numeric" data-n="${esc(x.nomi)}" value="${esc(prices[x.nomi]||'')}" placeholder="—"></label></div>`}).join('');
  const t1=plan.filter(x=>x.ustuvorlik==1).reduce((a,x)=>a+num(prices[x.nomi]),0);
  const all=plan.reduce((a,x)=>a+num(prices[x.nomi]),0);
  box.innerHTML=`<h2>Pul yetmasa — qaysi dorini birinchi olish kerak</h2>
  <p class="small">Tartib dorining foydasi va bemor holatiga qarab tuzilgan, narxiga qarab emas. Dorixonadagi narxni yozsangiz, jami hisoblanadi.</p>
  ${rows}
  <div class="tot"><div><span class="small">1-navbat dorilar</span><b>${t1?sum(t1):'—'}</b></div><div><span class="small">Hammasi</span><b>${all?sum(all):'—'}</b></div><div><span class="small">Byudjet</span><b>${bud?sum(bud):'—'}</b></div>${bud&&all?`<div><span class="small">${bud>=all?'Ortib qoladi':'Yetmaydi'}</span><b style="color:var(--c${bud>=all?2:4})">${sum(Math.abs(bud-all))}</b></div>`:''}</div>
  ${bud&&all>bud?`<p class="small">Qizil chiziqdan keyingi dorilar byudjetga sig'madi. Avval 1-navbatdagilarni oling.</p>`:''}
  ${r.byudjet_maslahat?`<div class="calm" style="font-size:16px">${esc(r.byudjet_maslahat)}</div>`:''}`;
  box.querySelectorAll('input[data-n]').forEach(inp=>inp.onchange=()=>{prices[inp.dataset.n]=inp.value;store.set('rx-prices',prices);draw()});
 };
 draw();planDraw=draw;
}
let planDraw=null;
$('budget').addEventListener('input',()=>planDraw&&planDraw());

function renderRx(r){
 const d=[...(r.dorilar||[])];const order=['asosiy','yordamchi','shubhali','keraksiz'];
 d.sort((a,b)=>(a.tartib??99)-(b.tartib??99)||order.indexOf(a.daraja)-order.indexOf(b.daraja));
 const cnt=l=>d.filter(x=>x.daraja===l).length;
 const xv=o=>o.xavf==='yuqori'?4:o.xavf==="o'rta"?3:2;
 const out=$('rxOut');
 out.innerHTML=`<section>
 <h2>Retsept tahlili</h2>
 <div class="tools"><button type="button" class="sec" data-act="print">Chop etish / PDF</button><button type="button" class="sec" data-act="share" data-k="rx">Ulashish</button></div>
 <div class="calm">${esc(r.xotirjamlik)}</div>
 <div class="stats">${order.map((l,i)=>`<div><b style="color:var(--c${i+1})">${cnt(l)}</b>${LV[l]}</div>`).join('')}</div>
 ${r.shoshilinch_belgilar?.length?`<div class="alarm"><b>Bu belgilar paydo bo'lsa — darhol shifokor yoki 103:</b>${list(r.shoshilinch_belgilar)}</div>`:''}
 <p><b>Umumiy baho.</b> ${esc(r.umumiy_baho)}</p>
 ${r.tashxisga_moslik?`<p><b>Tashxisga mosligi.</b> ${esc(r.tashxisga_moslik)}</p>`:''}
 ${r.tekshiruv?`<p class="small"><b>Ikkinchi tekshiruv:</b> ${esc(r.tekshiruv)}</p>`:''}
 <div class="box" id="planBox" style="margin:18px 0"></div>
 <div class="box" id="impBox"></div>
 </section>
 <section><h2>Har bir dori</h2>
 ${d.map(x=>{const n=LN[x.daraja]||0;const ev=EV[x.isbot]??0;return `<div class="drug l${n}">
  <h3>${esc(x.nomi)}</h3><div class="small">${esc(x.tasir_moddasi)}${x.guruhi?' · '+esc(x.guruhi):''}</div>
  ${UV[x.ustuvorlik]?`<span class="tag u${UV[x.ustuvorlik][1]}">${x.tartib?esc(x.tartib)+'. ':''}${esc(UV[x.ustuvorlik][0])}</span>`:''}<span class="tag g${n}">${esc(LV[x.daraja]||x.daraja||'—')}</span><span class="tag g0">Isbot: ${esc(x.isbot||'—')}</span>
  <div class="bar" aria-hidden="true"><span style="width:${ev}%;background:var(--c${ev>60?1:ev>30?3:4})"></span></div>
  ${x.daraja_sababi?`<p><b>Nega shu daraja:</b> ${esc(x.daraja_sababi)}</p>`:''}
  <div class="why">${x.nega_kerak?`<div class="yes"><span class="k">Nega kerak — ilmiy asos</span>${esc(x.nega_kerak)}</div>`:''}${x.nega_kerak_bolmasligi_mumkin?`<div class="no"><span class="k">Nega kerak bo'lmasligi mumkin</span>${esc(x.nega_kerak_bolmasligi_mumkin)}</div>`:''}</div>
  ${x.orniga?`<p><b>Uning o'rniga:</b> ${esc(x.orniga)}</p>`:''}
  ${x.brend_izoh||x.analoglar?.length||x.arzon_analog?`<div class="ana"><span class="k">Bir xil tarkibli analoglar (O'zbekiston)</span>${x.brend_izoh?`<p style="margin:4px 0">${esc(x.brend_izoh)}</p>`:''}${(x.analoglar||[]).filter(a=>a&&a.nomi).length?`<ul>${x.analoglar.filter(a=>a&&a.nomi).map(a=>`<li><b>${esc(a.nomi)}</b>${a.ishlab_chiqaruvchi?' — '+esc(a.ishlab_chiqaruvchi):''}${a.izoh?'. '+esc(a.izoh):''}</li>`).join('')}</ul>`:x.arzon_analog?`<p style="margin:4px 0">${esc(x.arzon_analog)}</p>`:''}<p class="small" style="margin:4px 0">Mavjudligi va narxini dorixonada ta'sir moddasi nomi bilan so'rang: "${esc(x.tasir_moddasi||x.nomi)}".</p></div>`:''}
  <div class="grid2">
   <div>${p('Nima qiladi',x.nima_qiladi)}${p('Nima uchun yozilgan',x.nima_uchun_yozilgan)}${p('Doza',x.doza_tekshiruvi)}${p('Qanday ichish',x.qanday_ichish)}</div>
   <div>${p('Homiladorlik / emizish',x.homiladorlik_emizish)}${x.nojoya_tasirlar?.length?`<p><span class="k">Nojo'ya ta'sirlar</span></p>${list(x.nojoya_tasirlar)}`:''}${p('Ehtiyot',x.ehtiyot)}${p('Shifokordan so\'rang',x.shifokordan_sorang)}</div>
  </div></div>`}).join('')}
 </section>
 ${r.ozaro_tasirlar?.length?`<section><h2>Dorilarning o'zaro ta'siri</h2>${r.ozaro_tasirlar.map(o=>`<div class="drug l${xv(o)}"><h3>${esc(o.dorilar)}</h3><span class="tag g${xv(o)}">Xavf: ${esc(o.xavf)}</span><p>${esc(o.izoh)}</p></div>`).join('')}</section>`:''}
 <section class="grid2">
  ${r.takrorlar?.length?`<div><h3>Takrorlanayotgan dorilar</h3>${list(r.takrorlar)}</div>`:''}
  ${r.qoshimcha_sotish_belgilari?.length?`<div><h3>Ortiqcha yozish belgilari</h3>${list(r.qoshimcha_sotish_belgilari)}</div>`:''}
  ${r.shifokorga_savollar?.length?`<div><h3>Shifokorga beriladigan savollar</h3>${list(r.shifokorga_savollar)}<button class="sec" id="cpq">Savollarni nusxalash</button></div>`:''}
  ${r.oqilmagan_joylar?.length?`<div><h3>Aniq o'qilmagan joylar</h3>${list(r.oqilmagan_joylar)}</div>`:''}
  ${r.ishonch?`<div><h3>Tahlil ishonchliligi</h3><p>${esc(r.ishonch)}</p></div>`:''}
 </section>`;
 const cp=$('cpq');if(cp)cp.onclick=()=>navigator.clipboard.writeText(r.shifokorga_savollar.map((s,i)=>`${i+1}. ${s}`).join('\n')).then(()=>cp.textContent='Nusxalandi').catch(()=>cp.textContent='Nusxalab bo\'lmadi');
 planBox(r);drawImport(r);
 chatBox(out,()=>`${rxCtx}\n\nOLDINGI RETSEPT TAHLILI (JSON):\n${JSON.stringify(rx)}`);
}

function drawImport(r){
 const box=$('impBox');const j=r.jadval||[];
 if(!j.length){box.innerHTML='<h3>Dori jadvali</h3><p class="small">Bu tahlilda jadval yo\'q. Dorilarni "Dori jadvali" bo\'limida qo\'lda qo\'shing.</p>';return}
 const lv=n=>{const d=(r.dorilar||[]).find(x=>x.nomi===n);return d?.daraja};
 box.innerHTML=`<h3>Dori jadvaliga qo'shish</h3><p class="nm" id="impWho">${(p=>ava(p)+nmOf(p))(people.find(p=>p.id===r._pid)||cur())}</p><p class="small">Belgilangan dorilar bugundan boshlab jadvalga tushadi. Keyin vaqt va kunlarni o'zgartirish mumkin. "Shubhali" dorilarni shifokor bilan kelishib olib tashlang.</p>
 ${j.map((m,i)=>{const l=lv(m.nomi);return `<label class="check imp"><input type="checkbox" data-i="${i}" checked><span><b>${esc(m.nomi)}</b> — ${esc(m.doza)}<br><span class="small">${m.prn?'Kerak bo\'lganda'+(m.max?', sutkada ko\'pi bilan '+esc(m.max)+' marta':''):esc((m.vaqtlar||[]).join(', '))}${m.ovqat?' · '+esc(m.ovqat):''} · ${m.kunlar?esc(m.kunlar)+' kun':'doimiy'}${l?' · '+esc(LV[l]||l):''}</span></span></label>`}).join('')}
 <button id="impGo" style="margin-top:10px">Jadvalga qo'shish</button> <span class="small" id="impMsg"></span>`;
 $('impGo').onclick=async()=>{
  const pick=[...box.querySelectorAll('input[data-i]:checked')].map(c=>j[+c.dataset.i]);
  if(!pick.length)return;
  $('impGo').disabled=true;const to=people.find(p=>p.id===r._pid)||cur();
  for(const m of pick)await saveMed({id:'m'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),pid:to.id,nomi:String(m.nomi||''),doza:dozaFix(m.doza),
   vaqtlar:(m.vaqtlar||[]).map(String).filter(t=>/^\d{1,2}:\d{2}$/.test(t)).map(t=>t.padStart(5,'0')).sort(),ovqat:String(m.ovqat||''),start:today(),
   kunlar:Number(m.kunlar)>0?Math.round(Number(m.kunlar)):null,prn:!!m.prn,max:Number(m.max)>0?Number(m.max):null,izoh:String(m.izoh||'')});
  $('impMsg').innerHTML=`${pick.length} ta dori qo'shildi. <a href="#jadval">Jadvalni ochish</a>`;$('impGo').disabled=false;setAct(to.id);
 };
}

/* ---------- ANALIZ ---------- */
let lab=null,labCtx='';
const ST={meyorda:"Me'yorda",chegarada:'Chegarada',past:'Past',yuqori:'Yuqori'};
const AH={muhim_emas:[2,'Xavotir yo\'q'],kuzatish:[3,'Kuzatish'],shifokorga:[1,'Shifokorga ko\'rsatish'],shoshilinch:[4,'Tez orada shifokor']};
const labH=hist('lab-hist','labHist',x=>{lab=x.r;labCtx=x.ctx;renderLab(lab);$('labOut').scrollIntoView({behavior:'smooth'})});

$('labGo').onclick=async()=>{
 const prog=$('labProg');
 if(!$('labTxt').value.trim()&&!labImgs.length){prog.textContent='Avval analiz rasmini yuklang yoki natijalarni yozing.';return}
 if(!ready(prog,labImgs))return;
 const last=store.get('rx-last',null);
 const withRx=$('labRx').checked&&last;
 const ctx=`${profile()}\nAnaliz sanasi: ${$('labDate').value||'noma\'lum'}\nNima uchun topshirilgan: ${$('labWhy').value.trim()||'yozilmagan'}\n\nANALIZ NATIJALARI (matn):\n${$('labTxt').value.trim()||'(matn yo\'q — rasmdan o\'qing)'}${labImgs.length?`\nAnaliz rasmlari ilova qilingan: ${labImgs.length} ta. Barcha ko'rsatkichlarni diqqat bilan o'qing.`:''}${withRx?`\n\nOXIRGI RETSEPT (dorilar):\n${(last.r.dorilar||[]).map(d=>`- ${d.nomi} (${d.tasir_moddasi||''}) — ${d.daraja||''}`).join('\n')}`:'\n\nRetsept berilmagan.'}`;
 const r=await run({kind:'lab',ctx},labImgs,prog,$('labGo'));
 if(!r)return;lab=r;labCtx=ctx;
 labH.add({t:($('labDate').value?fmtD($('labDate').value)+' · ':'')+new Date().toLocaleTimeString('uz-UZ',{hour:'2-digit',minute:'2-digit'}),dx:[cur().ism,$('labWhy').value].filter(Boolean).join(': '),ctx,r});
 renderLab(r);$('labOut').scrollIntoView({behavior:'smooth'});
};

function rangeBar(x){
 const q=Number(x.q),lo=x.min==null?null:Number(x.min),hi=x.max==null?null:Number(x.max);
 if(x.q==null||!isFinite(q)||(lo==null&&hi==null)||(lo!=null&&!isFinite(lo))||(hi!=null&&!isFinite(hi)))return '';
 let a=lo??0,b=hi??Math.max(q,lo*2||1);if(b<=a)return '';
 const span=b-a,L=Math.min(a-span*.5,q),R=Math.max(b+span*.5,q),W=R-L||1;
 const pos=v=>Math.max(1,Math.min(99,(v-L)/W*100));
 const n=(AH[x.ahamiyat]||[0])[0]||(x.holat==='meyorda'?2:3);
 return `<div class="rng" aria-hidden="true"><span class="ok" style="left:${pos(a)}%;width:${pos(b)-pos(a)}%"></span><span class="dot" style="left:${pos(q)}%;background:var(--c${n})"></span></div>`;
}

function renderLab(r){
 const k=[...(r.korsatkichlar||[])];
 const rank={shoshilinch:0,shifokorga:1,kuzatish:2,muhim_emas:3};
 k.sort((a,b)=>(rank[a.ahamiyat]??2)-(rank[b.ahamiyat]??2));
 const c=t=>k.filter(x=>x.ahamiyat===t).length;
 const out=$('labOut');
 out.innerHTML=`<section>
 <h2>Analiz tahlili</h2>
 <div class="tools"><button type="button" class="sec" data-act="print">Chop etish / PDF</button><button type="button" class="sec" data-act="share" data-k="lab">Ulashish</button></div>
 <div class="calm">${esc(r.xotirjamlik)}</div>
 <div class="stats">
  <div><b style="color:var(--c2)">${c('muhim_emas')}</b>Xavotir yo'q</div>
  <div><b style="color:var(--c3)">${c('kuzatish')}</b>Kuzatish</div>
  <div><b style="color:var(--c1)">${c('shifokorga')}</b>Shifokorga ko'rsatish</div>
  <div><b style="color:var(--c4)">${c('shoshilinch')}</b>Tez orada shifokor</div>
 </div>
 ${r.shoshilinch_belgilar?.length?`<div class="alarm"><b>Bu belgilar bo'lsa — darhol shifokor yoki 103:</b>${list(r.shoshilinch_belgilar)}</div>`:''}
 <p><b>Umumiy xulosa.</b> ${esc(r.umumiy_xulosa)}</p>
 </section>
 <section><h2>Har bir ko'rsatkich</h2>
 ${k.map(x=>{const a=AH[x.ahamiyat]||[0,'—'];return `<div class="lab">
  <div><h3>${esc(x.nomi)}</h3><div class="small">${esc(x.asl_nomi)}</div><span class="tag g${a[0]}">${esc(a[1])}</span></div>
  <div><span class="v">${esc(x.qiymat)}</span> <span class="small">${esc(x.birlik)}</span>${rangeBar(x)}<div class="small">Me'yor: ${esc(x.meyor||'—')} · ${esc(ST[x.holat]||x.holat||'')}</div></div>
  <div>${p('Nimani bildiradi',x.nima_bildiradi)}${p('Izoh',x.izoh)}</div>
 </div>`}).join('')}
 </section>
 <section class="grid2">
  ${r.birgalikdagi_talqin?.length?`<div><h3>Birgalikda nima ko'rinadi</h3>${list(r.birgalikdagi_talqin)}</div>`:''}
  ${r.retsept_bilan_moslik?`<div><h3>Retsept bilan mosligi</h3><p>${esc(r.retsept_bilan_moslik)}</p></div>`:''}
  ${r.qoshimcha_tekshiruvlar?.length?`<div><h3>Mantiqiy qo'shimcha tekshiruvlar</h3>${list(r.qoshimcha_tekshiruvlar)}</div>`:''}
  ${r.tayyorgarlik_eslatmalari?.length?`<div><h3>Natijaga ta'sir qilgan bo'lishi mumkin</h3>${list(r.tayyorgarlik_eslatmalari)}</div>`:''}
  ${r.shifokorga_savollar?.length?`<div><h3>Shifokorga savollar</h3>${list(r.shifokorga_savollar)}<button class="sec" id="cpl">Savollarni nusxalash</button></div>`:''}
  ${r.oqilmagan_joylar?.length?`<div><h3>Aniq o'qilmagan joylar</h3>${list(r.oqilmagan_joylar)}</div>`:''}
  ${r.ishonch?`<div><h3>Tahlil ishonchliligi</h3><p>${esc(r.ishonch)}</p></div>`:''}
 </section>`;
 const cp=$('cpl');if(cp)cp.onclick=()=>navigator.clipboard.writeText(r.shifokorga_savollar.map((s,i)=>`${i+1}. ${s}`).join('\n')).then(()=>cp.textContent='Nusxalandi').catch(()=>cp.textContent='Nusxalab bo\'lmadi');
 chatBox(out,()=>`${labCtx}\n\nOLDINGI ANALIZ TAHLILI (JSON):\n${JSON.stringify(lab)}`);
}

/* ---------- JADVAL (storage) ---------- */
/* tabletka miqdori: kasr son o'rniga so'z. Saqlanadigan matn shu ko'rinishda bo'ladi */
const FR=[[.25,'4 dan 1 qismi'],[1/3,'3 dan 1 qismi'],[.5,'yarmi'],[2/3,'3 dan 2 qismi'],[.75,'4 dan 3 qismi']];
const frName=f=>FR.find(x=>Math.abs(x[0]-f)<.02)?.[1];
function tabTxt(q){const n=Math.floor(q+.01),f=q-n,w=f>.01?frName(f):'';return f>.01?(w?(n?`${n} ta butun va ${w}`:'Tabletkaning '+w):String(q).replace('.',',')+' tabletka'):n+' tabletka'}
function tabNum(t){t=String(t||'').trim();let m=t.match(/^(\d+) tabletka$/);if(m)return +m[1];m=t.match(/^(?:(\d+) ta butun va |Tabletkaning )(.+)$/);if(m){const f=FR.find(x=>x[1]===m[2]);if(f)return (+m[1]||0)+f[0]}return null}
/* eski yoki tahlildan kelgan "0,5 tabletka", "1/2 tabletka", "1½ tabletka" yozuvlarini so'zga o'giradi */
function dozaFix(t){const m=String(t||'').trim().match(/^(?:(\d+)(?:[.,](\d+))?|(?:(\d+)\s+)?(\d)\/(\d)|(\d+)?\s?([¼½¾⅓⅔]))\s*(?:ta\s+)?tabletka$/i);if(!m)return t;
 const q=m[7]?(+m[6]||0)+({'¼':.25,'½':.5,'¾':.75,'⅓':1/3,'⅔':2/3})[m[7]]:m[5]?(+m[3]||0)+m[4]/m[5]:parseFloat(m[1]+'.'+(m[2]||0));return q>0&&isFinite(q)?tabTxt(q):t}
function tabPic(q){if(q==null||q>4)return '';let o='';const n=Math.floor(q+.01),f=q-n>.01?q-n:0;
 const one=(x,f)=>{const a=f*2*Math.PI,X=x+20+16*Math.sin(a),Y=20-16*Math.cos(a);return f>=1?`<circle cx="${x+20}" cy="20" r="16" fill="var(--go)"/>`:`<circle cx="${x+20}" cy="20" r="16" fill="var(--bg)" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M${x+20} 20V4A16 16 0 ${f>.5?1:0} 1 ${X.toFixed(2)} ${Y.toFixed(2)}Z" fill="var(--go)"/>`};
 for(let i=0;i<n;i++)o+=one(i*38,1);if(f)o+=one(n*38,f);const w=(n+(f?1:0))*38+2;return `<svg class="tab" viewBox="0 0 ${w} 40" style="width:${w}px" aria-hidden="true">${o}</svg>`}
let meds=store.get('sch-meds',[]).map(m=>({...m,doza:dozaFix(m.doza)}));   // [{id,...}]
let taken=store.get('sch-taken',{}); // {date:{key:'HH:MM' | [..]}}
let loaded={m:false,t:false,p:false};
function syncNote(){$('syncNote').textContent='Ma\'lumotlar faqat shu qurilmada saqlanadi. Telefon almashtirsangiz, pastdagi "Zaxira nusxa" orqali ko\'chiring.'}
syncNote();

async function saveMed(m){
 const i=meds.findIndex(x=>x.id===m.id);if(i<0)meds.push(m);else meds[i]=m;store.set('sch-meds',meds);drawSched();queuePush();
 if(db&&medCol)try{await medCol.doc(m.id).set(m)}catch(e){if(e?.code==='quota_exceeded')$('mMsg').textContent='Xotira to\'ldi — eski kurslarni o\'chiring.'}
}
async function delMed(id){meds=meds.filter(x=>x.id!==id);store.set('sch-meds',meds);drawSched();queuePush();if(db&&medCol)try{await medCol.doc(id).delete()}catch(e){}}
let dayBusy=Promise.resolve();
function setTaken(date,key,val){
 const t={...(taken[date]||{})};if(val==null)delete t[key];else t[key]=val;taken={...taken,[date]:t};store.set('sch-taken',taken);drawSched();queuePush();
 if(db&&takCol)dayBusy=dayBusy.then(()=>takCol.doc(date).set(taken[date]||{})).catch(()=>{});
}

/* eski ma'lumotda egasi yo'qolgan dori boshqa odamga qo'shilib ketmasin */
for(const m of meds)if(m.pid&&!people.find(p=>p.id===m.pid))people.push({id:m.pid,ism:'',jins:'',age:'',wt:'',preg:'',allergy:'',chronic:'',other:''});
function dropPerson(id){if(people.length<2)return;people=people.filter(x=>x.id!==id);act=people[0].id;store.set('people',people);store.set('people-act',act);const n=meds.length;meds=meds.filter(m=>m.pid!==id);if(meds.length!==n){store.set('sch-meds',meds);queuePush()}}

/* ---------- JADVAL (view) ---------- */
let viewDay=today(),later=new Set(),lastKey=null,ordMode=false;
const wt=m=>people.length>1&&m.pid?`<span class="who" data-ai>${esc(whoName(m.pid))}</span>`:'';
const wtxt=m=>people.length>1&&m.pid?' ('+whoName(m.pid)+')':'';
const activeOn=(m,d)=>m.start<=d&&(m.kunlar==null||diffD(m.start,d)<m.kunlar);
const mins=t=>{const [h,m]=t.split(':').map(Number);return h*60+m};
const SLOT=['Ertalab','Peshin','Kechqurun'],SLOTN=['Ertalabki dori','Peshingi dori','Kechki dori'],SLOTD=['08:00','13:00','20:00'];
const slotOf=t=>t<'11:30'?0:t<'16:30'?1:2;
const SIC=['<path d="M12 32a12 12 0 0 1 24 0z" fill="#e2a93b"/><path d="M4 33h40M24 8v6M9 15l4 4M39 15l-4 4" stroke="#c98a14" stroke-width="3.4" stroke-linecap="round"/>','<circle cx="24" cy="24" r="10" fill="#e2a93b"/><path d="M24 4v5M24 39v5M4 24h5M39 24h5M10 10l3.5 3.5M34.5 34.5L38 38M38 10l-3.5 3.5M13.5 34.5L10 38" stroke="#e2a93b" stroke-width="3.4" stroke-linecap="round"/>','<path d="M12 30a12 12 0 0 1 24 0z" fill="#d4552e"/><path d="M4 31h40M10 38h28M17 44h14" stroke="#d4552e" stroke-width="3.4" stroke-linecap="round"/>'];
const sic=i=>`<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">${SIC[i]}</svg>`;
const given=v=>!!v&&v!=='-';
function dosesOn(d){const r=[];meds.forEach((m,i)=>{if(m.prn||!activeOn(m,d))return;(m.vaqtlar||[]).forEach(t=>r.push({m,t,o:m.ord?.[t]??i,key:m.id+'@'+t}))});return r.sort((a,b)=>a.t.localeCompare(b.t)||a.o-b.o)}
const mine=m=>m.pid?m.pid===act:act===people[0].id;
const dosesOf=d=>dosesOn(d).filter(x=>mine(x.m));
const PC=['#1f3c88','#b3361b','#0b6b4f','#7a2f8f','#8a5a00','#0a6277'];
const pcol=id=>PC[Math.max(0,people.findIndex(p=>p.id===id))%PC.length];
const ava=p=>`<i class="av" style="background:${pcol(p.id)}" data-ai>${esc((p.ism||'?').trim().slice(0,1).toUpperCase())}</i>`;
const nmOf=p=>p.ism?`<span data-ai>${esc(p.ism)}</span>`:'<span>Ism yozilmagan</span>';
function dueCount(id){const t0=today(),tk=taken[t0]||{},now=mins(nowHM());return dosesOn(t0).filter(x=>(x.m.pid||people[0].id)===id&&!tk[x.key]&&mins(x.t)<=now+30).length}
function setAct(id){if(!people.find(p=>p.id===id))return;act=id;store.set('people-act',id);lastKey=null;later.clear();ordMode=false;fillP();drawSched();$('kids').querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'})}
function drawKids(){$('kids').innerHTML=people.map(p=>{const n=dueCount(p.id),on=p.id===act;return `<button type="button" data-j="kid" data-k="${esc(p.id)}" aria-pressed="${on}" ${on?`style="background:${pcol(p.id)};border-color:${pcol(p.id)}"`:''}>${ava(p)}${nmOf(p)}${n&&!on?`<b class="bd">${n}</b>`:''}</button>`}).join('')+'<button type="button" class="add" data-j="kidadd">+ Ism</button>'}
function others(){return people.filter(p=>p.id!==act&&dueCount(p.id)).map(p=>`<button type="button" class="oth" data-j="kid" data-k="${esc(p.id)}">${ava(p)}<span><b data-ai>${esc(p.ism||'?')}</b><span>Dorisining vaqti keldi</span></span></button>`).join('')}
const PFK=['jins','age','wt','preg','allergy','chronic','other'];
function kidSheet(id,fresh){const solo=people.length===1&&!people[0].ism&&!fresh;if(solo)id=people[0].id;const p=people.find(x=>x.id===id),has=solo&&(meds.length||PFK.some(k=>people[0][k]));modal(`<h2 tabindex="-1">${p&&!solo?'Ismni o\'zgartirish':'Kimga dori beriladi?'}</h2>${has?`<p>${meds.length?'Hozir kiritilgan dorilar kimniki bo\'lsa, shu odamning ismini yozing.':'Bu profilda ma\'lumot bor:'}</p>${PFK.some(k=>people[0][k])?`<p><b>${esc($('profSum').textContent)}</b></p>`:''}`:''}<input id="kName" aria-label="Ism" placeholder="Masalan: Amina" maxlength="40" autocomplete="off"><p class="small">Har bir bolaning dorilari, vaqti va miqdori alohida turadi.</p><p class="lt" role="alert" id="wErr"></p><button type="button" class="give" data-j="kidsave" data-k="${esc(id||'')}">Saqlash</button>${has?'<button type="button" class="sec" data-j="kidnew">Boshqa odam qo\'shish</button>':''}${p&&people.length>1?`<button type="button" class="sec" data-j="kiddel" data-k="${esc(id)}">O'chirish</button>`:''}<button type="button" class="sec" data-j="close">Bekor qilish</button>`);
 const i=$('kName');i.value=p?.ism||'';i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();kidSave(id)}};i.focus()}
function kidSave(id){const n=$('kName').value.trim();if(!n){$('wErr').textContent='Ismni yozing.';return}
 if(people.some(p=>p.id!==id&&(p.ism||'').trim().toLowerCase()===n.toLowerCase())){$('wErr').textContent='Bu ism bor. Farqlash uchun boshqacha yozing.';return}
 let p=people.find(x=>x.id===id);
 if(!p){p={id:newId('p'),ism:'',jins:'',age:'',wt:'',preg:'',allergy:'',chronic:'',other:''};people.push(p)}
 p.ism=n;savePerson(p);closeMod();setAct(p.id);queuePush()}
function whoOpts(){const sel=$('mWho');const v=sel.value||act;sel.innerHTML=people.map(p=>`<option value="${esc(p.id)}" data-ai>${esc(p.ism||'Nomsiz')}</option>`).join('');sel.value=people.find(p=>p.id===v)?v:act}
/* bitta dorining ikki dozasi yaqin tushib qolishidan ogohlantirish */
function doubleWarn(x,ds,tk){
 const now=mins(nowHM()),same=ds.filter(y=>y.m.id===x.m.id&&y.key!==x.key);
 if(same.some(y=>!tk[y.key]&&y.t>x.t&&mins(y.t)<=now+30))return ['Bu dorining keyingi vaqti ham keldi. Ikkalasini birga bermang: bittasini bering, ikkinchisini "Bu safar bermayman" deb belgilang.'];
 const ts=[...x.m.vaqtlar].map(mins).sort((a,b)=>a-b);let gap=1440;for(let i=1;i<ts.length;i++)gap=Math.min(gap,ts[i]-ts[i-1]);
 const last=same.map(y=>tk[y.key]).filter(v=>/^\d\d:\d\d$/.test(v||'')).sort().pop();
 if(last&&gap<1440&&now-mins(last)<gap*.6)return [`Bu dori bugun ${last} da berilgan.`,'Oradan kam vaqt o\'tdi. Qachon berishni shifokordan aniqlang.'];
 return null}
const facts=x=>`<dl class="facts"><div><dt>Qancha</dt><dd>${tabPic(tabNum(x.m.doza))}${x.m.doza?esc(x.m.doza):'Ko\'rsatilmagan'}</dd></div><div><dt>Ovqat</dt><dd>${x.m.ovqat?esc(x.m.ovqat):'Ko\'rsatilmagan'}</dd></div></dl>${x.m.izoh?`<p class="izoh" data-ai>${esc(x.m.izoh)}</p>`:''}`;
function mark(d,key,v){setTaken(d,key,v);later.delete(key)}
function drawNow(){
 const P=cur(),me=P.ism?`<p class="nm" style="color:${pcol(P.id)}">${ava(P)}<b data-ai>${esc(P.ism)}</b></p>`:'';
 const box=$('nowBox'),t0=today(),ds=dosesOf(t0);document.querySelector('.addb').classList.toggle('hide',!ds.length);const tk=taken[t0]||{},now=mins(nowHM());
 if(!ds.length){box.innerHTML=`<div class="now" style="background:var(--s1)">${me}<h2>Bugunga dori yo'q</h2><p>Dorini bir marta kiritasiz, keyin vaqti kelganda shu yerda chiqadi.</p><div class="push"><button type="button" class="give" data-j="add">Dori qo'shish</button></div></div>`+others();return}
 const strip=i=>{const a=ds.filter(x=>slotOf(x.t)===i),g=a.filter(x=>given(tk[x.key])).length,pc=Math.round(g/a.length*100);
  return `<div class="pg"><div><span>${a.length} tadan ${g} tasi ichirildi</span><b>${pc}%</b></div><i role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pc}"><u style="width:${pc}%"></u></i></div>`};
 const open=ds.filter(x=>!tk[x.key]),due=open.filter(x=>mins(x.t)<=now+30);
 let q=due.filter(x=>!later.has(x.key));if(!q.length&&due.length){later.clear();q=due}
 const x=q[0],lk=lastKey&&tk[lastKey]?ds.find(y=>y.key===lastKey):null;
 const undo=lk?`<div class="undo"><span><b data-ai>${esc(lk.m.nomi)}</b> <span>${given(tk[lk.key])?'ichirildi':'berilmadi'}</span></span><button type="button" class="sec" data-j="undo" data-k="${esc(lk.key)}">Bekor qilish</button></div>`:'';
 if(x){const i=slotOf(x.t),late=now-mins(x.t)>60,w=doubleWarn(x,ds,tk);
  box.innerHTML=strip(i)+`<div class="now" style="background:var(--s${i})">${me}<p class="tm">${sic(i)}<b>${SLOTN[i]}</b><time>${esc(x.t)}</time></p>
  <h2 data-ai>${esc(x.m.nomi)}</h2>${facts(x)}
  ${w?`<div class="stop" role="alert">${w.map(s=>`<p>${s}</p>`).join('')}</div>`:late?`<p class="stop">Vaqti o'tib ketgan. O'rnini to'ldirish uchun ikki barobar bermang.</p>`:''}
  <div class="push"><button type="button" class="give" data-j="give" data-k="${esc(x.key)}">Ichirdim</button>
  <div class="sub">${q.length>1||due.length>1?`<button type="button" class="sec" data-j="later" data-k="${esc(x.key)}">Keyinroq</button>`:''}${late||w?`<button type="button" class="sec" data-j="skip" data-k="${esc(x.key)}">Bu safar bermayman</button>`:''}</div></div></div>`+undo+others();return}
 const past=ds.filter(y=>tk[y.key]).pop(),pb=past?strip(slotOf(past.t)):'';
 const nx=open[0];
 if(nx){const i=slotOf(nx.t),g=open.filter(y=>y.t===nx.t);box.innerHTML=pb+`<div class="now" style="background:var(--s${i})">${me}<h2>Hozircha dori yo'q</h2><p class="tm">${sic(i)}<span>Keyingisi soat ${esc(nx.t)} da</span></p><ul class="soon">${g.map(y=>`<li><b data-ai>${esc(y.m.nomi)}</b><br><span>${esc(y.m.doza||'')}</span></li>`).join('')}</ul></div>`+undo+others()}
 else box.innerHTML=pb+`<div class="now" style="background:var(--s1)">${me}<h2>Bugungi dorilar tugadi</h2><p>Ertaga vaqti kelganda yana shu yerda chiqadi.</p></div>`+undo+others()}
function drawList(){
 $('lstWho').innerHTML=cur().ism?ava(cur())+`<span data-ai>${esc(cur().ism)}</span>`:'';
 const d=viewDay,isT=d===today(),tk=taken[d]||{},ds=dosesOf(d),now=mins(nowHM()),n=ds.filter(x=>given(tk[x.key])).length;
 $('dTitle').textContent=(isT?'Bugun, ':'')+fmtD(d);$('dToday').classList.toggle('hide',isT);
 $('doses').innerHTML=!ds.length?'<p>Bu kunga rejalashtirilgan doza yo\'q.</p>':`<p class="sum">Jami ${ds.length} ta, ${n} tasi ichirildi</p>`+SLOT.map((nm,i)=>{const a=ds.filter(x=>slotOf(x.t)===i);if(!a.length)return '';
  return `<div class="grp"><h3>${sic(i)}<span>${nm}</span></h3><ol>${a.map((x,k)=>{const v=tk[x.key],g=given(v),late=!v&&(d<today()||isT&&now-mins(x.t)>60);
   const body=`<span class="tick ${g?'on':v?'no':''}" aria-hidden="true">${g?'✓':v?'–':k+1}</span><span class="li"><b data-ai>${esc(x.m.nomi)}</b><span>${esc([x.m.doza,x.m.ovqat].filter(Boolean).join(' · '))}</span></span><span class="rt"><b>${esc(x.t)}</b><span class="${late?'lt':''}">${g?(/^\d/.test(v)?'ichirildi '+esc(v):'ichirildi'):v?'berilmadi':late?'berilmagan':'kutilmoqda'}</span></span>`;
   return `<li>${ordMode?`<div class="it">${body}</div><span class="ud"><button type="button" class="sec" data-j="up" data-k="${esc(x.key)}" aria-label="Yuqoriga" ${a[k-1]?.t===x.t?'':'disabled'}>↑</button><button type="button" class="sec" data-j="down" data-k="${esc(x.key)}" aria-label="Pastga" ${a[k+1]?.t===x.t?'':'disabled'}>↓</button></span>`:`<button type="button" class="it" data-j="item" data-k="${esc(x.key)}">${body}</button>`}</li>`}).join('')}</ol></div>`}).join('')+(ds.some((x,i)=>ds[i+1]?.t===x.t)?`<button type="button" class="sec" data-j="ord">${ordMode?'Tayyor':'Ketma-ketlikni o\'zgartirish'}</button>`:'');
 const prn=meds.filter(m=>m.prn&&mine(m)&&activeOn(m,d));
 $('prnBox').innerHTML=prn.length?`<div class="grp"><h3><span>Kerak bo'lganda beriladigan</span></h3>`+prn.map(m=>{const arr=Array.isArray(tk[m.id+'@prn'])?tk[m.id+'@prn']:[];const over=m.max&&arr.length>=m.max;
  return `<div class="prn"><span class="li"><b data-ai>${esc(m.nomi)}</b><span>${esc(m.doza||'')}</span><span>${arr.length?'Ichilgan: '+esc(arr.join(', ')):'Bugun berilmagan'}</span>${m.max?`<span>Sutkada ko'pi bilan ${esc(m.max)} marta</span>`:''}${over?`<span class="lt">Sutkalik me'yorga yetdi, boshqa bermang. Kerak bo'lsa shifokorga murojaat qiling.</span>`:''}</span><span class="ud">${arr.length?`<button type="button" class="sec" data-j="prn-" data-k="${esc(m.id)}" aria-label="Oxirgisini bekor qilish">−</button>`:''}<button type="button" class="ok" data-j="prn+" data-k="${esc(m.id)}" ${over?'disabled':''}>Ichirdim</button></span></div>`}).join('')+'</div>':''}
function drawCourses(){
 const cs=$('courses');
 const ms=meds.filter(mine);if(!ms.length){cs.innerHTML='Hali dori qo\'shilmagan. Retsept tahlilidan keyin "Jadvalga qo\'shish" tugmasini bosing yoki "Dori qo\'shish" orqali qo\'lda kiriting.';return}
 const tdy=today();
 cs.innerHTML=ms.sort((a,b)=>a.start.localeCompare(b.start)).map(m=>{
  const dayN=diffD(m.start,tdy)+1,ended=m.kunlar!=null&&dayN>m.kunlar,notYet=dayN<1;
  let plan=0,done=0;
  if(!m.prn){const last=m.kunlar!=null?Math.min(dayN,m.kunlar):dayN;for(let i=0;i<last;i++){const dd=addD(m.start,i);(m.vaqtlar||[]).forEach(t=>{plan++;if(given((taken[dd]||{})[m.id+'@'+t]))done++})}}
  const pct=plan?Math.round(done/plan*100):0;
  return `<div class="course"><b data-ai>${esc(m.nomi)}</b> <span class="small">${esc(m.doza||'')}</span><br>
  <span class="small">${m.prn?'Kerak bo\'lganda':esc((m.vaqtlar||[]).join(', '))} · ${fmtD(m.start)} dan · ${notYet?'hali boshlanmagan':ended?'kurs tugagan':m.kunlar!=null?dayN+'-kun / '+m.kunlar:dayN+'-kun, doimiy'}</span>
  ${!m.prn&&plan?`<div class="bar"><span style="width:${pct}%;background:var(--c2)"></span></div><span class="small">${done} / ${plan} doza ichilgan (${pct}%)</span>`:''}
  <div class="acts"><button class="sec" data-e="${esc(m.id)}">O'zgartirish</button><button class="sec" data-x="${esc(m.id)}">O'chirish</button></div></div>`}).join('');
 cs.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>editMed(b.dataset.e));
 cs.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{if(b.dataset.sure){delMed(b.dataset.x)}else{b.dataset.sure=1;b.textContent='Rostdan o\'chirilsinmi?'}})}
function drawSched(){whoOpts();if($('v-jadval').classList.contains('hide'))return;drawKids();drawNow();drawList();drawCourses()}

/* oyna (modal) */
let modBack=null;
function modal(html){const was=!$('mod').classList.contains('hide');if(!was)modBack=document.activeElement;$('mod').classList.remove('hide');$('modIn').innerHTML=html;$('modIn').scrollTop=0;$('modIn').querySelector('h2')?.focus()}
function closeMod(){$('mod').classList.add('hide');$('modIn').innerHTML='';wz=null;if(modBack?.isConnected)modBack.focus()}
$('mod').addEventListener('click',e=>{if(e.target===$('mod')&&!wz)closeMod()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('mod').classList.contains('hide'))closeMod()});
function itemSheet(key){const d=viewDay,ds=dosesOn(d),x=ds.find(y=>y.key===key);if(!x)return;const tk=taken[d]||{},v=tk[key],isT=d===today(),early=d>today()||isT&&mins(x.t)>mins(nowHM())+30,w=isT&&!v?doubleWarn(x,ds,tk):null,k=esc(key);
 modal(`<h2 tabindex="-1" data-ai>${esc(x.m.nomi)}</h2><p><b>${esc(x.t)}</b> ${wt(x.m)}</p>${facts(x)}${v?`<button type="button" class="sec" data-j="clear" data-k="${k}">Belgini olib tashlash</button>`:`${early?`<p class="stop">Bu dorining vaqti hali kelmagan.</p>`:''}${w?`<div class="stop">${w.map(s=>`<p>${s}</p>`).join('')}</div>`:''}${d>today()?'':`<button type="button" class="${early?'sec':'give'}" data-j="set" data-k="${k}">${early?'Vaqtidan oldin ichirdim':'Ichirdim'}</button>`}${early?'':`<button type="button" class="sec" data-j="setno" data-k="${k}">Bu safar bermayman</button>`}`}<button type="button" class="sec" data-j="close">Yopish</button>`)}

/* dori qo'shish: 5 ta savol */
let wz=null;
const UN=['tabletka','kapsula','ml','tomchi'],WD=[3,5,7,10,14,30,0],WF=['Ovqatdan oldin','Ovqat paytida','Ovqatdan keyin','Farqi yo\'q'];
const TQ=[.25,1/3,.5,1,1.5,2,3,4],TL=['4 dan 1 qismi','3 dan 1 qismi','Yarmi','1 ta butun','1 ta va yarmi','2 ta','3 ta','4 ta'];
const wqty=()=>wz.u==='tabletka'?tabTxt(wz.q):String(wz.q).replace('.',',')+' '+wz.u;
const chip=(k,v,t,on,ai)=>`<button type="button" data-j="w" data-k="${k}" data-v="${esc(v)}" aria-pressed="${on}"${ai?' data-ai':''}>${t}</button>`;
function drawWz(){const s=wz.step;let b='',q='';
 if(s===0){q='Dorining nomi nima?';b=`<input id="wName" aria-label="Dori nomi" placeholder="Masalan: Amoksiklav 875 mg" autocomplete="off"><p class="small">Qutidagi nomini va mg raqamini yozing.</p>${people.length>1?`<p><b>Kimga beriladi?</b></p><div class="chs">${people.map(p=>chip('pid',p.id,ava(p)+nmOf(p),wz.pid===p.id)).join('')}</div>`:''}`}
 if(s===1){q='Bir martada qancha beriladi?';b=`<div class="chs un">${UN.map(u=>chip('u',u,u,wz.u===u)).join('')}</div>`+(wz.u==='tabletka'?`<div class="chs tq">${TQ.map((q,i)=>chip('q',i,tabPic(q)+`<span>${TL[i]}</span>`,wz.q===q)).join('')}</div>${wz.q%1?'<p class="stop">Hamma tabletkani bo\'lib bo\'lmaydi. Bo\'lish mumkinligini shifokor yoki dorixonachidan so\'rang.</p>':''}`:`<div class="stp"><button type="button" class="sec" data-j="w-" aria-label="Kamaytirish">−</button><div aria-live="polite">${esc(wqty())}</div><button type="button" class="sec" data-j="w+" aria-label="Ko'paytirish">+</button></div>`)+'<p class="small">Retseptda yozilgan miqdorni tanlang.</p>'}
 if(s===2){q='Qachon beriladi?';b=SLOT.map((n,i)=>`<div class="wt"><button type="button" data-j="w" data-k="s" data-v="${i}" aria-pressed="${wz.s[i]}">${sic(i)}<span>${n}</span></button><input type="time" data-wt="${i}" value="${wz.t[i]}" aria-label="Soat" ${wz.s[i]?'':'disabled'}></div>`).join('')+'<p class="small">Bir nechtasini tanlash mumkin. Soatni o\'zgartirsa bo\'ladi.</p>'}
 if(s===3){q='Ovqatdan oldinmi yoki keyin?';b=`<div class="chs one">${WF.map(f=>chip('f',f,f,wz.f===f)).join('')}</div>`}
 if(s===4){q='Necha kun beriladi?';b=`<div class="chs">${WD.map(d=>chip('d',d,d?d+' kun':'Doimiy',wz.d===d)).join('')}</div>`}
 modal(`<p class="small">${s+1}-savol, jami 5 ta</p><h2 tabindex="-1">${q}</h2>${b}<p class="lt" role="alert" id="wErr"></p><button type="button" class="give" data-j="wnext">${s<4?'Davom etish':'Saqlash'}</button><button type="button" class="sec" data-j="${s?'wback':'close'}">${s?'Orqaga':'Bekor qilish'}</button>`);
 if(s===0){const i=$('wName');i.value=wz.n;i.oninput=()=>wz.n=i.value;i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();wzNext()}};i.focus()}
 $('modIn').querySelectorAll('[data-wt]').forEach(i=>i.onchange=()=>wz.t[+i.dataset.wt]=i.value)}
function wzNext(){const s=wz.step,er=s===0&&!wz.n.trim()?'Dori nomini yozing.':s===1&&!wz.q?'Miqdorini tanlang.':s===2&&!wz.s.some(Boolean)?'Kamida bitta vaqtni tanlang.':s===2&&wz.s.some((on,i)=>on&&!/^\d\d:\d\d$/.test(wz.t[i]))?'Soatni kiriting.':s===3&&!wz.f?'Bittasini tanlang.':s===4&&wz.d==null?'Necha kun ekanini tanlang.':'';
 if(er){$('wErr').textContent=er;return}
 if(s<4){wz.step++;drawWz();return}
 const m={id:newId('m'),pid:wz.pid,nomi:wz.n.trim(),doza:wqty(),vaqtlar:[...new Set(wz.t.filter((t,i)=>wz.s[i]))].sort(),ovqat:wz.f,start:today(),kunlar:wz.d||null,prn:false,max:null,izoh:''};
 /* bugun vaqti o'tib ketgan dozalar "kechikdi" bo'lib chiqmasin */
 const now=mins(nowHM()),past=m.vaqtlar.filter(t=>now-mins(t)>60);
 if(past.length===m.vaqtlar.length)m.start=addD(today(),1);else if(past.length){const t={...(taken[today()]||{})};past.forEach(x=>t[m.id+'@'+x]='-');taken={...taken,[today()]:t};store.set('sch-taken',taken)}
 modBack=null;closeMod();saveMed(m);if(m.pid!==act)setAct(m.pid);scrollTo({top:0});toast(tr(m.start>today()?'Qo\'shildi. Ertadan boshlanadi.':'Qo\'shildi.'))}
function move(key,dir){const ds=dosesOf(viewDay),x=ds.find(y=>y.key===key),g=ds.filter(y=>y.t===x.t),i=g.indexOf(x),j=i+dir;if(!g[j])return;[g[i],g[j]]=[g[j],g[i]];g.forEach((y,n)=>{const m=meds.find(z=>z.id===y.m.id);m.ord={...(m.ord||{}),[x.t]:n}});store.set('sch-meds',meds);drawSched();
 const s=`[data-k="${CSS.escape(key)}"]`;(document.querySelector(`[data-j=${dir<0?'up':'down'}]${s}:not(:disabled)`)||document.querySelector(`[data-j=${dir<0?'down':'up'}]${s}`))?.focus()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-j]');if(!b)return;const j=b.dataset.j,k=b.dataset.k,t0=today();
 if(j==='give'||j==='skip'){lastKey=k;mark(t0,k,j==='give'?nowHM():'-');$('nowBox').querySelector('.give')?.focus({preventScroll:true})}
 else if(j==='later'){later.add(k);drawNow()}
 else if(j==='undo'){lastKey=null;mark(t0,k,null)}
 else if(j==='kid'){if(k===act)kidSheet(k);else{setAct(k);scrollTo({top:0})}}
 else if(j==='kidadd')kidSheet('');
 else if(j==='kidnew')kidSheet('',true);
 else if(j==='kidsave')kidSave(k);
 else if(j==='kiddel'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Dorilari ham o\'chadi. Rostdanmi?';return}dropPerson(k);closeMod();fillP();drawSched()}
 else if(j==='item')itemSheet(k);
 else if(j==='set'||j==='setno'||j==='clear'){closeMod();mark(viewDay,k,j==='clear'?null:j==='setno'?'-':viewDay===t0?nowHM():'belgilandi')}
 else if(j==='ord'){ordMode=!ordMode;drawList()}
 else if(j==='up'||j==='down')move(k,j==='up'?-1:1);
 else if(j==='prn+'||j==='prn-'){const q=k+'@prn',cur0=(taken[viewDay]||{})[q],arr=Array.isArray(cur0)?[...cur0]:[];if(j==='prn-')arr.pop();else arr.push(viewDay===t0?nowHM():'?');setTaken(viewDay,q,arr.length?arr:null)}
 else if(j==='close')closeMod();
 else if(j==='add'){wz={step:0,n:'',pid:act,q:null,u:'tabletka',s:[false,false,false],t:[...SLOTD],f:'',d:null};drawWz()}
 else if(j==='wnext')wzNext();
 else if(j==='wback'){wz.step--;drawWz()}
 else if(j==='w+'||j==='w-'){const st=wz.u==='ml'?.5:1;wz.q=Math.max(st,wz.q+(j==='w+'?st:-st));drawWz();$('modIn').querySelector(`[data-j="${j}"]`).focus()}
 else if(j==='w'){const v=b.dataset.v;if(k==='s')wz.s[+v]=!wz.s[+v];else if(k==='d')wz.d=+v;else if(k==='q')wz.q=TQ[+v];else{if(k==='u'&&wz.u!==v)wz.q=v==='tabletka'?null:v==='ml'?5:1;wz[k]=v}drawWz();$('modIn').querySelector(`[data-j=w][data-k="${k}"][data-v="${CSS.escape(v)}"]`)?.focus()}});
$('dPrev').onclick=()=>{viewDay=addD(viewDay,-1);drawList()};
$('dNext').onclick=()=>{viewDay=addD(viewDay,1);drawList()};
$('dToday').onclick=()=>{viewDay=today();drawList()};
let dayNow=today();
setInterval(()=>{if(dayNow!==today()){if(viewDay===dayNow)viewDay=today();dayNow=today();lastKey=null;later.clear()}
 if(!$('v-jadval').classList.contains('hide')&&$('mod').classList.contains('hide')&&!document.activeElement?.closest?.('#medForm,#courses,#doses'))drawSched()},30000);
addEventListener('visibilitychange',()=>{if(!document.hidden&&$('mod').classList.contains('hide')){if(dayNow!==today()){if(viewDay===dayNow)viewDay=today();dayNow=today();lastKey=null}drawSched()}});

/* form */
let editId=null;
$('mStart').value=today();
const prnT=()=>{$('prnMax').classList.toggle('hide',!$('mPrn').checked);$('mTimes').disabled=$('mPrn').checked};
$('mPrn').onchange=prnT;prnT();
function editMed(id){const m=meds.find(x=>x.id===id);if(!m)return;editId=id;whoOpts();$('mWho').value=people.find(p=>p.id===m.pid)?m.pid:act;
 $('mName').value=m.nomi||'';$('mDose').value=m.doza||'';$('mTimes').value=(m.vaqtlar||[]).join(', ');$('mFood').value=m.ovqat||'';
 $('mStart').value=m.start;$('mDays').value=m.kunlar??'';$('mPrn').checked=!!m.prn;$('mMax').value=m.max??'';$('mNote').value=m.izoh||'';prnT();
 $('crsBox').open=true;$('formBox').open=true;$('formTitle').textContent='Dorini o\'zgartirish';$('mCancel').classList.remove('hide');$('mName').focus()}
function resetForm(){editId=null;$('medForm').reset();$('mWho').value=act;$('mStart').value=today();prnT();$('formTitle').textContent='Batafsil kiritish';$('mCancel').classList.add('hide')}
$('mCancel').onclick=resetForm;
$('medForm').onsubmit=async e=>{e.preventDefault();
 const prn=$('mPrn').checked;
 const times=$('mTimes').value.split(/[,;\s]+/).map(s=>s.trim().replace('.',':')).filter(Boolean);
 const bad=times.filter(t=>!/^([01]?\d|2[0-3]):[0-5]\d$/.test(t));
 if(!prn&&(!times.length||bad.length)){$('mMsg').textContent='Vaqtlarni 08:00, 20:00 ko\'rinishida yozing.';return}
 const old=editId?meds.find(x=>x.id===editId):null;
 await saveMed({id:editId||'m'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),pid:$('mWho').value||act,nomi:$('mName').value.trim(),doza:dozaFix($('mDose').value),
  vaqtlar:prn?[]:[...new Set(times.map(t=>t.padStart(5,'0')))].sort(),ovqat:$('mFood').value,start:$('mStart').value||today(),
  kunlar:Number($('mDays').value)>0?Math.round(Number($('mDays').value)):null,prn,max:prn&&Number($('mMax').value)>0?Number($('mMax').value):null,izoh:$('mNote').value.trim(),...(old?.ord?{ord:old.ord}:{})});
 $('mMsg').textContent=editId?'O\'zgartirildi.':'Qo\'shildi.';resetForm();
};

if(matchMedia('(min-width:861px)').matches)document.querySelectorAll('.big-open').forEach(d=>d.open=true);
route();
setLang(LANG);

/* ---------- web app extras ---------- */
let tT=0;function toast(m){const t=$('toast');t.textContent=m;t.classList.remove('hide');clearTimeout(tT);tT=setTimeout(()=>t.classList.add('hide'),3500)}
function download(name,text,type){if(CL){if(!DL){toast(tr('Yuklab olish bu yerda ishlamaydi.'));return}DL.save({filename:name,data:new Blob([text],{type})}).catch(()=>{});return}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
function shareText(k){
 if(k==='rx'&&rx){const pl=rx.xarid_rejasi?.length?rx.xarid_rejasi:(rx.dorilar||[]);
  return ['Darmon — retsept tahlili',cur().ism||'',rx.xotirjamlik||'','',...pl.map((x,i)=>`${i+1}. ${x.nomi} — ${({1:'albatta',2:'pul bo\'lsa',3:'shart emas bo\'lishi mumkin'})[x.ustuvorlik]||''}${x.sabab?': '+x.sabab:''}`),'',...(rx.shifokorga_savollar||[]).map(q=>'? '+q)].filter((x,i,a)=>x!==''||a[i-1]!=='').join('\n')}
 if(k==='lab'&&lab){return ['Darmon — analiz tahlili',cur().ism||'',lab.xotirjamlik||'',lab.umumiy_xulosa||'','',...(lab.korsatkichlar||[]).filter(x=>x.ahamiyat&&x.ahamiyat!=='muhim_emas').map(x=>`• ${x.nomi}: ${x.qiymat} ${x.birlik||''} (${x.meyor||''})`)].join('\n')}
 return ''}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;
 if(b.dataset.act==='print'){window.print();return}
 if(b.dataset.act==='share'){const text=shareText(b.dataset.k);if(!text)return;
  try{if(navigator.share){await navigator.share({title:'Darmon',text});return}}catch(x){if(x?.name==='AbortError')return}
  try{await navigator.clipboard.writeText(text);toast(tr('Nusxalandi'))}catch(x){toast(tr('Nusxalab bo\'lmadi'))}}});
/* calendar reminders (.ics) */
const icsEsc=s=>String(s||'').replace(/[\\,;]/g,m=>'\\'+m).replace(/\n/g,'\\n');
$('icsBtn').onclick=()=>{
 const t=today(),L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Darmon//UZ','CALSCALE:GREGORIAN'];let n=0;
 for(const m of meds){if(m.prn||!(m.vaqtlar||[]).length)continue;
  const from=m.start>t?m.start:t;let days=m.kunlar==null?30:m.kunlar-diffD(m.start,from);if(days<=0)continue;days=Math.min(days,60);
  for(const tm of m.vaqtlar){const [h,mi]=tm.split(':');const d=from.replace(/-/g,'');
   L.push('BEGIN:VEVENT','UID:'+m.id+'-'+tm.replace(':','')+'-'+d+'@darmon','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART:'+d+'T'+h.padStart(2,'0')+mi+'00','DURATION:PT10M','RRULE:FREQ=DAILY;COUNT='+days,
    'SUMMARY:'+icsEsc('💊 '+m.nomi+(m.doza?' — '+m.doza:'')+wtxt(m)),'DESCRIPTION:'+icsEsc([m.ovqat,m.izoh].filter(Boolean).join('. ')),
    'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsEsc(m.nomi),'TRIGGER:PT0M','END:VALARM','END:VEVENT');n++}}
 if(!n){toast(tr('Kalendarga qo\'shish uchun dori yo\'q.'));return}
 L.push('END:VCALENDAR');download('darmon-dorilar.ics',L.join('\r\n'),'text/calendar');toast(tr('Kalendar fayli tayyor — uni oching.'))};
/* backup */
const BK=['people','people-act','sch-meds','sch-taken','rx-hist','lab-hist','rx-last','rx-prices','rx-profile','ui-lang'];
$('bkOut').onclick=()=>{const o={app:'darmon',v:1,at:new Date().toISOString(),data:{}};BK.forEach(k=>{const v=store.get(k,null);if(v!=null)o.data[k]=v});download('darmon-zaxira-'+today()+'.json',JSON.stringify(o),'application/json')};
$('bkIn').onclick=()=>$('bkFile').click();
$('bkFile').onchange=async()=>{const f=$('bkFile').files[0];$('bkFile').value='';if(!f)return;
 try{const o=JSON.parse(await f.text());if(o?.app!=='darmon'||typeof o.data!=='object')throw 0;BK.forEach(k=>{if(k in o.data)store.set(k,o.data[k])});toast(tr('Zaxira tiklandi.'));setTimeout(()=>location.reload(),800)}
 catch(x){toast(tr('Fayl noto\'g\'ri.'))}};
/* install (PWA) */
let deferred=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('instBtn').classList.remove('hide')});
$('instBtn').onclick=async()=>{if(!deferred)return;deferred.prompt();await deferred.userChoice.catch(()=>{});deferred=null;$('instBtn').classList.add('hide')};
if(/iphone|ipad|ipod/i.test(navigator.userAgent)&&!navigator.standalone)$('iosHint').classList.remove('hide');
const swOk='serviceWorker' in navigator&&isSecureContext&&!CL&&/^https?:$/.test(location.protocol);
if(swOk){navigator.serviceWorker.register('/sw.js').catch(()=>{});navigator.serviceWorker.addEventListener('message',e=>{if(e.data==='jadval'){location.hash='jadval';scrollTo({top:0})}})}
/* eslatma signali (Web Push) — faqat o'z serverda */
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(/mac/i.test(navigator.platform||'')&&navigator.maxTouchPoints>1);
const pushOk=swOk&&'PushManager' in window&&'Notification' in window;
let pSub=null,pT=0;
const api=(p,b,o)=>fetch('/api/push/'+p,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b),...o}).then(r=>{if(!r.ok)throw new Error(r.status)});
function idbSet(v){return new Promise((r,j)=>{const q=indexedDB.open('darmon',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onerror=j;q.onsuccess=()=>{const t=q.result.transaction('kv','readwrite');t.objectStore('kv').put(v,'sched');t.oncomplete=()=>{q.result.close();r()};t.onerror=j}})}
function pushSnap(){const rows=[],done={},dt={},t0=today();
 for(const m of meds){if(m.prn)continue;const e=m.kunlar==null?null:addD(m.start,m.kunlar-1);if(e&&e<t0)continue;for(const t of m.vaqtlar||[])rows.push({t,s:m.start,e,k:m.id+'@'+t,x:[m.nomi,m.doza&&tr(m.doza),m.ovqat&&tr(m.ovqat)].filter(Boolean).join(', ')+wtxt(m)})}
 for(const d of [addD(t0,-1),t0]){const tk=taken[d]||{};done[d]=Object.keys(tk).filter(k=>tk[k]&&!Array.isArray(tk[k]));dt[d]=[...new Set(dosesOn(d).map(x=>x.t))].filter(t=>dosesOn(d).filter(x=>x.t===t).every(x=>tk[x.key]))}
 const seen=new Set(),times=rows.filter(r=>{const k=r.t+r.s+r.e;if(seen.has(k))return false;seen.add(k);return true}).map(({t,s,e})=>({t,s,e}));
 return {sw:{rows,done,T:{time:tr('Dori vaqti'),again:tr('Dori hali belgilanmagan'),open:tr('Ro\'yxatni ochish uchun bosing'),test:tr('Eslatma ishlayapti'),done:tr('Bu vaqtdagi dorilar belgilangan')}},times,done:dt}}
async function syncPush(){if(!pSub)return;const s=pushSnap();await idbSet(s.sw);await api('save',{sub:pSub.toJSON(),tz:Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Tashkent',times:s.times,done:s.done},{keepalive:true})}
const pFail=()=>{pErr('Eslatma jadvali serverga yetib bormadi. Internetni tekshiring.')};
function queuePush(){if(!pSub)return;clearTimeout(pT);pT=setTimeout(()=>{pT=0;syncPush().then(()=>pErr('')).catch(pFail)},250)}
addEventListener('pagehide',()=>{if(pT){clearTimeout(pT);pT=0;syncPush().catch(()=>{})}});addEventListener('online',queuePush);
function pErr(t){$('pushErr').textContent=t;$('pushErr').classList.toggle('hide',!t)}
function drawPush(){const need=!pushOk&&swOk&&ios;$('pushBox').classList.toggle('hide',!pushOk&&!need);$('pushPriv').classList.toggle('hide',!swOk);$('calBox').classList.toggle('hide',pushOk&&!!pSub);
 $('pushTxt').textContent=need?'iPhone\'da eslatma uchun avval Darmon\'ni bosh ekranga qo\'shing: Safari → Ulashish → «Bosh ekranga qo\'shish». Keyin uni bosh ekrandan oching va shu yerda yoqing.':pSub?'Eslatma yoqilgan. Belgilanmagan dorini 30 daqiqadan keyin yana bir marta eslatadi.':'Dori vaqti kelganda telefon signal beradi, ilova yopiq bo\'lsa ham.';
 $('pushOn').classList.toggle('hide',need||!!pSub);$('pushTest').classList.toggle('hide',!pSub);$('pushOff').classList.toggle('hide',!pSub)}
const k8=k=>Uint8Array.from(atob(k.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function getSub(ask){const reg=await navigator.serviceWorker.ready,key=(await (await fetch('/api/push/key')).json()).key;let s=await reg.pushManager.getSubscription();
 const same=s?.options?.applicationServerKey&&String(new Uint8Array(s.options.applicationServerKey))===String(k8(key));
 if(s&&!same){await s.unsubscribe();s=null;ask=true}
 if(!s&&ask)s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:k8(key)});return s}
$('pushOn').onclick=async()=>{const b=$('pushOn');b.disabled=true;pErr('');try{
  if(await Notification.requestPermission()!=='granted'){pErr('Ruxsat berilmadi. Telefon sozlamalarida Darmon uchun bildirishnomalarga ruxsat bering.');return}
  pSub=await getSub(true);await syncPush();store.set('push-on',1);toast(tr('Eslatma yoqildi.'))}catch(e){pSub=null;pErr('Eslatmani yoqib bo\'lmadi. Internetni tekshirib, qayta urining.')}finally{b.disabled=false;drawPush()}};
$('pushOff').onclick=async()=>{const s=pSub;if(!s)return;try{await api('remove',{endpoint:s.endpoint});await s.unsubscribe();pSub=null;store.set('push-on',0);pErr('')}catch(e){pErr('O\'chirib bo\'lmadi. Internetni tekshirib, qayta urining.')}drawPush()};
$('pushTest').onclick=()=>{pErr('');api('test',{endpoint:pSub.endpoint}).then(()=>toast(tr('Sinov signali yuborildi.'))).catch(()=>pErr('Sinov signali yuborilmadi. Eslatmani o\'chirib, qayta yoqing.'))};
drawPush();
if(pushOk&&store.get('push-on',0)){if(Notification.permission==='granted')getSub(true).then(s=>{pSub=s;drawPush();return syncPush()}).catch(pFail);else pErr('Ruxsat berilmadi. Telefon sozlamalarida Darmon uchun bildirishnomalarga ruxsat bering.')}
}
