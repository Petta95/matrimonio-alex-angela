/* =====================================================================
   CONTENUTI DEL SITO  —  Alex & Angela · 3 luglio 2027
   ---------------------------------------------------------------------
   Questo è l'UNICO file da modificare per cambiare i testi.
   Ogni testo ha 3 lingue: it (italiano), en (inglese), ro (rumeno).
   ===================================================================== */

window.WEDDING = {
  couple: { a: 'Alex', b: 'Angela' },
  // Data/ora della cerimonia (usata per il countdown e il calendario)
  date: '2027-07-03T15:00:00+02:00',

  // ---------------------------------------------------------------
  // LUOGHI  (l'ordine qui è l'ordine delle schede nel sito)
  // ---------------------------------------------------------------
  places: {
    pasticceria: {
      time: '12:00',
      name: { it: 'Pasticceria Reale', en: 'Pasticceria Reale', ro: 'Pasticceria Reale' },
      address: 'Via Abetone 13, 70022 Altamura (BA)',
      maps: 'https://www.google.com/maps/search/?api=1&query=Pasticceria+Reale+Via+Abetone+13+Altamura',
      embed: 'https://maps.google.com/maps?q=Pasticceria%20Reale%2C%20Via%20Abetone%2013%2C%20Altamura&z=16&output=embed',
      text: {
        it: 'Qui ci ritroviamo a mezzogiorno per la tavola bianca: un brindisi tutti insieme prima della cerimonia.',
        en: 'We meet here at noon for the “white table”: a toast all together before the ceremony.',
        ro: 'Aici ne întâlnim la prânz pentru „masa albă”: un toast cu toții înainte de ceremonie.'
      }
    },
    cattedrale: {
      time: '15:00',
      name: { it: 'Cattedrale di Santa Maria Assunta', en: 'Cathedral of Santa Maria Assunta', ro: 'Catedrala Santa Maria Assunta' },
      address: 'Piazza Duomo, 70022 Altamura (BA)',
      maps: 'https://www.google.com/maps/search/?api=1&query=Cattedrale+di+Altamura+Piazza+Duomo',
      embed: 'https://maps.google.com/maps?q=Cattedrale%20di%20Altamura%2C%20Piazza%20Duomo&z=16&output=embed',
      text: {
        it: 'Gioiello romanico voluto da Federico II nel 1232, con il suo rosone e il portale scolpito: il cuore di Altamura.',
        en: 'A Romanesque jewel commissioned by Frederick II in 1232, with its rose window and carved portal: the heart of Altamura.',
        ro: 'O bijuterie romanică ridicată din voința lui Frederic al II-lea în 1232, cu rozeta și portalul sculptat: inima orașului Altamura.'
      }
    },
    masseria: {
      time: '17:30',
      name: { it: 'Masseria I Luoghi di Pitti', en: 'Masseria I Luoghi di Pitti', ro: 'Masseria I Luoghi di Pitti' },
      address: 'SP159, Contrada San Giovanni, 70022 Altamura (BA)',
      maps: 'https://www.google.com/maps/search/?api=1&query=I+Luoghi+di+Pitti+Altamura',
      embed: 'https://maps.google.com/maps?q=I%20Luoghi%20di%20Pitti%2C%20Altamura&z=13&output=embed',
      text: {
        it: 'Masseria fortificata del Cinquecento immersa nel Parco Nazionale dell’Alta Murgia, a pochi minuti dalla città.',
        en: 'A fortified 16th-century farmhouse in the Alta Murgia National Park, just a few minutes from town.',
        ro: 'O fermă fortificată din secolul al XVI-lea, în Parcul Național Alta Murgia, la câteva minute de oraș.'
      }
    }
  },

  // ---------------------------------------------------------------
  // PROGRAMMA DELLA GIORNATA
  // icon: home | rings | bus | glass | moon
  // optional: true -> mostra il badge "facoltativo"
  // ---------------------------------------------------------------
  timeline: [
    {
      id: 'tavola', icon: 'glass', time: '12:00', optional: true, place: 'pasticceria',
      title: { it: 'Tavola bianca', en: 'The "white table"', ro: 'Masa albă' },
      text: {
        it: 'Un brindisi in tarda mattinata alla Pasticceria Reale, per salutarci e… sbirciare la sposa prima del grande momento.',
        en: 'A late-morning toast at Pasticceria Reale, to say hello and sneak a peek at the bride before the big moment.',
        ro: 'Un toast la sfârșitul dimineții, la Pasticceria Reale, ca să ne salutăm și să o zărim pe mireasă înainte de marele moment.'
      }
    },
    {
      id: 'cerimonia', icon: 'rings', time: '15:00', place: 'cattedrale',
      title: { it: 'La cerimonia', en: 'The ceremony', ro: 'Cununia religioasă' },
      text: {
        it: 'Ci diremo “sì” nella Cattedrale di Altamura. Vi chiediamo di arrivare una quindicina di minuti prima.',
        en: 'We will say “I do” in Altamura Cathedral. Please arrive about fifteen minutes early.',
        ro: 'Ne vom spune „da” în Catedrala din Altamura. Vă rugăm să ajungeți cu aproximativ cincisprezece minute mai devreme.'
      }
    },
    {
      id: 'transfer', icon: 'bus', time: '16:30', place: null,
      title: { it: 'Verso la masseria', en: 'Off to the masseria', ro: 'Spre masseria' },
      text: {
        it: 'In auto in autonomia (circa 8 km, 15 minuti, parcheggio in masseria) oppure con il pulmino organizzato dagli sposi, in partenza da Piazza Duomo al termine della cerimonia.',
        en: 'Drive yourselves (about 8 km, 15 minutes, parking at the masseria) or hop on the shuttle bus organised by the couple, leaving from Piazza Duomo right after the ceremony.',
        ro: 'Cu mașina proprie (aproximativ 8 km, 15 minute, parcare la masseria) sau cu microbuzul organizat de miri, cu plecare din Piazza Duomo imediat după ceremonie.'
      }
    },
    {
      id: 'ricevimento', icon: 'glass', time: '17:30', place: 'masseria',
      title: { it: 'Festeggiamo insieme', en: "Let's celebrate", ro: 'Sărbătorim împreună' },
      text: {
        it: 'Aperitivo, cena e festa tra gli ulivi della Murgia, nella masseria cinquecentesca I Luoghi di Pitti.',
        en: 'Aperitivo, dinner and party among the olive trees of the Murgia, at the 16th-century Masseria I Luoghi di Pitti.',
        ro: 'Aperitiv, cină și petrecere printre măslinii din Murgia, la masseria din secolul al XVI-lea I Luoghi di Pitti.'
      }
    },
    {
      id: 'rientro', icon: 'moon', time: '01:00 · 03:00', place: null,
      title: { it: 'Rientro con il pulmino', en: 'Shuttle back to town', ro: 'Întoarcerea cu microbuzul' },
      text: {
        it: 'Gli sposi hanno organizzato un pulmino che dalla masseria vi riporta in Cattedrale, con due partenze: all’1:00 e alle 3:00.',
        en: 'The couple has arranged a shuttle bus from the masseria back to the Cathedral, with two departures: at 1:00 am and 3:00 am.',
        ro: 'Mirii au organizat un microbuz care vă duce înapoi de la masseria la Catedrală, cu două plecări: la ora 1:00 și la ora 3:00.'
      }
    }
  ],

  // ---------------------------------------------------------------
  // DOVE DORMIRE
  // Nessuna struttura specifica: solo consigli su dove e come prenotare.
  // (Se un giorno volete suggerire strutture, aggiungetele qui o dal pannello.)
  // ---------------------------------------------------------------
  hotels: [],
  stayTips: [
    {
      icon: 'pin',
      title: { it: 'Dove', en: 'Where', ro: 'Unde' },
      text: {
        it: 'Vi consigliamo di dormire nel centro storico di Altamura, vicino alla Cattedrale: è lì che parte la cerimonia e che vi riporta il pulmino a fine festa.',
        en: 'We suggest staying in Altamura’s old town, near the Cathedral: that is where the ceremony takes place and where the shuttle brings you back after the party.',
        ro: 'Vă recomandăm să dormiți în centrul istoric din Altamura, aproape de Catedrală: acolo are loc ceremonia și tot acolo vă aduce microbuzul la sfârșitul petrecerii.'
      }
    },
    {
      icon: 'bed',
      title: { it: 'Come', en: 'How', ro: 'Cum' },
      text: {
        it: 'In centro ci sono tanti B&B e case vacanza: li trovate facilmente su Booking o Airbnb. Se arrivate in auto, chiedete se c’è un parcheggio, perché il centro è a traffico limitato.',
        en: 'The old town has plenty of B&Bs and holiday homes, easy to find on Booking or Airbnb. If you come by car, ask about parking, as the centre is a limited-traffic zone.',
        ro: 'În centru există multe pensiuni și case de vacanță, ușor de găsit pe Booking sau Airbnb. Dacă veniți cu mașina, întrebați de parcare, pentru că centrul are trafic restricționat.'
      }
    },
    {
      icon: 'cal',
      title: { it: 'Quando', en: 'When', ro: 'Când' },
      text: {
        it: 'Luglio è alta stagione in Puglia: prenotate con un po’ di anticipo e scegliete una cancellazione gratuita, se possibile.',
        en: 'July is high season in Puglia: book a little in advance and pick free cancellation if you can.',
        ro: 'Iulie este sezon de vârf în Puglia: rezervați din timp și alegeți anularea gratuită, dacă se poate.'
      }
    }
  ],

  // ---------------------------------------------------------------
  // PUGLIA: METE VICINE
  // match: parole che riconoscono la meta anche se aggiunta dal pannello
  // ---------------------------------------------------------------
  trips: [
    {
      id: 't-pulo', img: 'assets/puglia/pulo.jpg', dist: '5 km · 10 min', match: ['pulo'],
      title: { it: 'Pulo di Altamura', en: 'Pulo di Altamura', ro: 'Pulo di Altamura' },
      text: {
        it: 'Un’enorme dolina carsica nel cuore della Murgia, a pochi minuti dalla città: perfetta per una passeggiata al tramonto.',
        en: 'A huge karst sinkhole in the heart of the Murgia, a few minutes from town: perfect for a sunset walk.',
        ro: 'O dolină carstică uriașă în inima Murgiei, la câteva minute de oraș: perfectă pentru o plimbare la apus.'
      }
    },
    {
      id: 't-uomo', img: 'assets/puglia/uomo.jpg', dist: '6 km · 10 min', match: ['uomo', 'lamalunga'],
      title: { it: 'L’uomo di Altamura', en: 'The Altamura Man', ro: 'Omul din Altamura' },
      text: {
        it: 'Nella grotta di Lamalunga riposa da circa 150.000 anni l’uomo preistorico più famoso d’Europa: si scopre al centro visite e al Museo Archeologico.',
        en: 'Europe’s most famous prehistoric man has rested in the Lamalunga cave for about 150,000 years: discover him at the visitor centre and the Archaeological Museum.',
        ro: 'În peștera Lamalunga se odihnește de aproximativ 150.000 de ani cel mai faimos om preistoric al Europei: îl descoperiți la centrul de vizitare și la Muzeul Arheologic.'
      }
    },
    {
      id: 't-matera', img: 'assets/puglia/matera.jpg', dist: '20 km · 25 min', match: ['matera'],
      title: { it: 'Matera', en: 'Matera', ro: 'Matera' },
      text: {
        it: 'I Sassi patrimonio UNESCO: una città scavata nella roccia, magica al tramonto.',
        en: 'The UNESCO-listed Sassi: a city carved into the rock, magical at sunset.',
        ro: 'Sassi, patrimoniu UNESCO: un oraș săpat în stâncă, magic la apus.'
      }
    },
    {
      id: 't-alberobello', img: 'assets/puglia/alberobello.jpg', dist: '70 km · 1 h', match: ['alberobello'],
      title: { it: 'Alberobello', en: 'Alberobello', ro: 'Alberobello' },
      text: {
        it: 'Il paese dei trulli, da vivere la mattina presto prima della folla.',
        en: 'The town of trulli — go early in the morning before the crowds.',
        ro: 'Orașul trulli-lor — mergeți dimineața devreme, înainte de aglomerație.'
      }
    },
    {
      id: 't-polignano', img: 'assets/puglia/polignano.jpg', dist: '75 km · 1 h', match: ['polignano'],
      title: { it: 'Polignano a Mare', en: 'Polignano a Mare', ro: 'Polignano a Mare' },
      text: {
        it: 'Il mare più fotografato di Puglia: Lama Monachile e le scogliere.',
        en: 'Puglia’s most photographed sea: Lama Monachile and the cliffs.',
        ro: 'Cea mai fotografiată mare din Puglia: Lama Monachile și falezele.'
      }
    },
    {
      id: 't-monopoli', img: 'assets/puglia/monopoli.jpg', dist: '80 km · 1 h', match: ['monopoli'],
      title: { it: 'Monopoli', en: 'Monopoli', ro: 'Monopoli' },
      text: {
        it: 'Il porticciolo con le barche blu, il centro storico bianco e calette per un tuffo.',
        en: 'The little harbour with its blue boats, the white old town and coves for a swim.',
        ro: 'Portul mic cu bărci albastre, centrul istoric alb și golfulețe pentru o baie.'
      }
    }
  ],

  // ---------------------------------------------------------------
  // CHICCHE DI ALTAMURA
  // cat: food | drink | see
  // ---------------------------------------------------------------
  tips: [
    {
      id: 'k-reale', cat: 'food', name: 'Pasticceria Reale', match: ['reale'],
      text: {
        it: 'In Via Abetone, dove ci ritroviamo per la tavola bianca: assaggiate i dolci della tradizione.',
        en: 'On Via Abetone, where we meet for the “white table”: taste the traditional pastries.',
        ro: 'Pe Via Abetone, unde ne întâlnim pentru „masa albă”: gustați dulciurile tradiționale.'
      },
      url: 'https://www.google.com/maps/search/?api=1&query=Pasticceria+Reale+Via+Abetone+13+Altamura'
    },
    {
      id: 'k-lauriero', cat: 'food', name: 'Pasticceria Marco Lauriero', match: ['lauriero'],
      text: {
        it: 'Pasticceria artigianale in Via Bari, amatissima per i suoi dolci.',
        en: 'An artisan pastry shop on Via Bari, much loved for its desserts.',
        ro: 'Cofetărie artizanală pe Via Bari, foarte iubită pentru dulciurile sale.'
      },
      url: 'https://www.google.com/maps/search/?api=1&query=Pasticceria+Marco+Lauriero+Altamura'
    },
    {
      id: 'k-noviello', cat: 'food', name: 'Pasticceria Noviello', match: ['noviello'],
      text: {
        it: 'Bar-pasticceria storico in Via La Carrera: provate il cornetto crema e amarena.',
        en: 'A historic café and pastry shop on Via La Carrera: try the cream and sour-cherry croissant.',
        ro: 'Cafenea-cofetărie istorică pe Via La Carrera: încercați cornul cu cremă și vișine.'
      },
      url: 'https://www.google.com/maps/search/?api=1&query=Pasticceria+Noviello+Via+La+Carrera+Altamura'
    },
    {
      id: 'k-pianob', cat: 'drink', name: 'Piano B', match: ['piano b'],
      text: {
        it: 'Caffè in Piazza Duomo, proprio davanti alla Cattedrale.',
        en: 'A café on Piazza Duomo, right in front of the Cathedral.',
        ro: 'Cafenea în Piazza Duomo, chiar în fața Catedralei.'
      },
      url: 'https://www.google.com/maps/search/?api=1&query=Piano+B+Piazza+Duomo+Altamura'
    },
    {
      id: 'k-tanamatta', cat: 'drink', name: 'TanaMatta', match: ['tanamatta', 'tana matta'],
      text: {
        it: 'Il posto perfetto per tirare tardi con un buon drink, chiacchiere leggere e l’atmosfera giusta nel cuore di Altamura.',
        en: 'The perfect place to stay out late with a good drink, easy conversation and just the right atmosphere in the heart of Altamura.',
        ro: 'Locul perfect pentru a sta până târziu cu o băutură bună, discuții relaxate și atmosfera potrivită, în inima orașului Altamura.'
      },
      url: 'https://www.google.com/maps/place/TanaMatta/@40.8274855,16.5514434,17z/data=!3m1!4b1!4m6!3m5!1s0x1347874c8fe6cb5d:0xd639c22d75ba854c!8m2!3d40.8274855!4d16.5514434!16s%2Fg%2F11g0mfml8r'
    },
    {
      id: 'k-tomodivino', cat: 'drink', name: 'Tomodivino', match: ['tomodivino'],
      text: {
        it: 'Dove fare un brindisi raccolto, tra calici, drink e il fascino quieto di un claustro.',
        en: 'For an intimate toast, among wine glasses, drinks and the quiet charm of a claustro courtyard.',
        ro: 'Pentru un toast liniștit, printre pahare de vin, cocktailuri și farmecul discret al unui claustro.'
      },
      url: 'https://www.google.com/maps/place/TOMODIVINO/@40.8280288,16.5498498,17z/data=!3m1!4b1!4m6!3m5!1s0x134787720274073b:0x67676b87148abefd!8m2!3d40.8280288!4d16.5524247!16s%2Fg%2F11ddx3w6jw'
    },
    {
      id: 'k-bebop', cat: 'food', name: 'Bebop', match: ['bebop'],
      text: {
        it: 'Un’osteria contemporanea con focus su vini naturali ad Altamura, ideale se cerchi una proposta più attuale e informale rispetto alla classica trattoria.',
        en: 'A contemporary osteria focused on natural wines, ideal if you want something more modern and informal than the classic trattoria.',
        ro: 'O osterie contemporană axată pe vinuri naturale, ideală dacă vreți ceva mai modern și mai informal decât trattoria clasică.'
      },
      url: 'https://www.google.com/maps?ftid=0x134787900251a55b:0x8cc8c03dd004c9c1'
    },
    {
      id: 'k-postaccio', cat: 'food', name: 'Il Postaccio', match: ['postaccio'],
      text: {
        it: 'Piatti genuini e tradizionali e quell’atmosfera rilassata che ti fa venire voglia di restare a tavola tutta la sera.',
        en: 'Honest, traditional dishes and that relaxed atmosphere that makes you want to stay at the table all evening.',
        ro: 'Preparate autentice și tradiționale și acea atmosferă relaxată care te face să rămâi la masă toată seara.'
      },
      url: 'https://www.google.com/maps/place/Il+Postaccio/@40.8339567,16.5650684,17z/data=!3m1!4b1!4m6!3m5!1s0x13478709e9bf611b:0x71a32d4c386e6b5c!8m2!3d40.8339567!4d16.5650684!16s%2Fg%2F1w0zq6_k'
    },
    {
      id: 'k-otto', cat: 'food', name: 'Otto', match: ['otto'],
      text: {
        it: 'Griglia protagonista, atmosfera curata e voglia di brindare: l’indirizzo giusto ad Altamura per chi ama la carne fatta bene.',
        en: 'The grill takes centre stage, with a stylish atmosphere and a festive mood: the place in Altamura for anyone who loves meat done right.',
        ro: 'Grătarul e vedeta, atmosfera e îngrijită și ai chef de toasturi: adresa potrivită din Altamura pentru cei care iubesc carnea bine făcută.'
      },
      url: 'https://www.google.com/maps/place/Otto+%7C+Ristorante+di+Carne/@40.8191008,16.5597382,17z/data=!3m1!4b1!4m6!3m5!1s0x134787f31a260ea5:0xc66e5c64fb76e79d!8m2!3d40.8191008!4d16.5597382!16s%2Fg%2F11tg6cvp6c'
    },
    {
      id: 'k-stilelibero', cat: 'food', name: 'Stile Libero', match: ['stile libero'],
      text: {
        it: 'Semplicemente la pizza più buona di Altamura: impossibile venire in città e non provarla.',
        en: 'Simply the best pizza in Altamura: you can’t come to town and not try it.',
        ro: 'Pur și simplu cea mai bună pizza din Altamura: nu poți veni în oraș fără să o încerci.'
      },
      url: 'https://www.google.com/maps/place/Stile+Libero/@40.833755,16.5542799,17z/data=!3m1!4b1!4m6!3m5!1s0x1347876e80f7a7fb:0xbab28c0f6d3fa0d!8m2!3d40.833755!4d16.5542799!16s%2Fg%2F11b6qds7tc'
    },
    {
      id: 'k-degu', cat: 'food', name: 'Degù XXL', match: ['degu'],
      text: {
        it: 'Una buona birra, un ottimo panino e la serata giusta in compagnia.',
        en: 'A good beer, a great sandwich and the perfect evening with friends.',
        ro: 'O bere bună, un sandviș excelent și seara potrivită în companie.'
      },
      url: 'https://www.google.com/maps/place/Deg%C3%B9+XXL/@40.8370208,16.5541076,17z/data=!3m1!4b1!4m6!3m5!1s0x1347879e6a0564a5:0xeb56f65de72d2d77!8m2!3d40.8370208!4d16.5541076!16s%2Fg%2F11c718crm5'
    },
    {
      id: 'k-muhbar', cat: 'drink', name: 'MuhBar', match: ['muhbar', 'muh bar'],
      text: {
        it: 'Vini artigianali e formaggi d’autore per una sosta elegante e saporita.',
        en: 'Craft wines and fine cheeses for an elegant and tasty stop.',
        ro: 'Vinuri artizanale și brânzeturi alese, pentru o oprire elegantă și gustoasă.'
      },
      url: 'https://www.google.com/maps/place/MuhBar+-+formaggi+%26+vini+artigianali/@40.8286728,16.5517463,17z/data=!3m1!4b1!4m6!3m5!1s0x134787a315287e51:0x7326abbafc2fcd51!8m2!3d40.8286728!4d16.5517463!16s%2Fg%2F11js7bt0bv'
    }
  ],

  // ---------------------------------------------------------------
  // UN PENSIERO PER NOI (IBAN)
  // ---------------------------------------------------------------
  gift: {
    holder: 'Alexei Mardari e Angela Baldassarra',
    iban: 'IT02P0306912916100000004956',
    bank: 'Intesa Sanpaolo',
    reason: 'Matrimonio Alex e Angela'
  },

  // ---------------------------------------------------------------
  // CONFERMA PARTECIPAZIONE
  // Le risposte arrivano per email a questo indirizzo (servizio FormSubmit).
  // ---------------------------------------------------------------
  rsvp: {
    deadline: { it: '1 maggio 2027', en: '1 May 2027', ro: '1 mai 2027' },
    email: 'alex@mardari.it'
  }
};

