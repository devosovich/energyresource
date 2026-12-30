// Впишите контакты. telegram: имя без @; whatsapp: номер только цифрами, с кодом страны
const CONFIG={phone:'+380964212094',email:'sales@berrytrace.com',telegram:'',whatsapp:'380964212094'};
const KEYS='title|brand|eye|h1|sub|order|whoe|who|prode|frozen|frozenp|caree|care|carep|b2be|b2b|c1|c1p|c2|c2p|c3|c3p|ordere|ordert|orderp|name|company|reply|what|send|sending|ok|err|off|word|phone|mailh|write|copy|copied|tip|t1|t2|t3'.split('|');
const T={
bg:`Малини · Енърджи Ресурс|Енърджи Ресурс|Доставки в Европа|Замразени малини|Замразени малини за цяла Европа.|Поръчай
Кои сме ние|Енърджи Ресурс доставя замразени малини за бизнеса в цяла Европа.
Продукти|Замразени малини|За преработка и доставки според вашите нужди.
Качество|Внимание към всяка партида|Малината е деликатна. Затова подхождаме отговорно към подготовката на всяка партида.
Партньорство|С кого работим|Купувачи|Партиди замразени малини по договорка.|Дистрибутори|Опаковка и обем, съобразени с вашите канали.|Преработватели|Замразени малини за вашето производство.
Контакти|Поръчайте малини|Пишете или ни се обадете. Условията и доставката се обсъждат индивидуално.
Име|Фирма|Телефон или имейл|Продукт и количество|Изпрати поръчката|Изпращане…|Благодарим! Поръчката е изпратена.|Грешка. Опитайте отново.|Формата още не е свързана. Нищо не е изпратено.|Малини|Телефон|Имейл за поръчки|Напишете ни|Копирай адреса|Адресът е копиран ✓|Посочете в писмото|Опаковка|Количество|Град на доставка`,
uk:`Малина · Енерджі Ресурс|Енерджі Ресурс|Постачання по Європі|Заморожена малина|Заморожена малина по всій Європі.|Замовити
Хто ми|Енерджі Ресурс постачає заморожену малину для бізнесу по всій Європі.
Продукція|Заморожена малина|Для переробки та постачання під ваші потреби.
Якість|Увага до кожної партії|Ягода делікатна. Тому ми відповідально готуємо кожну партію.
Співпраця|З ким ми працюємо|Покупці|Партії замороженої малини за домовленістю.|Дистриб’ютори|Пакування та обсяг під ваші канали збуту.|Переробники|Заморожена малина для вашого виробництва.
Контакти|Замовте малину|Напишіть або зателефонуйте нам. Умови та доставку обговорюємо індивідуально.
Ім’я|Компанія|Телефон або email|Продукт і кількість|Надіслати замовлення|Надсилання…|Дякуємо! Замовлення надіслано.|Помилка. Спробуйте ще раз.|Форму ще не підключено. Нічого не надіслано.|Малина|Телефон|Email для замовлень|Написати листа|Скопіювати адресу|Адресу скопійовано ✓|Вкажіть у листі|Пакування|Обсяг|Місто доставки`,
en:`Raspberries · Energy Resource|Energy Resource|Supply across Europe|Frozen raspberries|Frozen raspberries across Europe.|Order
Who we are|Energy Resource supplies frozen raspberries to businesses across Europe.
Products|Frozen raspberries|For processing and supply to suit your needs.
Quality|Care for every batch|The berry is delicate, so we prepare every batch responsibly.
Partnership|Who we work with|Buyers|Batches of frozen raspberries by agreement.|Distributors|Packaging and volume to suit your channels.|Processors|Frozen raspberries for your production.
Contacts|Order raspberries|Write or call us. Terms and delivery are discussed individually.
Name|Company|Phone or email|Product and quantity|Send order|Sending…|Thank you! Your order was sent.|Something went wrong. Try again.|The form is not connected yet. Nothing was sent.|Raspberry|Phone|Email for orders|Write to us|Copy address|Address copied ✓|Include in your email|Packaging|Quantity|Delivery city`,
ru:`Малина · Энерджи Ресурс|Энерджи Ресурс|Поставки по Европе|Замороженная малина|Замороженная малина по всей Европе.|Заказать
Кто мы|Энерджи Ресурс поставляет замороженную малину для бизнеса по всей Европе.
Продукция|Замороженная малина|Для переработки и поставок под ваши задачи.
Качество|Внимание к каждой партии|Ягода деликатна. Поэтому мы ответственно готовим каждую партию.
Сотрудничество|С кем мы работаем|Покупатели|Партии замороженной малины по договорённости.|Дистрибьюторы|Упаковка и объём под ваши каналы сбыта.|Переработчики|Замороженная малина для вашего производства.
Контакты|Закажите малину|Напишите или позвоните нам. Условия и доставку обсуждаем индивидуально.
Имя|Компания|Телефон или email|Продукт и количество|Отправить заказ|Отправка…|Спасибо! Заказ отправлен.|Ошибка. Попробуйте ещё раз.|Форма ещё не подключена. Ничего не отправлено.|Малина|Телефон|E-mail для заказов|Написать письмо|Скопировать адрес|Адрес скопирован ✓|Укажите в письме|Упаковка|Объём|Город доставки`,
pl:`Maliny · Energy Resource|Energy Resource|Dostawy w Europie|Mrożone maliny|Mrożone maliny w całej Europie.|Zamów
Kim jesteśmy|Energy Resource dostarcza mrożone maliny dla firm w całej Europie.
Produkty|Mrożone maliny|Do przetwórstwa i dostaw zgodnie z Twoimi potrzebami.
Jakość|Dbamy o każdą partię|Malina jest delikatna. Dlatego odpowiedzialnie przygotowujemy każdą partię.
Współpraca|Z kim pracujemy|Odbiorcy|Partie mrożonych malin po uzgodnieniu.|Dystrybutorzy|Opakowania i ilości dopasowane do Twoich kanałów.|Przetwórcy|Mrożone maliny do Twojej produkcji.
Kontakt|Zamów maliny|Napisz lub zadzwoń. Warunki i dostawę ustalamy indywidualnie.
Imię|Firma|Telefon lub e-mail|Produkt i ilość|Wyślij zamówienie|Wysyłanie…|Dziękujemy! Zamówienie zostało wysłane.|Błąd. Spróbuj ponownie.|Formularz nie jest jeszcze podłączony. Nic nie wysłano.|Maliny|Telefon|E-mail do zamówień|Napisz do nas|Kopiuj adres|Adres skopiowany ✓|Podaj w wiadomości|Opakowanie|Ilość|Miasto dostawy`,
cs:`Maliny · Energy Resource|Energy Resource|Dodávky po Evropě|Mražené maliny|Mražené maliny po celé Evropě.|Objednat
Kdo jsme|Energy Resource dodává mražené maliny firmám po celé Evropě.
Produkty|Mražené maliny|Ke zpracování a dodávkám podle vašich potřeb.
Kvalita|Péče o každou šarži|Malina je křehká. Proto každou šarži připravujeme zodpovědně.
Partnerství|S kým spolupracujeme|Odběratelé|Šarže mražených malin po dohodě.|Distributoři|Balení a objem podle vašich prodejních kanálů.|Zpracovatelé|Mražené maliny pro vaši výrobu.
Kontakty|Objednejte maliny|Napište nebo zavolejte. Podmínky a dopravu domlouváme individuálně.
Jméno|Firma|Telefon nebo e-mail|Produkt a množství|Odeslat objednávku|Odesílání…|Děkujeme! Objednávka byla odeslána.|Chyba. Zkuste to znovu.|Formulář zatím není připojen. Nic nebylo odesláno.|Maliny|Telefon|E-mail pro objednávky|Napište nám|Kopírovat adresu|Adresa zkopírována ✓|Uveďte v e-mailu|Balení|Množství|Město dodání`,
sk:`Maliny · Energy Resource|Energy Resource|Dodávky po Európe|Mrazené maliny|Mrazené maliny po celej Európe.|Objednať
Kto sme|Energy Resource dodáva mrazené maliny firmám po celej Európe.
Produkty|Mrazené maliny|Na spracovanie a dodávky podľa vašich potrieb.
Kvalita|Starostlivosť o každú šaržu|Malina je krehká. Preto každú šaržu pripravujeme zodpovedne.
Partnerstvo|S kým spolupracujeme|Odberatelia|Šarže mrazených malín po dohode.|Distribútori|Balenie a objem podľa vašich predajných kanálov.|Spracovatelia|Mrazené maliny pre vašu výrobu.
Kontakty|Objednajte maliny|Napíšte alebo zavolajte. Podmienky a dopravu dohadujeme individuálne.
Meno|Firma|Telefón alebo e-mail|Produkt a množstvo|Odoslať objednávku|Odosielanie…|Ďakujeme! Objednávka bola odoslaná.|Chyba. Skúste to znova.|Formulár zatiaľ nie je pripojený. Nič sa neodoslalo.|Maliny|Telefón|E-mail na objednávky|Napíšte nám|Kopírovať adresu|Adresa skopírovaná ✓|Uveďte v e-maile|Balenie|Množstvo|Mesto dodania`,
de:`Himbeeren · Energy Resource|Energy Resource|Lieferungen in Europa|Tiefgekühlte Himbeeren|Tiefkühlhimbeeren für ganz Europa.|Bestellen
Wer wir sind|Energy Resource beliefert Geschäftskunden in ganz Europa mit Tiefkühlhimbeeren.
Produkte|Tiefkühlhimbeeren|Zur Verarbeitung und Lieferung nach Ihrem Bedarf.
Qualität|Sorgfalt bei jeder Charge|Die Himbeere ist empfindlich. Deshalb bereiten wir jede Charge verantwortungsvoll vor.
Partnerschaft|Mit wem wir arbeiten|Abnehmer|Chargen tiefgekühlter Himbeeren nach Vereinbarung.|Distributoren|Verpackung und Menge passend zu Ihren Vertriebswegen.|Verarbeiter|Tiefkühlhimbeeren für Ihre Produktion.
Kontakt|Himbeeren bestellen|Schreiben Sie uns oder rufen Sie an. Konditionen und Lieferung stimmen wir individuell ab.
Name|Firma|Telefon oder E-Mail|Produkt und Menge|Bestellung senden|Wird gesendet…|Danke! Ihre Bestellung wurde gesendet.|Fehler. Bitte erneut versuchen.|Das Formular ist noch nicht angebunden. Nichts wurde gesendet.|Himbeeren|Telefon|E-Mail für Bestellungen|Schreiben Sie uns|Adresse kopieren|Adresse kopiert ✓|Bitte angeben|Verpackung|Menge|Lieferort`,
nl:`Frambozen · Energy Resource|Energy Resource|Levering in Europa|Diepvriesframbozen|Diepvriesframbozen in heel Europa.|Bestellen
Wie we zijn|Energy Resource levert diepvriesframbozen aan bedrijven in heel Europa.
Producten|Diepvriesframbozen|Voor verwerking en levering op maat van uw wensen.
Kwaliteit|Aandacht voor elke partij|De framboos is kwetsbaar. Daarom bereiden we elke partij zorgvuldig voor.
Samenwerking|Met wie we werken|Afnemers|Partijen diepvriesframbozen in overleg.|Distributeurs|Verpakking en volume passend bij uw afzetkanalen.|Verwerkers|Diepvriesframbozen voor uw productie.
Contact|Bestel frambozen|Mail of bel ons. Voorwaarden en levering spreken we individueel af.
Naam|Bedrijf|Telefoon of e-mail|Product en hoeveelheid|Bestelling versturen|Versturen…|Bedankt! Uw bestelling is verzonden.|Er ging iets mis. Probeer opnieuw.|Het formulier is nog niet gekoppeld. Er is niets verzonden.|Frambozen|Telefoon|E-mail voor bestellingen|Schrijf ons|Adres kopiëren|Adres gekopieerd ✓|Vermeld in uw e-mail|Verpakking|Hoeveelheid|Plaats van levering`,
fr:`Framboises · Energy Resource|Energy Resource|Livraison en Europe|Framboises surgelées|Framboises surgelées dans toute l’Europe.|Commander
Qui sommes-nous|Energy Resource fournit des framboises surgelées aux professionnels dans toute l’Europe.
Produits|Framboises surgelées|Pour la transformation et des livraisons adaptées à vos besoins.
Qualité|Un soin pour chaque lot|La framboise est délicate. C’est pourquoi nous préparons chaque lot avec rigueur.
Partenariat|Avec qui nous travaillons|Acheteurs|Lots de framboises surgelées sur accord.|Distributeurs|Conditionnement et volume adaptés à vos circuits.|Transformateurs|Des framboises surgelées pour votre production.
Contact|Commandez des framboises|Écrivez-nous ou appelez-nous. Les conditions et la livraison sont convenues au cas par cas.
Nom|Société|Téléphone ou e-mail|Produit et quantité|Envoyer la commande|Envoi…|Merci ! Votre commande a été envoyée.|Une erreur est survenue. Réessayez.|Le formulaire n’est pas encore connecté. Rien n’a été envoyé.|Framboises|Téléphone|E-mail pour les commandes|Écrivez-nous|Copier l’adresse|Adresse copiée ✓|À préciser dans l’e-mail|Conditionnement|Quantité|Ville de livraison`,
sr:`Maline · Energy Resource|Energy Resource|Isporuke po Evropi|Smrznute maline|Smrznute maline širom Evrope.|Naručite
Ko smo mi|Energy Resource isporučuje smrznute maline firmama širom Evrope.
Proizvodi|Smrznute maline|Za preradu i isporuke prema vašim potrebama.
Kvalitet|Pažnja za svaku partiju|Malina je osetljiva. Zato odgovorno pripremamo svaku partiju.
Partnerstvo|Sa kim radimo|Kupci|Partije smrznutih malina po dogovoru.|Distributeri|Pakovanje i količina prilagođeni vašim kanalima prodaje.|Prerađivači|Smrznute maline za vašu proizvodnju.
Kontakt|Naručite maline|Pišite nam ili nas pozovite. Uslove i isporuku dogovaramo individualno.
Ime|Firma|Telefon ili imejl|Proizvod i količina|Pošaljite porudžbinu|Slanje…|Hvala! Porudžbina je poslata.|Greška. Pokušajte ponovo.|Obrazac još nije povezan. Ništa nije poslato.|Maline|Telefon|Imejl za porudžbine|Pišite nam|Kopiraj adresu|Adresa je kopirana ✓|Navedite u poruci|Pakovanje|Količina|Grad isporuke`};
const BTN={'bg': ['Обадете се', 'Пишете в WhatsApp'], 'uk': ['Зателефонувати', 'Написати у WhatsApp'], 'en': ['Call us', 'Message on WhatsApp'], 'ru': ['Позвонить', 'Написать в WhatsApp'], 'pl': ['Zadzwoń', 'Napisz na WhatsApp'], 'cs': ['Zavolat', 'Napsat na WhatsApp'], 'sk': ['Zavolať', 'Napísať na WhatsApp'], 'de': ['Anrufen', 'Per WhatsApp schreiben'], 'nl': ['Bel ons', 'Stuur een WhatsApp'], 'fr': ['Appeler', 'Écrire sur WhatsApp'], 'sr': ['Pozovite', 'Pišite na WhatsApp']};
const BERRY={"cherry": {"bg": {"tab": "Вишна", "word": "Вишни", "h1": "Замразени вишни", "sub": "Замразени вишни за цяла Европа.", "who": "Енърджи Ресурс доставя замразени вишни за бизнеса в цяла Европа.", "carep": "Вишната изисква грижа. Затова подхождаме отговорно към подготовката на всяка партида.", "c1p": "Партиди замразени вишни по договорка.", "c3p": "Замразени вишни за вашето производство.", "ordert": "Поръчайте вишни", "frozen": "Замразени вишни"}, "uk": {"tab": "Вишня", "word": "Вишня", "h1": "Заморожена вишня", "sub": "Заморожена вишня по всій Європі.", "who": "Енерджі Ресурс постачає заморожену вишню для бізнесу по всій Європі.", "carep": "Ягода делікатна. Тому ми відповідально готуємо кожну партію.", "c1p": "Партії замороженої вишні за домовленістю.", "c3p": "Заморожена вишня для вашого виробництва.", "ordert": "Замовте вишню", "frozen": "Заморожена вишня"}, "en": {"tab": "Cherry", "word": "Cherry", "h1": "Frozen cherries", "sub": "Frozen cherries across Europe.", "who": "Energy Resource supplies frozen cherries to businesses across Europe.", "carep": "The fruit is delicate, so we prepare every batch responsibly.", "c1p": "Batches of frozen cherries by agreement.", "c3p": "Frozen cherries for your production.", "ordert": "Order cherries", "frozen": "Frozen cherries"}, "ru": {"tab": "Вишня", "word": "Вишня", "h1": "Замороженная вишня", "sub": "Замороженная вишня по всей Европе.", "who": "Энерджи Ресурс поставляет замороженную вишню для бизнеса по всей Европе.", "carep": "Ягода деликатна. Поэтому мы ответственно готовим каждую партию.", "c1p": "Партии замороженной вишни по договорённости.", "c3p": "Замороженная вишня для вашего производства.", "ordert": "Закажите вишню", "frozen": "Замороженная вишня"}, "pl": {"tab": "Wiśnia", "word": "Wiśnie", "h1": "Mrożone wiśnie", "sub": "Mrożone wiśnie w całej Europie.", "who": "Energy Resource dostarcza mrożone wiśnie dla firm w całej Europie.", "carep": "Wiśnia jest delikatna. Dlatego odpowiedzialnie przygotowujemy każdą partię.", "c1p": "Partie mrożonych wiśni po uzgodnieniu.", "c3p": "Mrożone wiśnie do Twojej produkcji.", "ordert": "Zamów wiśnie", "frozen": "Mrożone wiśnie"}, "cs": {"tab": "Višně", "word": "Višně", "h1": "Mražené višně", "sub": "Mražené višně po celé Evropě.", "who": "Energy Resource dodává mražené višně firmám po celé Evropě.", "carep": "Višeň je křehká. Proto každou šarži připravujeme zodpovědně.", "c1p": "Šarže mražených višní po dohodě.", "c3p": "Mražené višně pro vaši výrobu.", "ordert": "Objednejte višně", "frozen": "Mražené višně"}, "sk": {"tab": "Višne", "word": "Višne", "h1": "Mrazené višne", "sub": "Mrazené višne po celej Európe.", "who": "Energy Resource dodáva mrazené višne firmám po celej Európe.", "carep": "Višňa je krehká. Preto každú šaržu pripravujeme zodpovedne.", "c1p": "Šarže mrazených višní po dohode.", "c3p": "Mrazené višne pre vašu výrobu.", "ordert": "Objednajte višne", "frozen": "Mrazené višne"}, "de": {"tab": "Kirschen", "word": "Kirschen", "h1": "Tiefgekühlte Kirschen", "sub": "Tiefgekühlte Kirschen für ganz Europa.", "who": "Energy Resource beliefert Geschäftskunden in ganz Europa mit tiefgekühlten Kirschen.", "carep": "Die Kirsche ist empfindlich. Deshalb bereiten wir jede Charge verantwortungsvoll vor.", "c1p": "Chargen tiefgekühlter Kirschen nach Vereinbarung.", "c3p": "Tiefgekühlte Kirschen für Ihre Produktion.", "ordert": "Kirschen bestellen", "frozen": "Tiefgekühlte Kirschen"}, "nl": {"tab": "Kersen", "word": "Kersen", "h1": "Diepvrieskersen", "sub": "Diepvrieskersen in heel Europa.", "who": "Energy Resource levert diepvrieskersen aan bedrijven in heel Europa.", "carep": "De kers is kwetsbaar. Daarom bereiden we elke partij zorgvuldig voor.", "c1p": "Partijen diepvrieskersen in overleg.", "c3p": "Diepvrieskersen voor uw productie.", "ordert": "Bestel kersen", "frozen": "Diepvrieskersen"}, "fr": {"tab": "Cerises", "word": "Cerises", "h1": "Cerises surgelées", "sub": "Cerises surgelées dans toute l’Europe.", "who": "Energy Resource fournit des cerises surgelées aux professionnels dans toute l’Europe.", "carep": "La cerise est délicate. C’est pourquoi nous préparons chaque lot avec rigueur.", "c1p": "Lots de cerises surgelées sur accord.", "c3p": "Des cerises surgelées pour votre production.", "ordert": "Commandez des cerises", "frozen": "Cerises surgelées"}, "sr": {"tab": "Višnja", "word": "Višnje", "h1": "Smrznute višnje", "sub": "Smrznute višnje širom Evrope.", "who": "Energy Resource isporučuje smrznute višnje firmama širom Evrope.", "carep": "Višnja je osetljiva. Zato odgovorno pripremamo svaku partiju.", "c1p": "Partije smrznutih višanja po dogovoru.", "c3p": "Smrznute višnje za vašu proizvodnju.", "ordert": "Naručite višnje", "frozen": "Smrznute višnje"}}, "straw": {"bg": {"tab": "Ягода", "word": "Ягоди", "h1": "Замразени ягоди", "sub": "Замразени ягоди за цяла Европа.", "who": "Енърджи Ресурс доставя замразени ягоди за бизнеса в цяла Европа.", "carep": "Ягодата е деликатна. Затова подхождаме отговорно към подготовката на всяка партида.", "c1p": "Партиди замразени ягоди по договорка.", "c3p": "Замразени ягоди за вашето производство.", "ordert": "Поръчайте ягоди", "frozen": "Замразени ягоди"}, "uk": {"tab": "Полуниця", "word": "Полуниця", "h1": "Заморожена полуниця", "sub": "Заморожена полуниця по всій Європі.", "who": "Енерджі Ресурс постачає заморожену полуницю для бізнесу по всій Європі.", "carep": "Ягода делікатна. Тому ми відповідально готуємо кожну партію.", "c1p": "Партії замороженої полуниці за домовленістю.", "c3p": "Заморожена полуниця для вашого виробництва.", "ordert": "Замовте полуницю", "frozen": "Заморожена полуниця"}, "en": {"tab": "Strawberry", "word": "Strawberry", "h1": "Frozen strawberries", "sub": "Frozen strawberries across Europe.", "who": "Energy Resource supplies frozen strawberries to businesses across Europe.", "carep": "The berry is delicate, so we prepare every batch responsibly.", "c1p": "Batches of frozen strawberries by agreement.", "c3p": "Frozen strawberries for your production.", "ordert": "Order strawberries", "frozen": "Frozen strawberries"}, "ru": {"tab": "Клубника", "word": "Клубника", "h1": "Замороженная клубника", "sub": "Замороженная клубника по всей Европе.", "who": "Энерджи Ресурс поставляет замороженную клубнику для бизнеса по всей Европе.", "carep": "Ягода деликатна. Поэтому мы ответственно готовим каждую партию.", "c1p": "Партии замороженной клубники по договорённости.", "c3p": "Замороженная клубника для вашего производства.", "ordert": "Закажите клубнику", "frozen": "Замороженная клубника"}, "pl": {"tab": "Truskawka", "word": "Truskawki", "h1": "Mrożone truskawki", "sub": "Mrożone truskawki w całej Europie.", "who": "Energy Resource dostarcza mrożone truskawki dla firm w całej Europie.", "carep": "Truskawka jest delikatna. Dlatego odpowiedzialnie przygotowujemy każdą partię.", "c1p": "Partie mrożonych truskawek po uzgodnieniu.", "c3p": "Mrożone truskawki do Twojej produkcji.", "ordert": "Zamów truskawki", "frozen": "Mrożone truskawki"}, "cs": {"tab": "Jahody", "word": "Jahody", "h1": "Mražené jahody", "sub": "Mražené jahody po celé Evropě.", "who": "Energy Resource dodává mražené jahody firmám po celé Evropě.", "carep": "Jahoda je křehká. Proto každou šarži připravujeme zodpovědně.", "c1p": "Šarže mražených jahod po dohodě.", "c3p": "Mražené jahody pro vaši výrobu.", "ordert": "Objednejte jahody", "frozen": "Mražené jahody"}, "sk": {"tab": "Jahody", "word": "Jahody", "h1": "Mrazené jahody", "sub": "Mrazené jahody po celej Európe.", "who": "Energy Resource dodáva mrazené jahody firmám po celej Európe.", "carep": "Jahoda je krehká. Preto každú šaržu pripravujeme zodpovedne.", "c1p": "Šarže mrazených jahôd po dohode.", "c3p": "Mrazené jahody pre vašu výrobu.", "ordert": "Objednajte jahody", "frozen": "Mrazené jahody"}, "de": {"tab": "Erdbeeren", "word": "Erdbeeren", "h1": "Tiefgekühlte Erdbeeren", "sub": "Tiefkühlerdbeeren für ganz Europa.", "who": "Energy Resource beliefert Geschäftskunden in ganz Europa mit Tiefkühlerdbeeren.", "carep": "Die Erdbeere ist empfindlich. Deshalb bereiten wir jede Charge verantwortungsvoll vor.", "c1p": "Chargen tiefgekühlter Erdbeeren nach Vereinbarung.", "c3p": "Tiefkühlerdbeeren für Ihre Produktion.", "ordert": "Erdbeeren bestellen", "frozen": "Tiefgekühlte Erdbeeren"}, "nl": {"tab": "Aardbeien", "word": "Aardbeien", "h1": "Diepvriesaardbeien", "sub": "Diepvriesaardbeien in heel Europa.", "who": "Energy Resource levert diepvriesaardbeien aan bedrijven in heel Europa.", "carep": "De aardbei is kwetsbaar. Daarom bereiden we elke partij zorgvuldig voor.", "c1p": "Partijen diepvriesaardbeien in overleg.", "c3p": "Diepvriesaardbeien voor uw productie.", "ordert": "Bestel aardbeien", "frozen": "Diepvriesaardbeien"}, "fr": {"tab": "Fraises", "word": "Fraises", "h1": "Fraises surgelées", "sub": "Fraises surgelées dans toute l’Europe.", "who": "Energy Resource fournit des fraises surgelées aux professionnels dans toute l’Europe.", "carep": "La fraise est délicate. C’est pourquoi nous préparons chaque lot avec rigueur.", "c1p": "Lots de fraises surgelées sur accord.", "c3p": "Des fraises surgelées pour votre production.", "ordert": "Commandez des fraises", "frozen": "Fraises surgelées"}, "sr": {"tab": "Jagoda", "word": "Jagode", "h1": "Smrznute jagode", "sub": "Smrznute jagode širom Evrope.", "who": "Energy Resource isporučuje smrznute jagode firmama širom Evrope.", "carep": "Jagoda je osetljiva. Zato odgovorno pripremamo svaku partiju.", "c1p": "Partije smrznutih jagoda po dogovoru.", "c3p": "Smrznute jagode za vašu proizvodnju.", "ordert": "Naručite jagode", "frozen": "Smrznute jagode"}}};
const RTAB={"bg": "Малина", "uk": "Малина", "en": "Raspberry", "ru": "Малина", "pl": "Malina", "cs": "Maliny", "sk": "Maliny", "de": "Himbeeren", "nl": "Frambozen", "fr": "Framboises", "sr": "Malina"};
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);let L;
function setLang(l){L=Object.fromEntries(T[l].split(/[|\n]/).map((v,i)=>[KEYS[i],v]));Object.assign(L,BERRY[document.documentElement.dataset.b]?.[l]);
$$('[data-tab]').forEach(e=>{const b=e.dataset.tab;e.textContent=b==='rasp'?RTAB[l]:BERRY[b][l].tab;e.classList.toggle('on',b===document.documentElement.dataset.b)});
$$('[data-i]').forEach(e=>e.textContent=L[e.dataset.i]);[$('.call').textContent,$('.wa').textContent]=BTN[l];
$$('[data-ph]').forEach(e=>{e.placeholder=L[e.dataset.ph];e.setAttribute('aria-label',L[e.dataset.ph])});
const st=$('.statement');st.replaceChildren(...L.who.split(' ').flatMap((w,i)=>{const s=document.createElement('span');s.textContent=w;return i?[' ',s]:[s]}));$('#langs').value=l;if(typeof mailLink==='function')mailLink();window.onLang?.(l);chooser(l);fit()}
// berry chooser under the first screen
const PICK={bg:'Нашите плодове',uk:'Наші ягоди',en:'Our berries',ru:'Наши ягоды',pl:'Nasze owoce',cs:'Naše ovoce',sk:'Naše ovocie',de:'Unsere Früchte',nl:'Ons fruit',fr:'Nos fruits',sr:'Naše voće'};
// berry choice: photo cards at the very top, names only at the bottom
function chooser(l){const hero=document.querySelector('.hero'),main=document.querySelector('main');if(!hero||!main)return;
let box=document.querySelector('.pick'),low=document.querySelector('.pick-low');
if(!box){hero.id='berry';const dir=hero.querySelector('img').getAttribute('src').replace(/[a-z]+-hero-m\.webp.*/,'');
const tabs=[...document.querySelectorAll('.tabs a')],link=(a,inner)=>`<a data-pick="${a.dataset.tab}" data-dir="${dir}" href="${a.getAttribute('href')}">${inner}<span></span></a>`;
box=document.createElement('section');box.className='pick';hero.before(box);
box.innerHTML='<p class="eye"></p><div>'+tabs.map(a=>link(a,`<img src="${dir}${a.dataset.tab}-thumb.webp" width="480" height="853" alt="" draggable="false">`)).join('')+'</div>';
low=document.createElement('section');low.className='pick-low';main.append(low);
low.innerHTML='<p class="eye"></p><nav>'+tabs.map(a=>link(a,'')).join('')+'</nav>';
[box,low,document.querySelector('.tabs')].forEach(e=>e.addEventListener('click',go));
const head=document.querySelector('header');const bar=head.querySelector('.tabs');
// hide the tabs at once on load, without the fade, so they never flash over the cards
bar.style.transition='none';head.classList.toggle('at-pick',scrollY<1);getComputedStyle(bar).opacity;bar.style.transition='';
if('IntersectionObserver' in window)new IntersectionObserver(([e])=>head.classList.toggle('at-pick',e.isIntersecting),{rootMargin:'-140px 0px 0px 0px'}).observe(box);
arrive()}
[box,low].forEach(e=>e.querySelector('.eye').textContent=PICK[l]);
document.querySelectorAll('[data-pick]').forEach(a=>{const b=a.dataset.pick;a.querySelector('span').textContent=b==='rasp'?RTAB[l]:BERRY[b][l].tab;a.classList.toggle('on',b===document.documentElement.dataset.b)})}
// a plain page change; only the place on screen is remembered
function go(e){const a=e.target.closest('[data-pick],[data-tab]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;
if(a.classList.contains('on'))e.preventDefault();else keep(a)}
// every berry page has the same blocks, so remember which one was on screen and where
function keep(a){const all=[...document.querySelector('main').children];
const sec=a.closest('.pick,.pick-low')||all.filter(x=>x.getBoundingClientRect().top<=1).pop()||all[0];
const k={i:all.indexOf(sec),top:sec.getBoundingClientRect().top,t:Date.now()};
try{sessionStorage.setItem('keep',JSON.stringify(k))}catch{}}
function arrive(){let k;try{k=JSON.parse(sessionStorage.getItem('keep'));sessionStorage.removeItem('keep')}catch{}
if(!k||Date.now()-k.t>15000)return;
if('scrollRestoration' in history)history.scrollRestoration='manual';
let moved=false;['wheel','touchstart','keydown'].forEach(n=>addEventListener(n,()=>moved=true,{once:true,passive:true}));
const back=()=>{const sec=document.querySelector('main').children[k.i];if(sec&&!moved)scrollTo({top:scrollY+sec.getBoundingClientRect().top-k.top,behavior:'instant'})};
requestAnimationFrame(back);addEventListener('load',back,{once:true});document.fonts?.ready.then(()=>requestAnimationFrame(back));}
function fit(){
// long words (Dutch, German) shrink the heading until it fits the screen
$$('h1,h2').forEach(h=>{h.style.fontSize='';let n=parseFloat(getComputedStyle(h).fontSize);while(h.clientWidth&&h.scrollWidth>h.clientWidth+1&&n>22)h.style.fontSize=--n+'px'});
const w=$('.word');w.style.fontSize='100px';w.style.fontSize=Math.min(260,100*(w.clientWidth-32)/w.firstChildWidth())+'px'}
HTMLElement.prototype.firstChildWidth=function(){const r=document.createRange();r.selectNodeContents(this);return r.getBoundingClientRect().width};
const sel=document.createElement('select');sel.setAttribute('aria-label','Language');
for(const l in T)sel.add(new Option(l==='uk'?'UA':l.toUpperCase(),l));
$('#langs').replaceWith(sel);sel.id='langs';// every language has its own address; the choice is remembered
sel.onchange=()=>{try{localStorage.setItem('lang',sel.value)}catch{};const d=document.documentElement.dataset;location.href=d.root+sel.value+'/'+d.p+(location.protocol==='file:'?'index.html':'')+location.hash};
const C=CONFIG,addr=$('.addr'),copy=$('.copy');
// e-mail, phone and WhatsApp
const call=$('.call'),wa=$('.wa');
if(C.phone){call.href='tel:'+C.phone;$('.num').textContent=C.phone.replace(/^(\+380)(\d\d)(\d{3})(\d{4})$/,'$1 $2 $3 $4')}else call.hidden=true;
if(C.whatsapp)wa.href='https://wa.me/'+C.whatsapp;else wa.hidden=true;
addr.textContent=C.email||'[EMAIL]';copy.disabled=!C.email;
function mailLink(){if(C.email)$('.write:not(.call):not(.wa)').href='mailto:'+C.email+'?subject='+encodeURIComponent(L.ordert)+'&body='+encodeURIComponent([L.t1,L.t2,L.t3].map(t=>t+': ').join('\n'))}
copy.onclick=async()=>{try{await navigator.clipboard.writeText(C.email);copy.textContent=L.copied;setTimeout(()=>copy.textContent=L.copy,2000)}catch{getSelection().selectAllChildren(addr)}};
setLang(document.documentElement.dataset.l);
document.fonts?.ready.then(fit);
let wide=innerWidth;addEventListener('resize',()=>{if(innerWidth!==wide){wide=innerWidth;fit()}});
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,head=$('header');
if(!still&&'IntersectionObserver' in window){
const io=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,n)=>{const t=e.target;t.style.transitionDelay=n*90+'ms';t.classList.remove('wait');io.unobserve(t);
t.addEventListener('transitionend',()=>t.style.transitionDelay='',{once:true})}),{rootMargin:'0px 0px -8% 0px'});
$$('.txt>:not(ul),.mail,.about>.word,.about>.eye').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add('wait');io.observe(e)}});
// parallax eases towards its target, and only for photos near the screen
const near=new Map();let running=false;
const tick=()=>{let moving=false;const h=innerHeight;
near.forEach((s,b)=>{const r=b.parentElement.getBoundingClientRect(),to=-((r.top+r.height/2-h/2)/(h+r.height))*60;
s.y=s.y===null?to:s.y+(to-s.y)*.14;if(Math.abs(to-s.y)>.1)moving=true;b.firstElementChild.style.transform=`translate3d(0,${s.y.toFixed(2)}px,0) scale(1.14)`});
const st=$('.statement'),words=st.children,k=(h*.92-st.getBoundingClientRect().top)/(h*.4)*words.length;
for(let i=0;i<words.length;i++)words[i].classList.toggle('dim',i>=k);
head.classList.toggle('solid',scrollY>h*.6);
if(moving)requestAnimationFrame(tick);else running=false};
const wake=()=>{if(!running){running=true;requestAnimationFrame(tick)}};
const seen=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?near.set(e.target,{y:null}):near.delete(e.target));wake()},{rootMargin:'20% 0px'});
$$('.bg').forEach(b=>seen.observe(b));
addEventListener('scroll',wake,{passive:true});addEventListener('resize',wake);wake()}
else $('header').classList.add('solid');
