const words = {
  card:['Meine Clubkarte','Моя клубна картка','My club card'],
  rules:['Clubregeln','Правила клубу','Club rules'],
  proposal:['Demo · Unverbindliche Vorschläge','Демо · Пропозиції для обговорення','Demo · Proposed benefits'],
  lead:['Ihr erster Aufenthalt öffnet die Tür zum Club. Für jede direkt gebuchte Nacht sammeln Sie {n} Clubpunkte.','Після першого проживання ви отримаєте запрошення до клубу. Кожна ніч із прямим бронюванням приносить {n} балів.','Your first stay earns an invitation to the club. Each night booked directly earns {n} points.'],
  active:['Sammeln Sie {n} Punkte pro direkt gebuchter Nacht und wählen Sie Ihre nächste Clubleistung.','За кожну ніч із прямим бронюванням ви отримуєте {n} балів. Виберіть готель і послугу, на яку хочете їх обміняти.','Earn {n} points per night booked directly. Choose a hotel to explore its rewards.'],
  invited:['Ihre Einladung liegt bereit','На вас чекає запрошення','Your invitation is ready'],
  join:['Einladung annehmen','Прийняти запрошення','Accept invitation'],
  add:['Aufenthalt testen','Додати проживання','Simulate a stay'],
  first:['Ersten Aufenthalt testen','Додати перше проживання','Simulate first stay'],
  member:['Mitglied','Учасник клубу','Member'],
  sample:['Musterkarte','Зразок картки','Sample card'],
  points:['Clubpunkte','Клубні бали','Club points'],
  inviteCard:['Einladung','Запрошення','Invitation'],
  tourLead:['Vom Königssee bis in die Rhön','Від Кенігзе до пагорбів Рену','From Königssee to the Rhön hills'],
  tourText:['Vier Hotels, vier Stempel und eine Einladung für zwei an den Clubtisch.','Чотири готелі, чотири відмітки й запрошення на двох за клубний стіл.','Four hotels, four stamps and an invitation for two to the club table.'],
  discover:['Grand Tour entdecken','Відкрити Grand Tour','Explore Grand Tour'],
  benefits:['Clubvorteile','Клубні привілеї','Club benefits'],
  choose:['Hotel wählen','Вибрати готель','Choose hotel'],
  spend:['Punkte einlösen','Обміняти бали','Redeem points'],
  lack:['Noch {n} Punkte','Бракує балів · {n}','{n} more points needed'],
  only:['Für Mitglieder','Для учасників клубу','Members only'],
  history:['Meine Reisen und Punkte','Мої подорожі й бали','My trips and points'],
  blank:['Hier erscheint Ihr erster Aufenthalt.','Тут з’явиться ваше перше проживання.','Your first stay will appear here.'],
  reset:['Demo zurücksetzen','Скинути демо','Reset demo'],
  clear:['Alle Testaufenthalte, Punkte und die Clubkarte in diesem Browser löschen?','Очистити тестову історію, бали та картку клубу в цьому браузері?','Clear test stays, points and the club card in this browser?'],
  storage:['Die Demo speichert Ihre Angaben nur in diesem Browser.','Демо зберігає дані лише в цьому браузері.','Demo data is saved in this browser only.'],
  noSave:['Speicher nicht verfügbar. Änderungen gelten bis zum Neuladen.','Сховище недоступне. Зміни діятимуть до оновлення сторінки.','Storage unavailable. Changes last until reload.'],
  migrated:['Frühere Testaufenthalte zählen für die Tour. Direkte Nächte wurden nach den Clubregeln neu bewertet.','Проживання з попереднього демо зараховано в тур. Бали за прямі бронювання обчислено за правилами клубу.','Earlier test stays count towards the tour. Direct nights were recalculated under the club rules.'],
  count:['Nächte (1–30)','Ночі (1–30)','Nights (1–30)'],
  direct:['Direkt beim Hotel','Напряму в готелі','Direct with the hotel'],
  platform:['Über ein Buchungsportal','Через платформу бронювання','Booking platform'],
  hotel:['Hotel','Готель','Hotel'],
  submit:['Testaufenthalt speichern','Зберегти тестове проживання','Save simulated stay'],
  stamp:['Neuer Stempel','Нова відмітка','New stamp'],
  close:['Schließen','Закрити','Close'],
  confirm:['Bestätigen','Підтвердити','Confirm'],
  joined:['Clubkarte aktiviert','Клубну картку активовано','Club card activated'],
  saved:['Aufenthalt hinzugefügt','Проживання додано','Stay added'],
  after:['Neuer Punktestand','Залишок балів','New balance'],
  demo:['Simulation. Hotels und Leistungen sind noch nicht bestätigt. Es wird keine Buchung ausgelöst.','Це симуляція. Участь готелів і послуги ще потребують погодження. Бронювання не створюється.','Simulation only. Hotel participation and services are pending approval. No booking is made.'],
  rule1:['Nach dem ersten Aufenthalt können Sie die Einladung annehmen. Die erste Direktbuchung zählt bereits mit. Eine Clubkarte gilt für alle vier Hotels.','Після першого проживання можна прийняти запрошення. Бали за перше пряме бронювання вже будуть на картці. Вона діє в усіх чотирьох готелях.','Accept your invitation after your first stay. Your first direct stay counts too. One card covers all four hotels.'],
  rule2:['Jede direkt gebuchte, bezahlte Nacht bringt nach der Abreise {n} Punkte. Mitglieder wählen damit eine Leistung im Hotel ihrer Wahl. Das Angebot variiert je nach Haus.','Після виїзду гість отримує {n} балів за кожну оплачену ніч із прямим бронюванням. Бали можна обміняти на послугу в будь-якому готелі мережі. Кожен готель має власний перелік послуг.','After checkout, each paid night booked directly earns {n} points. Redeem them for services at any of the four hotels. The selection varies by hotel.'],
  rule3:['Der erste Aufenthalt in jedem Haus zählt für die Grand Tour, auch über ein Portal. Für alle vier Stempel erhalten Mitglieder einmalig eine Einladung für zwei.','Перше проживання в кожному готелі дає відмітку Grand Tour, навіть за бронювання через платформу. За чотири різні відмітки учасник один раз отримує запрошення на двох.','The first stay at each hotel earns a stamp, including platform bookings. Four distinct stamps earn members a one-time invitation for two.'],
  poster:['Plakat öffnen','Відкрити постер','View poster'],
  route:['Eine Reise in vier Etappen oder vier einzelne Auszeiten. Starten Sie, wo Sie möchten.','Одна мандрівка з чотирма зупинками або чотири окремі поїздки. Почати можна будь-де.','One journey in four stages or four separate breaks. Start wherever you like.'],
  itinerary:['Die vier Stationen','Чотири зупинки','The four stops'],
  visited:['Besucht','Відвідано','Visited'],
  clubTable:['Am Stammtisch','За клубним столом','At the club table'],
  tableText:['Ein Abend für zwei mit Kaffee oder Wein und Reisegeschichten. Wer begleitet Sie an unseren Stammtisch?','Вечір для двох за кавою чи келихом вина. Візьміть із собою близьку людину й одну історію з подорожі.','An evening for two over coffee or wine. Bring a guest and one story from the road.'],
  claim:['Einladung öffnen','Відкрити запрошення','Open invitation'],
  ticket:['Einladung für zwei','Запрошення на двох','Invitation for two'],
  ready:['Ihre Grand Tour ist komplett.','Ви завершили Grand Tour.','Your Grand Tour is complete.'],
  stop:['Station','Зупинка','Stop'],
  toCard:['Zur Clubkarte','До клубної картки','Go to club card'],
  nights:['Nächte','Ночі','Nights'],
  complete:['Tour abgeschlossen','Тур завершено','Tour complete'],
  tryAgain:['Der Stand hat sich geändert. Bitte erneut versuchen.','Дані змінилися. Повторіть дію.','The balance has changed. Please try again.']
};

