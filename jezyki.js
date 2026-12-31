/* Języki aplikacji. Każdy wiersz słownika: polski ~ angielski ~ niemiecki ~ hiszpański ~ włoski ~ francuski ~ rosyjski.
   Ukraiński, japoński i czeski są w pliku jezyki2.js, a portugalski, niderlandzki, turecki, słowacki i bułgarski w jezyki3.js, wiersz pod wierszem w tej samej kolejności.
   {} to dowolny tekst, {#} to liczba. Po zmianie pliku podnieś numer przy jezyki.js?v= w index.html. */
const JEZYKI={pl:['Polski','pl-PL'],en:['English','en-GB'],de:['Deutsch','de-DE'],es:['Español','es-ES'],it:['Italiano','it-IT'],fr:['Français','fr-FR'],ru:['Русский','ru-RU'],
 ...(typeof SLOWA2==='undefined'?{}:{uk:['Українська','uk-UA'],ja:['日本語','ja-JP'],cs:['Čeština','cs-CZ']}),
 ...(typeof SLOWA3==='undefined'?{}:{pt:['Português','pt-BR'],nl:['Nederlands','nl-NL'],tr:['Türkçe','tr-TR'],sk:['Slovenčina','sk-SK'],bg:['Български','bg-BG']})};
/* bez wyboru w ustawieniach: język telefonu, a gdy go nie mamy, angielski */
const TEL=(navigator.languages||[navigator.language||'pl']).map(x=>x.toLowerCase().split('-')[0]).find(x=>JEZYKI[x])||'en';
const jezyk=()=>JEZYKI[localStorage.jezyk]?localStorage.jezyk:TEL;

