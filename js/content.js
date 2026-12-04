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
  // LUOGHI
  // ---------------------------------------------------------------
  places: {
    casa: {
      name: { it: 'Casa della sposa', en: "The bride's home", ro: 'Casa miresei' },
      address: 'Via Abetone 13, 70022 Altamura (BA)',
      maps: 'https://www.google.com/maps/search/?api=1&query=Via+Abetone+13+70022+Altamura+BA'
    },
    cattedrale: {
      name: { it: 'Cattedrale di Santa Maria Assunta', en: 'Cathedral of Santa Maria Assunta', ro: 'Catedrala Santa Maria Assunta' },
      address: 'Piazza Duomo, 70022 Altamura (BA)',
      maps: 'https://www.google.com/maps/search/?api=1&query=Cattedrale+di+Altamura+Piazza+Duomo',
      embed: 'https://maps.google.com/maps?q=Cattedrale%20di%20Altamura%2C%20Piazza%20Duomo&z=16&output=embed'
    },
    masseria: {
      name: { it: 'Masseria I Luoghi di Pitti', en: 'Masseria I Luoghi di Pitti', ro: 'Masseria I Luoghi di Pitti' },
      address: 'SP159, Contrada San Giovanni, 70022 Altamura (BA)',
      maps: 'https://www.google.com/maps/search/?api=1&query=I+Luoghi+di+Pitti+Altamura',
      embed: 'https://maps.google.com/maps?q=I%20Luoghi%20di%20Pitti%2C%20Altamura&z=13&output=embed'
    }
  },

  // ---------------------------------------------------------------
  // PROGRAMMA DELLA GIORNATA
  // icon: home | rings | bus | glass | moon
  // optional: true -> mostra il badge "facoltativo"
  // ---------------------------------------------------------------
  timeline: [
    {
      id: 'tavola', icon: 'glass', time: '12:00', optional: true, place: 'casa',
      title: { it: 'Tavola bianca', en: 'The "white table"', ro: 'Masa albă' },
      text: {
        it: 'Un brindisi in tarda mattinata a casa della sposa, per salutarci e… sbirciare la sposa prima del grande momento.',
        en: "A late-morning toast at the bride's home, to say hello and sneak a peek at the bride before the big moment.",
        ro: 'Un toast la sfârșitul dimineții, la casa miresei, ca să ne salutăm și să o zărim pe mireasă înainte de marele moment.'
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
  // DOVE DORMIRE  (suggerimenti, non vincolanti)
  // ---------------------------------------------------------------
  hotels: [
    {
      id: 'h-pitti', name: 'I Luoghi di Pitti — Relais',
      tag: { it: 'In masseria', en: 'At the venue', ro: 'La locație' },
      text: {
        it: 'Le camere della masseria stessa: zero spostamenti dopo la festa.',
        en: 'Rooms at the venue itself: no travelling after the party.',
        ro: 'Camerele chiar din masseria: fără drumuri după petrecere.'
      },
      url: 'https://www.iluoghidipitti.com/relais/'
    },
    {
      id: 'h-duomo', name: 'B&B del Duomo',
      tag: { it: 'Centro storico', en: 'Old town', ro: 'Centrul istoric' },
      text: {
        it: 'A due passi dalla Cattedrale, comodissimo per pulmino e cerimonia.',
        en: 'A stone’s throw from the Cathedral, perfect for the shuttle and the ceremony.',
        ro: 'La doi pași de Catedrală, foarte comod pentru microbuz și ceremonie.'
      },
      url: 'https://www.google.com/maps/search/?api=1&query=B%26B+del+Duomo+Altamura'
    },
    {
      id: 'h-sanfrancesco', name: 'San Francesco B&B',
      tag: { it: 'Centro storico', en: 'Old town', ro: 'Centrul istoric' },
      text: {
        it: 'Struttura curata con terrazza, a pochi passi dalla Cattedrale.',
        en: 'A lovely place with a terrace, a few steps from the Cathedral.',
        ro: 'Un loc îngrijit, cu terasă, la câțiva pași de Catedrală.'
      },
      url: 'https://www.google.com/maps/search/?api=1&query=San+Francesco+B%26B+Altamura'
    },
    {
      id: 'h-malandri', name: 'Malandrì B&B',
      tag: { it: 'Centro storico', en: 'Old town', ro: 'Centrul istoric' },
      text: {
        it: 'Circa 3 minuti a piedi dalla Cattedrale, con ristorante interno.',
        en: 'About a 3-minute walk from the Cathedral, with its own restaurant.',
        ro: 'La circa 3 minute de mers pe jos de Catedrală, cu restaurant propriu.'
      },
      url: 'https://www.google.com/maps/search/?api=1&query=Malandr%C3%AC+B%26B+Altamura'
    },
    {
      id: 'h-claustro', name: 'Il Paradiso a Claustro Inferno',
      tag: { it: 'Centro storico', en: 'Old town', ro: 'Centrul istoric' },
      text: {
        it: 'Nel cuore dei “claustri” di Altamura, con piccola area benessere.',
        en: 'In the heart of Altamura’s “claustri” courtyards, with a small spa.',
        ro: 'În inima „claustri”-lor din Altamura, cu o mică zonă de wellness.'
      },
      url: 'https://www.google.com/maps/search/?api=1&query=Il+Paradiso+a+Claustro+Inferno+Altamura'
    }
  ],

  // ---------------------------------------------------------------
  // PUGLIA: METE VICINE
  // ---------------------------------------------------------------
  trips: [
    {
      id: 't-matera', img: 'assets/puglia/matera.jpg', dist: '20 km · 25 min',
      title: { it: 'Matera', en: 'Matera', ro: 'Matera' },
      text: {
        it: 'I Sassi patrimonio UNESCO: una città scavata nella roccia, magica al tramonto.',
        en: 'The UNESCO-listed Sassi: a city carved into the rock, magical at sunset.',
        ro: 'Sassi, patrimoniu UNESCO: un oraș săpat în stâncă, magic la apus.'
      }
    },
    {
      id: 't-gravina', img: 'assets/puglia/gravina.jpg', dist: '12 km · 15 min',
      title: { it: 'Gravina in Puglia', en: 'Gravina in Puglia', ro: 'Gravina in Puglia' },
      text: {
        it: 'Il ponte-acquedotto sul canyon e la città sotterranea.',
        en: 'The aqueduct bridge over the canyon and the underground city.',
        ro: 'Podul-apeduct peste canion și orașul subteran.'
      }
    },
    {
      id: 't-pulo', img: 'assets/puglia/pulo.jpg', dist: '5 km · 10 min',
      title: { it: 'Pulo di Altamura & Uomo di Altamura', en: 'Pulo di Altamura & the Altamura Man', ro: 'Pulo di Altamura & Omul din Altamura' },
      text: {
        it: 'Una enorme dolina carsica nella Murgia e il centro visite di Lamalunga, dove riposa l’uomo preistorico più famoso d’Europa.',
        en: 'A huge karst sinkhole in the Murgia, and the Lamalunga visitor centre, home of Europe’s most famous prehistoric man.',
        ro: 'O dolină carstică uriașă în Murgia și centrul de vizitare Lamalunga, unde se află cel mai faimos om preistoric al Europei.'
      }
    },
    {
      id: 't-castel', img: 'assets/puglia/casteldelmonte.jpg', dist: '40 km · 40 min',
      title: { it: 'Castel del Monte', en: 'Castel del Monte', ro: 'Castel del Monte' },
      text: {
        it: 'L’enigmatico castello ottagonale di Federico II, patrimonio UNESCO.',
        en: 'Frederick II’s enigmatic octagonal castle, a UNESCO site.',
        ro: 'Enigmaticul castel octogonal al lui Frederic al II-lea, patrimoniu UNESCO.'
      }
    },
    {
      id: 't-alberobello', img: 'assets/puglia/alberobello.jpg', dist: '70 km · 1 h',
      title: { it: 'Alberobello', en: 'Alberobello', ro: 'Alberobello' },
      text: {
        it: 'Il paese dei trulli, da vivere la mattina presto prima della folla.',
        en: 'The town of trulli — go early in the morning before the crowds.',
        ro: 'Orașul trulli-lor — mergeți dimineața devreme, înainte de aglomerație.'
      }
    },
    {
      id: 't-polignano', img: 'assets/puglia/polignano.jpg', dist: '75 km · 1 h',
      title: { it: 'Polignano a Mare', en: 'Polignano a Mare', ro: 'Polignano a Mare' },
      text: {
        it: 'Il mare più fotografato di Puglia: Lama Monachile e le scogliere.',
        en: 'Puglia’s most photographed sea: Lama Monachile and the cliffs.',
        ro: 'Cea mai fotografiată mare din Puglia: Lama Monachile și falezele.'
      }
    }
  ],

  // ---------------------------------------------------------------
  // CHICCHE DI ALTAMURA
  // cat: food | drink | see
  // ---------------------------------------------------------------
  tips: [
    {
      id: 'k-pane', cat: 'food', name: 'Pane di Altamura DOP',
      text: {
        it: 'Il pane più famoso d’Italia: compratelo caldo in un forno storico del centro e portatene a casa una pagnotta.',
        en: 'Italy’s most famous bread: buy it warm from a historic bakery in the old town and take a loaf home.',
        ro: 'Cea mai faimoasă pâine din Italia: cumpărați-o caldă de la un cuptor istoric din centru și luați o pâine acasă.'
      },
      url: ''
    },
    {
      id: 'k-santachiara', cat: 'food', name: 'Forno Antico Santa Chiara',
      text: {
        it: 'Uno dei forni più antichi della città: focaccia, pizza al taglio e pane cotti nel forno a legna.',
        en: 'One of the oldest bakeries in town: focaccia, pizza by the slice and bread from the wood oven.',
        ro: 'Unul dintre cele mai vechi cuptoare din oraș: focaccia, pizza la felie și pâine din cuptorul cu lemne.'
      },
      url: 'https://www.google.com/maps/search/?api=1&query=Forno+Antico+Santa+Chiara+Altamura'
    },
    {
      id: 'k-kyklos', cat: 'food', name: 'Kyklos',
      text: {
        it: 'Pizzeria-pub amatissima dagli altamurani: pizza, birra e buona compagnia.',
        en: 'A pizzeria-pub loved by locals: pizza, beer and good company.',
        ro: 'Pizzerie-pub foarte iubită de localnici: pizza, bere și companie bună.'
      },
      url: 'https://www.google.com/maps/search/?api=1&query=Kyklos+Altamura'
    },
    {
      id: 'k-birbacco', cat: 'drink', name: 'Birbacco',
      text: {
        it: 'Pub per una birra artigianale e due chiacchiere fino a tardi.',
        en: 'A pub for a craft beer and a late-night chat.',
        ro: 'Pub pentru o bere artizanală și o discuție până târziu.'
      },
      url: 'https://www.google.com/maps/search/?api=1&query=Birbacco+Altamura'
    },
    {
      id: 'k-claustri', cat: 'see', name: 'I Claustri',
      text: {
        it: 'Perdetevi nei cortili nascosti del centro storico: la passeggiata serale più bella della città.',
        en: 'Get lost in the hidden courtyards of the old town: the loveliest evening walk in town.',
        ro: 'Pierdeți-vă prin curțile ascunse ale centrului istoric: cea mai frumoasă plimbare de seară din oraș.'
      },
      url: ''
    },
    {
      id: 'k-museo', cat: 'see', name: 'Museo Archeologico Nazionale',
      text: {
        it: 'Per conoscere la storia della Murgia e il celebre Uomo di Altamura.',
        en: 'To discover the history of the Murgia and the famous Altamura Man.',
        ro: 'Pentru a descoperi istoria Murgiei și celebrul Om din Altamura.'
      },
      url: 'https://www.google.com/maps/search/?api=1&query=Museo+Archeologico+Nazionale+Altamura'
    }
  ],

  // ---------------------------------------------------------------
  // REGALO / PAGAMENTO  (sezione attivabile dal pannello "Personalizza")
  // ---------------------------------------------------------------
  gift: {
    holder: 'Alex [Cognome] e Angela [Cognome]',
    iban: 'IT00 X000 0000 0000 0000 0000 000',
    bank: '[Nome banca]',
    reason: 'Matrimonio Alex e Angela'
  },

  // ---------------------------------------------------------------
  // CONFERMA PRESENZA (sezione attivabile)
  // ---------------------------------------------------------------
  rsvp: {
    deadline: { it: '1 maggio 2027', en: '1 May 2027', ro: '1 mai 2027' },
    contacts: [
      { name: 'Alex', phone: '+39 000 000 0000' },
      { name: 'Angela', phone: '+39 000 000 0000' }
    ]
  }
};

/* =====================================================================
   TESTI FISSI DELL'INTERFACCIA
   ===================================================================== */
window.I18N = {
  it: {
    'nav.program': 'Programma', 'nav.places': 'Luoghi', 'nav.stay': 'Dormire', 'nav.puglia': 'Puglia', 'nav.info': 'Info',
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
    'program.maps': 'Indicazioni',
    'places.eyebrow': 'Dove', 'places.title': 'I luoghi',
    'places.cattedrale.text': 'Gioiello romanico voluto da Federico II nel 1232, con il suo rosone e il portale scolpito: il cuore di Altamura.',
    'places.masseria.text': 'Masseria fortificata del Cinquecento immersa nel Parco Nazionale dell’Alta Murgia, a pochi minuti dalla città.',
    'places.directions': 'Apri in Maps',
    'places.showmap': 'Mostra sulla mappa',
    'bus.eyebrow': 'Pensiamo a tutto noi', 'bus.title': 'Il pulmino degli sposi',
    'bus.go.title': 'Andata', 'bus.go.text': 'Dalla Cattedrale (Piazza Duomo) alla masseria, al termine della cerimonia. Tragitto di circa 15 minuti.',
    'bus.back.title': 'Ritorno', 'bus.back.text': 'Dalla masseria alla Cattedrale, con due partenze:',
    'bus.note': 'Brindate tranquilli: al rientro ci pensiamo noi.',
    'gallery.eyebrow': 'Noi', 'gallery.title': 'Alex & Angela',
    'stay.eyebrow': 'Dove dormire', 'stay.title': 'Strutture consigliate',
    'stay.text': 'Ecco alcune strutture comode per gli spostamenti. Sono solo suggerimenti: sentitevi liberi di scegliere quello che preferite. Il pulmino del ritorno arriva in Cattedrale, quindi il centro storico è la soluzione più pratica.',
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
    'rsvp.eyebrow': 'Ci sarete?', 'rsvp.title': 'Conferma la tua presenza',
    'rsvp.text': 'Fatecelo sapere entro il',
    'rsvp.write': 'Scrivi a',
    'gift.eyebrow': 'Un pensiero', 'gift.title': 'Lista nozze',
    'gift.text': 'La vostra presenza è il regalo più bello. Per chi desiderasse farci un dono, ecco i nostri riferimenti:',
    'gift.holder': 'Intestatario', 'gift.iban': 'IBAN', 'gift.bank': 'Banca', 'gift.reason': 'Causale',
    'gift.copy': 'Copia IBAN', 'gift.copied': 'Copiato!',
    'footer.love': 'Con amore,',
    'footer.credits': 'Foto: Cattedrale: Untalented Guy (CC BY 2.0); Masseria © I Luoghi di Pitti; mete: Jules Verne Times Two, Lorenzo Ciaccia, FrDr, Bernard Gagnon (CC0), Benjamin Smith, ParisTaras — Wikimedia Commons (CC BY-SA 4.0).',
    'cal.title': 'Matrimonio Alex & Angela'
  },

  en: {
    'nav.program': 'Schedule', 'nav.places': 'Venues', 'nav.stay': 'Stay', 'nav.puglia': 'Puglia', 'nav.info': 'Info',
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
    'program.maps': 'Directions',
    'places.eyebrow': 'Where', 'places.title': 'The venues',
    'places.cattedrale.text': 'A Romanesque jewel commissioned by Frederick II in 1232, with its rose window and carved portal: the heart of Altamura.',
    'places.masseria.text': 'A fortified 16th-century farmhouse in the Alta Murgia National Park, just a few minutes from town.',
    'places.directions': 'Open in Maps',
    'places.showmap': 'Show on map',
    'bus.eyebrow': "We've got you covered", 'bus.title': 'The wedding shuttle',
    'bus.go.title': 'Outbound', 'bus.go.text': 'From the Cathedral (Piazza Duomo) to the masseria, right after the ceremony. About a 15-minute ride.',
    'bus.back.title': 'Return', 'bus.back.text': 'From the masseria back to the Cathedral, with two departures:',
    'bus.note': 'Toast freely: we will take care of getting you home.',
    'gallery.eyebrow': 'Us', 'gallery.title': 'Alex & Angela',
    'stay.eyebrow': 'Where to stay', 'stay.title': 'Recommended places',
    'stay.text': 'A few convenient places to stay. These are only suggestions — feel free to choose whatever you like. The return shuttle drops you at the Cathedral, so the old town is the most practical option.',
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
    'rsvp.eyebrow': 'Will you be there?', 'rsvp.title': 'Please RSVP',
    'rsvp.text': 'Let us know by',
    'rsvp.write': 'Message',
    'gift.eyebrow': 'A gift', 'gift.title': 'Wedding gift',
    'gift.text': 'Your presence is the most beautiful gift. For those who would like to give us something, here are our details:',
    'gift.holder': 'Account holder', 'gift.iban': 'IBAN', 'gift.bank': 'Bank', 'gift.reason': 'Reference',
    'gift.copy': 'Copy IBAN', 'gift.copied': 'Copied!',
    'footer.love': 'With love,',
    'footer.credits': 'Photos: Cathedral: Untalented Guy (CC BY 2.0); Masseria © I Luoghi di Pitti; places: Jules Verne Times Two, Lorenzo Ciaccia, FrDr, Bernard Gagnon (CC0), Benjamin Smith, ParisTaras — Wikimedia Commons (CC BY-SA 4.0).',
    'cal.title': 'Alex & Angela’s Wedding'
  },

  ro: {
    'nav.program': 'Program', 'nav.places': 'Locații', 'nav.stay': 'Cazare', 'nav.puglia': 'Puglia', 'nav.info': 'Info',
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
    'program.maps': 'Indicații',
    'places.eyebrow': 'Unde', 'places.title': 'Locațiile',
    'places.cattedrale.text': 'O bijuterie romanică ridicată din voința lui Frederic al II-lea în 1232, cu rozeta și portalul sculptat: inima orașului Altamura.',
    'places.masseria.text': 'O fermă fortificată din secolul al XVI-lea, în Parcul Național Alta Murgia, la câteva minute de oraș.',
    'places.directions': 'Deschide în Maps',
    'places.showmap': 'Arată pe hartă',
    'bus.eyebrow': 'Ne ocupăm noi de toate', 'bus.title': 'Microbuzul mirilor',
    'bus.go.title': 'Dus', 'bus.go.text': 'De la Catedrală (Piazza Duomo) la masseria, imediat după ceremonie. Drumul durează aproximativ 15 minute.',
    'bus.back.title': 'Întors', 'bus.back.text': 'De la masseria înapoi la Catedrală, cu două plecări:',
    'bus.note': 'Ciocniți fără grijă: de drumul spre casă ne ocupăm noi.',
    'gallery.eyebrow': 'Noi', 'gallery.title': 'Alex & Angela',
    'stay.eyebrow': 'Unde să dormiți', 'stay.title': 'Cazări recomandate',
    'stay.text': 'Câteva locuri comode pentru deplasări. Sunt doar sugestii: alegeți liber ce vă place. Microbuzul de întoarcere ajunge la Catedrală, deci centrul istoric este cea mai practică variantă.',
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
    'rsvp.eyebrow': 'Veniți?', 'rsvp.title': 'Confirmați prezența',
    'rsvp.text': 'Anunțați-ne până la',
    'rsvp.write': 'Scrieți-i lui',
    'gift.eyebrow': 'Un gând', 'gift.title': 'Darul de nuntă',
    'gift.text': 'Prezența voastră este cel mai frumos dar. Pentru cine dorește să ne facă un cadou, iată datele noastre:',
    'gift.holder': 'Titular', 'gift.iban': 'IBAN', 'gift.bank': 'Banca', 'gift.reason': 'Descriere plată',
    'gift.copy': 'Copiază IBAN', 'gift.copied': 'Copiat!',
    'footer.love': 'Cu drag,',
    'footer.credits': 'Fotografii: Catedrala: Untalented Guy (CC BY 2.0); Masseria © I Luoghi di Pitti; destinații: Jules Verne Times Two, Lorenzo Ciaccia, FrDr, Bernard Gagnon (CC0), Benjamin Smith, ParisTaras — Wikimedia Commons (CC BY-SA 4.0).',
    'cal.title': 'Nunta lui Alex & Angela'
  }
};