const places = {
  'sporthotel-schoenau': [
    ['Zwischen Fels und Wasser','Між скелями й водою','Between cliffs and water'],
    ['Beginnen Sie am Königssee. Vom Boot aus sehen Sie die roten Kuppeln von St. Bartholomä vor der steilen Felswand. Planen Sie den nächsten Tag für eine Wanderung im Nationalpark ein.','Почніть із Кенігзе. З човна видно червоні бані церкви Святого Варфоломія на тлі стрімких скель. Залиште ще день на прогулянку національним парком.','Start on Königssee. From the boat, watch the red domes of St. Bartholomä appear against the cliffs. Save a second day for a walk in the national park.']
  ],
  'bad-fuessing': [
    ['Ein Tag im warmen Wasser','День у термальних водах','A day in the thermal baths'],
    ['Nach den Bergen tut ein ruhiger Tag gut. Spazieren Sie durch den Kurpark und verbringen Sie den Nachmittag in einer Therme. Wer weiterziehen möchte, erkundet die Wege am Unteren Inn.','Після гір змініть темп. Вранці пройдіться курортним парком, а другу половину дня проведіть у термах. Для велопрогулянки оберіть доріжки вздовж нижньої течії Інну.','Slow down after the mountains. Walk through the spa gardens in the morning and spend the afternoon in a thermal bath. For a longer outing, cycle along the Lower Inn.']
  ],
  'jugend-hotel-nuernberg': [
    ['Über den Dächern der Altstadt','Над дахами старого міста','Above the rooftops'],
    ['Steigen Sie zur Kaiserburg hinauf und folgen Sie danach den Gassen hinunter zur Pegnitz. Bei Regen lohnt sich das Germanische Nationalmuseum. Im Jugend-Hotel finden auch Gruppen Platz.','Підніміться до імператорського замку, а звідти спустіться вуличками старого міста до Пегніцу. На дощовий день залиште Німецький національний музей. У Jugend-Hotel зручно зупинитися компанією.','Climb to the Imperial Castle and follow the old lanes down to the Pegnitz. Save the Germanisches Nationalmuseum for a rainy afternoon. The Jugend-Hotel also suits a group of friends.']
  ],
  'rhoener-land': [
    ['Weite am Horizont','Простір до обрію','A wider horizon'],
    ['Von Oberthulba geht es in die offenen Hügel der Rhön. Lassen Sie Zeit für einen Spaziergang über die Höhen und zum Abschluss für einen Kaffee in Bad Kissingen.','З Обертульби вирушайте на відкриті пагорби Рену. Тут варто залишити час для неспішної прогулянки хребтом, а завершити тур за кавою в Бад-Кіссінгені.','From Oberthulba, head for the open hills of the Rhön. Take a slow walk along a ridge, then end the tour with coffee in Bad Kissingen.']
  ]
};
