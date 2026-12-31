// Kategorie|Minuten (gemütlich)|Monate (leer = immer)|Aufgabe
const A=`R|20||Tische und Stühle gewischt und desinfiziert
K|60||Geburtstagskarte erstellt
K|55||Bastelideen rausgesucht
K|45||Bastelvorlage erstellt
K|30||Ausmalbilder ausgesucht und kopiert
K|40||Bastelmaterial für die Woche vorbereitet
K|45||Gruppenraum-Deko gestaltet
K|40||Geburtstagskalender und Geschenke vorbereitet
R|30||Bastelschrank sortiert und aufgeräumt
R|30||Spiele auf Vollständigkeit geprüft und sortiert
R|20||Stifte gespitzt und aussortiert
R|20||Scheren, Kleber und Papier aufgefüllt
R|30||Eigentumsfächer gereinigt und neu beschriftet
R|30||Bücher und Leseecke sortiert
R|30||Spielmaterial desinfiziert
R|20||Erste-Hilfe-Material kontrolliert
O|30||Einkaufsliste für Material geschrieben
O|45||Wochenplan für Angebote erstellt
O|60||Monatsplan und Elternaushang erstellt
O|20||Anwesenheits- und Abholliste aktualisiert
O|30||E-Mails und Elternnachrichten beantwortet
O|20||Fotowand und Infowand aktualisiert
O|45||Elternbrief geschrieben
P|45||Beobachtungen dokumentiert
P|40||Portfolios gepflegt
P|30||Fachliteratur gelesen
P|40||Monatsrückblick und Reflexion geschrieben
S|40||Gruppenspiele und Regeln vorbereitet
S|45||Quiz oder Rallye erstellt
S|45||Experiment ausgesucht und vorbereitet
S|40||Koch- oder Backangebot geplant
S|30||Bewegungsangebot geplant
O|60|1,3,5,7,10|Ferienprogramm geplant
S|45|1,2|Faschingsangebote vorbereitet
K|45|2,3,4|Frühlings- und Osterdeko vorbereitet
K|45|4,5|Muttertags- und Vatertagsgeschenk vorbereitet
S|45|5,6,7|Sommerfest und Wasserspiele geplant
O|45|7,8,9|Unterlagen und Listen fürs neue Hortjahr vorbereitet
R|40|8,9|Gruppenraum fürs neue Hortjahr gestaltet
K|45|9,10,11|Herbstdeko und Laternen vorbereitet
K|55|11,12|Weihnachtsgeschenke und Weihnachtsdeko vorbereitet
O|45|11,12|Weihnachtsfeier geplant
K|30|1|Winterdeko für die Fenster gestaltet
S|30|1,2|Winterspiele für drinnen rausgesucht
S|40|2,3|Frühlingsexperiment mit Samen und Pflanzen vorbereitet
O|30|3,4|Material für das Gartenprojekt aufgelistet
S|30|4,5,6|Bewegungsspiele für draußen rausgesucht
K|30|6,7|Sommerliche Bastelvorlagen erstellt
O|30|6,7,8|Ideen für heiße Tage und Sonnenschutz gesammelt
K|40|8,9|Namensschilder für die neuen Hortkinder gestaltet
S|30|9,10|Kennenlernspiele rausgesucht
K|30|10|Kürbisvorlagen und Halloweendeko vorbereitet
S|30|11|Spiele für dunkle Nachmittage rausgesucht
K|45|12|Winterliche Ausmalbilder und Bastelsterne vorbereitet`.split('\n').map(l=>{const[k,m,mo,t]=l.split('|');return{k,m:+m,mo:mo?mo.split(',').map(Number):0,t}});
