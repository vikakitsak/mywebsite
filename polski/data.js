/* Курс: 30 днів.
   t / pl — тема українською і польською, gt / g — граматика
   p — фрази «польською = українською»
   d — діалог «A: репліка = переклад»; у репетиції ти говориш за B
   q — «речення з ___ = правильна, хибна, хибна = переклад»
   m — [співрозмовник, завдання, перша репліка] для розмови з Claude */
const DAYS = [
{t:'Привітання', pl:'Dzień dobry!', gt:'Pan, pani і «ти»', g:`<p>У польській немає ввічливого «Ви» до однієї людини. Кажуть <b>pan</b> (до чоловіка) або <b>pani</b> (до жінки), а дієслово стоїть як для «він / вона»: <b>Czy pani mówi po polsku?</b></p><p>Для друзів і ровесників — просте <b>ty</b>: <b>Jak się masz?</b> Саме «ty» зазвичай не вимовляють, його видно з закінчення.</p><p>Наголос майже завжди на передостанньому складі: do-BRY-wie-czór → <b>do-bry-WIE-czór</b>.</p>`,
p:`Dzień dobry! = Добрий день!
Cześć, co słychać? = Привіт, як справи?
Wszystko w porządku, dziękuję. = Усе гаразд, дякую.
A u pani? = А у вас? (до жінки)
Jak masz na imię? = Як тебе звати?
Miło mi cię poznać. = Приємно з тобою познайомитися.
Przepraszam, nie rozumiem. = Вибачте, я не розумію.
Proszę mówić wolniej. = Говоріть, будь ласка, повільніше.
Czy może pan powtórzyć? = Можете повторити? (до чоловіка)
Uczę się polskiego. = Я вчу польську.
Do zobaczenia jutro! = До зустрічі завтра!
Miłego dnia! = Гарного дня!`,
d:`A: Dzień dobry! Czy to miejsce jest wolne? = Добрий день! Це місце вільне?
B: Tak, proszę usiąść. = Так, сідайте, будь ласка.
A: Dziękuję. Mam na imię Ola. = Дякую. Мене звати Оля.
B: Miło mi. Jestem Marek. = Дуже приємно. Я Марек.
A: Przepraszam, uczę się polskiego. Proszę mówić wolniej. = Вибачте, я вчу польську. Говоріть повільніше, будь ласка.
B: Oczywiście! Mówi pani bardzo dobrze. = Звісно! Ви говорите дуже добре.`,
q:`Czy pani ___ po polsku? = mówi, mówisz, mówię = Ви говорите польською? (до жінки)
Jak ___ na imię? = masz, mam, ma pan się = Як тебе звати?
Przepraszam, nie ___. = rozumiem, rozumiesz, rozumieć = Вибачте, я не розумію.
Miłego ___! = dnia, dzień, dniu = Гарного дня!`,
m:['Марек, сусід у потязі','Познайомся: привітайся, назви своє ім’я, скажи, що вчиш польську, і спитай, як у нього справи.','Dzień dobry! Czy to miejsce jest wolne?']},

{t:'Про себе', pl:'Kim jestem?', gt:'Дієслово być і орудний відмінок', g:`<p><b>jestem, jesteś, jest, jesteśmy, jesteście, są</b>. На відміну від української, «є» пропускати не можна: «я з Києва» → <b>Jestem z Kijowa</b>.</p><p>Коли кажеш, ким ти є, іменник стоїть в орудному: <b>Jestem studentką</b>, <b>Jestem kierowcą</b>, <b>On jest lekarzem</b>. А прикметник — у називному: <b>Jestem zmęczona</b>.</p>`,
p:`Jestem z Ukrainy. = Я з України.
Jestem Ukrainką. = Я українка.
Skąd jesteś? = Звідки ти?
Mieszkam w Polsce od miesiąca. = Я живу в Польщі місяць.
Czym się zajmujesz? = Чим ти займаєшся?
Pracuję w biurze. = Я працюю в офісі.
Szukam pracy. = Я шукаю роботу.
Mam trzydzieści lat. = Мені тридцять років.
Znam ukraiński i trochę angielski. = Я знаю українську й трохи англійську.
Interesuję się muzyką. = Я цікавлюся музикою.
Lubię gotować i podróżować. = Я люблю готувати й подорожувати.
Jestem tu pierwszy raz. = Я тут уперше.`,
d:`A: Skąd jesteś? = Звідки ти?
B: Jestem z Ukrainy, ale teraz mieszkam w Krakowie. = Я з України, але зараз живу в Кракові.
A: O, super! Czym się zajmujesz? = О, супер! Чим займаєшся?
B: Szukam pracy. A ty? = Шукаю роботу. А ти?
A: Jestem nauczycielem. Uczę historii. = Я вчитель. Викладаю історію.
B: Ciekawe! Ja też interesuję się historią. = Цікаво! Я теж цікавлюся історією.`,
q:`On jest ___. = lekarzem, lekarz, lekarza = Він лікар.
Interesuję się ___. = muzyką, muzykę, muzyki = Я цікавлюся музикою.
My ___ z Ukrainy. = jesteśmy, jesteście, są = Ми з України.
Mam dwadzieścia pięć ___. = lat, lata, roki = Мені двадцять п’ять років.`,
m:['Кася, нова знайома на мовному клубі','Розкажи, звідки ти, де живеш, чим займаєшся і що любиш. Постав Касі щонайменше два запитання.','Cześć! Jestem Kasia. Chyba się jeszcze nie znamy?']},

{t:'У кав’ярні', pl:'Poproszę kawę', gt:'Знахідний відмінок: poproszę + що?', g:`<p>Після <b>poproszę, chcę, mam, lubię, widzę</b> іде знахідний.</p><p>Жіночий рід: <b>kawa → kawę</b>, прикметник на <b>-ą</b>: <b>dużą kawę</b>. Неживий чоловічий і середній не змінюються: <b>sok, ciastko</b>.</p><p>Замовляючи, кажи <b>poproszę</b>. «Chcę» звучить різко, а <b>chciałabym</b> — дуже ввічливо.</p>`,
p:`Poproszę dużą kawę z mlekiem. = Велику каву з молоком, будь ласка.
Dla mnie herbatę z cytryną. = Мені чай із лимоном.
Chciałabym coś słodkiego. = Я б хотіла щось солодке.
Co pani poleca? = Що ви порадите? (до жінки)
Na miejscu czy na wynos? = Тут чи з собою?
Na wynos, poproszę. = Із собою, будь ласка.
Czy jest mleko bez laktozy? = Чи є безлактозне молоко?
To wszystko, dziękuję. = Це все, дякую.
Ile płacę? = Скільки з мене?
Czy mogę zapłacić kartą? = Можна заплатити карткою?
Czy ten stolik jest wolny? = Цей столик вільний?
Reszty nie trzeba. = Решти не треба.`,
d:`A: Dzień dobry, co podać? = Добрий день, що бажаєте?
B: Poproszę małą kawę i sernik. = Маленьку каву й сирник, будь ласка.
A: Na miejscu czy na wynos? = Тут чи з собою?
B: Na miejscu. Ile płacę? = Тут. Скільки з мене?
A: Dwadzieścia osiem złotych. Kartą czy gotówką? = Двадцять вісім злотих. Карткою чи готівкою?
B: Kartą, proszę. = Карткою, будь ласка.`,
q:`Poproszę ___ z cytryną. = herbatę, herbata, herbaty = Чай із лимоном, будь ласка.
Poproszę ___ kawę. = dużą, duża, duże = Велику каву, будь ласка.
Czy mogę zapłacić ___? = kartą, kartę, karta = Можна заплатити карткою?
Kawa z ___. = mlekiem, mleka, mleko = Кава з молоком.`,
m:['бариста у варшавській кав’ярні','Замов напій і щось до нього, спитай пораду, уточни ціну й заплати карткою.','Dzień dobry! Co podać?']},

{t:'Родина й друзі', pl:'Moja rodzina', gt:'Mieć і живі іменники', g:`<p><b>mam, masz, ma, mamy, macie, mają</b>. «У мене є брат» → <b>Mam brata</b>. Конструкції «у мене є» в такому значенні немає.</p><p>Живий чоловічий рід у знахідному має <b>-a</b>: <b>brat → brata, syn → syna, pies → psa</b>.</p><p>Коли чогось нема, стоїть родовий: <b>Nie mam brata. Nie mam siostry.</b></p>`,
p:`Mam starszą siostrę i młodszego brata. = У мене є старша сестра й молодший брат.
Nie mam dzieci. = У мене немає дітей.
Moi rodzice mieszkają we Lwowie. = Мої батьки живуть у Львові.
Czy masz rodzeństwo? = Чи є в тебе брати або сестри?
To jest mój mąż. = Це мій чоловік.
To jest moja żona. = Це моя дружина.
Mój syn chodzi do przedszkola. = Мій син ходить у дитсадок.
Jesteśmy przyjaciółmi od lat. = Ми друзі вже багато років.
Tęsknię za rodziną. = Я сумую за родиною.
Dzwonię do mamy codziennie. = Я телефоную мамі щодня.
Jesteśmy bardzo podobni. = Ми дуже схожі.
Ile lat ma twoja córka? = Скільки років твоїй доньці?`,
d:`A: Masz rodzeństwo? = Маєш братів чи сестер?
B: Tak, mam brata. Mieszka w Gdańsku. = Так, маю брата. Він живе в Гданську.
A: Często się widujecie? = Часто бачитеся?
B: Niestety rzadko, ale dzwonimy do siebie co tydzień. = На жаль, рідко, але телефонуємо одне одному щотижня.
A: A rodzice? = А батьки?
B: Rodzice są w Ukrainie. Bardzo za nimi tęsknię. = Батьки в Україні. Я дуже за ними сумую.`,
q:`Mam ___. = brata, brat, bratem = У мене є брат.
Nie mam ___. = siostry, siostrę, siostra = У мене немає сестри.
Moi rodzice ___ we Lwowie. = mieszkają, mieszka, mieszkamy = Мої батьки живуть у Львові.
Dzwonię do ___. = mamy, mamie, mamę = Я телефоную мамі.`,
m:['пані Галина, привітна сусідка','Розкажи про свою родину: хто є, де живуть, як часто спілкуєтеся. Спитай про її родину.','Dzień dobry, sąsiadko! A gdzie mieszka pani rodzina?']},

{t:'Числа й час', pl:'Która godzina?', gt:'2, 3, 4 злоті — 5 злотих', g:`<p>Працює майже як в українській: <b>1 złoty, 2–4 złote, 5+ złotych</b>. Також <b>22 złote</b>, але <b>12 złotych</b>.</p><p>Години — порядкові числівники: <b>Jest piąta</b> (п’ята). «О котрій?» → <b>o piątej</b>. Пів на шосту: <b>wpół do szóstej</b>.</p><p>В оголошеннях і на вокзалах — 24 години: <b>siedemnasta trzydzieści</b>.</p>`,
p:`Która jest godzina? = Котра година?
Jest wpół do ósmej. = Пів на восьму.
O której się spotykamy? = О котрій зустрічаємося?
Spotkajmy się o szóstej. = Зустріньмося о шостій.
Za piętnaście minut. = За п’ятнадцять хвилин.
Ile to kosztuje? = Скільки це коштує?
To kosztuje dwadzieścia pięć złotych. = Це коштує двадцять п’ять злотих.
Czynne od poniedziałku do piątku. = Відчинено з понеділка до п’ятниці.
Dzisiaj jest środa. = Сьогодні середа.
Spóźnię się dziesięć minut. = Я запізнюся на десять хвилин.
Mam urodziny w maju. = У мене день народження в травні.
Nie mam teraz czasu. = У мене зараз немає часу.`,
d:`A: Masz czas w sobotę? = Маєш час у суботу?
B: Tak, po południu. O której? = Так, по обіді. О котрій?
A: Może o czwartej? = Може, о четвертій?
B: Wolę o piątej, bo pracuję do wpół do piątej. = Краще о п’ятій, бо я працюю до пів на п’яту.
A: Dobrze, o piątej przed kinem. = Добре, о п’ятій перед кінотеатром.
B: Świetnie, do zobaczenia! = Чудово, до зустрічі!`,
q:`To kosztuje pięć ___. = złotych, złote, złoty = Це коштує п’ять злотих.
To kosztuje trzy ___. = złote, złotych, złoty = Це коштує три злоті.
Spotkajmy się o ___. = siódmej, siódma, siedem = Зустріньмося о сьомій.
Nie mam ___. = czasu, czas, czasem = У мене немає часу.`,
m:['Томек, приятель','Домовся про зустріч: день, година, місце. Одну його пропозицію часу відхили та запропонуй інший.','Hej! Może spotkamy się w tym tygodniu?']},

{t:'У магазині', pl:'Zakupy', gt:'Родовий: скільки, без, немає', g:`<p>Після кількості й заперечення — родовий: <b>kilogram jabłek, trochę sera, nie ma mleka</b>.</p><p>Заперечення змінює знахідний на родовий: <b>Mam kartę → Nie mam karty</b>. Це головна помилка новачків, тож звикай одразу.</p><p>Чоловічий рід: предмети частіше на <b>-u</b> (cukru, soku), їжа на вагу часто на <b>-a</b> (chleba, sera).</p>`,
p:`Szukam chleba. = Я шукаю хліб.
Gdzie znajdę mleko? = Де я знайду молоко?
Poproszę kilogram jabłek. = Кілограм яблук, будь ласка.
Poproszę dwadzieścia deko szynki. = Двісті грамів шинки, будь ласка.
Nie ma już bułek. = Булочок уже немає.
Czy potrzebuje pani siatkę? = Вам потрібен пакет? (до жінки)
Nie, mam swoją torbę. = Ні, у мене своя сумка.
Nie mam karty stałego klienta. = У мене немає картки постійного клієнта.
Czy mogę to przymierzyć? = Можна це приміряти?
Czy jest większy rozmiar? = Чи є більший розмір?
To jest za drogie. = Це занадто дорого.
Tylko oglądam, dziękuję. = Я тільки дивлюся, дякую.`,
d:`A: W czym mogę pomóc? = Чим можу допомогти?
B: Szukam ciepłej kurtki. = Шукаю теплу куртку.
A: Jaki rozmiar? = Який розмір?
B: Średni. Czy mogę przymierzyć tę niebieską? = Середній. Можна приміряти ту синю?
A: Oczywiście, przymierzalnia jest po lewej. = Звісно, примірочна ліворуч.
B: Jest trochę za duża. Czy jest mniejsza? = Вона трохи завелика. Є менша?`,
q:`Nie ma ___. = mleka, mleko, mlekiem = Молока немає.
Poproszę kilogram ___. = jabłek, jabłka, jabłko = Кілограм яблук, будь ласка.
Nie mam ___. = karty, kartę, kartą = У мене немає картки.
Szukam ciepłej ___. = kurtki, kurtkę, kurtka = Шукаю теплу куртку.`,
m:['продавець у магазині одягу','Знайди потрібну річ, спитай розмір, приміряй, з’ясуй ціну й виріши, чи береш.','Dzień dobry, w czym mogę pomóc?']},

{t:'Як пройти?', pl:'W mieście', gt:'Iść чи jechać, gdzie чи dokąd', g:`<p><b>iść</b> — пішки: <b>idę, idziesz, idzie</b>. <b>jechać</b> — транспортом: <b>jadę, jedziesz, jedzie</b>. Регулярно: <b>chodzę, jeżdżę</b>.</p><p>Куди: <b>do sklepu, do banku</b> (родовий); <b>na pocztę, na dworzec</b> (знахідний).</p><p>Де: <b>w sklepie, w banku; na poczcie, na dworcu</b> (місцевий).</p>`,
p:`Przepraszam, jak dojść do dworca? = Перепрошую, як дійти до вокзалу?
Proszę iść prosto. = Ідіть прямо.
Proszę skręcić w lewo. = Поверніть ліворуч.
Na światłach w prawo. = На світлофорі праворуч.
Czy to daleko stąd? = Це далеко звідси?
To pięć minut pieszo. = Це п’ять хвилин пішки.
Gdzie jest najbliższa apteka? = Де найближча аптека?
Apteka jest obok banku. = Аптека поруч із банком.
Naprzeciwko kościoła. = Навпроти костелу.
Zgubiłam się. = Я заблукала.
Idę na pocztę. = Я йду на пошту.
Czy może mi pani pokazać na mapie? = Можете показати мені на мапі? (до жінки)`,
d:`A: Przepraszam, gdzie jest poczta? = Перепрошую, де пошта?
B: Proszę iść prosto, a potem skręcić w prawo. = Ідіть прямо, а потім поверніть праворуч.
A: Czy to daleko? = Це далеко?
B: Nie, jakieś dziesięć minut pieszo. = Ні, хвилин десять пішки.
A: Czyli prosto i w prawo? = Тобто прямо і праворуч?
B: Tak, poczta jest obok szkoły. = Так, пошта поруч зі школою.`,
q:`Idę do ___. = sklepu, sklep, sklepie = Я йду в магазин.
Jestem w ___. = banku, bank, bankiem = Я в банку.
Jutro ___ pociągiem do Gdańska. = jadę, idę, chodzę = Завтра я їду потягом до Гданська.
Proszę skręcić w ___. = lewo, lewy, lewa = Поверніть ліворуч.`,
m:['перехожий у центрі Вроцлава','Спитай дорогу до вокзалу, перепитай незрозуміле й повтори маршрут своїми словами.','Tak, słucham? Mogę w czymś pomóc?']},

{t:'Квитки й потяги', pl:'W podróży', gt:'Модальні: mogę, muszę, trzeba, można', g:`<p><b>mogę, możesz, może</b> — можу; <b>muszę, musisz, musi</b> — мушу; далі інфінітив: <b>Muszę kupić bilet</b>.</p><p><b>można</b> і <b>trzeba</b> не змінюються: <b>Czy tu można usiąść? Trzeba skasować bilet.</b></p><p>Увага: <b>nie wolno</b> — заборонено. А <b>wolno</b> ще означає «повільно».</p>`,
p:`Poproszę bilet do Warszawy. = Квиток до Варшави, будь ласка.
W jedną stronę czy powrotny? = В один бік чи туди й назад?
O której odjeżdża pociąg? = О котрій відходить потяг?
Z którego peronu? = З якої платформи?
Czy muszę się przesiadać? = Чи треба мені пересідати?
Pociąg jest opóźniony. = Потяг запізнюється.
Gdzie mogę kupić bilet? = Де я можу купити квиток?
Trzeba skasować bilet. = Треба закомпостувати квиток.
Na którym przystanku wysiąść? = На якій зупинці вийти?
Czy ten autobus jedzie do centrum? = Цей автобус їде до центру?
Czy ktoś tu siedzi? = Тут хтось сидить?
Spóźniłam się na pociąg. = Я запізнилася на потяг.`,
d:`A: Poproszę bilet do Poznania na jutro rano. = Квиток до Познані на завтра зранку, будь ласка.
B: Jest pociąg o siódmej dwadzieścia. = Є потяг о сьомій двадцять.
A: Czy jest bezpośredni? = Він прямий?
B: Tak, bez przesiadki. Drugą klasą? = Так, без пересадки. Другим класом?
A: Tak, miejsce przy oknie, jeśli można. = Так, місце біля вікна, якщо можна.
B: Proszę bardzo. Peron trzeci. = Прошу. Третя платформа.`,
q:`Muszę ___ bilet. = kupić, kupię, kupuję = Я мушу купити квиток.
Czy tu ___ usiąść? = można, mogę się, może być = Тут можна сісти?
Poproszę bilet do ___. = Warszawy, Warszawę, Warszawie = Квиток до Варшави, будь ласка.
Pociąg ___ o ósmej. = odjeżdża, odjeżdżam, odjeżdżać = Потяг відходить о восьмій.`,
m:['касирка на вокзалі','Купи квиток на завтра: місто, час, туди й назад, місце біля вікна, номер платформи.','Dzień dobry, słucham.']},

{t:'Мій день', pl:'Mój dzień', gt:'Теперішній час: три моделі', g:`<p><b>-am, -asz</b>: czytam, czytasz, czyta, czytamy, czytacie, czytają.</p><p><b>-ę, -isz / -ysz</b>: robię, robisz, robi, robimy, robicie, robią.</p><p><b>-ę, -esz</b>: piszę, piszesz, pisze, piszemy, piszecie, piszą. Сюди ж <b>-ować</b>: pracować → <b>pracuję</b>.</p><p><b>się</b> пишеться окремо й не любить стояти першим чи останнім: <b>Rano się myję</b>.</p>`,
p:`Wstaję o siódmej. = Я встаю о сьомій.
Biorę prysznic i jem śniadanie. = Я приймаю душ і снідаю.
Wychodzę z domu o ósmej. = Я виходжу з дому о восьмій.
Pracuję od dziewiątej do siedemnastej. = Я працюю з дев’ятої до сімнадцятої.
Po pracy robię zakupy. = Після роботи я роблю покупки.
Wieczorem oglądam seriale. = Увечері я дивлюся серіали.
Zwykle kładę się spać o jedenastej. = Зазвичай я лягаю спати об одинадцятій.
Czasami ćwiczę na siłowni. = Іноді я займаюся в спортзалі.
Nigdy nie piję kawy wieczorem. = Я ніколи не п’ю каву ввечері.
Jestem dzisiaj bardzo zmęczona. = Я сьогодні дуже втомлена.
W weekend lubię się wyspać. = На вихідних я люблю виспатися.
Codziennie uczę się godzinę. = Щодня я вчуся годину.`,
d:`A: Jak wygląda twój typowy dzień? = Як виглядає твій типовий день?
B: Wstaję wcześnie, o szóstej. = Встаю рано, о шостій.
A: O szóstej? Ja nigdy nie wstaję przed ósmą! = О шостій? Я ніколи не встаю раніше восьмої!
B: Muszę, bo dojeżdżam do pracy godzinę. = Мушу, бо добираюся до роботи годину.
A: A co robisz wieczorem? = А що робиш увечері?
B: Gotuję, czytam i wcześnie kładę się spać. = Готую, читаю й рано лягаю спати.`,
q:`Ja ___ w biurze. = pracuję, pracuje, pracować = Я працюю в офісі.
Oni ___ serial. = oglądają, ogląda, oglądacie = Вони дивляться серіал.
Co ty ___ wieczorem? = robisz, robi, robię = Що ти робиш увечері?
Nigdy nie piję ___. = kawy, kawę, kawa = Я ніколи не п’ю каву.`,
m:['Аня, колега по роботі','Опиши свій звичайний день від ранку до вечора. Спитай Аню про її день.','Hej, wyglądasz na zmęczoną! O której wstajesz do pracy?']},

{t:'Що було вчора', pl:'Wczoraj', gt:'Минулий час', g:`<p>На відміну від української, особа видна в закінченні. Жінка: <b>byłam, byłaś, była</b>. Чоловік: <b>byłem, byłeś, był</b>.</p><p>Множина: <b>byliśmy, byliście, byli</b>, якщо є хоч один чоловік; <b>byłyśmy, byłyście, były</b>, якщо самі жінки.</p><p>Важливий виняток: iść → <b>szłam / szedłem</b>, pójść → <b>poszłam / poszedłem</b>.</p>`,
p:`Wczoraj byłam w kinie. = Учора я була у кіно.
Co robiłaś wczoraj? = Що ти робила учора?
Pracowałam do późna. = Я працювала допізна.
Nie miałam czasu. = У мене не було часу.
Poszłam spać o północy. = Я пішла спати опівночі.
Widziałam ciekawy film. = Я бачила цікавий фільм.
Było bardzo fajnie. = Було дуже класно.
Spotkałam się z przyjaciółmi. = Я зустрілася з друзями.
Zapomniałam o tym. = Я забула про це.
Kiedy przyjechałaś do Polski? = Коли ти приїхала до Польщі?
Dwa lata temu. = Два роки тому.
W zeszłym tygodniu padał deszcz. = Минулого тижня йшов дощ.`,
d:`A: Jak minął weekend? = Як минули вихідні?
B: Świetnie! W sobotę byłam w górach. = Чудово! У суботу я була у горах.
A: Sama czy z kimś? = Сама чи з кимось?
B: Z przyjaciółmi. Pogoda była piękna. = З друзями. Погода була чудова.
A: Zazdroszczę! Ja cały weekend sprzątałam. = Заздрю! Я всі вихідні прибирала.
B: Następnym razem jedź z nami! = Наступного разу їдь із нами!`,
q:`Kasia ___ wczoraj w kinie. = była, był, byłam = Кася була вчора в кіно.
Marek ___ do domu. = poszedł, poszła, poszedłem = Марек пішов додому.
Oni ___ w górach. = byli, były, był = Вони були в горах (компанія з чоловіками).
Dwa lata ___. = temu, tamto, tym = Два роки тому.`,
m:['Пьотр, колега в понеділок зранку','Розкажи, що ти робила вчора й на вихідних: мінімум п’ять речень у минулому часі.','Cześć! Jak minął weekend? Co ciekawego się działo?']},

{t:'Зроблено!', pl:'Zrobione!', gt:'Доконаний і недоконаний вид', g:`<p>Логіка така сама, як в українській: <b>robić — zrobić</b>, <b>pisać — napisać</b>, <b>kupować — kupić</b>, <b>czytać — przeczytać</b>.</p><p>Процес: <b>Czytałam książkę</b> (читала). Результат: <b>Przeczytałam książkę</b> (прочитала).</p><p>Нерівні пари: <b>mówić — powiedzieć, brać — wziąć, widzieć — zobaczyć, oglądać — obejrzeć</b>.</p>`,
p:`Już to zrobiłam. = Я вже це зробила.
Jeszcze nie skończyłam. = Я ще не закінчила.
Kupiłam nowy telefon. = Я купила новий телефон.
Napisałam do niej wiadomość. = Я написала їй повідомлення.
Co powiedział lekarz? = Що сказав лікар?
Wzięłam dzień wolny. = Я взяла вихідний.
Obejrzałam cały sezon. = Я подивилася весь сезон.
Znalazłam dobre mieszkanie. = Я знайшла хорошу квартиру.
Zgubiłam klucze. = Я загубила ключі.
Udało mi się! = Мені вдалося!
Nic się nie stało. = Нічого страшного.
Właśnie wróciłam do domu. = Я щойно повернулася додому.`,
d:`A: Zrobiłaś już zakupy? = Ти вже зробила покупки?
B: Tak, kupiłam wszystko oprócz chleba. = Так, купила усе, крім хліба.
A: Dlaczego? = Чому?
B: Nie było już świeżego. = Свіжого вже не було.
A: Nic się nie stało, ja kupię po drodze. = Нічого страшного, я куплю дорогою.
B: Dzięki! Właśnie zaczynam gotować. = Дякую! Я саме починаю готувати.`,
q:`Kasia już ___ tę książkę, może ci ją oddać. = przeczytała, czytała, czyta = Кася вже прочитала цю книжку, може тобі віддати.
Wczoraj cały dzień ___ deszcz. = padał, spadł, padnie = Учора весь день ішов дощ.
Co ___ lekarz? = powiedział, mówić, powiedzieć = Що сказав лікар?
Udało ___ się! = mi, mnie, ja = Мені вдалося!`,
m:['твій сусід по квартирі','Ви розподілили хатні справи. Скажи, що вже зроблено, а що ще ні й чому.','Hej, i jak tam? Wszystko z listy zrobione?']},

{t:'Плани', pl:'Co będziesz robić?', gt:'Майбутній час', g:`<p>Процес: <b>będę + інфінітив</b> або минула форма: <b>będę pracować</b> = <b>będę pracowała</b>. Обидва варіанти правильні.</p><p>Результат: доконане дієслово з теперішніми закінченнями: <b>zrobię, kupię, zadzwonię, pójdę, przyjadę</b>.</p><p>Помилка: <s>będę zrobić</s>. Або <b>będę robić</b>, або <b>zrobię</b>.</p>`,
p:`Jutro będę pracować z domu. = Завтра я працюватиму з дому.
Zadzwonię do ciebie wieczorem. = Я зателефоную тобі ввечері.
Co będziesz robić w weekend? = Що ти робитимеш на вихідних?
Pójdziemy na spacer? = Підемо на прогулянку?
Zaraz wracam. = Зараз повернуся.
Zamierzam znaleźć nową pracę. = Я збираюся знайти нову роботу.
W przyszłym roku pojadę nad morze. = Наступного року я поїду на море.
Zobaczymy. = Побачимо.
Dam ci znać jutro. = Я дам тобі знати завтра.
Nie wiem jeszcze, zastanowię się. = Ще не знаю, подумаю.
Mam już plany na sobotę. = У мене вже є плани на суботу.
Może innym razem. = Може, іншим разом.`,
d:`A: Co robisz w przyszły weekend? = Що робиш на наступних вихідних?
B: Jeszcze nie wiem. A co proponujesz? = Ще не знаю. А що пропонуєш?
A: Pojedziemy nad jezioro! Będzie ciepło. = Поїдемо на озеро! Буде тепло.
B: Chętnie! Kto jeszcze będzie? = Залюбки! Хто ще буде?
A: Magda i Tomek. Wrócimy w niedzielę. = Магда й Томек. Повернемося в неділю.
B: Super, sprawdzę kalendarz i dam ci znać. = Супер, перевірю календар і дам тобі знати.`,
q:`Jutro ___ pracować z domu. = będę, jestem, byłam = Завтра я працюватиму з дому.
___ do ciebie wieczorem. = Zadzwonię, Będę zadzwonić, Dzwoniłem = Зателефоную тобі ввечері.
Oni ___ w niedzielę. = wrócą, wróci, wrócimy = Вони повернуться в неділю.
W ___ roku pojadę nad morze. = przyszłym, przyszły, przyszłego = Наступного року поїду на море.`,
m:['Магда, подруга','Сплануйте разом вихідні: запропонуй ідею, обговори деталі, від однієї пропозиції ввічливо відмовся.','Hej! Wreszcie wolny weekend. Masz już jakieś plany?']},

{t:'Легка розмова', pl:'Pogaduszki', gt:'Безособові: jest zimno, pada', g:`<p>Погода й самопочуття: <b>jest zimno, jest mi gorąco, pada, wieje</b>. Минуле: <b>było zimno</b>, майбутнє: <b>będzie zimno</b>.</p><p>Прислівник, а не прикметник: <b>Jest ciepło</b> (тепло), але <b>ciepły dzień</b> (теплий день).</p><p>«Хвостик» <b>prawda?</b> або <b>nie?</b> наприкінці змушує співрозмовника відповісти: <b>Ładnie dzisiaj, prawda?</b></p>`,
p:`Ładna dziś pogoda, prawda? = Гарна сьогодні погода, правда?
Strasznie zimno dzisiaj. = Страшенно холодно сьогодні.
Podobno jutro ma padać. = Кажуть, завтра має бути дощ.
Co u ciebie nowego? = Що в тебе нового?
Stara bieda. = Усе по-старому.
Dawno się nie widzieliśmy! = Давно не бачилися!
Jak ci minął dzień? = Як минув твій день?
Mam dużo na głowie. = У мене багато клопотів.
Nie mogę się doczekać! = Не можу дочекатися!
Naprawdę? Nie wiedziałam. = Справді? Я не знала.
Muszę już lecieć. = Мушу вже бігти.
Pozdrów rodzinę! = Вітай родину!`,
d:`A: O, cześć! Dawno się nie widzieliśmy! = О, привіт! Давно не бачилися!
B: No właśnie! Co u ciebie? = Отож! Як ти?
A: Po staremu, dużo pracy. A u ciebie? = По-старому, багато роботи. А в тебе?
B: Zmieniłam mieszkanie w zeszłym miesiącu. = Я змінила квартиру минулого місяця.
A: Naprawdę? Musisz mi wszystko opowiedzieć! = Справді? Мусиш усе мені розповісти!
B: Chętnie, ale muszę już lecieć. Zdzwonimy się! = Залюбки, але вже мушу бігти. Зідзвонимося!`,
q:`Dzisiaj jest ___. = zimno, zimny, zimna = Сьогодні холодно.
Jest ___ gorąco. = mi, mnie, ja = Мені спекотно.
Wczoraj ___ ciepło. = było, był, była = Учора було тепло.
Nie mogę ___ doczekać! = się, siebie, sobie = Не можу дочекатися!`,
m:['сусід у ліфті, що застряг між поверхами','Підтримуй легку бесіду: погода, новини, плани. Кожну відповідь завершуй запитанням.','No ładnie, chyba stoimy. Dawno pani nie widziałem! Co słychać?']},

{t:'Слова-рятівники', pl:'No właśnie!', gt:'Частки, що роблять мову живою', g:`<p><b>no</b> — це НЕ «ні»! Це «ну так, ага»: <b>No tak. No jasne.</b></p><p><b>chyba</b> — «мабуть»: <b>Chyba tak.</b> <b>właśnie</b> — «саме так» або «щойно». <b>przecież</b> — «адже». <b>w sumie</b> — «загалом, зрештою».</p><p>Паузу заповнюй по-польськи: <b>no więc…, wiesz…, jak to powiedzieć…</b> Так ти лишаєшся в розмові.</p>`,
p:`Jak to się mówi po polsku? = Як це сказати польською?
Co to znaczy? = Що це означає?
Zapomniałam słowa. = Я забула слово.
Chodzi mi o to, że nie mam czasu. = Я маю на увазі, що не маю часу.
No właśnie! = Отож! Саме так!
Chyba masz rację. = Мабуть, ти маєш рацію.
W sumie dobry pomysł. = Загалом хороша ідея.
To zależy. = Це залежить. Як коли.
Nie jestem pewna. = Я не впевнена.
Szczerze mówiąc, nie wiem. = Чесно кажучи, не знаю.
Przy okazji, masz ochotę na kawę? = До речі, хочеш кави?
Czy dobrze zrozumiałam? = Я правильно зрозуміла?`,
d:`A: Idziemy dzisiaj na basen? = Ідемо сьогодні в басейн?
B: Wiesz… szczerze mówiąc, jestem trochę chora. = Знаєш… чесно кажучи, я трохи хвора.
A: Przecież wczoraj wszystko było dobrze! = Таж учора все було добре!
B: No tak, ale dzisiaj boli mnie gardło. = Ну так, але сьогодні болить горло.
A: To chyba lepiej zostań w domu. = Тоді, мабуть, краще лишайся вдома.
B: No właśnie. Może w piątek? = Отож. Може, у п’ятницю?`,
q:`Masz rację? — No ___! = jasne, nie, żaden = Ти маєш рацію? — Ну звісно!
Jak to ___ mówi po polsku? = się, siebie, sobie = Як це сказати польською?
___ mi o to, że nie mam czasu. = Chodzi, Idzie, Chodzę = Я маю на увазі, що не маю часу.
Szczerze ___, nie wiem. = mówiąc, mówić, mówi = Чесно кажучи, не знаю.`,
m:['балакучий таксист','Протримайся в розмові десять реплік. Якщо забула слово, опиши його іншими словами. Використай chyba, no właśnie та to zależy.','No i korek, jak zwykle! Długo pani mieszka w tym mieście?']},

{t:'У ресторані', pl:'Smacznego!', gt:'Орудний і «на що маєш охоту»', g:`<p>З чим: <b>z + орудний</b>: <b>z serem, z mięsem, z grzybami, z kapustą</b>. Без чого: <b>bez + родовий</b>: <b>bez cebuli, bez cukru</b>.</p><p><b>Mam ochotę na + знахідний</b>: <b>Mam ochotę na pizzę</b>.</p><p><b>smakuje mi</b> — про смак страви, <b>podoba mi się</b> — про вигляд, <b>lubię</b> — взагалі.</p>`,
p:`Stolik dla dwóch osób, poproszę. = Столик на двох, будь ласка.
Czy możemy prosić o menu? = Можна нам меню?
Mam ochotę na pierogi. = Я хочу вареників.
Bez cebuli, jeśli można. = Без цибулі, якщо можна.
Jestem uczulona na orzechy. = У мене алергія на горіхи.
Nie jem mięsa. = Я не їм м’яса.
Co to jest żurek? = Що таке журек?
Bardzo mi smakowało. = Мені дуже смакувало.
Poproszę rachunek. = Рахунок, будь ласка.
Płacimy osobno. = Ми платимо окремо.
Przepraszam, to nie moje zamówienie. = Перепрошую, це не моє замовлення.
Smacznego! = Смачного!`,
d:`A: Czy mogę już przyjąć zamówienie? = Можна вже прийняти замовлення?
B: Tak, poproszę żurek i pierogi z mięsem. = Так, журек і вареники з м’ясом, будь ласка.
A: Coś do picia? = Щось пити?
B: Wodę niegazowaną. Czy żurek jest ostry? = Воду без газу. Журек гострий?
A: Nie, raczej kwaśny. Polecam! = Ні, радше кислий. Раджу!
B: Świetnie, to wszystko. = Чудово, це все.`,
q:`Pierogi z ___. = mięsem, mięsa, mięso = Вареники з м’ясом.
Kawa bez ___. = cukru, cukier, cukrem = Кава без цукру.
Mam ochotę ___ pizzę. = na, do, za = Я хочу піци.
Nie jem ___. = mięsa, mięso, mięsem = Я не їм м’яса.`,
m:['офіціант у ресторані','Замов обід із трьох страв, скажи про алергію, розберися з помилкою в замовленні й попроси рахунок.','Dobry wieczór! Czy mają państwo rezerwację?']},

{t:'Квартира', pl:'Szukam mieszkania', gt:'Місцевий відмінок: де?', g:`<p>Після <b>w, na, o, przy, po</b> (де? про що?): <b>w kuchni, na stole, w pokoju, przy oknie</b>.</p><p>Прикметник: чоловічий і середній <b>-ym / -im</b>, жіночий <b>-ej</b>: <b>w dużym pokoju, w małej kuchni</b>.</p><p>Словничок: <b>wynajem</b> — оренда, <b>kaucja</b> — застава, <b>czynsz</b> — оренда чи комунальні внески, <b>media</b> — комунальні послуги.</p>`,
p:`Dzwonię w sprawie mieszkania. = Телефоную щодо квартири.
Czy ogłoszenie jest aktualne? = Оголошення актуальне?
Ile wynosi czynsz? = Скільки становить орендна плата?
Czy media są wliczone w cenę? = Комунальні входять у ціну?
Jaka jest kaucja? = Яка застава?
Kiedy można obejrzeć mieszkanie? = Коли можна оглянути квартиру?
Na którym piętrze? = На якому поверсі?
Czy można mieć zwierzęta? = Можна тримати тварин?
Chciałabym podpisać umowę na rok. = Я б хотіла підписати договір на рік.
Nie działa ogrzewanie. = Не працює опалення.
Pralka jest zepsuta. = Пральна машина зламана.
Okolica jest cicha i spokojna. = Район тихий і спокійний.`,
d:`A: Dzień dobry, dzwonię w sprawie mieszkania. = Добрий день, телефоную щодо квартири.
B: Tak, jest jeszcze wolne. Dwa pokoje, trzecie piętro. = Так, іще вільна. Дві кімнати, третій поверх.
A: Ile wynosi czynsz razem z mediami? = Скільки виходить оренда разом із комунальними?
B: Trzy tysiące złotych plus kaucja. = Три тисячі злотих плюс застава.
A: Kiedy mogę je obejrzeć? = Коли можу її оглянути?
B: Może jutro po siedemnastej? = Може, завтра після сімнадцятої?`,
q:`Mieszkam w ___ mieszkaniu. = małym, małej, małe = Я живу в маленькій квартирі.
Telefon jest na ___. = stole, stół, stołu = Телефон на столі.
Na którym ___? = piętrze, piętro, piętra = На якому поверсі?
Dzwonię w sprawie ___. = mieszkania, mieszkanie, mieszkaniu = Телефоную щодо квартири.`,
m:['власник квартири, трохи недовірливий','Подзвони щодо квартири: ціна, комунальні, застава, поверх, тварини. Спробуй поторгуватися й домовся про огляд.','Halo, słucham?']},

{t:'У лікаря', pl:'Boli mnie głowa', gt:'Boli mnie: кого болить', g:`<p>Болить <b>mnie, cię, go, ją</b> (знахідний): <b>Boli mnie głowa. Bolą mnie plecy.</b></p><p>Проси лікарство <b>na + знахідний</b>: <b>coś na kaszel, coś na gardło</b>.</p><p>Екстрений номер — <b>112</b>. Нічна й святкова допомога: <b>nocna i świąteczna opieka zdrowotna</b>.</p>`,
p:`Chciałabym umówić się do lekarza. = Я б хотіла записатися до лікаря.
Boli mnie głowa. = У мене болить голова.
Mam gorączkę i kaszel. = У мене температура й кашель.
Od kiedy pana boli? = Відколи вас болить? (до чоловіка)
Od trzech dni. = Уже три дні.
Źle się czuję. = Я погано почуваюся.
Czy jest pani na coś uczulona? = У вас є на щось алергія? (до жінки)
Biorę leki na ciśnienie. = Я приймаю ліки від тиску.
Poproszę coś na gardło. = Щось від горла, будь ласка.
Trzy razy dziennie po jedzeniu. = Тричі на день після їжі.
Potrzebuję zwolnienia lekarskiego. = Мені потрібен лікарняний.
Proszę wezwać karetkę! = Викличте швидку!`,
d:`A: Co pani dolega? = Що вас турбує?
B: Od wczoraj boli mnie gardło i mam gorączkę. = Від учора болить горло й температура.
A: Jaka jest temperatura? = Яка температура?
B: Trzydzieści osiem i pół. = Тридцять вісім і п’ять.
A: Proszę dużo pić i odpoczywać. Tu jest recepta. = Пийте багато рідини й відпочивайте. Ось рецепт.
B: Dziękuję. Potrzebuję też zwolnienia. = Дякую. Мені потрібен ще й лікарняний.`,
q:`Boli ___ głowa. = mnie, mi, ja = У мене болить голова.
___ mnie plecy. = Bolą, Boli, Bolę = У мене болить спина.
Poproszę coś ___ kaszel. = na, od, przez = Щось від кашлю, будь ласка.
Od trzech ___. = dni, dnia, dzień = Уже три дні.`,
m:['лікар у поліклініці','Опиши симптоми, скажи, відколи це триває, відповідай на запитання й попроси лікарняний.','Dzień dobry, proszę usiąść. Co się dzieje?']},

{t:'Телефоном', pl:'Halo, słucham?', gt:'Просити ввічливо', g:`<p>Сходинки ввічливості: <b>Proszę o… → Czy może pani…? → Czy mogłaby pani…? / Czy mógłby pan…?</b></p><p><b>umówić się</b> — домовитися чи записатися: <b>umówić się na wizytę, na wtorek, z lekarzem</b>.</p><p>По телефону найважче, бо не видно губ. Головна зброя: <b>Czy mogę powtórzyć?</b> і повторити все почуте.</p>`,
p:`Dzień dobry, z tej strony Ola. = Добрий день, це Оля.
Czy mogę rozmawiać z panem Nowakiem? = Чи можу я поговорити з паном Новаком?
Dzwonię, żeby umówić się na wizytę. = Телефоную, щоб записатися на прийом.
Czy mogłaby pani powtórzyć numer? = Чи не могли б ви повторити номер? (до жінки)
Słabo pana słyszę. = Я вас погано чую. (до чоловіка)
Coś przerywa. = Зв’язок переривається.
Proszę chwileczkę poczekać. = Зачекайте хвилинку, будь ласка.
Oddzwonię za godzinę. = Я передзвоню за годину.
Czy mogę zostawić wiadomość? = Можу залишити повідомлення?
Muszę przełożyć spotkanie. = Мушу перенести зустріч.
Czy wtorek pani pasuje? = Вівторок вам підходить? (до жінки)
Proszę wysłać mi SMS-a. = Надішліть мені смс, будь ласка.`,
d:`A: Salon fryzjerski, słucham? = Перукарня, слухаю?
B: Dzień dobry, chciałabym się umówić na strzyżenie. = Добрий день, я б хотіла записатися на стрижку.
A: Najbliższy termin to czwartek o czternastej. = Найближчий час — четвер о чотирнадцятій.
B: Niestety wtedy pracuję. Czy jest coś po siedemnastej? = На жаль, я тоді працюю. Є щось після сімнадцятої?
A: Piątek, siedemnasta trzydzieści. = П’ятниця, сімнадцята тридцять.
B: Idealnie. Dziękuję, do widzenia! = Ідеально. Дякую, до побачення!`,
q:`Czy ___ pani powtórzyć? = mogłaby, mógłby, mogłabym = Чи не могли б ви повторити? (до жінки)
Czy mogę rozmawiać z ___ Nowakiem? = panem, pana, pan = Чи можу я поговорити з паном Новаком?
Dzwonię, ___ się umówić. = żeby, że, co = Телефоную, щоб записатися.
Oddzwonię ___ godzinę. = za, przez, od = Передзвоню за годину.`,
m:['адміністраторка в стоматології','Запишися на прийом, відмовся від першого часу, продиктуй ім’я та номер (вигаданий) і повтори домовленість.','Gabinet stomatologiczny, dzień dobry, w czym mogę pomóc?']},

{t:'В установі', pl:'W urzędzie', gt:'Офіційна мова', g:`<p>Ключові слова: <b>wniosek</b> — заява, <b>załącznik</b> — додаток, <b>podpis</b> — підпис, <b>termin</b> — строк, <b>zaświadczenie</b> — довідка, <b>opłata</b> — оплата.</p><p><b>złożyć wniosek o + знахідний</b>: <b>wniosek o kartę pobytu</b>. <b>wypełnić formularz</b> — заповнити бланк.</p><p>Обов’язок: <b>Powinnam / Powinienem</b> — я повинна / повинен.</p>`,
p:`Chciałabym złożyć wniosek o kartę pobytu. = Я б хотіла подати заяву на карту побиту.
Jakie dokumenty są potrzebne? = Які документи потрібні?
Gdzie mam podpisać? = Де мені підписати?
Czy może mi pan pomóc wypełnić formularz? = Допоможете мені заповнити бланк? (до чоловіка)
Jak długo trzeba czekać? = Як довго треба чекати?
Czego brakuje? = Чого бракує?
Oto mój paszport. = Ось мій паспорт.
Mam numer PESEL. = У мене є номер PESEL.
Czy to jest właściwa kolejka? = Це правильна черга?
Kto jest ostatni? = Хто останній?
Potrzebuję zaświadczenia z pracy. = Мені потрібна довідка з роботи.
Do kiedy muszę to dostarczyć? = До якого числа я мушу це донести?`,
d:`A: Numer sześćdziesiąt dwa, proszę. = Номер шістдесят два, прошу.
B: Dzień dobry, chciałabym złożyć wniosek. = Добрий день, я б хотіла подати заяву.
A: Proszę paszport i zdjęcie. = Паспорт і фото, будь ласка.
B: Oto wszystko. Czy czegoś brakuje? = Ось усе. Чогось бракує?
A: Brakuje potwierdzenia opłaty. = Бракує підтвердження оплати.
B: Rozumiem. Do kiedy mogę je dostarczyć? = Розумію. До якого числа можу його донести?`,
q:`Wniosek o ___ pobytu. = kartę, karta, karty = Заява на карту побиту.
Czego ___? = brakuje, brakują, brakować = Чого бракує?
Potrzebuję ___. = zaświadczenia, zaświadczeniem, zaświadczeniu = Мені потрібна довідка.
Gdzie ___ podpisać? = mam, mieć, jestem = Де мені підписати?`,
m:['працівниця уряду (установи), формальна й поспішлива','Подай заяву, з’ясуй, яких документів бракує, до якого строку їх донести й скільки чекати.','Następny! Dzień dobry, w jakiej sprawie?']},

{t:'Співбесіда', pl:'Rozmowa o pracę', gt:'Розповісти про досвід', g:`<p>Стаж: <b>Pracuję tu od dwóch lat</b> (досі працюю). <b>Pracowałam przez dwa lata</b> (вже ні).</p><p>Фах — орудний: <b>Pracowałam jako sprzedawczyni</b>. Але увага: після <b>jako</b> стоїть НАЗИВНИЙ, а після <b>być</b> — орудний.</p><p><b>umiem</b> — вмію, <b>potrafię</b> — здатна зробити, <b>znam się na + місцевий</b> — розуміюся на.</p>`,
p:`Mam pięć lat doświadczenia. = У мене п’ять років досвіду.
Pracowałam w sklepie przez dwa lata. = Я працювала у магазині два роки.
Szybko się uczę. = Я швидко вчуся.
Dobrze pracuję w zespole. = Я добре працюю в команді.
Jestem osobą odpowiedzialną. = Я відповідальна людина.
Jakie są godziny pracy? = Який графік роботи?
Ile wynosi wynagrodzenie? = Яка зарплата?
Czy to umowa o pracę czy zlecenie? = Це трудовий договір чи договір доручення?
Od kiedy mogę zacząć? = Відколи я можу почати?
Na czym polega ta praca? = У чому полягає ця робота?
Moją mocną stroną jest cierpliwość. = Моя сильна сторона — терпіння.
Dziękuję za rozmowę. = Дякую за розмову.`,
d:`A: Proszę opowiedzieć o sobie. = Розкажіть про себе.
B: Przez trzy lata pracowałam w hotelu. = Три роки я працювала у готелі.
A: Dlaczego chce pani pracować u nas? = Чому ви хочете працювати в нас?
B: Lubię kontakt z ludźmi i szybko się uczę. = Люблю спілкуватися з людьми й швидко вчуся.
A: Kiedy może pani zacząć? = Коли можете почати?
B: Od przyszłego poniedziałku. = З наступного понеділка.`,
q:`Pracuję tu ___ dwóch lat. = od, przez, za = Я працюю тут уже два роки.
Pracowałem tam ___ rok. = przez, od, dla = Я працював там рік.
Lubię pracować z ___. = ludźmi, ludzie, ludzi = Люблю працювати з людьми.
Na czym ___ ta praca? = polega, polegać, polegają = У чому полягає ця робота?`,
m:['рекрутерка на співбесіді','Пройди співбесіду на роботу мрії: досвід, сильні сторони, запитання про зарплату, графік і договір.','Dzień dobry, zapraszam. Proszę opowiedzieć coś o sobie.']},

{t:'На роботі', pl:'W pracy', gt:'Наказовий спосіб і прохання', g:`<p>До «ти»: <b>zrób, napisz, powiedz, chodź, daj, weź</b>. Заперечення — недоконаний вид: <b>Nie rób tego. Nie martw się.</b></p><p>До пана й пані: <b>Proszę + інфінітив</b> або <b>Niech pan usiądzie</b>.</p><p>М’якше до колеги: <b>Mogłabyś…? / Mógłbyś…?</b> Форма залежить від статі того, кого просиш.</p>`,
p:`Możesz mi pomóc? = Можеш мені допомогти?
Wyślij mi to mailem. = Надішли мені це поштою.
Nie martw się, zdążymy. = Не хвилюйся, встигнемо.
Zajmę się tym. = Я цим займуся.
Mam pytanie. = У мене є запитання.
Termin jest do piątku. = Строк до п’ятниці.
Zróbmy sobie przerwę. = Зробімо перерву.
Popełniłam błąd. = Я зробила помилку.
To nie moja wina. = Це не моя провина.
Kto jest za to odpowiedzialny? = Хто за це відповідає?
Wezmę urlop w lipcu. = Я візьму відпустку в липні.
Dobra robota! = Чудова робота!`,
d:`A: Masz chwilę? Mam problem z raportem. = Маєш хвилинку? У мене проблема зі звітом.
B: Jasne, pokaż. = Звісно, покажи.
A: Termin jest do jutra, a brakuje danych. = Строк до завтра, а даних бракує.
B: Nie martw się. Napisz do Ewy, ona je ma. = Не хвилюйся. Напиши Еві, вони в неї є.
A: Dzięki, ratujesz mi życie! = Дякую, ти рятуєш мені життя!
B: Nie ma sprawy. Idziemy na kawę? = Нема за що. Ходімо на каву?`,
q:`Nie ___ się! = martw, zmartw, martwi = Не хвилюйся!
___ mi to mailem. = Wyślij, Wysłać, Wyślesz się = Надішли мені це поштою.
Zajmę się ___. = tym, to, tego = Я цим займуся.
Proszę ___. = usiąść, usiądź, siadaj = Сідайте, будь ласка.`,
m:['керівник проєкту','Поясни, що не встигаєш до строку, запропонуй рішення, попроси допомоги й домовся про нову дату.','Cześć, jak idzie raport? Będzie gotowy na jutro?']},

{t:'Моя думка', pl:'Moim zdaniem', gt:'Складні речення: że, bo, chociaż', g:`<p>Перед <b>że, bo, ponieważ, który, żeby, chociaż</b> ставлять кому, як і в нас.</p><p><b>Myślę, że…</b> — думаю, що. <b>Uważam, że…</b> — вважаю, що. Не плутай: <b>uważaj!</b> — «обережно!»</p><p>«Який, котрий»: <b>film, który widziałam</b>; <b>książka, którą czytam</b>; <b>ludzie, z którymi pracuję</b>.</p>`,
p:`Moim zdaniem to dobry pomysł. = На мою думку, це хороша ідея.
Uważam, że masz rację. = Вважаю, що ти маєш рацію.
Nie zgadzam się z tobą. = Я з тобою не погоджуюся.
Z jednej strony tak, z drugiej nie. = З одного боку так, з іншого ні.
Wydaje mi się, że to za trudne. = Мені здається, що це занадто складно.
Zgadzam się w stu procentach. = Погоджуюся на сто відсотків.
Co o tym sądzisz? = Що ти про це думаєш?
Nie mam zdania na ten temat. = Я не маю думки на цю тему.
Wolę miasto niż wieś. = Мені більше подобається місто, ніж село.
Lubię to, chociaż jest drogie. = Мені це подобається, хоча воно дороге.
To nie ma sensu. = Це не має сенсу.
Przekonałaś mnie. = Ти мене переконала.`,
d:`A: Moim zdaniem życie na wsi jest lepsze. = На мою думку, життя в селі краще.
B: Nie zgadzam się. W mieście jest więcej możliwości. = Не погоджуюся. У місті більше можливостей.
A: Ale na wsi jest cisza i czyste powietrze. = Але в селі тиша й чисте повітря.
B: To prawda, ale wszędzie trzeba jeździć samochodem. = Це правда, але всюди треба їздити автом.
A: Z tym się zgadzam. = Із цим погоджуюся.
B: Może małe miasto to dobry kompromis? = Може, містечко — хороший компроміс?`,
q:`Myślę, ___ masz rację. = że, żeby, co = Думаю, що ти маєш рацію.
Film, ___ widziałam, był świetny. = który, która, które = Фільм, який я бачила, був чудовий.
Książka, ___ czytam, jest nudna. = którą, która, której = Книжка, яку я читаю, нудна.
Wolę miasto ___ wieś. = niż, jak, od = Мені більше подобається місто, ніж село.`,
m:['друг, що любить сперечатися','Обговоріть: місто чи село, робота з дому чи в офісі. Вислови думку, наведи два аргументи й один раз не погодься.','Mówię ci, praca z domu to najgorszy wynalazek! Co o tym sądzisz?']},

{t:'Почуття', pl:'Jak się czujesz?', gt:'Давальний: mi, ci, mu, jej', g:`<p><b>mi, ci, mu, jej, nam, wam, im</b>: <b>Podoba mi się. Jest mi smutno. Przykro mi.</b></p><p>Повна форма для наголосу: <b>Mnie się podoba, a tobie?</b></p><p>Почуття з прийменниками: <b>cieszę się z + род.</b>, <b>boję się + род.</b>, <b>martwię się o + знах.</b>, <b>jestem zła na + знах.</b></p>`,
p:`Bardzo mi się podoba. = Мені дуже подобається.
Jest mi smutno. = Мені сумно.
Przykro mi. = Мені прикро. Співчуваю.
Cieszę się, że przyszłaś. = Я рада, що ти прийшла.
Boję się mówić po polsku. = Я боюся говорити польською.
Martwię się o ciebie. = Я хвилююся за тебе.
Denerwuję się przed rozmową. = Я нервую перед співбесідою.
Jestem z ciebie dumna. = Я тобою пишаюся.
Zakochałam się. = Я закохалася.
Głowa do góry! = Вище голову!
Mam tego dosyć. = Мені це набридло.
Trzymam kciuki! = Тримаю за тебе кулаки!`,
d:`A: Coś się stało? Jesteś dziś bardzo cicho. = Щось сталося? Ти сьогодні дуже тихо поводишся.
B: Denerwuję się. Jutro mam egzamin z polskiego. = Нервую. Завтра в мене іспит із польської.
A: Przecież świetnie mówisz! = Таж ти чудово говориш!
B: Boję się, że zapomnę wszystkich słów. = Боюся, що забуду всі слова.
A: Dasz radę. Trzymam kciuki! = Ти впораєшся. Тримаю кулаки!
B: Dziękuję, już mi lepiej. = Дякую, мені вже краще.`,
q:`Podoba ___ się ten film. = mi, mnie, ja = Мені подобається цей фільм.
Boję się ___. = psów, psy, psami = Я боюся собак.
Martwię się ___ ciebie. = o, za, na = Я хвилююся за тебе.
Przykro ___. = mi, mnie, ja = Мені прикро.`,
m:['близька подруга','Розкажи, що тебе хвилює і що тішить останнім часом. Вислухай її проблему й підтримай.','Hej, coś się stało? Masz dziwny głos.']},

{t:'Проблеми', pl:'Reklamacja', gt:'Ввічливо, але твердо', g:`<p>Формула скарги: факт → наслідок → прохання. <b>Kupiłam tu buty. Po tygodniu się rozkleiły. Chciałabym zwrot pieniędzy.</b></p><p><b>zwrot</b> — повернення, <b>wymiana</b> — обмін, <b>paragon</b> — чек, <b>reklamacja</b> — рекламація.</p><p>Кількість годин чи днів: <b>od dwóch godzin</b> — вже дві години; <b>przez dwie godziny</b> — протягом двох годин.</p>`,
p:`Chciałabym złożyć reklamację. = Я б хотіла подати скаргу.
To nie działa. = Це не працює.
Kupiłam to tydzień temu. = Я купила це тиждень тому.
Oto paragon. = Ось чек.
Czy mogę to wymienić? = Можна це обміняти?
Proszę o zwrot pieniędzy. = Прошу повернути гроші.
Ktoś ukradł mi portfel. = Хтось украв у мене гаманець.
Czekam już od godziny. = Я чекаю вже годину.
To nieporozumienie. = Це непорозуміння.
Czy mogę rozmawiać z kierownikiem? = Чи можу я поговорити з керівником?
Potrzebuję pomocy. = Мені потрібна допомога.
Jak możemy to rozwiązać? = Як ми можемо це вирішити?`,
d:`A: Dzień dobry, te słuchawki nie działają. = Добрий день, ці навушники не працюють.
B: Kiedy zostały kupione? = Коли їх купили?
A: W zeszłym tygodniu. Oto paragon. = Минулого тижня. Ось чек.
B: Możemy je naprawić, to potrwa dwa tygodnie. = Можемо їх полагодити, це триватиме два тижні.
A: Wolę wymianę na nowe albo zwrot pieniędzy. = Краще обмін на нові або повернення грошей.
B: Rozumiem. Zaraz sprawdzę, czy są nowe. = Розумію. Зараз перевірю, чи є нові.`,
q:`Proszę o ___ pieniędzy. = zwrot, zwrotu, zwrotem = Прошу повернути гроші.
Czekam już od ___. = godziny, godzinę, godzina = Чекаю вже годину.
Potrzebuję ___. = pomocy, pomocą, pomocom = Мені потрібна допомога.
Kupiłem to tydzień ___. = temu, tymczasem, przed = Я купив це тиждень тому.`,
m:['упертий продавець у магазині техніки','Поверни зламаний товар. Продавець відмовляє: не здавайся, лишайся ввічливим голосом і доведи до рішення.','Dzień dobry. O co chodzi?']},

{t:'Якби…', pl:'Gdybym…', gt:'Умовний спосіб', g:`<p><b>Gdybym miała czas, pojechałabym w góry.</b> Якби я мала час, поїхала б.</p><p>Закінчення кріпляться до дієслова: <b>-bym, -byś, -by, -byśmy, -byście, -by</b>. Після <b>gdy</b> вони переходять до нього: <b>gdybym, gdybyś, gdyby</b>.</p><p>Реальна умова: <b>Jeśli będę miała czas, pojadę</b>. Якщо матиму час, поїду.</p>`,
p:`Gdybym miała czas, pojechałabym w góry. = Якби я мала час, то поїхала би в гори.
Co byś zrobiła na moim miejscu? = Що б ти зробила на моєму місці?
Na twoim miejscu poczekałabym. = На твоєму місці я б почекала.
Jeśli będzie padać, zostaniemy w domu. = Якщо буде дощ, лишимося вдома.
Byłoby świetnie! = Було б чудово!
Mogłabyś zamknąć okno? = Чи не могла би ти зачинити вікно?
Wolałabym zostać. = Я б краще залишилася.
Gdybym wiedziała wcześniej! = Якби я знала раніше!
Powinnaś odpocząć. = Тобі слід відпочити.
Warto spróbować. = Варто спробувати.
W razie czego dzwoń. = Якщо що — телефонуй.
Szkoda, że nie możesz przyjść. = Шкода, що ти не можеш прийти.`,
d:`A: Co byś zrobiła, gdybyś wygrała milion? = Що б ти зробила, якби виграла мільйон?
B: Kupiłabym dom nad morzem. A ty? = Купила би дім біля моря. А ти?
A: Ja rzuciłabym pracę i podróżowałabym. = Я б кинула роботу й подорожувала.
B: Dokąd najpierw? = Куди спершу?
A: Do Japonii! Chciałabym zobaczyć Tokio. = До Японії! Хотіла би побачити Токіо.
B: Byłoby pięknie. = Було б прекрасно.`,
q:`Gdyby Ola ___ czas, poszłaby z nami. = miała, ma, będzie mieć = Якби Оля мала час, пішла б із нами.
___ będzie ciepło, pójdziemy na plażę. = Jeśli, Gdyby, Żeby = Якщо буде тепло, підемо на пляж.
Na twoim ___ poczekałbym. = miejscu, miejsce, miejsca = На твоєму місці я б почекав.
Warto ___. = spróbować, spróbuję, próbuje = Варто спробувати.`,
m:['друг під час довгої поїздки','Поговоріть про «якби»: мільйон злотих, переїзд, інша професія. Дай другові пораду щодо його проблеми.','Dobra, mamy trzy godziny drogi. Co byś zrobiła, gdybyś wygrała milion?']},

{t:'Розкажи історію', pl:'Opowiem ci coś', gt:'З’єднувачі розповіді', g:`<p>Кістяк історії: <b>Pewnego dnia… → najpierw… → potem… → nagle… → w końcu…</b></p><p>Тло — недоконаний вид, події — доконаний: <b>Szłam ulicą</b> (йшла), <b>kiedy nagle zobaczyłam…</b> (побачила).</p><p>Причина й наслідок: <b>dlatego</b> — тому, <b>więc</b> — отже, <b>ponieważ</b> — оскільки.</p>`,
p:`Opowiem ci śmieszną historię. = Розповім тобі смішну історію.
Najpierw poszłam do sklepu. = Спершу я пішла до магазину.
Potem spotkałam znajomego. = Потім я зустріла знайомого.
Nagle zgasło światło. = Раптом згасло світло.
W końcu wszystko się udało. = Зрештою все вдалося.
Nie uwierzysz, co się stało! = Не повіриш, що сталося!
I co było dalej? = І що було далі?
Dlatego się spóźniłam. = Тому я запізнилася.
Śmiałam się do łez. = Я сміялася до сліз.
Na szczęście nic się nie stało. = На щастя, нічого не сталося.
Okazało się, że to pomyłka. = Виявилося, що це помилка.
Pamiętam to jak dziś. = Пам’ятаю це, наче сьогодні.`,
d:`A: Nie uwierzysz, co mi się wczoraj stało! = Не повіриш, що зі мною вчора сталося!
B: No, opowiadaj! = Ну, розповідай!
A: Najpierw wsiadłam do złego pociągu. = Спершу я сіла не на той потяг.
B: Żartujesz! I co było dalej? = Жартуєш! І що далі?
A: Okazało się, że jadę do Łodzi, a nie do Lublina. = Виявилося, що я їду до Лодзі, а не до Любліна.
B: I co, wróciłaś? = І що, повернулася?`,
q:`Szłam ulicą, kiedy nagle ___ wypadek. = zobaczyłam, widzę, zobaczę = Я йшла вулицею, коли раптом побачила аварію.
Nie było autobusu, ___ się spóźniłam. = dlatego, ponieważ, chociaż = Автобуса не було, тому я запізнилася.
___ wstałem, a potem zjadłem śniadanie. = Najpierw, Nagle, W końcu się = Спершу я встав, а потім поснідав.
W ___ wszystko się udało. = końcu, koniec, końca = Зрештою все вдалося.`,
m:['друзі за вечерею','Розкажи історію з життя: смішну, дивну чи страшну. Використай najpierw, nagle, okazało się, w końcu.','No dobrze, teraz twoja kolej! Opowiedz coś ciekawego.']},

{t:'Опиши й порівняй', pl:'Lepszy, najlepszy', gt:'Ступені порівняння', g:`<p><b>-szy / -ejszy</b>: młody → młodszy, ładny → ładniejszy. Найвищий: <b>naj-</b>: najładniejszy.</p><p>Винятки: <b>dobry → lepszy, zły → gorszy, duży → większy, mały → mniejszy</b>.</p><p>Порівнюють через <b>niż + називний</b> або <b>od + родовий</b>: <b>wyższy niż brat = wyższy od brata</b>.</p>`,
p:`Ona jest wyższa ode mnie. = Вона вища за мене.
To mieszkanie jest lepsze niż tamto. = Ця квартира краща, ніж та.
To najlepszy film, jaki widziałam. = Це найкращий фільм, який я бачила.
On ma krótkie ciemne włosy. = У нього коротке темне волосся.
Ona nosi okulary. = Вона носить окуляри.
Jest bardzo miły i zabawny. = Він дуже приємний і кумедний.
Wygląda na zmęczonego. = Він виглядає втомленим.
Ona zawsze dotrzymuje słowa. = Вона завжди дотримує слова.
Im więcej mówię, tym lepiej. = Що більше говорю, то краще.
Polski jest łatwiejszy, niż myślałam. = Польська легша, ніж я думала.
Coraz lepiej mówię po polsku. = Я дедалі краще говорю польською.
To nie jest takie trudne. = Це не так уже й складно.`,
d:`A: Jak wygląda twój nowy szef? = Який на вигляд твій новий шеф?
B: Wysoki, ma brodę i nosi okulary. = Високий, з бородою, носить окуляри.
A: A jaki jest? = А який він за характером?
B: Dużo milszy niż poprzedni. = Значно приємніший за попереднього.
A: To dobrze! Poprzedni był okropny. = Це добре! Попередній був жахливий.
B: Tak, teraz pracuje mi się o wiele lepiej. = Так, тепер мені працюється набагато краще.`,
q:`Ten film jest ___ niż tamten. = lepszy, dobrzejszy, najlepszy = Цей фільм кращий, ніж той.
Ona jest wyższa ___ brata. = od, niż, za = Вона вища за брата.
Im więcej, ___ lepiej. = tym, to, tam = Що більше, то краще.
Ona nosi ___. = okulary, okularami, okularom = Вона носить окуляри.`,
m:['подруга, яка хоче познайомити тебе зі своїм братом','Опиши трьох близьких людей: зовнішність і характер. Порівняй їх між собою та із собою.','Opowiedz mi o swoich przyjaciołach! Jacy oni są?']},

{t:'Фальшиві друзі й сленг', pl:'Bez obciachu', gt:'Слова-пастки', g:`<p><b>dywan</b> — килим, а не диван. <b>sklep</b> — магазин. <b>owoce</b> — фрукти. <b>pensja</b> — зарплата. <b>zapomnieć</b> — забути, а не запам’ятати. <b>jutro</b> — завтра, а не ранок. <b>lustro</b> — дзеркало.</p><p>Розмовне: <b>spoko</b> — нормально, <b>fajny</b> — класний, <b>ogarnąć</b> — упорати, <b>masakra</b> — жах, <b>siema</b> — здоров.</p><p>Повний список пасток є в довіднику.</p>`,
p:`Spoko, nie ma problemu. = Нормально, без проблем.
Ale fajnie! = Як класно!
Daj spokój! = Та облиш!
Ale jaja! = Оце так прикол!
Masakra, znowu korek. = Жах, знову затор.
Muszę to ogarnąć. = Мушу з цим розібратися.
Nie ma za co. = Нема за що.
Mam to gdzieś. = Мені байдуже. (грубувато)
Jestem głodna jak wilk. = Я голодна, як вовк.
Bułka z masłem. = Простіше простого.
Nie mój cyrk, nie moje małpy. = Не мій цирк, не мої мавпи.
Dywan leży przed kanapą. = Килим лежить перед диваном.`,
d:`A: Siema! Idziesz na imprezę? = Здоров! Ідеш на вечірку?
B: Nie wiem, muszę ogarnąć mieszkanie. = Не знаю, мушу дати лад квартирі.
A: Daj spokój, posprzątasz jutro! = Та облиш, завтра прибереш!
B: Masz rację. O której się zaczyna? = Маєш рацію. О котрій починається?
A: O ósmej. Będzie super muzyka. = О восьмій. Буде супермузика.
B: Spoko, to widzimy się na miejscu! = Добре, тоді побачимося на місці!`,
q:`Kupuję chleb w ___. = sklepie, magazynie, piwnicy = Я купую хліб у магазині.
Leżę na ___ i oglądam film. = kanapie, dywanie, sklepie = Лежу на дивані й дивлюся фільм.
Jabłka i gruszki to ___. = owoce, warzywa, jarzyny = Яблука й груші — це фрукти.
Daj ___! = spokój, spokoju, spokojem = Та облиш!`,
m:['студентка на вечірці, говорить сленгом','Поговоріть невимушено. Спробуй вставити spoko, daj spokój і masakra. Незрозумілий сленг перепитуй.','Siema! Ale impreza, co? Znasz tu kogoś?']},

{t:'Мрії та цілі', pl:'Marzenia', gt:'Chcę, żeby…', g:`<p>Коли хтось має щось зробити: <b>żeby + минула форма</b>. <b>Chcę, żebyś przyszła</b> — хочу, щоб ти прийшла.</p><p>Коли сама особа та сама — інфінітив: <b>Chcę przyjść</b>.</p><p><b>marzyć o + місцевий</b>: <b>Marzę o podróży. Marzę o własnym domu.</b></p>`,
p:`Marzę o własnym mieszkaniu. = Я мрію про власну квартиру.
Chcę, żebyś mi pomogła. = Я хочу, щоб ти мені допомогла.
Moim celem jest płynnie mówić. = Моя мета — вільно говорити.
Zależy mi na tym. = Для мене це важливо.
Mam nadzieję, że się uda. = Сподіваюся, що вийде.
Za pięć lat chciałabym mieć firmę. = За п’ять років я б хотіла мати фірму.
Zawsze chciałam nauczyć się pływać. = Я завжди хотіла навчитися плавати.
Krok po kroku. = Крок за кроком.
Nie poddawaj się! = Не здавайся!
Życzę ci powodzenia. = Бажаю тобі успіху.
Najważniejsze to nie przestawać. = Найголовніше — не зупинятися.
Wszystko jest możliwe. = Усе можливо.`,
d:`A: O czym marzysz? = Про що ти мрієш?
B: O własnej kawiarni nad morzem. = Про власну кав’ярню біля моря.
A: Pięknie! Co cię powstrzymuje? = Прекрасно! Що тебе стримує?
B: Pieniądze i strach, że się nie uda. = Гроші й страх, що не вийде.
A: Zacznij od małych kroków. = Почни з маленьких кроків.
B: Masz rację. Najważniejsze to zacząć. = Маєш рацію. Найголовніше — почати.`,
q:`Marzę o ___. = podróży, podróż, podróżą = Я мрію про подорож.
Chcę, żeby Ola ___. = przyszła, przyjdzie, przyjść = Хочу, щоб Оля прийшла.
Mam nadzieję, ___ się uda. = że, żeby, czy = Сподіваюся, що вийде.
Życzę ci ___. = powodzenia, powodzenie, powodzeniem = Бажаю тобі успіху.`,
m:['давній друг на прогулянці','Розкажи про мрії: де хочеш бути за п’ять років, що заважає, який перший крок. Розпитай друга про його мрії.','Tak sobie myślę… gdzie widzisz siebie za pięć lat?']},

{t:'Велика розмова', pl:'Dasz radę!', gt:'Що далі', g:`<p>Сьогодні іспит, який приймаєш ти: одна довга розмова без підглядання. Порівняй із першим днем.</p><p>Щоб рівень не впав: <b>10 хвилин карток</b> щодня, <b>2–3 розмови</b> на тиждень, серіал чи подкаст польською.</p><p>Далі варто взятися за відмінки у множині, дієслова руху з префіксами (<b>wejść, wyjść, przejść, dojść</b>) і читання новин.</p>`,
p:`Miesiąc temu nie mówiłam po polsku. = Місяць тому я не говорила польською.
Teraz rozumiem prawie wszystko. = Тепер я розумію майже все.
Popełniam błędy, ale się nie boję. = Я роблю помилки, але не боюся.
Proszę mnie poprawiać. = Виправляйте мене, будь ласка.
Nauczyłam się naprawdę dużo. = Я навчилася справді багато чого.
Jak długo uczysz się polskiego? = Як давно ти вчиш польську?
Najtrudniejsza była dla mnie wymowa. = Найважчою для мене була вимова.
Chodźmy to uczcić! = Ходімо це відсвяткуємо!
Zostańmy w kontakcie. = Залишаймося на зв’язку.
Świetnie się bawiłam. = Я чудово провела час.
Było mi bardzo miło. = Мені було дуже приємно.
Do następnego razu! = До наступного разу!`,
d:`A: Świetnie mówisz po polsku! Jak długo się uczysz? = Ти чудово говориш польською! Як давно вчиш?
B: Od miesiąca, codziennie po godzinie. = Місяць, щодня по годині.
A: Niemożliwe! Co było najtrudniejsze? = Неможливо! Що було найважчим?
B: Zacząć mówić i nie bać się błędów. = Почати говорити й не боятися помилок.
A: I co teraz? = І що тепер?
B: Teraz chcę rozmawiać z ludźmi jak najwięcej. = Тепер хочу якнайбільше спілкуватися з людьми.`,
q:`Uczę się ___. = polskiego, polski, polskim = Я вчу польську.
Teraz ___ prawie wszystko. = rozumiem, zrozumiem się, rozumieć = Тепер я розумію майже все.
Rozmawiam z ___. = ludźmi, ludzie, ludzi = Я спілкуюся з людьми.
Do następnego ___! = razu, raz, razem = До наступного разу!`,
m:['журналістка, яка бере в тебе інтерв’ю','Говори 15 хвилин: хто ти, твоя історія, місяць навчання, погляди, плани. Без перекладу.','Dzień dobry! Bardzo się cieszę na tę rozmowę. Zacznijmy od początku: kim pani jest i skąd pochodzi?']}
];