const SLOWA=`Mecze~Matches~Spiele~Partidos~Partite~Matchs~Матчи
Tabela~Table~Tabelle~Tabla~Classifica~Classement~Таблица
Mój klub~My club~Mein Klub~Mi club~Il mio club~Mon club~Мой клуб
Statystyki~Stats~Statistik~Estadísticas~Statistiche~Stats~Статистика
Kluby~Clubs~Klubs~Clubes~Club~Clubs~Клубы
Klub~Club~Klub~Club~Club~Club~Клуб
Łączenie…~Connecting…~Verbinden …~Conectando…~Connessione…~Connexion…~Подключение…
Bez internetu~Offline~Offline~Sin internet~Senza internet~Hors ligne~Нет интернета
Brak połączenia, ponawiam~No connection, retrying~Keine Verbindung, neuer Versuch~Sin conexión, reintentando~Connessione assente, nuovo tentativo~Pas de connexion, nouvelle tentative~Нет связи, пробуем снова
Odśwież~Refresh~Aktualisieren~Actualizar~Aggiorna~Actualiser~Обновить
Szukaj~Search~Suchen~Buscar~Cerca~Rechercher~Поиск
Ulubiony klub~Favourite club~Lieblingsklub~Club favorito~Club preferito~Club favori~Любимый клуб
Ustawienia~Settings~Einstellungen~Ajustes~Impostazioni~Réglages~Настройки
Szukaj klubu lub zawodnika~Search for a club or player~Klub oder Spieler suchen~Busca un club o jugador~Cerca un club o un giocatore~Cherche un club ou un joueur~Найти клуб или игрока
Główna nawigacja~Main navigation~Hauptnavigation~Navegación principal~Navigazione principale~Navigation principale~Главное меню
Dane:~Data:~Daten:~Datos:~Dati:~Données :~Данные:
. Wyniki na żywo mogą być opóźnione o kilka minut. Aplikacja nieoficjalna. Herby należą do klubów i pochodzą ze strony ligi.~. Live scores may be a few minutes late. Unofficial app. The crests belong to the clubs and come from the league website.~. Live-Ergebnisse können einige Minuten verzögert sein. Inoffizielle App. Die Wappen gehören den Klubs und stammen von der Website der Liga.~. Los resultados en directo pueden llegar con unos minutos de retraso. Aplicación no oficial. Los escudos pertenecen a los clubes y proceden de la web de la liga.~. I risultati in diretta possono arrivare con qualche minuto di ritardo. App non ufficiale. Gli stemmi appartengono ai club e provengono dal sito della lega.~. Les scores en direct peuvent avoir quelques minutes de retard. Application non officielle. Les logos appartiennent aux clubs et proviennent du site de la ligue.~. Счёт в прямом эфире может запаздывать на несколько минут. Неофициальное приложение. Эмблемы принадлежат клубам и взяты с сайта лиги.
Zainstaluj aplikację na ekranie głównym~Install the app on your home screen~App auf dem Startbildschirm installieren~Instala la aplicación en la pantalla de inicio~Installa l’app nella schermata Home~Installe l’application sur l’écran d’accueil~Установить приложение на главный экран
★ Klub~★ Club~★ Klub~★ Club~★ Club~★ Club~★ Клуб
Bez ulubionego~No favourite~Kein Lieblingsklub~Sin favorito~Nessun preferito~Aucun favori~Без любимого клуба
Nie udało się pobrać danych. Ponawiam automatycznie.~Could not load the data. Retrying automatically.~Daten konnten nicht geladen werden. Neuer Versuch läuft automatisch.~No se pudieron cargar los datos. Reintentando automáticamente.~Impossibile caricare i dati. Nuovo tentativo automatico.~Impossible de charger les données. Nouvelle tentative automatique.~Не удалось загрузить данные. Повторяем автоматически.
Nie udało się wczytać biblioteki bazy danych. Sprawdź internet i odśwież stronę.~Could not load the database library. Check your internet connection and refresh the page.~Die Datenbank-Bibliothek konnte nicht geladen werden. Prüfe die Internetverbindung und lade die Seite neu.~No se pudo cargar la biblioteca de la base de datos. Comprueba tu conexión y actualiza la página.~Impossibile caricare la libreria del database. Controlla la connessione e ricarica la pagina.~Impossible de charger la bibliothèque de la base de données. Vérifie ta connexion et recharge la page.~Не удалось загрузить библиотеку базы данных. Проверь интернет и обнови страницу.
godz. do ustalenia~time TBC~Uhrzeit offen~hora por confirmar~orario da definire~heure à confirmer~время уточняется
{} | {}~{} | {}~{} | {}~{} | {}~{} | {}~{} | {}~{} | {}
Wczoraj~Yesterday~Gestern~Ayer~Ieri~Hier~Вчера
Dziś~Today~Heute~Hoy~Oggi~Aujourd’hui~Сегодня
Jutro~Tomorrow~Morgen~Mañana~Domani~Demain~Завтра
Kolejka {#}~Round {#}~Spieltag {#}~Jornada {#}~Giornata {#}~Journée {#}~Тур {#}
Kolejka~Round~Spieltag~Jornada~Giornata~Journée~Тур
Ćwierćfinał~Quarter-final~Viertelfinale~Cuartos de final~Quarti di finale~Quart de finale~Четвертьфинал
Półfinał~Semi-final~Halbfinale~Semifinal~Semifinale~Demi-finale~Полуфинал
Finał~Final~Finale~Final~Finale~Finale~Финал
Mecz o 3. miejsce~3rd-place match~Spiel um Platz 3~Partido por el 3.er puesto~Finale 3º posto~Match pour la 3e place~Матч за 3-е место
Mecz o {#}. miejsce~{#}th-place match~Spiel um Platz {#}~Partido por el {#}.º puesto~Finale {#}º posto~Match pour la {#}e place~Матч за {#}-е место
Najbliższy mecz: {}~Next match: {}~Nächstes Spiel: {}~Próximo partido: {}~Prossima partita: {}~Prochain match : {}~Следующий матч: {}
dziś~today~heute~hoy~oggi~aujourd’hui~сегодня
jutro~tomorrow~morgen~mañana~domani~demain~завтра
Dziś {#} mecz~{#} match today~Heute {#} Spiel~Hoy {#} partido~Oggi {#} partita~{#} match aujourd’hui~Сегодня {#} матч
Dziś {#} mecze~{#} matches today~Heute {#} Spiele~Hoy {#} partidos~Oggi {#} partite~{#} matchs aujourd’hui~Сегодня {#} матча
Dziś {#} meczów~{#} matches today~Heute {#} Spiele~Hoy {#} partidos~Oggi {#} partite~{#} matchs aujourd’hui~Сегодня {#} матчей
Sezon {}~Season {}~Saison {}~Temporada {}~Stagione {}~Saison {}~Сезон {}
Najlepsi zawodnicy ligi~The league's best players~Die besten Spieler der Liga~Los mejores jugadores de la liga~I migliori giocatori del campionato~Les meilleurs joueurs du championnat~Лучшие игроки лиги
{#} drużyn TAURON Ligi Mężczyzn~{#} teams in TAURON Liga Mężczyzn~{#} Teams der TAURON Liga Mężczyzn~{#} equipos de la TAURON Liga Mężczyzn~{#} squadre della TAURON Liga Mężczyzn~{#} équipes de la TAURON Liga Mężczyzn~{#} команд TAURON Liga Mężczyzn
Wybierz klub, któremu kibicujesz~Choose the club you support~Wähle deinen Klub~Elige el club al que apoyas~Scegli il club per cui fai il tifo~Choisis le club que tu soutiens~Выбери клуб, за который болеешь
Najbliższe~Upcoming~Nächste~Próximos~Prossime~À venir~Ближайшие
Wyniki~Results~Ergebnisse~Resultados~Risultati~Résultats~Результаты
Na żywo ({#})~Live ({#})~Live ({#})~En directo ({#})~In diretta ({#})~En direct ({#})~Live ({#})
Na żywo: {#}~Live: {#}~Live: {#}~En directo: {#}~In diretta: {#}~En direct : {#}~Live: {#}
Pokaż wszystkie ({#})~Show all ({#})~Alle anzeigen ({#})~Mostrar todos ({#})~Mostra tutte ({#})~Tout afficher ({#})~Показать все ({#})
Koniec~Finished~Beendet~Finalizado~Terminata~Terminé~Завершён
Czeka na wynik~Awaiting result~Ergebnis folgt~Esperando resultado~In attesa del risultato~En attente du résultat~Ждём результат
Ostatni znany wynik~Last known score~Letzter bekannter Stand~Último resultado conocido~Ultimo risultato noto~Dernier score connu~Последний известный счёт
Przed meczem~Upcoming~Vor dem Spiel~Por jugar~Da giocare~À jouer~Не начался
NA ŻYWO~LIVE~LIVE~EN DIRECTO~IN DIRETTA~EN DIRECT~LIVE
NA ŻYWO, set {#}~LIVE, set {#}~LIVE, Satz {#}~EN DIRECTO, set {#}~IN DIRETTA, set {#}~EN DIRECT, set {#}~LIVE, сет {#}
LIVE, set {#}~LIVE, set {#}~LIVE, Satz {#}~EN DIRECTO, set {#}~IN DIRETTA, set {#}~EN DIRECT, set {#}~LIVE, сет {#}
Sety~Sets~Sätze~Sets~Set~Sets~Сеты
Punkty~Points~Punkte~Puntos~Punti~Points~Очки
Brak meczów. Wybierz „Wyniki” albo inną kolejkę.~No matches. Choose “Results” or another round.~Keine Spiele. Wähle „Ergebnisse“ oder einen anderen Spieltag.~No hay partidos. Elige «Resultados» u otra jornada.~Nessuna partita. Scegli «Risultati» o un’altra giornata.~Aucun match. Choisis « Résultats » ou une autre journée.~Матчей нет. Выбери «Результаты» или другой тур.
Wczytuję mecze…~Loading matches…~Spiele werden geladen …~Cargando partidos…~Caricamento partite…~Chargement des matchs…~Загружаем матчи…
Wczytuję mecz…~Loading match…~Spiel wird geladen …~Cargando partido…~Caricamento partita…~Chargement du match…~Загружаем матч…
Wczytuję tabelę…~Loading table…~Tabelle wird geladen …~Cargando tabla…~Caricamento classifica…~Chargement du classement…~Загружаем таблицу…
Wczytuję statystyki…~Loading stats…~Statistik wird geladen …~Cargando estadísticas…~Caricamento statistiche…~Chargement des stats…~Загружаем статистику…
Wczytuję zawodnika…~Loading player…~Spieler wird geladen …~Cargando jugador…~Caricamento giocatore…~Chargement du joueur…~Загружаем игрока…
Wczytuję kluby…~Loading clubs…~Klubs werden geladen …~Cargando clubes…~Caricamento club…~Chargement des clubs…~Загружаем клубы…
Wczytuję…~Loading…~Wird geladen …~Cargando…~Caricamento…~Chargement…~Загружаем…
Nie ma takiego meczu.~There is no such match.~Dieses Spiel gibt es nicht.~Ese partido no existe.~Questa partita non esiste.~Ce match n’existe pas.~Такого матча нет.
Wszystkie mecze~All matches~Alle Spiele~Todos los partidos~Tutte le partite~Tous les matchs~Все матчи
Wróć~Back~Zurück~Volver~Indietro~Retour~Назад
Podsumowanie~Summary~Übersicht~Resumen~Riepilogo~Résumé~Обзор
Statystyki zawodników~Player stats~Spielerstatistik~Estadísticas de jugadores~Statistiche giocatori~Stats des joueurs~Статистика игроков
Ustawienie~Line-up~Aufstellung~Alineación~Formazione~Composition~Состав
Przebieg punktowy~Point by point~Punktverlauf~Punto a punto~Punto a punto~Point par point~Ход матча
Informacje~Info~Infos~Información~Info~Infos~Информация
Atak %~Attack %~Angriff %~Ataque %~Attacco %~Attaque %~Атака %
Bloki~Blocks~Blocks~Bloqueos~Muri~Contres~Блоки
Asy~Aces~Asse~Aces~Ace~Aces~Эйсы
Błędy własne~Errors~Eigenfehler~Errores propios~Errori~Fautes directes~Ошибки
Przyjęcie %~Reception %~Annahme %~Recepción %~Ricezione %~Réception %~Приём %
Statystyki zawodników nie dotarły jeszcze do bazy.~Player stats have not arrived yet.~Die Spielerstatistik ist noch nicht da.~Las estadísticas de los jugadores aún no han llegado.~Le statistiche dei giocatori non sono ancora arrivate.~Les stats des joueurs ne sont pas encore arrivées.~Статистика игроков ещё не поступила.
Dla tego meczu nie ma w bazie statystyk zawodników.~There are no player stats for this match.~Für dieses Spiel gibt es keine Spielerstatistik.~No hay estadísticas de jugadores de este partido.~Per questa partita non ci sono statistiche dei giocatori.~Il n’y a pas de stats des joueurs pour ce match.~Для этого матча нет статистики игроков.
Momentum, set {#}~Momentum, set {#}~Momentum, Satz {#}~Momentum, set {#}~Momentum, set {#}~Momentum, set {#}~Ход игры, сет {#}
Najdłuższe serie: {}~Longest runs: {}~Längste Serien: {}~Rachas más largas: {}~Serie più lunghe: {}~Plus longues séries : {}~Самые длинные серии: {}
Cały mecz~Whole match~Ganzes Spiel~Todo el partido~Tutta la partita~Tout le match~Весь матч
Set {#}~Set {#}~Satz {#}~Set {#}~Set {#}~Set {#}~Сет {#}
Dla pojedynczego seta baza zawiera punkty, asy i bloki.~For a single set we have points, aces and blocks.~Für einzelne Sätze gibt es nur Punkte, Asse und Blocks.~De cada set solo hay puntos, aces y bloqueos.~Per i singoli set ci sono solo punti, ace e muri.~Pour un set, il n’y a que les points, les aces et les contres.~По отдельным сетам есть только очки, эйсы и блоки.
Zawodnik~Player~Spieler~Jugador~Giocatore~Joueur~Игрок
Pkt~Pts~Pkt.~Pts.~Pt~Pts~Очки
Indeks~Index~Index~Índice~Indice~Indice~Индекс
Atak~Attack~Angriff~Ataque~Attacco~Attaque~Атака
Blok~Block~Block~Bloqueo~Muro~Contre~Блок
As/Bł~Ace/Err~Ass/F.~Ace/Err.~Ace/Err~Ace/Fte~Эйс/Ош
Poz%~Pos%~Pos%~Pos%~Pos%~Pos%~Поз%
Perf%~Perf%~Perf%~Perf%~Perf%~Exc%~Отл%
Ustawienie wyjściowe~Starting line-up~Startaufstellung~Alineación inicial~Formazione iniziale~Six de départ~Стартовый состав
Siatka~Net~Netz~Red~Rete~Filet~Сетка
Zmiany~Substitutions~Wechsel~Cambios~Sostituzioni~Changements~Замены
Set {#}, {}:~Set {#}, {}:~Satz {#}, {}:~Set {#}, {}:~Set {#}, {}:~Set {#}, {} :~Сет {#}, {}:
za~for~für~por~per~pour~вместо
AS~ACE~ASS~ACE~ACE~ACE~ЭЙС
BLOK~BLOCK~BLOCK~BLOQUEO~MURO~CONTRE~БЛОК
atak~attack~Angriff~ataque~attacco~attaque~атака
bł. zagr.~serve error~Aufschlagfehler~error de saque~errore al servizio~faute de service~ошибка на подаче
bł. ataku~attack error~Angriffsfehler~error de ataque~errore in attacco~faute d’attaque~ошибка в атаке
seria {#}~run of {#}~Serie {#}~racha de {#}~serie di {#}~série de {#}~серия {#}
Brak zapisu punktowego dla tego meczu.~No point-by-point record for this match.~Kein Punktverlauf für dieses Spiel.~No hay registro punto a punto de este partido.~Nessun punto a punto per questa partita.~Pas de point par point pour ce match.~Для этого матча нет записи по очкам.
Termin: {}~Date: {}~Termin: {}~Fecha: {}~Data: {}~Date : {}~Дата: {}
Hala: {}~Arena: {}~Halle: {}~Pabellón: {}~Palazzetto: {}~Salle : {}~Зал: {}
Transmisja: {}~TV: {}~TV: {}~TV: {}~TV: {}~TV : {}~ТВ: {}
brak danych~no data~keine Angabe~sin datos~nessun dato~aucune donnée~нет данных
Bezpośrednie mecze~Head-to-head matches~Direkte Duelle~Enfrentamientos directos~Scontri diretti~Confrontations directes~Личные встречи
W bazie nie ma innych meczów tej pary.~There are no other matches between these teams.~Es gibt keine weiteren direkten Duelle.~No hay más partidos entre estos equipos.~Non ci sono altre partite tra queste squadre.~Il n’y a pas d’autres matchs entre ces équipes.~Других матчей между этими командами нет.
Dźwięk przy punkcie: wł.~Sound on each point: on~Ton bei jedem Punkt: an~Sonido en cada punto: sí~Suono a ogni punto: sì~Son à chaque point : activé~Звук на каждое очко: вкл.
Dźwięk przy punkcie: wył.~Sound on each point: off~Ton bei jedem Punkt: aus~Sonido en cada punto: no~Suono a ogni punto: no~Son à chaque point : désactivé~Звук на каждое очко: выкл.
Przerwy {}~Time-outs {}~Auszeiten {}~Tiempos muertos {}~Time-out {}~Temps morts {}~Тайм-ауты {}
Miejsce: {}~Place: {}~Platz: {}~Puesto: {}~Posto: {}~Place : {}~Место: {}
Miejsce {}, {} pkt~Place {}, {} pts~Platz {}, {} Pkt.~Puesto {}, {} pts.~Posto {}, {} pt~Place {}, {} pts~Место {}, {} очк.
Miejsce~Place~Platz~Puesto~Posto~Place~Место
Sety {#} do {#}~Sets {#} to {#}~Sätze {#} zu {#}~Sets {#} a {#}~Set {#} a {#}~Sets {#} à {#}~Сеты {#} на {#}
Razem~Total~Gesamt~Total~Totale~Total~Всего
Z~W~S~V~V~V~В
P~L~N~D~P~D~П
{#} Z~{#} W~{#} S~{#} V~{#} V~{#} V~{#} В
{#} P~{#} L~{#} N~{#} D~{#} P~{#} D~{#} П
Z-P~W-L~S-N~V-D~V-P~V-D~В-П
M~MP~Sp.~PJ~G~J~И
Porównanie~Comparison~Vergleich~Comparación~Confronto~Comparaison~Сравнение
U siebie~Home~Zuhause~En casa~In casa~À domicile~Дома
Na wyjeździe~Away~Auswärts~Fuera~In trasferta~À l’extérieur~В гостях
Wyjazd~Away~Auswärts~Fuera~In trasferta~Extérieur~В гостях
Tie-breaki~Tie-breaks~Tie-Breaks~Tie-breaks~Tie-break~Tie-breaks~Тай-брейки
Forma~Form~Form~Forma~Forma~Forme~Форма
Forma:~Form:~Form:~Forma:~Forma:~Forme :~Форма:
Symulator (co, jeśli…)~Simulator (what if…)~Was-wäre-wenn-Simulator~Simulador (¿y si…?)~Simulatore (e se…)~Simulateur (et si…)~Симулятор (что, если…)
Play-off~Play-offs~Play-offs~Play-off~Play-off~Play-offs~Плей-офф
Drabinka play-off~Play-off bracket~Play-off-Baum~Cuadro de play-off~Tabellone play-off~Tableau des play-offs~Сетка плей-офф
Ćwierćfinały~Quarter-finals~Viertelfinale~Cuartos~Quarti~Quarts~1/4 финала
Półfinały~Semi-finals~Halbfinale~Semifinales~Semifinali~Demi-finales~1/2 финала
ĆF{#}~QF{#}~VF{#}~CF{#}~QF{#}~QF{#}~ЧФ{#}
PF{#}~SF{#}~HF{#}~SF{#}~SF{#}~DF{#}~ПФ{#}
Zwycięzca {}~Winner {}~Sieger {}~Ganador {}~Vincente {}~Vainqueur {}~Победитель {}
🏆 Finał~🏆 Final~🏆 Finale~🏆 Final~🏆 Finale~🏆 Finale~🏆 Финал
🏆 Mistrz: {}~🏆 Champion: {}~🏆 Meister: {}~🏆 Campeón: {}~🏆 Campione: {}~🏆 Champion : {}~🏆 Чемпион: {}
Wszystkie mecze play-off~All play-off matches~Alle Play-off-Spiele~Todos los partidos de play-off~Tutte le partite dei play-off~Tous les matchs de play-offs~Все матчи плей-офф
Liczba przy klubie to wygrane mecze w serii. {}.~The number next to a club shows its wins in the series. {}.~Die Zahl neben dem Klub zeigt die Siege in der Serie. {}.~El número junto al club indica sus victorias en la serie. {}.~Il numero accanto al club indica le vittorie nella serie. {}.~Le nombre à côté du club indique ses victoires dans la série. {}.~Число рядом с клубом – победы в серии. {}.
{}: do {#} zwycięstw~{}: first to {#} wins~{}: {#} Siege nötig~{}: {#} victorias necesarias~{}: servono {#} vittorie~{} : {#} victoires nécessaires~{}: до {#} побед
{}. {}, wygrane mecze: {#}~{}. {}, wins: {#}~{}. {}, Siege: {#}~{}. {}, victorias: {#}~{}. {}, vittorie: {#}~{}. {}, victoires : {#}~{}. {}, победы: {#}
Pary według obecnej tabeli. Zmieniają się po każdej kolejce.~Pairings based on the current table. They change after every round.~Paarungen nach aktueller Tabelle. Sie ändern sich nach jedem Spieltag.~Cruces según la tabla actual. Cambian después de cada jornada.~Accoppiamenti in base alla classifica attuale. Cambiano dopo ogni giornata.~Affiches selon le classement actuel. Elles changent après chaque journée.~Пары по текущей таблице. Они меняются после каждого тура.
wynik~score~Ergebnis~resultado~risultato~score~счёт
Małe punkty i forma nie są symulowane.~Points won and form are not simulated.~Ballpunkte und Form werden nicht simuliert.~Los tantos y la forma no se simulan.~I punti fatti e subiti e la forma non sono simulati.~Les points marqués et encaissés et la forme ne sont pas simulés.~Соотношение мячей и форма не моделируются.
Wyczyść wyniki~Clear scores~Ergebnisse löschen~Borrar resultados~Cancella risultati~Effacer les scores~Очистить счёт
Małe pkt~Points won~Ballpunkte~Tantos~Punti fatti/subiti~Points marqués/encaissés~Мячи
Złoty: play-off (1–8). Czerwony: spadek. M – mecze, Z – zwycięstwa, P – porażki.~Gold: play-offs (1–8). Red: relegation. MP – matches played, W – wins, L – losses.~Gold: Play-offs (1–8). Rot: Abstieg. Sp. – Spiele, S – Siege, N – Niederlagen.~Dorado: play-off (1–8). Rojo: descenso. PJ – partidos jugados, V – victorias, D – derrotas.~Oro: play-off (1–8). Rosso: retrocessione. G – partite giocate, V – vittorie, P – sconfitte.~Or : play-offs (1–8). Rouge : relégation. J – matchs joués, V – victoires, D – défaites.~Золотой: плей-офф (1–8). Красный: вылет. И – игры, В – победы, П – поражения.
+/- – punkty minus błędy. Indeks – punkty plus +/-. As/Bł – asy i błędy zagrywki. Poz% i Perf% – przyjęcie pozytywne i perfekcyjne. • – pierwszy skład.~+/- – points minus errors. Index – points plus +/-. Ace/Err – aces and serve errors. Pos% and Perf% – positive and perfect reception. • – starting line-up.~+/- – Punkte minus Fehler. Index – Punkte plus +/-. Ass/F. – Asse und Aufschlagfehler. Pos% und Perf% – positive und perfekte Annahme. • – Startaufstellung.~+/- – puntos menos errores. Índice – puntos más +/-. Ace/Err. – aces y errores de saque. Pos% y Perf% – recepción positiva y perfecta. • – alineación inicial.~+/- – punti meno errori. Indice – punti più +/-. Ace/Err – ace ed errori al servizio. Pos% e Perf% – ricezione positiva e perfetta. • – formazione iniziale.~+/- – points moins fautes. Indice – points plus +/-. Ace/Fte – aces et fautes de service. Pos% et Exc% – réception positive et excellente. • – six de départ.~+/- – очки минус ошибки. Индекс – очки плюс +/-. Эйс/Ош – эйсы и ошибки на подаче. Поз% и Отл% – позитивный и отличный приём. • – стартовый состав.
As/Bł – asy i błędy zagrywki.~Ace/Err – aces and serve errors.~Ass/F. – Asse und Aufschlagfehler.~Ace/Err. – aces y errores de saque.~Ace/Err – ace ed errori al servizio.~Ace/Fte – aces et fautes de service.~Эйс/Ош – эйсы и ошибки на подаче.
Bilans klubów~Club records~Klubbilanz~Balance de los clubes~Bilancio dei club~Bilan des clubs~Показатели клубов
Seria~Streak~Serie~Racha~Serie~Série~Серия
Wygrane 3:0~3:0 wins~3:0-Siege~Victorias 3:0~Vittorie 3:0~Victoires 3:0~Победы 3:0
Z – zwycięstwa, P – porażki. Liczone z zakończonych meczów w bazie.~W – wins, L – losses. Based on finished matches.~S – Siege, N – Niederlagen. Aus beendeten Spielen berechnet.~V – victorias, D – derrotas. Según los partidos terminados.~V – vittorie, P – sconfitte. Calcolato sulle partite terminate.~V – victoires, D – défaites. Calculé sur les matchs terminés.~В – победы, П – поражения. По завершённым матчам.
Rankingi zawodników pojawią się, gdy w bazie będą ich statystyki.~Player rankings will appear once their stats are available.~Die Spielerranglisten erscheinen, sobald Statistiken vorliegen.~Las clasificaciones de jugadores aparecerán cuando haya estadísticas.~Le classifiche dei giocatori appariranno quando ci saranno statistiche.~Les classements des joueurs apparaîtront dès que des stats seront disponibles.~Рейтинги игроков появятся, когда будет статистика.
Nagrody MVP~MVP awards~MVP-Ehrungen~Premios MVP~Premi MVP~Titres de MVP~Награды MVP
Liczba meczów, w których zawodnik dostał nagrodę MVP.~Number of matches in which the player was named MVP.~Anzahl der Spiele, in denen der Spieler MVP wurde.~Partidos en los que el jugador fue elegido MVP.~Numero di partite in cui il giocatore è stato eletto MVP.~Nombre de matchs où le joueur a été élu MVP.~Число матчей, в которых игрок стал MVP.
Zawodnicy z co najmniej 3 atakami na mecz drużyny.~Players with at least 3 attacks per team match.~Spieler mit mindestens 3 Angriffen pro Spiel ihres Teams.~Jugadores con al menos 3 ataques por partido del equipo.~Giocatori con almeno 3 attacchi per partita della squadra.~Joueurs avec au moins 3 attaques par match de leur équipe.~Игроки, у которых не меньше 3 атак за матч команды.
Zawodnicy z co najmniej 3 przyjęciami na mecz drużyny.~Players with at least 3 receptions per team match.~Spieler mit mindestens 3 Annahmen pro Spiel ihres Teams.~Jugadores con al menos 3 recepciones por partido del equipo.~Giocatori con almeno 3 ricezioni per partita della squadra.~Joueurs avec au moins 3 réceptions par match de leur équipe.~Игроки, у которых не меньше 3 приёмов за матч команды.
Średnia na set w meczach, w których zawodnik grał. Pokazujemy tylko tych, którzy zagrali w co najmniej połowie meczów drużyny.~Average per set in the matches a player appeared in. Only players who appeared in at least half of their team's matches are shown.~Durchschnitt pro Satz in den Spielen, in denen der Spieler eingesetzt wurde. Gezeigt werden nur Spieler, die in mindestens der Hälfte der Spiele ihres Teams dabei waren.~Media por set en los partidos que jugó. Solo aparecen los jugadores que han disputado al menos la mitad de los partidos de su equipo.~Media a set nelle partite giocate. Mostriamo solo chi ha giocato almeno metà delle partite della squadra.~Moyenne par set dans les matchs joués. Seuls les joueurs ayant disputé au moins la moitié des matchs de leur équipe sont affichés.~Среднее за сет в матчах, где игрок выходил на площадку. Показаны только те, кто сыграл не меньше половины матчей команды.
Suma z meczów, które mają statystyki.~Total from matches with stats.~Summe aus Spielen mit Statistik.~Total de los partidos con estadísticas.~Totale delle partite con statistiche.~Total des matchs avec stats.~Сумма по матчам со статистикой.
Statystyki zawodników mamy z~We have player stats from~Spielerstatistik liegt vor für~Tenemos estadísticas de jugadores de~Abbiamo le statistiche dei giocatori di~Stats des joueurs disponibles pour~Статистика игроков есть для
{#} z {#}~{#} of {#}~{#} von {#}~{#} de {#}~{#} su {#}~{#} sur {#}~{#} из {#}
meczów.~matches.~Spiele.~partidos.~partite.~matchs.~матчей.
meczów. {}~matches. {}~Spiele. {}~partidos. {}~partite. {}~matchs. {}~матчей. {}
Najwięcej brakuje: {}. Sumy zawodników tych klubów są przez to zaniżone.~Most are missing for: {}. The totals of these clubs' players are therefore too low.~Am meisten fehlt bei: {}. Die Summen der Spieler dieser Klubs sind daher zu niedrig.~Faltan sobre todo de: {}. Por eso los totales de sus jugadores son más bajos.~Mancano soprattutto per: {}. I totali dei giocatori di questi club sono quindi più bassi.~Il en manque surtout pour : {}. Les totaux des joueurs de ces clubs sont donc trop bas.~Больше всего не хватает у: {}. Поэтому суммы игроков этих клубов занижены.
Najwięcej brakuje: {}.~Most are missing for: {}.~Am meisten fehlt bei: {}.~Faltan sobre todo de: {}.~Mancano soprattutto per: {}.~Il en manque surtout pour : {}.~Больше всего не хватает у: {}.
Sumy zawodników tych klubów są przez to zaniżone.~The totals of these clubs' players are therefore too low.~Die Summen der Spieler dieser Klubs sind daher zu niedrig.~Por eso los totales de sus jugadores son más bajos.~I totali dei giocatori di questi club sono quindi più bassi.~Les totaux des joueurs de ces clubs sont donc trop bas.~Поэтому суммы игроков этих клубов занижены.
{} {#} z {#}~{} {#} of {#}~{} {#} von {#}~{} {#} de {#}~{} {#} su {#}~{} {#} sur {#}~{} {#} из {#}
1. miejsce~1st place~Platz 1~1.er puesto~1º posto~1re place~1-е место
2. miejsce~2nd place~Platz 2~2.º puesto~2º posto~2e place~2-е место
3. miejsce~3rd place~Platz 3~3.er puesto~3º posto~3e place~3-е место
Średnio na set~Average per set~Schnitt pro Satz~Media por set~Media a set~Moyenne par set~В среднем за сет
Każda pozycja~Any position~Jede Position~Cualquier posición~Tutti i ruoli~Tous les postes~Любое амплуа
Każdy klub~Any club~Jeder Klub~Cualquier club~Tutti i club~Tous les clubs~Любой клуб
Brak zawodników dla tych filtrów.~No players match these filters.~Keine Spieler für diese Filter.~No hay jugadores con estos filtros.~Nessun giocatore con questi filtri.~Aucun joueur avec ces filtres.~Нет игроков с такими фильтрами.
Porównaj 2 zawodników~Compare 2 players~2 Spieler vergleichen~Compara 2 jugadores~Confronta 2 giocatori~Compare 2 joueurs~Сравнить 2 игроков
Pierwszy~First~Erster~Primero~Primo~Premier~Первый
Drugi~Second~Zweiter~Segundo~Secondo~Deuxième~Второй
Pkt na set~Pts per set~Pkt. pro Satz~Pts. por set~Pt a set~Pts par set~Очки за сет
Punkty na set~Points per set~Punkte pro Satz~Puntos por set~Punti a set~Points par set~Очки за сет
Bloki na set~Blocks per set~Blocks pro Satz~Bloqueos por set~Muri a set~Contres par set~Блоки за сет
Asy na set~Aces per set~Asse pro Satz~Aces por set~Ace a set~Aces par set~Эйсы за сет
Drużyna kolejki~Team of the round~Team des Spieltags~Equipo de la jornada~Squadra della giornata~Équipe de la journée~Сборная тура
Rezerwowi~Substitutes~Ersatzspieler~Suplentes~Riserve~Remplaçants~Запасные
Wybór redakcji ligi:~Chosen by the league's editors:~Auswahl der Liga-Redaktion:~Elegido por la redacción de la liga:~Scelta dalla redazione della lega:~Choisie par la rédaction de la ligue :~Выбор редакции лиги:
{#}. kolejka na tauronliga.pl~round {#} on tauronliga.pl~{#}. Spieltag auf tauronliga.pl~jornada {#} en tauronliga.pl~giornata {#} su tauronliga.pl~journée {#} sur tauronliga.pl~{#}-й тур на tauronliga.pl
{#} pkt~{#} pts~{#} Pkt.~{#} pts.~{#} pt~{#} pts~{#} очк.
Rozgrywający~Setter~Zuspieler~Colocador~Palleggiatore~Passeur~Связующий
Atakujący~Opposite~Diagonalangreifer~Opuesto~Opposto~Pointu~Диагональный
Przyjmujący~Outside hitter~Außenangreifer~Receptor~Schiacciatore~Réceptionneur-attaquant~Доигровщик
Środkowy~Middle blocker~Mittelblocker~Central~Centrale~Central~Центральный
Libero~Libero~Libero~Líbero~Libero~Libéro~Либеро
Pozycja nieznana~Position unknown~Position unbekannt~Posición desconocida~Ruolo sconosciuto~Poste inconnu~Амплуа неизвестно
Nie ma takiego zawodnika.~There is no such player.~Diesen Spieler gibt es nicht.~Ese jugador no existe.~Questo giocatore non esiste.~Ce joueur n’existe pas.~Такого игрока нет.
Nie mamy jeszcze statystyk tego zawodnika.~We have no stats for this player yet.~Für diesen Spieler gibt es noch keine Statistik.~Aún no tenemos estadísticas de este jugador.~Non abbiamo ancora statistiche di questo giocatore.~Nous n’avons pas encore de stats pour ce joueur.~У нас ещё нет статистики этого игрока.
Dane z {#} z {#} meczów klubu.~Data from {#} of the club's {#} matches.~Daten aus {#} von {#} Spielen des Klubs.~Datos de {#} de los {#} partidos del club.~Dati di {#} partite del club su {#}.~Données de {#} matchs du club sur {#}.~Данные по {#} из {#} матчей клуба.
Przyjęcie~Reception~Annahme~Recepción~Ricezione~Réception~Приём
W ostatnich 5 meczach {} punktu na set. To {} ({}).~{} points per set in the last 5 matches. That is {} ({}).~{} Punkte pro Satz in den letzten 5 Spielen. Das ist {} ({}).~{} puntos por set en los últimos 5 partidos. Eso es {} ({}).~Punti a set nelle ultime 5 partite: {}. È {} ({}).~Points par set sur les 5 derniers matchs : {}. C’est {} ({}).~Очков за сет в последних 5 матчах: {}. Это {} ({}).
tyle, ile zwykle~about the same as usual~so viel wie sonst~lo mismo que de costumbre~come al solito~comme d’habitude~как обычно
lepiej niż średnia sezonu~better than the season average~besser als der Saisonschnitt~mejor que la media de la temporada~meglio della media stagionale~mieux que la moyenne de la saison~лучше среднего за сезон
słabiej niż średnia sezonu~worse than the season average~schwächer als der Saisonschnitt~peor que la media de la temporada~peggio della media stagionale~moins bien que la moyenne de la saison~хуже среднего за сезон
Punkty w kolejnych meczach.~Points in each match.~Punkte in den einzelnen Spielen.~Puntos en cada partido.~Punti in ogni partita.~Points à chaque match.~Очки в каждом матче.
Punkty w ostatnich meczach: {}~Points in recent matches: {}~Punkte in den letzten Spielen: {}~Puntos en los últimos partidos: {}~Punti nelle ultime partite: {}~Points lors des derniers matchs : {}~Очки в последних матчах: {}
Mecz po meczu~Match by match~Spiel für Spiel~Partido a partido~Partita per partita~Match par match~Матч за матчем
Rywal~Opponent~Gegner~Rival~Avversario~Adversaire~Соперник
Wynik~Result~Ergebnis~Resultado~Risultato~Résultat~Счёт
Przyj. %~Rec. %~Ann. %~Rec. %~Ric. %~Réc. %~Приём %
Data~Date~Datum~Fecha~Data~Date~Дата
Challenge: {}~Challenge: {}~Challenge: {}~Challenge: {}~Video check: {}~Challenge : {}~Видеопросмотр: {}
★ MVP: {}~★ MVP: {}~★ MVP: {}~★ MVP: {}~★ MVP: {}~★ MVP : {}~★ MVP: {}
MVP meczu~Match MVP~MVP des Spiels~MVP del partido~MVP della partita~MVP du match~MVP матча
★ MVP meczu~★ Match MVP~★ MVP des Spiels~★ MVP del partido~★ MVP della partita~★ MVP du match~★ MVP матча
{}, numer {#}~{}, number {#}~{}, Nummer {#}~{}, número {#}~{}, numero {#}~{}, numéro {#}~{}, номер {#}
{}, numer brak~{}, no number~{}, ohne Nummer~{}, sin número~{}, senza numero~{}, sans numéro~{}, без номера
Zobaczysz tu jego najbliższy mecz, miejsce w tabeli i najlepszych zawodników.~You will see its next match, table position and best players here.~Hier siehst du das nächste Spiel, den Tabellenplatz und die besten Spieler.~Aquí verás su próximo partido, su puesto en la tabla y sus mejores jugadores.~Qui vedrai la sua prossima partita, il posto in classifica e i migliori giocatori.~Tu verras ici son prochain match, sa place au classement et ses meilleurs joueurs.~Здесь будут его следующий матч, место в таблице и лучшие игроки.
Zmień~Change~Ändern~Cambiar~Cambia~Changer~Изменить
Gra teraz~Playing now~Spielt gerade~Jugando ahora~Sta giocando~Joue en ce moment~Играет сейчас
Najbliższy mecz za {#} dni~Next match in {#} days~Nächstes Spiel in {#} Tagen~Próximo partido dentro de {#} días~Prossima partita tra {#} giorni~Prochain match dans {#} jours~Дней до следующего матча: {#}
Ostatni mecz~Last match~Letztes Spiel~Último partido~Ultima partita~Dernier match~Последний матч
Sytuacja w tabeli~Table position~Lage in der Tabelle~Situación en la tabla~Situazione in classifica~Situation au classement~Положение в таблице
Liderzy klubu~Club leaders~Beste im Klub~Líderes del club~I migliori del club~Meilleurs joueurs du club~Лидеры клуба
Kolejne mecze~Next matches~Weitere Spiele~Siguientes partidos~Partite successive~Matchs suivants~Следующие матчи
Skład i pełna strona klubu~Squad and full club page~Kader und ganze Klubseite~Plantilla y página completa del club~Rosa e pagina completa del club~Effectif et page complète du club~Состав и полная страница клуба
Nr~No.~Nr.~N.º~N.~N°~№
Pozycja~Position~Position~Posición~Ruolo~Poste~Амплуа
Wiek~Age~Alter~Edad~Età~Âge~Возраст
Kraj~Country~Land~País~Paese~Pays~Страна
USA~USA~USA~EE. UU.~USA~États-Unis~США
Miasto: {}~City: {}~Stadt: {}~Ciudad: {}~Città: {}~Ville : {}~Город: {}
Trener: {}~Coach: {}~Trainer: {}~Entrenador: {}~Allenatore: {}~Entraîneur : {}~Тренер: {}
Najbliższe mecze~Upcoming matches~Nächste Spiele~Próximos partidos~Prossime partite~Prochains matchs~Ближайшие матчи
Brak zaplanowanych meczów.~No scheduled matches.~Keine geplanten Spiele.~No hay partidos programados.~Nessuna partita in programma.~Aucun match programmé.~Запланированных матчей нет.
Ostatnie wyniki~Latest results~Letzte Ergebnisse~Últimos resultados~Ultimi risultati~Derniers résultats~Последние результаты
Brak wyników.~No results.~Keine Ergebnisse.~Sin resultados.~Nessun risultato.~Aucun résultat.~Нет результатов.
Skład~Squad~Kader~Plantilla~Rosa~Effectif~Состав
Skopiowano link~Link copied~Link kopiert~Enlace copiado~Link copiato~Lien copié~Ссылка скопирована
Motyw~Theme~Design~Tema~Tema~Thème~Тема
Ciemny~Dark~Dunkel~Oscuro~Scuro~Sombre~Тёмная
Jasny~Light~Hell~Claro~Chiaro~Clair~Светлая
Teraz: automatyczny, taki jak w telefonie lub komputerze. Wyłączy się, gdy wybierzesz motyw.~Now: automatic, same as on your phone or computer. It turns off once you choose a theme.~Jetzt: automatisch, wie auf deinem Handy oder Computer. Endet, sobald du ein Design wählst.~Ahora: automático, como en tu teléfono u ordenador. Se desactiva al elegir un tema.~Ora: automatico, come sul telefono o sul computer. Si disattiva quando scegli un tema.~Actuellement : automatique, comme sur ton téléphone ou ton ordinateur. Se désactive dès que tu choisis un thème.~Сейчас: автоматически, как на телефоне или компьютере. Отключится, когда выберешь тему.
Wygląd~Appearance~Darstellung~Apariencia~Aspetto~Apparence~Внешний вид
Rozmiar tekstu~Text size~Textgröße~Tamaño del texto~Dimensione del testo~Taille du texte~Размер текста
Powiększa treść wszystkich ekranów~Enlarges the content of every screen~Vergrößert den Inhalt aller Seiten~Amplía el contenido de todas las pantallas~Ingrandisce i contenuti di tutte le schermate~Agrandit le contenu de tous les écrans~Увеличивает содержимое всех экранов
Normalny~Normal~Normal~Normal~Normale~Normale~Обычный
Większy~Larger~Größer~Más grande~Più grande~Plus grande~Увеличенный
Duży~Large~Groß~Grande~Grande~Grande~Крупный
Animacje~Animations~Animationen~Animaciones~Animazioni~Animations~Анимация
Płynne przejścia i ruch na boisku~Smooth transitions and movement on the court~Flüssige Übergänge und Bewegung auf dem Feld~Transiciones fluidas y movimiento en la pista~Transizioni fluide e movimento sul campo~Transitions fluides et mouvement sur le terrain~Плавные переходы и движение на площадке
Moja aplikacja~My app~Meine App~Mi aplicación~La mia app~Mon application~Моё приложение
Jego mecze są pierwsze na liście~Its matches come first in the list~Seine Spiele stehen oben in der Liste~Sus partidos salen primero en la lista~Le sue partite sono le prime della lista~Ses matchs sont en tête de liste~Его матчи – первые в списке
Nie wybrano~Not selected~Nicht gewählt~Sin elegir~Non scelto~Non choisi~Не выбран
Ekran startowy~Start screen~Startseite~Pantalla inicial~Schermata iniziale~Écran de démarrage~Стартовый экран
Otwiera się po włączeniu aplikacji~Opens when you start the app~Öffnet sich beim Start der App~Se abre al iniciar la aplicación~Si apre all’avvio dell’app~S’ouvre au lancement de l’application~Открывается при запуске приложения
Dźwięk przy punkcie~Sound on each point~Ton bei jedem Punkt~Sonido en cada punto~Suono a ogni punto~Son à chaque point~Звук на каждое очко
Gra, gdy zmieni się wynik na żywo~Plays when a live score changes~Ertönt, wenn sich ein Live-Ergebnis ändert~Suena cuando cambia un resultado en directo~Suona quando cambia un risultato in diretta~Se déclenche quand un score en direct change~Звучит, когда меняется счёт матча
Aplikacja~App~App~Aplicación~App~Application~Приложение
Udostępnij~Share~Teilen~Compartir~Condividi~Partager~Поделиться
Wyślij link znajomym~Send the link to friends~Schicke den Link an Freunde~Envía el enlace a tus amigos~Invia il link agli amici~Envoie le lien à tes amis~Отправь ссылку друзьям
Ekran główny~Home screen~Startbildschirm~Pantalla de inicio~Schermata Home~Écran d’accueil~Главный экран
Otwieraj jak zwykłą aplikację~Open it like a regular app~Wie eine normale App öffnen~Ábrela como una aplicación normal~Aprila come una normale app~Ouvre-la comme une application normale~Открывай как обычное приложение
Zainstaluj~Install~Installieren~Instalar~Installa~Installer~Установить
Pobierz dane od nowa~Reload all data~Daten neu laden~Volver a cargar los datos~Ricarica i dati~Recharger les données~Загрузить данные заново
Pomaga, gdy coś się źle wyświetla~Helps when something looks wrong~Hilft, wenn etwas falsch angezeigt wird~Ayuda si algo se ve mal~Aiuta quando qualcosa non si vede bene~Utile si quelque chose s’affiche mal~Помогает, если что-то отображается неправильно
Pobierz~Reload~Laden~Cargar~Ricarica~Recharger~Загрузить
Ustawienia domyślne~Default settings~Standardeinstellungen~Ajustes predeterminados~Impostazioni predefinite~Réglages par défaut~Настройки по умолчанию
Motyw znów będzie automatyczny~The theme will be automatic again~Das Design ist wieder automatisch~El tema volverá a ser automático~Il tema tornerà automatico~Le thème redeviendra automatique~Тема снова будет автоматической
Przywróć~Restore~Zurücksetzen~Restablecer~Ripristina~Rétablir~Сбросить
Język~Language~Sprache~Idioma~Lingua~Langue~Язык
Język aplikacji~App language~Sprache der App~Idioma de la aplicación~Lingua dell’app~Langue de l’application~Язык приложения
iPhone: w Safari wybierz Udostępnij, potem „Do ekranu początkowego”. Android: menu przeglądarki, potem „Dodaj do ekranu głównego”.~iPhone: in Safari choose Share, then “Add to Home Screen”. Android: browser menu, then “Add to Home screen”.~iPhone: in Safari „Teilen“ wählen, dann „Zum Home-Bildschirm“. Android: Browsermenü, dann „Zum Startbildschirm hinzufügen“.~iPhone: en Safari elige Compartir y luego «Añadir a pantalla de inicio». Android: menú del navegador y luego «Añadir a pantalla de inicio».~iPhone: in Safari scegli Condividi, poi «Aggiungi alla schermata Home». Android: menu del browser, poi «Aggiungi a schermata Home».~iPhone : dans Safari, choisis Partager, puis « Sur l’écran d’accueil ». Android : menu du navigateur, puis « Ajouter à l’écran d’accueil ».~iPhone: в Safari выбери «Поделиться», затем «На экран „Домой“». Android: меню браузера, затем «Добавить на главный экран».
Czas polski: {}~Polish time: {}~Polnische Zeit: {}~Hora de Polonia: {}~Ora polacca: {}~Heure de Pologne : {}~Польское время: {}
Czas polski~Polish time~Polnische Zeit~Hora de Polonia~Ora polacca~Heure de Pologne~Польское время
Mój czas~My time~Meine Zeit~Mi hora~La mia ora~Mon heure~Моё время
Godziny meczów~Match times~Spielbeginn~Horario de los partidos~Orari delle partite~Horaires des matchs~Время матчей
Ważne, gdy jesteś poza Polską~Useful when you are outside Poland~Praktisch, wenn du nicht in Polen bist~Útil si estás fuera de Polonia~Utile se sei fuori dalla Polonia~Utile si tu n’es pas en Pologne~Пригодится, если ты не в Польше
Godziny meczów w Twoim czasie, nie w polskim.~Match times are shown in your time, not Polish time.~Spielbeginn in deiner Ortszeit, nicht in polnischer Zeit.~Los horarios están en tu hora local, no en la de Polonia.~Gli orari sono nella tua ora locale, non in quella polacca.~Les horaires sont à ton heure locale, pas à l’heure de Pologne.~Время матчей – по твоему часовому поясу, а не по польскому.
Powiadomienia~Notifications~Benachrichtigungen~Notificaciones~Notifiche~Notifications~Уведомления
Powiadomienia o meczach~Match notifications~Benachrichtigungen zu Spielen~Avisos de partidos~Notifiche sulle partite~Notifications de match~Уведомления о матчах
Dotyczą ulubionego klubu~For your favourite club~Für deinen Lieblingsklub~Sobre tu club favorito~Per il tuo club preferito~Pour ton club favori~О любимом клубе
Początek meczu~Match start~Spielbeginn~Comienzo del partido~Inizio della partita~Début du match~Начало матча
Około 15 minut przed początkiem~About 15 minutes before the start~Etwa 15 Minuten vor Beginn~Unos 15 minutos antes del comienzo~Circa 15 minuti prima dell’inizio~Environ 15 minutes avant le début~Примерно за 15 минут до начала
Wynik meczu~Match result~Spielergebnis~Resultado del partido~Risultato della partita~Résultat du match~Результат матча
Zaraz po zakończeniu~Right after it ends~Direkt nach dem Ende~Justo al terminar~Subito dopo la fine~Dès la fin du match~Сразу после окончания
Najpierw wybierz ulubiony klub.~Choose your favourite club first.~Wähle zuerst deinen Lieblingsklub.~Primero elige tu club favorito.~Scegli prima il tuo club preferito.~Choisis d’abord ton club favori.~Сначала выбери любимый клуб.
Na iPhonie najpierw dodaj aplikację do ekranu głównego i otwórz ją stamtąd.~On iPhone, first add the app to your Home Screen and open it from there.~Füge die App auf dem iPhone zuerst zum Home-Bildschirm hinzu und öffne sie von dort.~En el iPhone, primero añade la aplicación a la pantalla de inicio y ábrela desde ahí.~Su iPhone, aggiungi prima l’app alla schermata Home e aprila da lì.~Sur iPhone, ajoute d’abord l’application à l’écran d’accueil et ouvre-la depuis cet écran.~На iPhone сначала добавь приложение на главный экран и открой его оттуда.
Ta przeglądarka nie obsługuje powiadomień.~This browser doesn’t support notifications.~Dieser Browser unterstützt keine Benachrichtigungen.~Este navegador no admite notificaciones.~Questo browser non supporta le notifiche.~Ce navigateur ne prend pas en charge les notifications.~Этот браузер не поддерживает уведомления.
Powiadomienia są zablokowane. Odblokuj je w ustawieniach telefonu lub przeglądarki.~Notifications are blocked. Allow them in your phone or browser settings.~Benachrichtigungen sind blockiert. Erlaube sie in den Einstellungen des Handys oder Browsers.~Las notificaciones están bloqueadas. Permítelas en los ajustes del teléfono o del navegador.~Le notifiche sono bloccate. Consentile nelle impostazioni del telefono o del browser.~Les notifications sont bloquées. Autorise-les dans les réglages du téléphone ou du navigateur.~Уведомления заблокированы. Разреши их в настройках телефона или браузера.
Włączam powiadomienia…~Turning notifications on…~Benachrichtigungen werden eingeschaltet …~Activando las notificaciones…~Attivazione delle notifiche…~Activation des notifications…~Включаем уведомления…
Nie udało się włączyć powiadomień. Spróbuj ponownie za chwilę.~Couldn’t turn notifications on. Try again in a moment.~Die Benachrichtigungen konnten nicht eingeschaltet werden. Versuche es gleich noch einmal.~No se pudieron activar las notificaciones. Inténtalo de nuevo en un momento.~Impossibile attivare le notifiche. Riprova tra poco.~Impossible d’activer les notifications. Réessaie dans un instant.~Не удалось включить уведомления. Попробуй ещё раз чуть позже.
Zapisane. Zaraz przyjdzie pierwsze powiadomienie.~Saved. Your first notification will arrive shortly.~Gespeichert. Gleich kommt die erste Benachrichtigung.~Guardado. En breve recibirás la primera notificación.~Salvato. A breve arriverà la prima notifica.~C’est enregistré. La première notification va arriver.~Сохранено. Сейчас придёт первое уведомление.
Zgódź się w okienku, które pokaże telefon lub przeglądarka.~Tap Allow in the window your phone or browser shows.~Stimme im Fenster zu, das dein Handy oder Browser anzeigt.~Acepta en la ventana que mostrará el teléfono o el navegador.~Dai il consenso nella finestra che mostrerà il telefono o il browser.~Accepte dans la fenêtre affichée par ton téléphone ou ton navigateur.~Дай согласие в окне, которое покажет телефон или браузер.
Telefon nie dostał zgody na powiadomienia. Dotknij przełącznika jeszcze raz. Jeśli okienko się nie pojawi, włącz powiadomienia dla tej strony w ustawieniach przeglądarki.~Notifications were not allowed. Tap the switch again. If no window appears, allow notifications for this site in your browser settings.~Benachrichtigungen wurden nicht erlaubt. Tippe noch einmal auf den Schalter. Wenn kein Fenster erscheint, erlaube Benachrichtigungen für diese Seite in den Browsereinstellungen.~No se dio permiso para las notificaciones. Toca el interruptor otra vez. Si no aparece ninguna ventana, permite las notificaciones de este sitio en los ajustes del navegador.~Il consenso alle notifiche non è stato dato. Tocca di nuovo l’interruttore. Se non appare nessuna finestra, consenti le notifiche per questo sito nelle impostazioni del browser.~Les notifications n’ont pas été autorisées. Touche à nouveau l’interrupteur. Si aucune fenêtre n’apparaît, autorise les notifications de ce site dans les réglages du navigateur.~Разрешение на уведомления не получено. Нажми на переключатель ещё раз. Если окно не появится, разреши уведомления для этого сайта в настройках браузера.
Usuń aplikację z ekranu głównego i dodaj ją jeszcze raz w Safari. Potrzebny jest iOS 16.4 lub nowszy.~Remove the app from your Home Screen and add it again in Safari. You need iOS 16.4 or later.~Entferne die App vom Home-Bildschirm und füge sie in Safari neu hinzu. Du brauchst iOS 16.4 oder neuer.~Quita la aplicación de la pantalla de inicio y vuelve a añadirla en Safari. Necesitas iOS 16.4 o posterior.~Rimuovi l’app dalla schermata Home e aggiungila di nuovo in Safari. Serve iOS 16.4 o successivo.~Supprime l’application de l’écran d’accueil et ajoute-la à nouveau dans Safari. Il faut iOS 16.4 ou une version ultérieure.~Удали приложение с главного экрана и добавь его снова в Safari. Нужна iOS 16.4 или новее.
Telefon nie pozwala tej aplikacji na powiadomienia. Przytrzymaj jej ikonę, wybierz informacje o aplikacji i włącz powiadomienia. Potem dotknij przełącznika jeszcze raz.~Your phone doesn’t allow notifications for this app. Press and hold its icon, open the app info and turn notifications on. Then tap the switch again.~Dein Handy erlaubt dieser App keine Benachrichtigungen. Halte das App-Symbol gedrückt, öffne die App-Info und schalte Benachrichtigungen ein. Tippe dann noch einmal auf den Schalter.~El teléfono no permite notificaciones de esta aplicación. Mantén pulsado su icono, abre la información de la aplicación y activa las notificaciones. Después toca el interruptor otra vez.~Il telefono non consente le notifiche di questa app. Tieni premuta la sua icona, apri le informazioni sull’app e attiva le notifiche. Poi tocca di nuovo l’interruttore.~Ton téléphone n’autorise pas les notifications de cette application. Appuie longuement sur son icône, ouvre les infos sur l’application et active les notifications. Touche ensuite à nouveau l’interrupteur.~Телефон не разрешает уведомления этого приложения. Удерживай его значок, открой сведения о приложении и включи уведомления. Затем нажми на переключатель ещё раз.
Poszukaj na ekranie małego paska z napisem „Zezwól” i dotknij go. Pasek szybko znika.~Look for a small bar with “Allow” on the screen and tap it. The bar disappears quickly.~Suche auf dem Bildschirm eine kleine Leiste mit „Zulassen“ und tippe darauf. Sie verschwindet schnell.~Busca en la pantalla una pequeña barra con «Permitir» y tócala. Desaparece rápido.~Cerca sullo schermo una piccola barra con «Consenti» e toccala. Scompare in fretta.~Cherche à l’écran une petite barre avec « Autoriser » et touche-la. Elle disparaît vite.~Найди на экране маленькую панель с надписью «Разрешить» и нажми на неё. Она быстро исчезает.
Nie widzisz pytania o zgodę? Włącz powiadomienia ręcznie:~Can’t see the permission request? Turn notifications on by hand:~Siehst du keine Anfrage? Schalte die Benachrichtigungen von Hand ein:~¿No ves la solicitud de permiso? Activa las notificaciones a mano:~Non vedi la richiesta di consenso? Attiva le notifiche a mano:~Tu ne vois pas la demande d’autorisation ? Active les notifications toi-même :~Не видишь запроса на разрешение? Включи уведомления вручную:
Otwórz tę stronę w Chrome i dotknij ikonki po lewej stronie adresu.~Open this page in Chrome and tap the icon to the left of the address.~Öffne diese Seite in Chrome und tippe auf das Symbol links neben der Adresse.~Abre esta página en Chrome y toca el icono a la izquierda de la dirección.~Apri questa pagina in Chrome e tocca l’icona a sinistra dell’indirizzo.~Ouvre cette page dans Chrome et touche l’icône à gauche de l’adresse.~Открой эту страницу в Chrome и нажми на значок слева от адреса.
Wejdź w „Uprawnienia” i włącz powiadomienia.~Open “Permissions” and turn notifications on.~Öffne „Berechtigungen“ und schalte Benachrichtigungen ein.~Entra en «Permisos» y activa las notificaciones.~Apri «Autorizzazioni» e attiva le notifiche.~Ouvre « Autorisations » et active les notifications.~Открой «Разрешения» и включи уведомления.
Nie ma ich tam? Dotknij trzech kropek i wejdź w ustawienia Chrome, potem w ustawienia witryn i powiadomienia. Zezwól na nie i odblokuj tę stronę.~Not there? Tap the three dots and open Chrome’s settings, then site settings and notifications. Allow them and unblock this page.~Nicht zu finden? Tippe auf die drei Punkte und öffne die Chrome-Einstellungen, dann die Website-Einstellungen und Benachrichtigungen. Erlaube sie und gib diese Seite frei.~¿No aparecen? Toca los tres puntos y abre la configuración de Chrome, luego la de sitios web y notificaciones. Permítelas y desbloquea esta página.~Non ci sono? Tocca i tre puntini e apri le impostazioni di Chrome, poi quelle dei siti e le notifiche. Consentile e sblocca questa pagina.~Elles n’y sont pas ? Touche les trois points et ouvre les paramètres de Chrome, puis ceux des sites et les notifications. Autorise-les et débloque cette page.~Их там нет? Нажми на три точки и открой настройки Chrome, затем настройки сайтов и уведомления. Разреши их и разблокируй эту страницу.
Wróć tutaj. Powiadomienia włączą się same.~Come back here. Notifications will turn on by themselves.~Komm hierher zurück. Die Benachrichtigungen schalten sich von selbst ein.~Vuelve aquí. Las notificaciones se activarán solas.~Torna qui. Le notifiche si attiveranno da sole.~Reviens ici. Les notifications s’activeront toutes seules.~Вернись сюда. Уведомления включатся сами.
Szanse~Chances~Chancen~Probabilidades~Probabilità~Chances~Шансы
Faza zasadnicza jest zakończona.~The regular season is over.~Die Hauptrunde ist beendet.~La fase regular ha terminado.~La regular season è finita.~La phase régulière est terminée.~Регулярный чемпионат завершён.
Dotknij klubu, żeby zobaczyć więcej.~Tap a club to see more.~Tippe auf einen Klub, um mehr zu sehen.~Toca un club para ver más.~Tocca un club per vedere di più.~Touche un club pour en voir plus.~Нажми на клуб, чтобы увидеть больше.
Spadek~Relegation~Abstieg~Descenso~Retrocessione~Relégation~Вылет
Miejsce na koniec, szanse w %~Final place, chances in %~Endplatzierung, Chancen in %~Puesto final, probabilidades en %~Posto finale, probabilità in %~Place finale, chances en %~Итоговое место, шансы в %
▲▼ – zmiana po ostatniej kolejce.~▲▼ – change after the latest round.~▲▼ – Veränderung nach dem letzten Spieltag.~▲▼ – cambio tras la última jornada.~▲▼ – variazione dopo l’ultima giornata.~▲▼ – évolution après la dernière journée.~▲▼ – изменение после последнего тура.
Liczę szanse…~Working out the chances…~Chancen werden berechnet …~Calculando probabilidades…~Calcolo delle probabilità…~Calcul des chances…~Считаем шансы…
Za mało meczów, żeby policzyć szanse.~Not enough matches yet to work out the chances.~Noch zu wenige Spiele, um Chancen zu berechnen.~Aún hay pocos partidos para calcular las probabilidades.~Ancora troppo poche partite per calcolare le probabilità.~Pas encore assez de matchs pour calculer les chances.~Пока слишком мало матчей, чтобы посчитать шансы.
Jak to liczymy?~How do we work this out?~Wie rechnen wir das aus?~¿Cómo lo calculamos?~Come lo calcoliamo?~Comment calcule-t-on cela ?~Как мы это считаем?
Z wyników setów liczymy siłę każdego klubu. Potem 10 000 razy losujemy wyniki pozostałych meczów i za każdym razem układamy końcową tabelę. Procent mówi, jak często klub kończył na danym miejscu.~We use set results to work out how strong each club is. Then we draw random results for the remaining matches 10,000 times and build the final table each time. The percentage shows how often a club finished in a given place.~Aus den Satzergebnissen berechnen wir die Stärke jedes Klubs. Dann losen wir die übrigen Spiele 10 000-mal aus und erstellen jedes Mal die Abschlusstabelle. Die Prozentzahl zeigt, wie oft ein Klub auf einem Platz gelandet ist.~Con los resultados de los sets calculamos la fuerza de cada club. Después sorteamos 10 000 veces los partidos que quedan y hacemos cada vez la tabla final. El porcentaje indica cuántas veces un club terminó en cada puesto.~Dai risultati dei set calcoliamo la forza di ogni club. Poi sorteggiamo 10 000 volte i risultati delle partite rimanenti e ogni volta costruiamo la classifica finale. La percentuale dice quanto spesso un club è arrivato in quel posto.~À partir des résultats des sets, nous calculons la force de chaque club. Puis nous tirons au sort 10 000 fois les matchs restants et établissons chaque fois le classement final. Le pourcentage indique combien de fois un club a fini à cette place.~По результатам сетов мы считаем силу каждого клуба. Затем 10 000 раз случайно разыгрываем оставшиеся матчи и каждый раз составляем итоговую таблицу. Процент показывает, как часто клуб занимал это место.
Liczą się tylko sety i to, kto gra u siebie. Nie bierzemy pod uwagę kontuzji ani zmian w składzie. To prawdopodobieństwo, a nie pewna prognoza.~Only sets and home advantage count. We do not consider injuries or line-up changes. This is a probability, not a sure prediction.~Es zählen nur die Sätze und der Heimvorteil. Verletzungen und Kaderänderungen berücksichtigen wir nicht. Das ist eine Wahrscheinlichkeit, keine sichere Vorhersage.~Solo cuentan los sets y quién juega en casa. No tenemos en cuenta lesiones ni cambios en la plantilla. Es una probabilidad, no un pronóstico seguro.~Contano solo i set e chi gioca in casa. Non consideriamo infortuni né cambi di formazione. È una probabilità, non una previsione certa.~Seuls comptent les sets et l’avantage du terrain. Nous ne tenons pas compte des blessures ni des changements d’effectif. C’est une probabilité, pas une prévision certaine.~Учитываются только сеты и своя площадка. Травмы и изменения в составе мы не учитываем. Это вероятность, а не точный прогноз.
Sprawdzian: na ostatnie {#} meczów faworyt wygrał {#} razy.~Check: in the last {#} matches, the favourite won {#} times.~Probe: In den letzten {#} Spielen gewann der Favorit {#}-mal.~Comprobación: en los últimos {#} partidos, el favorito ganó {#} veces.~Verifica: nelle ultime {#} partite il favorito ha vinto {#} volte.~Vérification : sur les {#} derniers matchs, le favori a gagné {#} fois.~Проверка: последних матчей – {#}, побед фаворита – {#}.
Szanse na wygraną~Chances of winning~Siegchancen~Probabilidades de victoria~Probabilità di vittoria~Chances de victoire~Шансы на победу
Szanse na wygraną: {} {#}%, {} {#}%~Chances of winning: {} {#}%, {} {#}%~Siegchancen: {} {#}%, {} {#}%~Probabilidades de victoria: {} {#}%, {} {#}%~Probabilità di vittoria: {} {#}%, {} {#}%~Chances de victoire : {} {#}%, {} {#}%~Шансы на победу: {} {#}%, {} {#}%
Możliwe wyniki w setach, szanse w %~Possible set scores, chances in %~Mögliche Satzergebnisse, Chancen in %~Posibles resultados en sets, probabilidades en %~Possibili risultati in set, probabilità in %~Scores possibles en sets, chances en %~Возможный счёт по сетам, шансы в %
Szanse klubu~Club’s chances~Chancen des Klubs~Probabilidades del club~Probabilità del club~Chances du club~Шансы клуба
Zobacz wszystkie kluby~See all clubs~Alle Klubs ansehen~Ver todos los clubes~Vedi tutti i club~Voir tous les clubs~Все клубы
Strona klubu~Club page~Klubseite~Página del club~Pagina del club~Page du club~Страница клуба
Szansa na play-off~Play-off chance~Play-off-Chance~Probabilidad de play-off~Probabilità di play-off~Chance de play-offs~Шанс на плей-офф
Szansa na 1. miejsce~Chance of 1st place~Chance auf Platz 1~Probabilidad de ser 1.º~Probabilità di 1º posto~Chance de 1re place~Шанс на 1-е место
Ryzyko spadku~Relegation risk~Abstiegsrisiko~Riesgo de descenso~Rischio retrocessione~Risque de relégation~Риск вылета
Najczęściej miejsce {#}~Most often place {#}~Meistens Platz {#}~Casi siempre el puesto {#}~Quasi sempre posto {#}~Le plus souvent place {#}~Чаще всего место {#}
Najczęściej miejsca {#}–{#}~Most often places {#}–{#}~Meistens Platz {#}–{#}~Casi siempre entre los puestos {#} y {#}~Quasi sempre tra i posti {#} e {#}~Le plus souvent places {#} à {#}~Чаще всего места {#}–{#}
Co zmieni najbliższy mecz~What the next match will change~Was das nächste Spiel ändert~Qué cambiará el próximo partido~Cosa cambierà la prossima partita~Ce que changera le prochain match~Что изменит ближайший матч
Co zmieni ten mecz~What this match will change~Was dieses Spiel ändert~Qué cambiará este partido~Cosa cambierà questa partita~Ce que changera ce match~Что изменит этот матч
Po wygranej~After a win~Nach einem Sieg~Si gana~Se vince~En cas de victoire~После победы
Po porażce~After a loss~Nach einer Niederlage~Si pierde~Se perde~En cas de défaite~После поражения
Więcej szczegółów~More details~Mehr Details~Más detalles~Più dettagli~Plus de détails~Подробнее
Mniej~Less~Weniger~Menos~Meno~Moins~Свернуть
Walka o 1. miejsce~Race for 1st place~Kampf um Platz 1~Lucha por el 1.er puesto~Lotta per il 1º posto~Course à la 1re place~Борьба за 1-е место
Walka o play-off~Race for the play-offs~Kampf um die Play-offs~Lucha por el play-off~Lotta per i play-off~Course aux play-offs~Борьба за плей-офф
Walka o utrzymanie~Battle to avoid relegation~Kampf gegen den Abstieg~Lucha por la permanencia~Lotta per la salvezza~Lutte pour le maintien~Борьба за выживание
Prawie pewni play-off~Almost sure of the play-offs~Play-offs so gut wie sicher~Casi seguros en el play-off~Quasi certi dei play-off~Presque sûrs d’être en play-offs~Почти точно в плей-офф
Prawie bez szans~Almost no chance~So gut wie chancenlos~Casi sin opciones~Quasi senza speranze~Presque aucune chance~Почти без шансов
Do play-off wchodzi 8 klubów. Ósmy kończy zwykle z około {#} pkt.~8 clubs reach the play-offs. The eighth usually finishes with about {#} points.~8 Klubs erreichen die Play-offs. Der Achte hat am Ende meist etwa {#} Punkte.~8 clubes entran en el play-off. El octavo suele acabar con unos {#} puntos.~8 club vanno ai play-off. L’ottavo di solito chiude con circa {#} punti.~8 clubs vont en play-offs. Le huitième finit en général avec environ {#} points.~В плей-офф выходят 8 клубов. Восьмой обычно набирает около {#} очков.
Spada ostatni klub w tabeli.~The last club in the table goes down.~Der Tabellenletzte steigt ab.~Desciende el último de la tabla.~Retrocede l’ultima in classifica.~Le dernier du classement est relégué.~Вылетает последний клуб таблицы.
Mecze, które zmienią najwięcej~Matches that will change the most~Spiele, die am meisten ändern~Los partidos que más cambiarán~Le partite che cambieranno di più~Les matchs qui changeront le plus~Матчи, которые изменят больше всего
Kto na którym miejscu skończy?~Who will finish where?~Wer landet auf welchem Platz?~¿Quién acabará en qué puesto?~Chi finirà in quale posto?~Qui finira à quelle place ?~Кто какое место займёт?
Faworyt: {}~Favourite: {}~Favorit: {}~Favorito: {}~Favorito: {}~Favori : {}~Фаворит: {}
Wyrównany mecz~Even match~Ausgeglichenes Spiel~Partido igualado~Partita equilibrata~Match équilibré~Равный матч
Najbardziej prawdopodobny wynik: {} ({#}%)~Most likely score: {} ({#}%)~Wahrscheinlichstes Ergebnis: {} ({#} %)~Resultado más probable: {} ({#} %)~Risultato più probabile: {} ({#}%)~Score le plus probable : {} ({#} %)~Самый вероятный счёт: {} ({#}%)
Jak to się zmieniało po kolejkach, w %~How it changed after each round, in %~Entwicklung nach jedem Spieltag, in %~Cómo cambió tras cada jornada, en %~Come è cambiata dopo ogni giornata, in %~Évolution après chaque journée, en %~Как это менялось по турам, в %
Kto wygra?~Who will win?~Wer gewinnt?~¿Quién ganará?~Chi vincerà?~Qui va gagner ?~Кто победит?
Mapa miejsc~Place map~Platzkarte~Mapa de puestos~Mappa dei posti~Carte des places~Карта мест
Dotknij klubu, który według Ciebie wygra. Szanse policzą się od nowa.~Tap the club you think will win. The chances will be worked out again.~Tippe auf den Klub, der deiner Meinung nach gewinnt. Die Chancen werden neu berechnet.~Toca el club que crees que ganará. Las probabilidades se calcularán de nuevo.~Tocca il club che secondo te vincerà. Le probabilità verranno ricalcolate.~Touche le club qui va gagner selon toi. Les chances seront recalculées.~Нажми на клуб, который, по-твоему, победит. Шансы пересчитаются.
Wybierz faworytów~Pick the favourites~Favoriten wählen~Elegir a los favoritos~Scegli i favoriti~Choisir les favoris~Выбрать фаворитов
Wyczyść wybór~Clear picks~Auswahl löschen~Borrar selección~Cancella le scelte~Effacer les choix~Очистить выбор
Jak zmienią się szanse~How the chances will change~So ändern sich die Chancen~Cómo cambiarán las probabilidades~Come cambieranno le probabilità~Comment les chances changeront~Как изменятся шансы
Wybierz zwycięzcę przynajmniej jednego meczu.~Pick the winner of at least one match.~Wähle den Sieger von mindestens einem Spiel.~Elige al ganador de al menos un partido.~Scegli il vincitore di almeno una partita.~Choisis le vainqueur d’au moins un match.~Выбери победителя хотя бы одного матча.
Wybrane mecze: {#}~Matches picked: {#}~Ausgewählte Spiele: {#}~Partidos elegidos: {#}~Partite scelte: {#}~Matchs choisis : {#}~Выбрано матчей: {#}
Te wyniki prawie nic nie zmienią.~These results will change almost nothing.~Diese Ergebnisse ändern fast nichts.~Estos resultados no cambiarán casi nada.~Questi risultati non cambieranno quasi nulla.~Ces résultats ne changeront presque rien.~Эти результаты почти ничего не изменят.
Im mocniejszy kolor, tym większa szansa. Dotknij pola, żeby zobaczyć szczegóły.~The stronger the colour, the higher the chance. Tap a square to see details.~Je kräftiger die Farbe, desto größer die Chance. Tippe auf ein Feld, um Details zu sehen.~Cuanto más intenso el color, mayor la probabilidad. Toca una casilla para ver los detalles.~Più il colore è intenso, più alta è la probabilità. Tocca una casella per vedere i dettagli.~Plus la couleur est vive, plus la chance est grande. Touche une case pour voir les détails.~Чем ярче цвет, тем выше шанс. Нажми на клетку, чтобы увидеть подробности.
Miejsce {#}~Place {#}~Platz {#}~Puesto {#}~Posto {#}~Place {#}~Место {#}
Bez play-off~No play-offs~Keine Play-offs~Sin play-off~Niente play-off~Pas de play-offs~Без плей-офф
Granica play-off~Play-off line~Play-off-Grenze~Límite del play-off~Limite play-off~Limite des play-offs~Граница плей-офф
Wybierz klub~Choose a club~Klub wählen~Elige un club~Scegli un club~Choisis un club~Выбери клуб`;