/* =====================================================================
   TESTI FISSI DELL'INTERFACCIA
   ===================================================================== */
window.I18N = {
  it: {
    'nav.program': 'Programma', 'nav.places': 'Luoghi', 'nav.rsvp': 'Conferma', 'nav.gift': 'IBAN', 'nav.stay': 'Dormire', 'nav.puglia': 'Puglia', 'nav.info': 'Info',
    'hero.eyebrow': 'Ci sposiamo',
    'hero.date': 'Sabato 3 luglio 2027',
    'hero.where': 'Altamura · Puglia',
    'hero.cta': 'Scopri il programma',
    'count.days': 'giorni', 'count.hours': 'ore', 'count.min': 'minuti', 'count.sec': 'secondi',
    'count.done': 'Oggi è il grande giorno!',
    'intro.title': 'Benvenuti',
    'intro.text': 'Abbiamo scelto di dirci “sì” nella nostra Puglia, tra la pietra della Cattedrale e il grano della Murgia. Qui trovate tutto quello che serve per vivere con noi questa giornata. Non vediamo l’ora di festeggiare insieme a voi!',
    'intro.sign': 'Alex & Angela',
    'video.eyebrow': 'Save the date', 'video.title': 'Segnatevi la data',
    'program.eyebrow': '3 luglio 2027', 'program.title': 'Il grande giorno',
    'program.optional': 'facoltativo',
    'program.calendar': 'Aggiungi al calendario',
    'places.eyebrow': 'Dove', 'places.title': 'I luoghi',
    'places.directions': 'Apri in Maps',
    'places.showmap': 'Mostra sulla mappa',
    'bus.title': 'Il pulmino degli sposi',
    'bus.go.title': 'Andata', 'bus.go.text': 'Dalla Cattedrale (Piazza Duomo) alla masseria, al termine della cerimonia. Tragitto di circa 15 minuti.',
    'bus.back.title': 'Ritorno', 'bus.back.text': 'Dalla masseria alla Cattedrale, con due partenze:',
    'bus.note': 'Brindate tranquilli: il pulmino vi riporta in centro.',
    'gallery.eyebrow': 'Noi', 'gallery.title': 'Alex & Angela',
    'stay.eyebrow': 'Dove dormire', 'stay.title': 'Consigli per l’alloggio',
    'stay.text': 'Non vi vogliamo vincolare a nessuna struttura: ecco solo qualche consiglio per scegliere con comodità.',
    'stay.open': 'Vedi',
    'puglia.eyebrow': 'Restate qualche giorno?', 'puglia.title': 'La magnifica Puglia',
    'puglia.text': 'Se ne approfittate per una piccola vacanza, ecco le mete più belle e comode da raggiungere partendo da Altamura.',
    'tips.title': 'Le chicche di Altamura',
    'tips.text': 'I posti del cuore degli sposi.',
    'tips.cat.food': 'Mangiare', 'tips.cat.drink': 'Bere', 'tips.cat.see': 'Vedere',
    'info.eyebrow': 'Buono a sapersi', 'info.title': 'Qualche consiglio',
    'info.1.t': 'Fa caldo!', 'info.1.d': 'A inizio luglio in Puglia si superano spesso i 30°C: abiti leggeri, un ventaglio e occhiali da sole.',
    'info.2.t': 'Scarpe', 'info.2.d': 'In masseria si cammina su pietra e prato: tacchi larghi o un cambio di scarpe comode sono una buona idea.',
    'info.3.t': 'Parcheggio', 'info.3.d': 'La masseria ha un ampio parcheggio. In centro ad Altamura vi consigliamo di parcheggiare fuori dalla zona a traffico limitato.',

    'rsvp.eyebrow': 'Ci sarete?',
    'rsvp.title': 'Festeggiate con noi?',
    'rsvp.text': 'Sapere chi ci sarà ci aiuta a preparare tutto al meglio. Fateci sapere entro il',
    'rsvp.open': 'Conferma la partecipazione',
    'rsvp.close': 'Chiudi',
    'rsvp.name': 'Nome e cognome',
    'rsvp.q.attend': 'Ci sarai?',
    'rsvp.attend.yes': 'Sì, con gioia',
    'rsvp.attend.no': 'Purtroppo no',
    'rsvp.q.people': 'In quanti sarete in tutto?',
    'rsvp.q.bus': 'Ti serve il pulmino per il rientro?',
    'rsvp.bus.yes': 'Sì, grazie',
    'rsvp.bus.no': 'No, grazie',
    'rsvp.q.time': 'A che ora preferisci rientrare?',
    'rsvp.bus.hint': 'Dalla masseria alla Cattedrale.',
    'rsvp.notes': 'Allergie, intolleranze o un messaggio per noi (facoltativo)',
    'rsvp.send': 'Invia la risposta',
    'rsvp.sending': 'Invio in corso…',
    'rsvp.yes.title': 'Che gioia!',
    'rsvp.yes.text': 'Siamo felicissimi che sarai con noi. Non vediamo l’ora di abbracciarti e di festeggiare insieme il 3 luglio: ti aspettiamo!',
    'rsvp.no.title': 'Ci mancherai',
    'rsvp.no.text': 'Grazie di avercelo fatto sapere. Ci dispiace non averti accanto, ma sappiamo che ci sarai con il cuore. Un abbraccio forte!',
    'rsvp.done': 'Chiudi',
    'rsvp.error': 'Ops, l’invio non è riuscito. Controlla la connessione e riprova, oppure scrivici direttamente:',
    'rsvp.preview': 'Anteprima: le risposte partono solo dal sito online.',
    'rsvp.m.yes': 'SÌ', 'rsvp.m.no': 'NO',

    'gift.eyebrow': 'Con il cuore',
    'gift.title': 'Un pensiero per noi',
    'gift.text': 'Avervi accanto è il dono più bello che possiamo ricevere. Se desiderate accompagnarci anche con un pensiero, ci aiuterete a muovere i primi passi della nostra vita insieme.',
    'gift.open': 'Le nostre coordinate',
    'gift.holder': 'Intestatario', 'gift.iban': 'IBAN', 'gift.bank': 'Banca', 'gift.reason': 'Causale',
    'gift.copy': 'Copia IBAN', 'gift.copied': 'Copiato!',
    'footer.love': 'Con amore,',
    'cal.title': 'Matrimonio Alex & Angela'
  },

  en: {
    'nav.program': 'Schedule', 'nav.places': 'Venues', 'nav.rsvp': 'RSVP', 'nav.gift': 'Gift', 'nav.stay': 'Stay', 'nav.puglia': 'Puglia', 'nav.info': 'Info',
    'hero.eyebrow': "We're getting married",
    'hero.date': 'Saturday, 3 July 2027',
    'hero.where': 'Altamura · Puglia, Italy',
    'hero.cta': 'See the schedule',
    'count.days': 'days', 'count.hours': 'hours', 'count.min': 'minutes', 'count.sec': 'seconds',
    'count.done': 'Today is the big day!',
    'intro.title': 'Welcome',
    'intro.text': 'We chose to say “I do” in our beloved Puglia, between the stone of the Cathedral and the wheat fields of the Murgia. Here you will find everything you need to share this day with us. We can’t wait to celebrate with you!',
    'intro.sign': 'Alex & Angela',
    'video.eyebrow': 'Save the date', 'video.title': 'Mark your calendar',
    'program.eyebrow': '3 July 2027', 'program.title': 'The big day',
    'program.optional': 'optional',
    'program.calendar': 'Add to calendar',
    'places.eyebrow': 'Where', 'places.title': 'The venues',
    'places.directions': 'Open in Maps',
    'places.showmap': 'Show on map',
    'bus.title': 'The wedding shuttle',
    'bus.go.title': 'Outbound', 'bus.go.text': 'From the Cathedral (Piazza Duomo) to the masseria, right after the ceremony. About a 15-minute ride.',
    'bus.back.title': 'Return', 'bus.back.text': 'From the masseria back to the Cathedral, with two departures:',
    'bus.note': 'Toast freely: the shuttle will bring you back to town.',
    'gallery.eyebrow': 'Us', 'gallery.title': 'Alex & Angela',
    'stay.eyebrow': 'Where to stay', 'stay.title': 'Tips for your stay',
    'stay.text': 'We don’t want to tie you to any particular place: here are just a few tips to choose comfortably.',
    'stay.open': 'View',
    'puglia.eyebrow': 'Staying a few days?', 'puglia.title': 'Beautiful Puglia',
    'puglia.text': 'If you fancy a short holiday, here are the most beautiful places within easy reach of Altamura.',
    'tips.title': 'Altamura hidden gems',
    'tips.text': 'The couple’s favourite spots.',
    'tips.cat.food': 'Eat', 'tips.cat.drink': 'Drink', 'tips.cat.see': 'See',
    'info.eyebrow': 'Good to know', 'info.title': 'A few tips',
    'info.1.t': "It's hot!", 'info.1.d': 'In early July Puglia often goes above 30°C: light clothes, a fan and sunglasses.',
    'info.2.t': 'Shoes', 'info.2.d': 'At the masseria you will walk on stone and grass: block heels or a spare pair of comfy shoes are a good idea.',
    'info.3.t': 'Parking', 'info.3.d': 'The masseria has a large car park. In Altamura we suggest parking outside the limited-traffic zone.',

    'rsvp.eyebrow': 'Will you be there?',
    'rsvp.title': 'Will you celebrate with us?',
    'rsvp.text': 'Knowing who is coming helps us prepare everything with care. Please let us know by',
    'rsvp.open': 'Confirm your attendance',
    'rsvp.close': 'Close',
    'rsvp.name': 'Full name',
    'rsvp.q.attend': 'Will you be there?',
    'rsvp.attend.yes': 'Yes, with joy',
    'rsvp.attend.no': 'Sadly, no',
    'rsvp.q.people': 'How many of you in total?',
    'rsvp.q.bus': 'Do you need the return shuttle?',
    'rsvp.bus.yes': 'Yes, please',
    'rsvp.bus.no': 'No, thank you',
    'rsvp.q.time': 'What time would you like to head back?',
    'rsvp.bus.hint': 'From the masseria to the Cathedral.',
    'rsvp.notes': 'Allergies, intolerances or a message for us (optional)',
    'rsvp.send': 'Send your reply',
    'rsvp.sending': 'Sending…',
    'rsvp.yes.title': 'What joy!',
    'rsvp.yes.text': 'We are so happy you will be with us. We can’t wait to hug you and celebrate together on 3 July: see you there!',
    'rsvp.no.title': 'We will miss you',
    'rsvp.no.text': 'Thank you for letting us know. We are sorry not to have you with us, but we know you will be there in spirit. A big hug!',
    'rsvp.done': 'Close',
    'rsvp.error': 'Oops, your reply could not be sent. Check your connection and try again, or write to us directly:',
    'rsvp.preview': 'Preview: replies are only sent from the live website.',
    'rsvp.m.yes': 'YES', 'rsvp.m.no': 'NO',

    'gift.eyebrow': 'From the heart',
    'gift.title': 'A thought for us',
    'gift.text': 'Having you by our side is the loveliest gift we could receive. If you would also like to give us a little something, you will be helping us take the first steps of our life together.',
    'gift.open': 'Our bank details',
    'gift.holder': 'Account holder', 'gift.iban': 'IBAN', 'gift.bank': 'Bank', 'gift.reason': 'Reference',
    'gift.copy': 'Copy IBAN', 'gift.copied': 'Copied!',
    'footer.love': 'With love,',
    'cal.title': 'Alex & Angela’s Wedding'
  },

  ro: {
    'nav.program': 'Program', 'nav.places': 'Locații', 'nav.rsvp': 'Confirmare', 'nav.gift': 'Dar', 'nav.stay': 'Cazare', 'nav.puglia': 'Puglia', 'nav.info': 'Info',
    'hero.eyebrow': 'Ne căsătorim',
    'hero.date': 'Sâmbătă, 3 iulie 2027',
    'hero.where': 'Altamura · Puglia, Italia',
    'hero.cta': 'Vezi programul',
    'count.days': 'zile', 'count.hours': 'ore', 'count.min': 'minute', 'count.sec': 'secunde',
    'count.done': 'Astăzi este ziua cea mare!',
    'intro.title': 'Bine ați venit',
    'intro.text': 'Am ales să ne spunem „da” în iubita noastră Puglia, între piatra Catedralei și lanurile de grâu din Murgia. Aici găsiți tot ce vă trebuie pentru a trăi alături de noi această zi. Abia așteptăm să sărbătorim împreună cu voi!',
    'intro.sign': 'Alex & Angela',
    'video.eyebrow': 'Save the date', 'video.title': 'Notați-vă data',
    'program.eyebrow': '3 iulie 2027', 'program.title': 'Ziua cea mare',
    'program.optional': 'opțional',
    'program.calendar': 'Adaugă în calendar',
    'places.eyebrow': 'Unde', 'places.title': 'Locațiile',
    'places.directions': 'Deschide în Maps',
    'places.showmap': 'Arată pe hartă',
    'bus.title': 'Microbuzul mirilor',
    'bus.go.title': 'Dus', 'bus.go.text': 'De la Catedrală (Piazza Duomo) la masseria, imediat după ceremonie. Drumul durează aproximativ 15 minute.',
    'bus.back.title': 'Întors', 'bus.back.text': 'De la masseria înapoi la Catedrală, cu două plecări:',
    'bus.note': 'Ciocniți fără grijă: microbuzul vă aduce înapoi în centru.',
    'gallery.eyebrow': 'Noi', 'gallery.title': 'Alex & Angela',
    'stay.eyebrow': 'Unde să dormiți', 'stay.title': 'Sfaturi pentru cazare',
    'stay.text': 'Nu vrem să vă legăm de nicio cazare anume: iată doar câteva sfaturi ca să alegeți comod.',
    'stay.open': 'Vezi',
    'puglia.eyebrow': 'Rămâneți câteva zile?', 'puglia.title': 'Minunata Puglia',
    'puglia.text': 'Dacă profitați pentru o mică vacanță, iată cele mai frumoase locuri, ușor de atins pornind din Altamura.',
    'tips.title': 'Comorile din Altamura',
    'tips.text': 'Locurile preferate ale mirilor.',
    'tips.cat.food': 'Mâncare', 'tips.cat.drink': 'Băutură', 'tips.cat.see': 'De văzut',
    'info.eyebrow': 'Bine de știut', 'info.title': 'Câteva sfaturi',
    'info.1.t': 'E cald!', 'info.1.d': 'La începutul lui iulie, în Puglia temperaturile depășesc adesea 30°C: haine lejere, un evantai și ochelari de soare.',
    'info.2.t': 'Încălțăminte', 'info.2.d': 'La masseria se merge pe piatră și iarbă: tocuri groase sau o pereche de pantofi comozi de schimb sunt o idee bună.',
    'info.3.t': 'Parcare', 'info.3.d': 'Masseria are o parcare mare. În Altamura vă recomandăm să parcați în afara zonei cu trafic limitat.',

    'rsvp.eyebrow': 'Veniți?',
    'rsvp.title': 'Sărbătoriți cu noi?',
    'rsvp.text': 'Ne ajută să știm cine vine, ca să pregătim totul cu grijă. Anunțați-ne până la',
    'rsvp.open': 'Confirmă participarea',
    'rsvp.close': 'Închide',
    'rsvp.name': 'Nume și prenume',
    'rsvp.q.attend': 'Vei fi alături de noi?',
    'rsvp.attend.yes': 'Da, cu bucurie',
    'rsvp.attend.no': 'Din păcate, nu',
    'rsvp.q.people': 'Câte persoane veți fi în total?',
    'rsvp.q.bus': 'Ai nevoie de microbuz la întoarcere?',
    'rsvp.bus.yes': 'Da, mulțumesc',
    'rsvp.bus.no': 'Nu, mulțumesc',
    'rsvp.q.time': 'La ce oră preferi să te întorci?',
    'rsvp.bus.hint': 'De la masseria la Catedrală.',
    'rsvp.notes': 'Alergii, intoleranțe sau un mesaj pentru noi (opțional)',
    'rsvp.send': 'Trimite răspunsul',
    'rsvp.sending': 'Se trimite…',
    'rsvp.yes.title': 'Ce bucurie!',
    'rsvp.yes.text': 'Ne bucurăm din suflet că vei fi alături de noi. Abia așteptăm să te îmbrățișăm și să sărbătorim împreună pe 3 iulie: te așteptăm!',
    'rsvp.no.title': 'Ne vei lipsi',
    'rsvp.no.text': 'Îți mulțumim că ne-ai anunțat. Ne pare rău că nu vei fi alături de noi, dar știm că vei fi cu inima. Te îmbrățișăm cu drag!',
    'rsvp.done': 'Închide',
    'rsvp.error': 'Ups, răspunsul nu a putut fi trimis. Verifică conexiunea și încearcă din nou, sau scrie-ne direct:',
    'rsvp.preview': 'Previzualizare: răspunsurile se trimit doar de pe site-ul online.',
    'rsvp.m.yes': 'DA', 'rsvp.m.no': 'NU',

    'gift.eyebrow': 'Din inimă',
    'gift.title': 'Un gând pentru noi',
    'gift.text': 'Prezența voastră este cel mai frumos dar pe care îl putem primi. Dacă doriți să ne fiți alături și cu un mic dar, ne veți ajuta să facem primii pași din viața noastră împreună.',
    'gift.open': 'Datele noastre bancare',
    'gift.holder': 'Titular', 'gift.iban': 'IBAN', 'gift.bank': 'Banca', 'gift.reason': 'Descriere plată',
    'gift.copy': 'Copiază IBAN', 'gift.copied': 'Copiat!',
    'footer.love': 'Cu drag,',
    'cal.title': 'Nunta lui Alex & Angela'
  }
};