const SOUNDS = [
['sz','ш','szkoła','школа'],['cz','ч (твердо)','czas','час'],['ż / rz','ж','rzeka','річка'],['dż','дж','dżem','джем'],
['ś / si','м’яке сь','środa','середа'],['ć / ci','м’яке ць, ближче до «чь»','ciepło','тепло'],['ź / zi','м’яке зь','zima','зима'],['dź / dzi','м’яке дзь','dzień','день'],
['ł','нескладове у, як в «був»','ładny','гарний'],['l','м’якше за українське л','lato','літо'],['ą','носове о: он / ом','mąż','чоловік'],['ę','носове е; у кінці слова майже «е»','ręka','рука'],
['ó','у','góra','гора'],['w','в','woda','вода'],['ch / h','х','herbata','чай'],['y','и','ryba','риба'],['ń / ni','нь','koń','кінь'],['c','ц','cena','ціна']];

const CASES = [
['Називний','kto? co?','To jest nowa kawa. To jest nowy sok.','підмет, «це є»'],
['Родовий','kogo? czego?','Nie ma nowej kawy. Nie ma nowego soku.','немає; do, od, z, bez, dla; кількість'],
['Давальний','komu? czemu?','Pomagam nowej koleżance. Pomagam nowemu koledze.','комусь: dać, pomagać, dziękować'],
['Знахідний','kogo? co?','Lubię nową kawę. Lubię nowy sok.','mieć, lubić, poproszę; na, przez'],
['Орудний','kim? czym?','Idę z nową koleżanką. Idę z nowym kolegą.','z (з ким), być (ким), pod, nad, przed'],
['Місцевий','o kim? o czym?','Mówię o nowej pracy. Mówię o nowym filmie.','w, na (де), o, po, przy']];