/* tekst z ekranu -> tekst w wybranym języku; czego nie ma w słowniku, zostaje po polsku */
const tlum=(()=>{
 const KOLEJNOSC=['pl','en','de','es','it','fr','ru','uk','ja','cs','pt','nl','tr','sk','bg'],ATR=['aria-label','placeholder','title'],bylo=new WeakMap(),byloA=new WeakMap();
 let L='pl',dokl,wzory,pam;
 function przygotuj(){
  L=jezyk();dokl=new Map();wzory=[];pam=new Map();if(L==='pl')return;
  const i=KOLEJNOSC.indexOf(L);
  /* nazwy krajów zna sama przeglądarka */
  try{
   const a=new Intl.DisplayNames('pl',{type:'region'}),b=new Intl.DisplayNames(L,{type:'region'}),A='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
   for(const x of A)for(const y of A){const n=a.of(x+y);if(n!==x+y&&!dokl.has(n))dokl.set(n,b.of(x+y))}
  }catch(e){}
  const W2=typeof SLOWA2==='undefined'?[]:SLOWA2.split('\n'),W3=typeof SLOWA3==='undefined'?[]:SLOWA3.split('\n');
  SLOWA.split('\n').forEach((w,n)=>{
   const c=(w+'~'+(W2[n]||'~~')+'~'+(W3[n]||'')).split('~');if(!c[i])return;
   if(!/\{#?\}/.test(c[0])){dokl.set(c[0],c[i]);return}
   wzory.push([new RegExp('^'+c[0].replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{#\}/g,'(\\d+)').replace(/\{\}/g,'(.+?)')+'$'),c[i]]);
  });
 }
 function t(s){
  if(L==='pl'||!/[\p{L}\d]/u.test(s))return s;
  let o=pam.get(s);if(o!==undefined)return o;
  o=dokl.get(s);
  if(o===undefined)for(const [r,w] of wzory){const m=s.match(r);if(m){let i=1;o=w.replace(/\{#?\}/g,()=>t(m[i++]));break}}
  if(o===undefined&&s.includes(', '))o=s.split(', ').map(t).join(L==='ja'?'、':', ');
  if(o===undefined)o=L==='en'||L==='ja'?s.replace(/^(\d+),(\d\d)$/,'$1.$2'):L==='tr'?s.replace(/^([<>]?)(\d+)%$/,'$1%$2'):s;
  pam.set(s,o);return o;
 }
 /* pamiętamy polski oryginał, żeby dało się wrócić i nie tłumaczyć dwa razy */
 function nowy(p,teraz){
  if(p&&p[1]===teraz){if(p[2]===L)return null;teraz=p[0]}
  const m=teraz.match(/^(\s*)([\s\S]*?)(\s*)$/);
  return [teraz,m[2]?m[1]+t(m[2])+m[3]:teraz,L];
 }
 function wezel(n){
  if(/^(SCRIPT|STYLE|TITLE)$/.test(n.parentNode?.nodeName))return;
  const w=nowy(bylo.get(n),n.data);if(!w)return;
  bylo.set(n,w);if(w[1]!==n.data)n.data=w[1];
 }
 function atrybuty(e){
  for(const a of ATR){
   const v=e.getAttribute(a);if(v===null)continue;
   const p=byloA.get(e)||{},w=nowy(p[a],v);if(!w)continue;
   p[a]=w;byloA.set(e,p);if(w[1]!==v)e.setAttribute(a,w[1]);
  }
 }
 function przejdz(r){
  if(r.nodeType===3)return wezel(r);
  if(r.nodeType!==1||/^(SCRIPT|STYLE)$/.test(r.nodeName))return;
  atrybuty(r);
  const w=document.createTreeWalker(r,5);while(w.nextNode()){const n=w.currentNode;n.nodeType===3?wezel(n):atrybuty(n)}
 }
 new MutationObserver(l=>{
  if(L==='pl')return;
  for(const m of l)m.type==='childList'?m.addedNodes.forEach(przejdz):m.type==='characterData'?wezel(m.target):atrybuty(m.target);
 }).observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATR});
 function ustaw(){przygotuj();document.documentElement.lang=L;if(document.body)przejdz(document.body)}
 ustaw();
 return {ustaw,t,przejdz};
})();
