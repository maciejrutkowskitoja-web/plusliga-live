/* Języki aplikacji. Każdy wiersz słownika: polski ~ angielski ~ niemiecki ~ hiszpański.
   {} to dowolny tekst, {#} to liczba. Po zmianie pliku podnieś numer przy jezyki.js?v= w index.html. */
const JEZYKI={pl:['Polski','pl-PL'],en:['English','en-GB'],de:['Deutsch','de-DE'],es:['Español','es-ES']};
const jezyk=()=>JEZYKI[localStorage.jezyk]?localStorage.jezyk:'pl';

const SLOWA=`Mecze~Matches~Spiele~Partidos
Tabela~Table~Tabelle~Tabla
Mój klub~My club~Mein Klub~Mi club
Statystyki~Stats~Statistik~Estadísticas
Kluby~Clubs~Klubs~Clubes
Klub~Club~Klub~Club
Łączenie…~Connecting…~Verbinden…~Conectando…
Bez internetu~Offline~Offline~Sin internet
Brak połączenia, ponawiam~No connection, retrying~Keine Verbindung, neuer Versuch~Sin conexión, reintentando
Odśwież~Refresh~Aktualisieren~Actualizar
Szukaj~Search~Suchen~Buscar
Ulubiony klub~Favourite club~Lieblingsklub~Club favorito
Ustawienia~Settings~Einstellungen~Ajustes
Szukaj klubu lub zawodnika~Search for a club or player~Klub oder Spieler suchen~Busca un club o jugador
Główna nawigacja~Main navigation~Hauptnavigation~Navegación principal
Dane:~Data:~Daten:~Datos:
. Wyniki na żywo mogą być opóźnione o kilka minut. Aplikacja nieoficjalna. Herby należą do klubów i pochodzą ze strony ligi.~. Live scores may be a few minutes late. Unofficial app. The crests belong to the clubs and come from the league website.~. Live-Ergebnisse können einige Minuten verzögert sein. Inoffizielle App. Die Wappen gehören den Klubs und stammen von der Website der Liga.~. Los resultados en directo pueden llegar con unos minutos de retraso. Aplicación no oficial. Los escudos pertenecen a los clubes y proceden de la web de la liga.
Zainstaluj aplikację na ekranie głównym~Install the app on your home screen~App auf dem Startbildschirm installieren~Instala la aplicación en la pantalla de inicio
★ Klub~★ Club~★ Klub~★ Club
Bez ulubionego~No favourite~Kein Lieblingsklub~Sin favorito
Nie udało się pobrać danych. Ponawiam automatycznie.~Could not load the data. Retrying automatically.~Daten konnten nicht geladen werden. Neuer Versuch läuft automatisch.~No se pudieron cargar los datos. Reintentando automáticamente.
Nie udało się wczytać biblioteki bazy danych. Sprawdź internet i odśwież stronę.~Could not load the database library. Check your internet connection and refresh the page.~Die Datenbank-Bibliothek konnte nicht geladen werden. Prüfe die Internetverbindung und lade die Seite neu.~No se pudo cargar la biblioteca de la base de datos. Comprueba tu conexión y actualiza la página.
godz. do ustalenia~time TBC~Uhrzeit offen~hora por confirmar
{} | {}~{} | {}~{} | {}~{} | {}
Wczoraj~Yesterday~Gestern~Ayer
Dziś~Today~Heute~Hoy
Jutro~Tomorrow~Morgen~Mañana
Kolejka {#}~Round {#}~Spieltag {#}~Jornada {#}
Kolejka~Round~Spieltag~Jornada
Ćwierćfinał~Quarter-final~Viertelfinale~Cuartos de final
Półfinał~Semi-final~Halbfinale~Semifinal
Finał~Final~Finale~Final
Mecz o 3. miejsce~3rd-place match~Spiel um Platz 3~Partido por el 3.er puesto
Mecz o {#}. miejsce~{#}th-place match~Spiel um Platz {#}~Partido por el {#}.º puesto
Najbliższy mecz: {}~Next match: {}~Nächstes Spiel: {}~Próximo partido: {}
dziś~today~heute~hoy
jutro~tomorrow~morgen~mañana
Dziś {#} mecz~{#} match today~Heute {#} Spiel~Hoy {#} partido
Dziś {#} mecze~{#} matches today~Heute {#} Spiele~Hoy {#} partidos
Dziś {#} meczów~{#} matches today~Heute {#} Spiele~Hoy {#} partidos
Sezon {}~Season {}~Saison {}~Temporada {}
Najlepsi zawodnicy ligi~The league's best players~Die besten Spieler der Liga~Los mejores jugadores de la liga
{#} drużyn TAURON Ligi Mężczyzn~{#} teams in TAURON Liga Mężczyzn~{#} Teams der TAURON Liga Mężczyzn~{#} equipos de la TAURON Liga Mężczyzn
Wybierz klub, któremu kibicujesz~Choose the club you support~Wähle deinen Klub~Elige el club que apoyas
Najbliższe~Upcoming~Nächste~Próximos
Wyniki~Results~Ergebnisse~Resultados
Na żywo ({#})~Live ({#})~Live ({#})~En directo ({#})
Na żywo: {#}~Live: {#}~Live: {#}~En directo: {#}
Pokaż wszystkie ({#})~Show all ({#})~Alle anzeigen ({#})~Mostrar todos ({#})
Koniec~Finished~Beendet~Finalizado
Czeka na wynik~Awaiting result~Ergebnis folgt~Esperando resultado
Ostatni znany wynik~Last known score~Letzter bekannter Stand~Último resultado conocido
Przed meczem~Upcoming~Vor dem Spiel~Por jugar
NA ŻYWO~LIVE~LIVE~EN DIRECTO
NA ŻYWO, set {#}~LIVE, set {#}~LIVE, Satz {#}~EN DIRECTO, set {#}
LIVE, set {#}~LIVE, set {#}~LIVE, Satz {#}~EN DIRECTO, set {#}
Sety~Sets~Sätze~Sets
Punkty~Points~Punkte~Puntos
Brak meczów. Wybierz „Wyniki” albo inną kolejkę.~No matches. Choose “Results” or another round.~Keine Spiele. Wähle „Ergebnisse“ oder einen anderen Spieltag.~No hay partidos. Elige «Resultados» u otra jornada.
Wczytuję mecze…~Loading matches…~Spiele werden geladen…~Cargando partidos…
Wczytuję mecz…~Loading match…~Spiel wird geladen…~Cargando partido…
Wczytuję tabelę…~Loading table…~Tabelle wird geladen…~Cargando tabla…
Wczytuję statystyki…~Loading stats…~Statistik wird geladen…~Cargando estadísticas…
Wczytuję zawodnika…~Loading player…~Spieler wird geladen…~Cargando jugador…
Wczytuję kluby…~Loading clubs…~Klubs werden geladen…~Cargando clubes…
Wczytuję…~Loading…~Wird geladen…~Cargando…
Nie ma takiego meczu.~There is no such match.~Dieses Spiel gibt es nicht.~Ese partido no existe.
Wszystkie mecze~All matches~Alle Spiele~Todos los partidos
Wróć~Back~Zurück~Volver
Podsumowanie~Summary~Übersicht~Resumen
Statystyki zawodników~Player stats~Spielerstatistik~Estadísticas de jugadores
Ustawienie~Line-up~Aufstellung~Alineación
Przebieg punktowy~Point by point~Punktverlauf~Punto a punto
Informacje~Info~Infos~Información
Atak %~Attack %~Angriff %~Ataque %
Bloki~Blocks~Blocks~Bloqueos
Asy~Aces~Asse~Aces
Błędy własne~Errors~Eigenfehler~Errores propios
Przyjęcie %~Reception %~Annahme %~Recepción %
Statystyki zawodników nie dotarły jeszcze do bazy.~Player stats have not arrived yet.~Die Spielerstatistik ist noch nicht da.~Las estadísticas de los jugadores aún no han llegado.
Dla tego meczu nie ma w bazie statystyk zawodników.~There are no player stats for this match.~Für dieses Spiel gibt es keine Spielerstatistik.~No hay estadísticas de jugadores de este partido.
Momentum, set {#}~Momentum, set {#}~Momentum, Satz {#}~Momentum, set {#}
Najdłuższe serie: {}~Longest runs: {}~Längste Serien: {}~Rachas más largas: {}
Cały mecz~Whole match~Ganzes Spiel~Todo el partido
Set {#}~Set {#}~Satz {#}~Set {#}
Dla pojedynczego seta baza zawiera punkty, asy i bloki.~For a single set we have points, aces and blocks.~Für einzelne Sätze gibt es Punkte, Asse und Blocks.~De cada set solo hay puntos, aces y bloqueos.
Zawodnik~Player~Spieler~Jugador
Pkt~Pts~Pkt.~Pts.
Indeks~Index~Index~Índice
Atak~Attack~Angriff~Ataque
Blok~Block~Block~Bloqueo
As/Bł~Ace/Err~Ass/F.~Ace/Err.
Poz%~Pos%~Pos%~Pos%
Perf%~Perf%~Perf%~Perf%
Ustawienie wyjściowe~Starting line-up~Startaufstellung~Alineación inicial
Siatka~Net~Netz~Red
Zmiany~Substitutions~Wechsel~Cambios
Set {#}, {}:~Set {#}, {}:~Satz {#}, {}:~Set {#}, {}:
za~for~für~por
AS~ACE~ASS~ACE
BLOK~BLOCK~BLOCK~BLOQUEO
atak~attack~Angriff~ataque
bł. zagr.~serve error~Aufschlagfehler~error de saque
bł. ataku~attack error~Angriffsfehler~error de ataque
seria {#}~run of {#}~Serie {#}~racha de {#}
Brak zapisu punktowego dla tego meczu.~No point-by-point record for this match.~Kein Punktverlauf für dieses Spiel.~No hay registro punto a punto de este partido.
Termin: {}~Date: {}~Termin: {}~Fecha: {}
Hala: {}~Arena: {}~Halle: {}~Pabellón: {}
Transmisja: {}~TV: {}~TV: {}~TV: {}
brak danych~no data~keine Angabe~sin datos
Bezpośrednie mecze~Head-to-head matches~Direkte Duelle~Enfrentamientos directos
W bazie nie ma innych meczów tej pary.~There are no other matches between these teams.~Es gibt keine weiteren Spiele dieser Teams.~No hay más partidos entre estos equipos.
Dźwięk przy punkcie: wł.~Sound on each point: on~Ton bei jedem Punkt: an~Sonido en cada punto: sí
Dźwięk przy punkcie: wył.~Sound on each point: off~Ton bei jedem Punkt: aus~Sonido en cada punto: no
Przerwy {}~Time-outs {}~Auszeiten {}~Tiempos muertos {}
Miejsce: {}~Place: {}~Platz: {}~Puesto: {}
Miejsce {}, {} pkt~Place {}, {} pts~Platz {}, {} Pkt.~Puesto {}, {} pts.
Miejsce~Place~Platz~Puesto
Sety {#} do {#}~Sets {#} to {#}~Sätze {#} zu {#}~Sets {#} a {#}
Razem~Total~Gesamt~Total
Z~W~S~V
P~L~N~D
{#} Z~{#} W~{#} S~{#} V
{#} P~{#} L~{#} N~{#} D
Z-P~W-L~S-N~V-D
M~MP~Sp.~PJ
Porównanie~Comparison~Vergleich~Comparación
U siebie~Home~Zuhause~En casa
Na wyjeździe~Away~Auswärts~Fuera
Wyjazd~Away~Auswärts~Fuera
Tie-breaki~Tie-breaks~Tie-Breaks~Tie-breaks
Forma~Form~Form~Forma
Forma:~Form:~Form:~Forma:
Symulator (co, jeśli…)~Simulator (what if…)~Was-wäre-wenn-Simulator~Simulador (¿y si…?)
Play-off~Play-offs~Play-offs~Play-off
Drabinka play-off~Play-off bracket~Play-off-Baum~Cuadro de play-off
Ćwierćfinały~Quarter-finals~Viertelfinale~Cuartos
Półfinały~Semi-finals~Halbfinale~Semifinales
ĆF{#}~QF{#}~VF{#}~CF{#}
PF{#}~SF{#}~HF{#}~SF{#}
Zwycięzca {}~Winner {}~Sieger {}~Ganador {}
🏆 Finał~🏆 Final~🏆 Finale~🏆 Final
🏆 Mistrz: {}~🏆 Champion: {}~🏆 Meister: {}~🏆 Campeón: {}
Wszystkie mecze play-off~All play-off matches~Alle Play-off-Spiele~Todos los partidos de play-off
Liczba przy klubie to wygrane mecze w serii. {}.~The number next to a club shows its wins in the series. {}.~Die Zahl neben dem Klub zeigt die Siege in der Serie. {}.~El número junto al club indica sus victorias en la serie. {}.
{}: do {#} zwycięstw~{}: first to {#} wins~{}: {#} Siege nötig~{}: a {#} victorias
{}. {}, wygrane mecze: {#}~{}. {}, wins: {#}~{}. {}, Siege: {#}~{}. {}, victorias: {#}
Pary według obecnej tabeli. Zmieniają się po każdej kolejce.~Pairings based on the current table. They change after every round.~Paarungen nach aktueller Tabelle. Sie ändern sich nach jedem Spieltag.~Cruces según la tabla actual. Cambian después de cada jornada.
wynik~score~Ergebnis~resultado
Małe punkty i forma nie są symulowane.~Rally points and form are not simulated.~Ballpunkte und Form werden nicht simuliert.~Los tantos y la forma no se simulan.
Wyczyść wyniki~Clear scores~Ergebnisse löschen~Borrar resultados
Małe pkt~Rally pts~Ballpunkte~Tantos
Złoty: play-off (1–8). Czerwony: spadek. M – mecze, Z – zwycięstwa, P – porażki.~Gold: play-offs (1–8). Red: relegation. MP – matches played, W – wins, L – losses.~Gold: Play-offs (1–8). Rot: Abstieg. Sp. – Spiele, S – Siege, N – Niederlagen.~Dorado: play-off (1–8). Rojo: descenso. PJ – partidos jugados, V – victorias, D – derrotas.
+/- – punkty minus błędy. Indeks – punkty plus +/-. As/Bł – asy i błędy zagrywki. Poz% i Perf% – przyjęcie pozytywne i perfekcyjne. • – pierwszy skład.~+/- – points minus errors. Index – points plus +/-. Ace/Err – aces and serve errors. Pos% and Perf% – positive and perfect reception. • – starting line-up.~+/- – Punkte minus Fehler. Index – Punkte plus +/-. Ass/F. – Asse und Aufschlagfehler. Pos% und Perf% – positive und perfekte Annahme. • – Startaufstellung.~+/- – puntos menos errores. Índice – puntos más +/-. Ace/Err. – aces y errores de saque. Pos% y Perf% – recepción positiva y perfecta. • – alineación inicial.
As/Bł – asy i błędy zagrywki.~Ace/Err – aces and serve errors.~Ass/F. – Asse und Aufschlagfehler.~Ace/Err. – aces y errores de saque.
Bilans klubów~Club records~Klubbilanz~Balance de los clubes
Seria~Streak~Serie~Racha
Wygrane 3:0~3:0 wins~3:0-Siege~Victorias 3:0
Z – zwycięstwa, P – porażki. Liczone z zakończonych meczów w bazie.~W – wins, L – losses. Based on finished matches.~S – Siege, N – Niederlagen. Aus beendeten Spielen berechnet.~V – victorias, D – derrotas. Según los partidos terminados.
Rankingi zawodników pojawią się, gdy w bazie będą ich statystyki.~Player rankings will appear once their stats are available.~Die Spielerranglisten erscheinen, sobald Statistiken vorliegen.~Las clasificaciones de jugadores aparecerán cuando haya estadísticas.
Nagrody MVP~MVP awards~MVP-Ehrungen~Premios MVP
Liczba meczów, w których zawodnik dostał nagrodę MVP.~Number of matches in which the player was named MVP.~Anzahl der Spiele, in denen der Spieler MVP wurde.~Partidos en los que el jugador fue elegido MVP.
Zawodnicy z co najmniej 3 atakami na mecz drużyny.~Players with at least 3 attacks per team match.~Spieler mit mindestens 3 Angriffen pro Spiel ihres Teams.~Jugadores con al menos 3 ataques por partido del equipo.
Zawodnicy z co najmniej 3 przyjęciami na mecz drużyny.~Players with at least 3 receptions per team match.~Spieler mit mindestens 3 Annahmen pro Spiel ihres Teams.~Jugadores con al menos 3 recepciones por partido del equipo.
Średnia na set w meczach, w których zawodnik grał. Pokazujemy tylko tych, którzy zagrali w co najmniej połowie meczów drużyny.~Average per set in the matches a player appeared in. Only players who appeared in at least half of their team's matches are shown.~Durchschnitt pro Satz in den Spielen, in denen der Spieler eingesetzt wurde. Gezeigt werden nur Spieler, die in mindestens der Hälfte der Spiele ihres Teams dabei waren.~Media por set en los partidos que jugó. Solo aparecen los jugadores que han disputado al menos la mitad de los partidos de su equipo.
Suma z meczów, które mają statystyki.~Total from matches with stats.~Summe aus Spielen mit Statistik.~Total de los partidos con estadísticas.
Statystyki zawodników mamy z~We have player stats from~Spielerstatistik liegt vor für~Tenemos estadísticas de jugadores de
{#} z {#}~{#} of {#}~{#} von {#}~{#} de {#}
meczów.~matches.~Spiele.~partidos.
meczów. {}~matches. {}~Spiele. {}~partidos. {}
Najwięcej brakuje: {}. Sumy zawodników tych klubów są przez to zaniżone.~Most are missing for: {}. The totals of these clubs' players are therefore too low.~Am meisten fehlt bei: {}. Die Summen dieser Spieler sind daher zu niedrig.~Faltan sobre todo de: {}. Por eso los totales de sus jugadores son más bajos.
Najwięcej brakuje: {}.~Most are missing for: {}.~Am meisten fehlt bei: {}.~Faltan sobre todo de: {}.
Sumy zawodników tych klubów są przez to zaniżone.~The totals of these clubs' players are therefore too low.~Die Summen dieser Spieler sind daher zu niedrig.~Por eso los totales de sus jugadores son más bajos.
{} {#} z {#}~{} {#} of {#}~{} {#} von {#}~{} {#} de {#}
1. miejsce~1st place~Platz 1~1.er puesto
2. miejsce~2nd place~Platz 2~2.º puesto
3. miejsce~3rd place~Platz 3~3.er puesto
Średnio na set~Average per set~Schnitt pro Satz~Media por set
Każda pozycja~Any position~Jede Position~Cualquier posición
Każdy klub~Any club~Jeder Klub~Cualquier club
Brak zawodników dla tych filtrów.~No players match these filters.~Keine Spieler für diese Filter.~No hay jugadores con estos filtros.
Porównaj 2 zawodników~Compare 2 players~2 Spieler vergleichen~Compara 2 jugadores
Pierwszy~First~Erster~Primero
Drugi~Second~Zweiter~Segundo
Pkt na set~Pts per set~Pkt. pro Satz~Pts. por set
Punkty na set~Points per set~Punkte pro Satz~Puntos por set
Bloki na set~Blocks per set~Blocks pro Satz~Bloqueos por set
Asy na set~Aces per set~Asse pro Satz~Aces por set
Drużyna kolejki~Team of the round~Team des Spieltags~Equipo de la jornada
Rezerwowi~Substitutes~Ersatzspieler~Suplentes
Wybór redakcji ligi:~Chosen by the league's editors:~Auswahl der Liga-Redaktion:~Elegido por la redacción de la liga:
{#}. kolejka na tauronliga.pl~round {#} on tauronliga.pl~{#}. Spieltag auf tauronliga.pl~jornada {#} en tauronliga.pl
{#} pkt~{#} pts~{#} Pkt.~{#} pts.
Rozgrywający~Setter~Zuspieler~Colocador
Atakujący~Opposite~Diagonalangreifer~Opuesto
Przyjmujący~Outside hitter~Außenangreifer~Receptor
Środkowy~Middle blocker~Mittelblocker~Central
Libero~Libero~Libero~Líbero
Pozycja nieznana~Position unknown~Position unbekannt~Posición desconocida
Nie ma takiego zawodnika.~There is no such player.~Diesen Spieler gibt es nicht.~Ese jugador no existe.
Nie mamy jeszcze statystyk tego zawodnika.~We have no stats for this player yet.~Für diesen Spieler gibt es noch keine Statistik.~Aún no tenemos estadísticas de este jugador.
Dane z {#} z {#} meczów klubu.~Data from {#} of the club's {#} matches.~Daten aus {#} von {#} Spielen des Klubs.~Datos de {#} de los {#} partidos del club.
Przyjęcie~Reception~Annahme~Recepción
W ostatnich 5 meczach {} punktu na set. To {} ({}).~{} points per set in the last 5 matches. That is {} ({}).~{} Punkte pro Satz in den letzten 5 Spielen. Das ist {} ({}).~{} puntos por set en los últimos 5 partidos. Eso es {} ({}).
tyle, ile zwykle~about the same as usual~so viel wie sonst~lo mismo que de costumbre
lepiej niż średnia sezonu~better than the season average~besser als der Saisonschnitt~mejor que la media de la temporada
słabiej niż średnia sezonu~worse than the season average~schwächer als der Saisonschnitt~peor que la media de la temporada
Punkty w kolejnych meczach.~Points in each match.~Punkte in den einzelnen Spielen.~Puntos en cada partido.
Punkty w ostatnich meczach: {}~Points in recent matches: {}~Punkte in den letzten Spielen: {}~Puntos en los últimos partidos: {}
Mecz po meczu~Match by match~Spiel für Spiel~Partido a partido
Rywal~Opponent~Gegner~Rival
Wynik~Result~Ergebnis~Resultado
Przyj. %~Rec. %~Ann. %~Rec. %
Data~Date~Datum~Fecha
MVP meczu~Match MVP~MVP des Spiels~MVP del partido
★ MVP meczu~★ Match MVP~★ MVP des Spiels~★ MVP del partido
{}, numer {#}~{}, number {#}~{}, Nummer {#}~{}, número {#}
{}, numer brak~{}, no number~{}, ohne Nummer~{}, sin número
Zobaczysz tu jego najbliższy mecz, miejsce w tabeli i najlepszych zawodników.~You will see its next match, table position and best players here.~Hier siehst du das nächste Spiel, den Tabellenplatz und die besten Spieler.~Aquí verás su próximo partido, su puesto en la tabla y sus mejores jugadores.
Zmień~Change~Ändern~Cambiar
Gra teraz~Playing now~Spielt gerade~Jugando ahora
Najbliższy mecz za {#} dni~Next match in {#} days~Nächstes Spiel in {#} Tagen~Próximo partido en {#} días
Ostatni mecz~Last match~Letztes Spiel~Último partido
Sytuacja w tabeli~Table position~Lage in der Tabelle~Situación en la tabla
Liderzy klubu~Club leaders~Beste im Klub~Líderes del club
Kolejne mecze~Next matches~Weitere Spiele~Siguientes partidos
Skład i pełna strona klubu~Squad and full club page~Kader und ganze Klubseite~Plantilla y página completa del club
Nr~No.~Nr.~N.º
Pozycja~Position~Position~Posición
Wiek~Age~Alter~Edad
Kraj~Country~Land~País
USA~USA~USA~EE. UU.
Miasto: {}~City: {}~Stadt: {}~Ciudad: {}
Trener: {}~Coach: {}~Trainer: {}~Entrenador: {}
Najbliższe mecze~Upcoming matches~Nächste Spiele~Próximos partidos
Brak zaplanowanych meczów.~No scheduled matches.~Keine geplanten Spiele.~No hay partidos programados.
Ostatnie wyniki~Latest results~Letzte Ergebnisse~Últimos resultados
Brak wyników.~No results.~Keine Ergebnisse.~Sin resultados.
Skład~Squad~Kader~Plantilla
Skopiowano link~Link copied~Link kopiert~Enlace copiado
Motyw~Theme~Design~Tema
Ciemny~Dark~Dunkel~Oscuro
Jasny~Light~Hell~Claro
Teraz: automatyczny, taki jak w telefonie lub komputerze. Wyłączy się, gdy wybierzesz motyw.~Now: automatic, same as on your phone or computer. It turns off once you choose a theme.~Jetzt: automatisch, wie auf deinem Handy oder Computer. Endet, sobald du ein Design wählst.~Ahora: automático, como en tu teléfono u ordenador. Se desactiva al elegir un tema.
Wygląd~Appearance~Darstellung~Apariencia
Rozmiar tekstu~Text size~Textgröße~Tamaño del texto
Powiększa treść wszystkich ekranów~Enlarges the content of every screen~Vergrößert den Inhalt aller Seiten~Amplía el contenido de todas las pantallas
Normalny~Normal~Normal~Normal
Większy~Larger~Größer~Más grande
Duży~Large~Groß~Grande
Animacje~Animations~Animationen~Animaciones
Płynne przejścia i ruch na boisku~Smooth transitions and movement on the court~Flüssige Übergänge und Bewegung auf dem Feld~Transiciones fluidas y movimiento en la pista
Moja aplikacja~My app~Meine App~Mi aplicación
Jego mecze są pierwsze na liście~Its matches come first in the list~Seine Spiele stehen oben in der Liste~Sus partidos salen primero en la lista
Nie wybrano~Not selected~Nicht gewählt~Sin elegir
Ekran startowy~Start screen~Startseite~Pantalla inicial
Otwiera się po włączeniu aplikacji~Opens when you start the app~Öffnet sich beim Start der App~Se abre al iniciar la aplicación
Dźwięk przy punkcie~Sound on each point~Ton bei jedem Punkt~Sonido en cada punto
Gra, gdy zmieni się wynik na żywo~Plays when a live score changes~Ertönt, wenn sich ein Live-Ergebnis ändert~Suena cuando cambia un resultado en directo
Aplikacja~App~App~Aplicación
Udostępnij~Share~Teilen~Compartir
Wyślij link znajomym~Send the link to friends~Schicke den Link an Freunde~Envía el enlace a tus amigos
Ekran główny~Home screen~Startbildschirm~Pantalla de inicio
Otwieraj jak zwykłą aplikację~Open it like a regular app~Wie eine normale App öffnen~Ábrela como una aplicación normal
Zainstaluj~Install~Installieren~Instalar
Pobierz dane od nowa~Reload all data~Daten neu laden~Volver a cargar los datos
Pomaga, gdy coś się źle wyświetla~Helps when something looks wrong~Hilft, wenn etwas falsch angezeigt wird~Ayuda si algo se ve mal
Pobierz~Reload~Laden~Cargar
Ustawienia domyślne~Default settings~Standardeinstellungen~Ajustes predeterminados
Motyw znów będzie automatyczny~The theme will be automatic again~Das Design ist wieder automatisch~El tema volverá a ser automático
Przywróć~Restore~Zurücksetzen~Restablecer
Język~Language~Sprache~Idioma
Język aplikacji~App language~Sprache der App~Idioma de la aplicación
iPhone: w Safari wybierz Udostępnij, potem „Do ekranu początkowego”. Android: menu przeglądarki, potem „Dodaj do ekranu głównego”.~iPhone: in Safari choose Share, then “Add to Home Screen”. Android: browser menu, then “Add to Home screen”.~iPhone: in Safari „Teilen“ wählen, dann „Zum Home-Bildschirm“. Android: Browsermenü, dann „Zum Startbildschirm hinzufügen“.~iPhone: en Safari elige Compartir y luego «Añadir a pantalla de inicio». Android: menú del navegador y luego «Añadir a pantalla de inicio».`;