const FALSE = [
['dywan','килим','kanapa','диван'],['sklep','магазин','piwnica','підвал, склеп'],['magazyn','склад; журнал','sklep','магазин'],['owoce','фрукти','warzywa','овочі'],
['zapomnieć','забути','zapamiętać','запам’ятати'],['pensja','зарплата','emerytura','пенсія'],
['zakaz','заборона','zamówienie','замовлення'],['dworzec','вокзал','pałac','палац'],['lustro','дзеркало','żyrandol','люстра'],['krawat','краватка','łóżko','ліжко'],
['czaszka','череп','filiżanka','чашка'],['gruby','товстий','niegrzeczny','грубий, нечемний'],['jutro','завтра','rano','уранці'],
['statek','корабель','majątek','статки'],['pytać','запитувати','torturować','катувати']];

/* Читання: r — текст «речення = переклад», k — що це за текст, q — [запитання, правильна, хибна, хибна] */
const READ = [
{k:'Повідомлення від сусідки',r:`Cześć! Jestem Ania, twoja nowa sąsiadka. = Привіт! Я Аня, твоя нова сусідка.
Mieszkam pod numerem pięć. = Я живу під номером п’ять.
Jeśli czegoś potrzebujesz, zapukaj. = Якщо тобі щось потрібно, постукай.
Miłego dnia i do zobaczenia! = Гарного дня і до зустрічі!`,q:['Gdzie mieszka Ania?','pod numerem pięć','w innym mieście','pod numerem sześć']},
{k:'Профіль у соцмережі',r:`Mam na imię Daria i jestem z Odessy. = Мене звати Дар’я, я з Одеси.
Od roku mieszkam w Gdańsku i pracuję w hotelu. = Уже рік я живу в Гданську й працюю в готелі.
W wolnym czasie rysuję i chodzę nad morze. = У вільний час я малюю й ходжу до моря.
Szukam znajomych, z którymi mogę rozmawiać po polsku. = Шукаю знайомих, з якими можу розмовляти польською.`,q:['Gdzie pracuje Daria?','w hotelu','w szkole','nad morzem']},
{k:'Оголошення в кав’ярні',r:`Promocja dnia: do każdej kawy ciastko za pół ceny! = Акція дня: до кожної кави тістечко за пів ціни!
Oferta ważna codziennie do godziny dwunastej. = Пропозиція діє щодня до дванадцятої години.
Przynieś własny kubek i zapłać dwa złote mniej. = Принеси свою чашку й заплати на два злоті менше.
Toaleta tylko dla klientów. = Туалет тільки для клієнтів.`,q:['Kiedy ciastko jest tańsze?','przed dwunastą','po dwunastej','tylko w weekend']},
{k:'Сімейне фото, підпис',r:`To zdjęcie z urodzin babci. = Це фото з дня народження бабусі.
Obok niej siedzi mój tata, a za nim stoi wujek Adam. = Поруч із нею сидить мій тато, а за ним стоїть дядько Адам.
Mała dziewczynka z balonem to moja siostrzenica. = Маленька дівчинка з кулькою — це моя племінниця.
Mnie nie widać, bo robiłam zdjęcie. = Мене не видно, бо я фотографувала.`,q:['Dlaczego autorki nie ma na zdjęciu?','bo robiła zdjęcie','bo była w pracy','bo stoi za wujkiem']},
{k:'Табличка на дверях',r:`Biblioteka czynna od wtorku do piątku w godzinach 10–18. = Бібліотека працює з вівторка до п’ятниці, з 10 до 18.
W sobotę zapraszamy od 9 do 13. = У суботу запрошуємо з 9 до 13.
W poniedziałki i niedziele nieczynne. = У понеділок і неділю зачинено.
Przerwa techniczna: 13.00–13.15. = Технічна перерва: 13.00–13.15.`,q:['Kiedy biblioteka jest zamknięta?','w poniedziałek','w sobotę rano','we wtorek']},
{k:'Список на холодильнику',r:`Kup proszę chleb, masło i dziesięć jajek. = Купи, будь ласка, хліб, масло й десять яєць.
Mleka nie trzeba, jeszcze jest. = Молока не треба, ще є.
Jeśli będą ładne pomidory, weź pół kilo. = Якщо будуть гарні помідори, візьми пів кіло.
Pieniądze leżą na stole. = Гроші лежать на столі.`,q:['Czego nie trzeba kupować?','mleka','chleba','jajek']},
{k:'Як дістатися, лист від подруги',r:`Wysiądź na przystanku Rynek i idź prosto do kościoła. = Вийди на зупинці «Ринок» і йди прямо до костелу.
Za kościołem skręć w lewo. = За костелом поверни ліворуч.
Mój dom jest żółty, naprzeciwko parku. = Мій будинок жовтий, навпроти парку.
Jeśli się zgubisz, dzwoń! = Якщо заблукаєш, телефонуй!`,q:['Gdzie trzeba skręcić?','za kościołem w lewo','przed parkiem w prawo','na przystanku w lewo']},
{k:'Оголошення на вокзалі',r:`Uwaga, pociąg do Krakowa jest opóźniony o czterdzieści minut. = Увага, потяг до Кракова запізнюється на сорок хвилин.
Opóźnienie może ulec zmianie. = Час запізнення може змінитися.
Pociąg odjedzie wyjątkowo z peronu czwartego. = Потяг, як виняток, відправиться з четвертої платформи.
Za utrudnienia przepraszamy. = Перепрошуємо за незручності.`,q:['Co się zmieniło?','peron i godzina odjazdu','cena biletu','miasto docelowe']},
{k:'Запис у щоденнику',r:`Budzik dzwoni o szóstej, ale wstaję dopiero o wpół do siódmej. = Будильник дзвонить о шостій, але встаю я аж о пів на сьому.
Piję kawę i szybko wychodzę. = Випиваю каву й швидко виходжу.
W tramwaju zawsze czytam książkę. = У трамваї завжди читаю книжку.
Najbardziej lubię wieczory, bo wtedy mam czas dla siebie. = Найбільше люблю вечори, бо тоді маю час для себе.`,q:['Co robi autorka w tramwaju?','czyta','śpi','pije kawę']},
{k:'Листівка',r:`Pozdrowienia z Zakopanego! = Вітання із Закопаного!
Wczoraj byliśmy nad Morskim Okiem. = Учора ми були на озері Морське Око.
Droga była długa, ale widok był przepiękny. = Дорога була довга, але краєвид був прекрасний.
Wieczorem jedliśmy oscypek i słuchaliśmy muzyki. = Увечері ми їли осципек і слухали музику.`,q:['Jaka była droga?','długa','krótka','nudna']},
{k:'Чат із сестрою',r:`Wysłałam już paczkę i kupiłam bilety. = Я вже надіслала посилку й купила квитки.
Nie zdążyłam tylko zadzwonić do dentysty. = Не встигла тільки подзвонити стоматологу.
Zrobię to jutro rano, obiecuję. = Зроблю це завтра вранці, обіцяю.
A ty posprzątałaś kuchnię? = А ти прибрала кухню?`,q:['Czego jeszcze nie zrobiła?','nie zadzwoniła do dentysty','nie kupiła biletów','nie wysłała paczki']},
{k:'Запрошення',r:`W sobotę robię parapetówkę! = У суботу влаштовую новосілля!
Zaczynamy o dziewiętnastej, ale możesz przyjść później. = Починаємо о дев’ятнадцятій, але можеш прийти пізніше.
Będzie pizza, więc nic nie przynoś. = Буде піца, тож нічого не принось.
Daj znać do czwartku, czy będziesz. = Дай знати до четверга, чи будеш.`,q:['Do kiedy trzeba odpowiedzieć?','do czwartku','do soboty','do dziewiętnastej']},
{k:'Прогноз погоди',r:`Jutro na zachodzie będzie słonecznie i ciepło. = Завтра на заході буде сонячно й тепло.
Na wschodzie możliwe burze i silny wiatr. = На сході можливі грози й сильний вітер.
Temperatura od piętnastu do dwudziestu czterech stopni. = Температура від п’ятнадцяти до двадцяти чотирьох градусів.
Wieczorem warto zabrać parasol. = Увечері варто взяти парасольку.`,q:['Gdzie mogą być burze?','na wschodzie','na zachodzie','w całym kraju']},
{k:'Коментар на форумі',r:`Uczę się polskiego od pół roku i chyba w końcu zaczynam mówić. = Я вчу польську пів року і, мабуть, нарешті починаю говорити.
Na początku bałam się, że ktoś się będzie śmiał. = Спершу я боялася, що хтось сміятиметься.
W sumie nikt się nigdy nie śmiał, a ludzie chętnie pomagają. = Зрештою ніхто ніколи не сміявся, а люди охоче допомагають.
Po prostu mówcie, nawet z błędami! = Просто говоріть, навіть із помилками!`,q:['Co radzi autorka?','mówić mimo błędów','czekać pół roku','uczyć się w ciszy']},
{k:'Меню дня',r:`Zestaw dnia: zupa pomidorowa, kotlet schabowy z ziemniakami i kompot. = Обід дня: томатний суп, свиняча відбивна з картоплею і компот.
Wersja wegetariańska: naleśniki ze szpinakiem. = Вегетаріанський варіант: млинці зі шпинатом.
Cena zestawu: trzydzieści dwa złote. = Ціна обіду: тридцять два злоті.
Informację o alergenach znajdą państwo u obsługi. = Інформацію про алергени можна дізнатися в персоналу.`,q:['Co jest bez mięsa?','naleśniki','kotlet schabowy','cały zestaw']},
{k:'Оголошення про оренду',r:`Wynajmę dwupokojowe mieszkanie blisko metra. = Здам двокімнатну квартиру біля метро.
Mieszkanie jest umeblowane, na drugim piętrze, bez windy. = Квартира мебльована, на другому поверсі, без ліфта.
Czynsz: 2800 zł plus prąd, kaucja 2800 zł. = Оренда: 2800 злотих плюс електрика, застава 2800 злотих.
Wolne od pierwszego marca. = Вільна з першого березня.`,q:['Za co płaci się dodatkowo?','za prąd','za meble','za windę']},
{k:'Інструкція до ліків',r:`Dorośli: jedna tabletka co osiem godzin. = Дорослі: одна таблетка кожні вісім годин.
Przyjmować po posiłku, popić wodą. = Приймати після їжі, запивати водою.
Nie stosować dłużej niż trzy dni bez konsultacji z lekarzem. = Не застосовувати довше трьох днів без консультації з лікарем.
Przechowywać w miejscu niedostępnym dla dzieci. = Зберігати в недоступному для дітей місці.`,q:['Kiedy brać tabletkę?','po jedzeniu','przed jedzeniem','tylko rano']},
{k:'SMS від клініки',r:`Przypominamy o wizycie w środę, 14 maja, o godzinie 9.40. = Нагадуємо про візит у середу, 14 травня, о 9.40.
Prosimy przyjść dziesięć minut wcześniej. = Просимо прийти на десять хвилин раніше.
Aby odwołać wizytę, prosimy o odpowiedź NIE. = Щоб скасувати візит, надішліть у відповідь NIE.
Prosimy zabrać ze sobą dokument tożsamości. = Просимо взяти із собою посвідчення особи.`,q:['O której najlepiej przyjść?','o 9.30','o 9.40','o 9.50']},
{k:'Лист з установи',r:`Informujemy, że Pani wniosek jest niekompletny. = Повідомляємо, що ваша заява неповна.
Brakuje jednego zdjęcia oraz kopii paszportu. = Бракує одного фото та копії паспорта.
Dokumenty należy dostarczyć w ciągu czternastu dni. = Документи слід донести протягом чотирнадцяти днів.
W przeciwnym razie wniosek nie zostanie rozpatrzony. = Інакше заяву не розглянуть.`,q:['Co trzeba zrobić?','donieść dokumenty w 14 dni','zapłacić karę','złożyć nowy wniosek za rok']},
{k:'Вакансія',r:`Zatrudnimy osobę do pracy w kwiaciarni. = Візьмемо людину на роботу в квітковий магазин.
Oferujemy umowę o pracę i elastyczny grafik. = Пропонуємо трудовий договір і гнучкий графік.
Doświadczenie mile widziane, ale niekonieczne. = Досвід буде плюсом, але не обов’язковий.
CV prosimy wysyłać do końca miesiąca. = Резюме просимо надсилати до кінця місяця.`,q:['Czy doświadczenie jest konieczne?','nie','tak, dwa lata','tak, w kwiaciarni']},
{k:'Робочий лист',r:`Cześć wszystkim, jutrzejsze spotkanie jest przełożone na czwartek. = Усім привіт, завтрашню зустріч перенесено на четвер.
Godzina i sala bez zmian. = Час і зала без змін.
Proszę, przygotujcie krótkie podsumowanie swoich zadań. = Будь ласка, підготуйте короткий підсумок своїх завдань.
W razie pytań piszcie. = Якщо є запитання, пишіть.`,q:['Co się zmieniło?','dzień spotkania','sala','godzina']},
{k:'Відгук про фільм',r:`Nie zgadzam się z krytykami, którzy chwalą ten film. = Я не погоджуюся з критиками, які хвалять цей фільм.
Aktorzy grają świetnie, ale historia jest przewidywalna. = Актори грають чудово, але історія передбачувана.
Moim zdaniem jest też o godzinę za długi. = На мою думку, він ще й на годину задовгий.
Warto go obejrzeć tylko dla pięknych zdjęć. = Варто подивитися його лише заради гарної операторської роботи.`,q:['Co podoba się autorce?','aktorzy i zdjęcia','historia','długość filmu']},
{k:'Лист подрузі',r:`Kochana, przepraszam, że tak długo nie pisałam. = Люба, вибач, що я так довго не писала.
Miałam trudny miesiąc i nie chciało mi się z nikim rozmawiać. = У мене був важкий місяць, і мені не хотілося ні з ким говорити.
Teraz czuję się już dużo lepiej. = Тепер я почуваюся вже значно краще.
Bardzo mi ciebie brakuje. Spotkamy się? = Мені тебе дуже бракує. Зустрінемося?`,q:['Dlaczego nie pisała?','miała trudny miesiąc','zgubiła telefon','była na wakacjach']},
{k:'Правила повернення',r:`Towar można zwrócić w ciągu trzydziestu dni od zakupu. = Товар можна повернути протягом тридцяти днів від покупки.
Warunkiem jest paragon i brak śladów użytkowania. = Умова: чек і відсутність слідів користування.
Pieniądze zwracamy na kartę w ciągu pięciu dni roboczych. = Гроші повертаємо на картку протягом п’яти робочих днів.
Bielizny nie wymieniamy i nie przyjmujemy zwrotów. = Білизну не обмінюємо й не приймаємо назад.`,q:['Czego nie można zwrócić?','bielizny','butów','niczego']},
{k:'Порада психологині',r:`Gdybyśmy częściej odpoczywali, bylibyśmy zdrowsi. = Якби ми частіше відпочивали, ми були б здоровіші.
Jeśli czujesz zmęczenie, nie czekaj na urlop. = Якщо відчуваєш утому, не чекай відпустки.
Wystarczy piętnaście minut spaceru dziennie. = Достатньо п’ятнадцяти хвилин прогулянки на день.
Najlepiej zostawić wtedy telefon w domu. = Найкраще тоді залишити телефон удома.`,q:['Co radzi autorka?','codziennie spacerować','czekać na urlop','więcej dzwonić']},
{k:'Історія',r:`Pewnego dnia zgubiłam portfel w tramwaju. = Одного дня я загубила гаманець у трамваї.
Byłam pewna, że już go nie odzyskam. = Я була впевнена, що вже його не поверну.
Wieczorem ktoś zapukał do drzwi. = Увечері хтось постукав у двері.
Starszy pan znalazł portfel i przyniósł mi go do domu. = Літній пан знайшов гаманець і приніс мені його додому.
Od tamtej pory pijemy razem herbatę co niedzielę. = Відтоді ми щонеділі разом п’ємо чай.`,q:['Jak skończyła się historia?','portfel wrócił, a oni się zaprzyjaźnili','portfel przepadł','policja znalazła portfel']},
{k:'Порівняння міст',r:`Warszawa jest największym miastem w Polsce. = Варшава — найбільше місто Польщі.
Kraków jest mniejszy, ale wielu turystów uważa go za ładniejszy. = Краків менший, але багато туристів вважають його гарнішим.
W Warszawie łatwiej znaleźć pracę, za to życie jest droższe. = У Варшаві легше знайти роботу, зате життя дорожче.
Najspokojniej żyje się w mniejszych miastach. = Найспокійніше живеться в менших містах.`,q:['Gdzie łatwiej o pracę?','w Warszawie','w Krakowie','w małych miastach']},
{k:'Молодіжний чат',r:`Siema, ogarniasz coś na wieczór? = Привіт, плануєш щось на вечір?
Spoko, możemy iść na kręgle, ale kasy mam mało. = Та норм, можемо піти в боулінг, але грошей у мене мало.
Daj spokój, ja stawiam! = Та облиш, я пригощаю!
Ale super, to o ósmej pod kinem. = Класно, тоді о восьмій біля кінотеатру.`,q:['Kto zapłaci?','kolega, który zaprasza','każdy za siebie','nikt']},
{k:'Уривок з інтерв’ю',r:`Zawsze marzyłam o tym, żeby otworzyć własną piekarnię. = Я завжди мріяла відкрити власну пекарню.
Rodzina chciała, żebym została prawniczką. = Родина хотіла, щоб я стала юристкою.
Zaczęłam piec w domu, wieczorami, dla sąsiadów. = Я почала пекти вдома, вечорами, для сусідів.
Dziś zatrudniam osiem osób i niczego nie żałuję. = Сьогодні в мене працює вісім людей, і я ні про що не шкодую.`,q:['Czego chciała rodzina?','żeby była prawniczką','żeby otworzyła piekarnię','żeby pomagała sąsiadom']},
{k:'Лист самій собі',r:`Miesiąc temu znałam tylko kilka słów. = Місяць тому я знала лише кілька слів.
Dziś czytam ten list i rozumiem prawie każde zdanie. = Сьогодні я читаю цей лист і розумію майже кожне речення.
Jeszcze robię błędy, ale ludzie mnie rozumieją. = Я ще роблю помилки, але люди мене розуміють.
To nie jest koniec nauki, tylko dobry początek. = Це не кінець навчання, а хороший початок.
Jestem z siebie dumna! = Я пишаюся собою!`,q:['Co myśli o swoich błędach?','to nie problem, ludzie ją rozumieją','musi przestać mówić','nie robi błędów']}
];