/* tekst z ekranu -> tekst w wybranym języku; czego nie ma w słowniku, zostaje po polsku */
const tlum=(()=>{
 const KOLEJNOSC=['pl','en','de','es'],ATR=['aria-label','placeholder','title'],bylo=new WeakMap(),byloA=new WeakMap();
 let L='pl',dokl,wzory,pam;
 function przygotuj(){
  L=jezyk();dokl=new Map();wzory=[];pam=new Map();if(L==='pl')return;
  const i=KOLEJNOSC.indexOf(L);
  /* nazwy krajów zna sama przeglądarka */
  try{
   const a=new Intl.DisplayNames('pl',{type:'region'}),b=new Intl.DisplayNames(L,{type:'region'}),A='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
   for(const x of A)for(const y of A){const n=a.of(x+y);if(n!==x+y&&!dokl.has(n))dokl.set(n,b.of(x+y))}
  }catch(e){}
  SLOWA.split('\n').forEach(w=>{
   const c=w.split('~');if(c.length!==4)return;
   if(!/\{#?\}/.test(c[0])){dokl.set(c[0],c[i]);return}
   wzory.push([new RegExp('^'+c[0].replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{#\}/g,'(\\d+)').replace(/\{\}/g,'(.+?)')+'$'),c[i]]);
  });
 }
 function t(s){
  if(L==='pl'||!/[\p{L}\d]/u.test(s))return s;
  let o=pam.get(s);if(o!==undefined)return o;
  o=dokl.get(s);
  if(o===undefined)for(const [r,w] of wzory){const m=s.match(r);if(m){let i=1;o=w.replace(/\{#?\}/g,()=>t(m[i++]));break}}
  if(o===undefined&&s.includes(', '))o=s.split(', ').map(t).join(', ');
  if(o===undefined)o=L==='en'?s.replace(/^(\d+),(\d\d)$/,'$1.$2'):s;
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
 return {ustaw,t};
})();
