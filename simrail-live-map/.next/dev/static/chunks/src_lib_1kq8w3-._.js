(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/lib/i18n/types.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Shape every locale file must satisfy. Adding a key breaks all locales at
 *  compile time, which is the point — no silent missing translations. */ __turbopack_context__.s([
    "LOCALES",
    ()=>LOCALES
]);
const LOCALES = [
    {
        code: 'pl',
        label: 'Polski',
        flag: '🇵🇱'
    },
    {
        code: 'en',
        label: 'English',
        flag: '🇬🇧'
    },
    {
        code: 'de',
        label: 'Deutsch',
        flag: '🇩🇪'
    },
    {
        code: 'cs',
        label: 'Čeština',
        flag: '🇨🇿'
    },
    {
        code: 'uk',
        label: 'Українська',
        flag: '🇺🇦'
    },
    {
        code: 'fr',
        label: 'Français',
        flag: '🇫🇷'
    },
    {
        code: 'es',
        label: 'Español',
        flag: '🇪🇸'
    },
    {
        code: 'it',
        label: 'Italiano',
        flag: '🇮🇹'
    },
    {
        code: 'ru',
        label: 'Русский',
        flag: '🇷🇺'
    },
    {
        code: 'zh',
        label: '中文',
        flag: '🇨🇳'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/i18n/locales/en.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "en",
    ()=>en
]);
const en = {
    gate: {
        title: 'SimRail Live Map',
        subtitle: 'Choose a server to start tracking trains, dispatchers and signals in real time.',
        search: 'Search servers…',
        online: 'Online',
        offline: 'Offline',
        enter: 'Enter map',
        loading: 'Loading servers…',
        noResults: 'No servers match your search.',
        region: 'Region',
        allRegions: 'All',
        remember: 'Remember my choice'
    },
    header: {
        drivers: 'drivers',
        bots: 'bots',
        boxes: 'boxes',
        gameTime: 'In-game time',
        changeServer: 'Change server'
    },
    search: {
        title: 'Search trains',
        placeholder: 'Train number…',
        hint: 'Start typing a train number.',
        noResults: 'No trains match.'
    },
    liveView: {
        backToMap: 'Back to map',
        live: 'Live',
        notFound: "This train isn't running",
        notFoundDesc: 'It may have finished its journey or left the server.',
        loading: 'Waiting for this train…'
    },
    layers: {
        menuTitle: 'Layers',
        stations: 'Stations',
        bots: 'Bot trains',
        show: 'Show',
        hide: 'Hide',
        railwaySignals: 'Signalling (OSM)',
        railwaySpeed: 'Track speed (OSM)',
        osmCaveat: 'Real-world OpenStreetMap data — not SimRail-specific and not fully accurate.',
        nonPlayableStations: 'Unplayable stations',
        remoteStations: 'Remote dispatch'
    },
    settings: {
        title: 'Settings',
        language: 'Language',
        appearance: 'Appearance',
        light: 'Light',
        dark: 'Dark',
        mapStyle: 'Map style',
        mapDark: 'Dark',
        mapLight: 'Light',
        mapVoyager: 'Voyager',
        mapTerrain: 'Terrain',
        mapSatellite: 'Satellite',
        mapOpenRailwayMap: 'OpenRailwayMap',
        accent: 'Accent colour',
        sourceCode: 'Source code',
        madeBy: 'Made by'
    },
    train: {
        player: 'Player',
        bot: 'Bot',
        xbox: 'Xbox player',
        xboxDesc: 'No Steam profile to resolve',
        aiDriver: 'AI driver',
        aiDriverDesc: 'Not controlled by a player',
        outsideArea: 'Outside playable area',
        from: 'From',
        to: 'To',
        speed: 'Speed',
        heading: 'Heading',
        nextSignal: 'Next signal',
        noSignal: 'No signal reported ahead of this train.',
        indicated: 'Indicated',
        distance: 'Distance',
        timetable: 'Timetable',
        noTimetable: 'No timetable available for this train.',
        consist: 'Consist',
        traction: 'Traction',
        brakeRegime: 'Brake regime',
        loadWeight: 'Load weight',
        producer: 'Producer',
        years: 'Years',
        maxSpeed: 'Max speed',
        tareWeight: 'Tare weight',
        requiresDlc: 'Requires DLC',
        centre: 'Centre',
        liveView: 'Open live view',
        follow: 'Follow',
        following: 'Following',
        delay: 'Delay',
        onTime: 'On time',
        passThrough: 'Pass-through',
        technicalStop: 'Technical stop'
    },
    station: {
        playerDispatcher: 'Player dispatcher',
        aiDispatcher: 'AI dispatcher',
        onDuty: 'On duty',
        aiBox: 'Signal box run by AI',
        aiBoxDesc: 'Open for players to take over',
        nearby: 'Trains nearby',
        noNearby: 'No trains within 10 km of this station.',
        difficulty: 'Difficulty',
        controlledFrom: 'Controlled from',
        playerDispatcherTip: 'A real player is controlling this signal box.',
        aiDispatcherTip: 'This signal box is being run automatically.',
        prefixTip: 'Station telegraphic code',
        difficultyTip: 'How demanding this dispatcher post is to run',
        copyCoords: 'Copy coordinates',
        copied: 'Copied!',
        prevPhoto: 'Previous photo',
        nextPhoto: 'Next photo',
        photo: 'Photo'
    },
    signal: {
        stop: 'Stop',
        limit40: '40 km/h',
        limit50: '50 km/h',
        limit60: '60 km/h',
        limit100: '100 km/h',
        limit130: '130 km/h',
        clear: 'Clear',
        unknown: 'Unknown',
        stopDesc: 'Signal at danger. Do not pass.',
        limit40Desc: 'Speed limited to 40 km/h by this signal.',
        limit50Desc: 'Speed limited to 50 km/h by this signal.',
        limit60Desc: 'Speed limited to 60 km/h by this signal.',
        limit100Desc: 'Speed limited to 100 km/h by this signal.',
        limit130Desc: 'Speed limited to 130 km/h by this signal.',
        clearDesc: 'Line speed — no restriction indicated.',
        unknownDesc: 'No reading reported for this signal.',
        vmax: 'Line speed'
    },
    cargo: {
        label: 'Cargo',
        coal: 'Coal',
        ballast: 'Ballast',
        sand: 'Sand',
        wood: 'Timber',
        petrol: 'Petrol',
        ethanol: 'Ethanol',
        gas: 'Gas containers',
        containers: 'Containers',
        other: 'Other cargo'
    },
    common: {
        platform: 'Platform',
        track: 'Track',
        continuesAs: 'continues as',
        close: 'Close',
        steamProfile: 'Steam',
        connectionLost: 'Lost contact with the SimRail API — retrying',
        loadingNetwork: 'Loading network…'
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/i18n/locales/pl.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "pl",
    ()=>pl
]);
const pl = {
    gate: {
        title: 'SimRail Mapa Na Żywo',
        subtitle: 'Wybierz serwer, aby śledzić pociągi, dyżurnych ruchu i semafory w czasie rzeczywistym.',
        search: 'Szukaj serwera…',
        online: 'Online',
        offline: 'Offline',
        enter: 'Wejdź na mapę',
        loading: 'Wczytywanie serwerów…',
        noResults: 'Żaden serwer nie pasuje do wyszukiwania.',
        region: 'Region',
        allRegions: 'Wszystkie',
        remember: 'Zapamiętaj mój wybór'
    },
    header: {
        drivers: 'maszynistów',
        bots: 'botów',
        boxes: 'nastawni',
        gameTime: 'Czas w grze',
        changeServer: 'Zmień serwer'
    },
    search: {
        title: 'Szukaj pociągu',
        placeholder: 'Numer pociągu…',
        hint: 'Zacznij wpisywać numer pociągu.',
        noResults: 'Brak pasujących pociągów.'
    },
    liveView: {
        backToMap: 'Wróć do mapy',
        live: 'Na żywo',
        notFound: 'Ten pociąg obecnie nie kursuje',
        notFoundDesc: 'Mógł zakończyć trasę albo opuścić serwer.',
        loading: 'Czekam na ten pociąg…'
    },
    layers: {
        menuTitle: 'Warstwy',
        stations: 'Stacje',
        bots: 'Pociągi botów',
        show: 'Pokaż',
        hide: 'Ukryj',
        railwaySignals: 'Sygnalizacja (OSM)',
        railwaySpeed: 'Prędkości (OSM)',
        osmCaveat: 'Rzeczywiste dane OpenStreetMap — nie pochodzą z SimRaila i nie są w pełni dokładne.',
        nonPlayableStations: 'Stacje nieobsługiwalne',
        remoteStations: 'Nastawnie zdalne'
    },
    settings: {
        title: 'Ustawienia',
        language: 'Język',
        appearance: 'Wygląd',
        light: 'Jasny',
        dark: 'Ciemny',
        mapStyle: 'Styl mapy',
        mapDark: 'Ciemna',
        mapLight: 'Jasna',
        mapVoyager: 'Voyager',
        mapTerrain: 'Teren',
        mapSatellite: 'Satelita',
        mapOpenRailwayMap: 'OpenRailwayMap',
        accent: 'Kolor akcentu',
        sourceCode: 'Kod źródłowy',
        madeBy: 'Stworzone przez'
    },
    train: {
        player: 'Gracz',
        bot: 'Bot',
        xbox: 'Gracz Xbox',
        xboxDesc: 'Brak profilu Steam do pobrania',
        aiDriver: 'Maszynista AI',
        aiDriverDesc: 'Pociąg nie jest prowadzony przez gracza',
        outsideArea: 'Poza obszarem gry',
        from: 'Z',
        to: 'Do',
        speed: 'Prędkość',
        heading: 'Kierunek',
        nextSignal: 'Najbliższy semafor',
        noSignal: 'Brak zgłoszonego semafora przed tym pociągiem.',
        indicated: 'Wskazanie',
        distance: 'Odległość',
        timetable: 'Rozkład jazdy',
        noTimetable: 'Brak rozkładu jazdy dla tego pociągu.',
        consist: 'Skład',
        traction: 'Trakcja',
        brakeRegime: 'Reżim hamowania',
        loadWeight: 'Masa ładunku',
        producer: 'Producent',
        years: 'Lata produkcji',
        maxSpeed: 'Prędkość maks.',
        tareWeight: 'Masa własna',
        requiresDlc: 'Wymaga DLC',
        centre: 'Wyśrodkuj',
        liveView: 'Otwórz widok na żywo',
        follow: 'Śledź',
        following: 'Śledzenie',
        delay: 'Opóźnienie',
        onTime: 'Punktualnie',
        passThrough: 'Przelot',
        technicalStop: 'Postój techniczny'
    },
    station: {
        playerDispatcher: 'Dyżurny — gracz',
        aiDispatcher: 'Dyżurny — AI',
        onDuty: 'Na służbie',
        aiBox: 'Nastawnia obsługiwana przez AI',
        aiBoxDesc: 'Wolna — gracz może ją przejąć',
        nearby: 'Pociągi w pobliżu',
        noNearby: 'Brak pociągów w promieniu 10 km od tej stacji.',
        difficulty: 'Poziom trudności',
        controlledFrom: 'Sterowana z',
        playerDispatcherTip: 'Ten posterunek prowadzi żywy gracz.',
        aiDispatcherTip: 'Ten posterunek jest prowadzony automatycznie.',
        prefixTip: 'Skrót telegraficzny stacji',
        difficultyTip: 'Jak wymagający jest ten posterunek dyżurnego',
        copyCoords: 'Kopiuj współrzędne',
        copied: 'Skopiowano!',
        prevPhoto: 'Poprzednie zdjęcie',
        nextPhoto: 'Następne zdjęcie',
        photo: 'Zdjęcie'
    },
    signal: {
        stop: 'Stój',
        limit40: '40 km/h',
        limit50: '50 km/h',
        limit60: '60 km/h',
        limit100: '100 km/h',
        limit130: '130 km/h',
        clear: 'Wolna droga',
        unknown: 'Nieznany',
        stopDesc: 'Semafor wskazuje „Stój". Nie wolno go minąć.',
        limit40Desc: 'Semafor nakazuje ograniczenie prędkości do 40 km/h.',
        limit50Desc: 'Semafor nakazuje ograniczenie prędkości do 50 km/h.',
        limit60Desc: 'Semafor nakazuje ograniczenie prędkości do 60 km/h.',
        limit100Desc: 'Semafor nakazuje ograniczenie prędkości do 100 km/h.',
        limit130Desc: 'Semafor nakazuje ograniczenie prędkości do 130 km/h.',
        clearDesc: 'Jazda z największą dozwoloną prędkością — bez ograniczeń.',
        unknownDesc: 'Brak odczytu dla tego semafora.',
        vmax: 'Prędkość szlakowa'
    },
    cargo: {
        label: 'Ładunek',
        coal: 'Węgiel',
        ballast: 'Tłuczeń',
        sand: 'Piasek',
        wood: 'Drewno',
        petrol: 'Benzyna',
        ethanol: 'Etanol',
        gas: 'Kontenery gazowe',
        containers: 'Kontenery',
        other: 'Inny ładunek'
    },
    common: {
        platform: 'Peron',
        track: 'Tor',
        continuesAs: 'kursuje dalej jako',
        close: 'Zamknij',
        steamProfile: 'Steam',
        connectionLost: 'Utracono łączność z API SimRail — ponawiam',
        loadingNetwork: 'Wczytywanie sieci…'
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/i18n/locales/de.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "de",
    ()=>de
]);
const de = {
    gate: {
        title: 'SimRail Live-Karte',
        subtitle: 'Wähle einen Server, um Züge, Fahrdienstleiter und Signale in Echtzeit zu verfolgen.',
        search: 'Server suchen…',
        online: 'Online',
        offline: 'Offline',
        enter: 'Zur Karte',
        loading: 'Server werden geladen…',
        noResults: 'Kein Server entspricht der Suche.',
        region: 'Region',
        allRegions: 'Alle',
        remember: 'Auswahl merken'
    },
    header: {
        drivers: 'Lokführer',
        bots: 'Bots',
        boxes: 'Stellwerke',
        gameTime: 'Spielzeit',
        changeServer: 'Server wechseln'
    },
    search: {
        title: 'Züge suchen',
        placeholder: 'Zugnummer…',
        hint: 'Zugnummer eingeben.',
        noResults: 'Keine Züge gefunden.'
    },
    liveView: {
        backToMap: 'Zurück zur Karte',
        live: 'Live',
        notFound: 'Dieser Zug fährt gerade nicht',
        notFoundDesc: 'Er hat seine Fahrt vielleicht beendet oder den Server verlassen.',
        loading: 'Warte auf diesen Zug…'
    },
    layers: {
        menuTitle: 'Ebenen',
        stations: 'Bahnhöfe',
        bots: 'Bot-Züge',
        show: 'Anzeigen',
        hide: 'Ausblenden',
        railwaySignals: 'Signale (OSM)',
        railwaySpeed: 'Geschwindigkeit (OSM)',
        osmCaveat: 'Reale OpenStreetMap-Daten — nicht SimRail-spezifisch und nicht vollständig genau.',
        nonPlayableStations: 'Nicht bedienbare Stationen',
        remoteStations: 'Fernbedienung'
    },
    settings: {
        title: 'Einstellungen',
        language: 'Sprache',
        appearance: 'Darstellung',
        light: 'Hell',
        dark: 'Dunkel',
        mapStyle: 'Kartenstil',
        mapDark: 'Dunkel',
        mapLight: 'Hell',
        mapVoyager: 'Voyager',
        mapTerrain: 'Gelände',
        mapSatellite: 'Satellit',
        mapOpenRailwayMap: 'OpenRailwayMap',
        accent: 'Akzentfarbe',
        sourceCode: 'Quellcode',
        madeBy: 'Erstellt von'
    },
    train: {
        player: 'Spieler',
        bot: 'Bot',
        xbox: 'Xbox-Spieler',
        xboxDesc: 'Kein Steam-Profil abrufbar',
        aiDriver: 'KI-Lokführer',
        aiDriverDesc: 'Nicht von einem Spieler gesteuert',
        outsideArea: 'Außerhalb des Spielbereichs',
        from: 'Von',
        to: 'Nach',
        speed: 'Geschwindigkeit',
        heading: 'Richtung',
        nextSignal: 'Nächstes Signal',
        noSignal: 'Kein Signal vor diesem Zug gemeldet.',
        indicated: 'Anzeige',
        distance: 'Entfernung',
        timetable: 'Fahrplan',
        noTimetable: 'Kein Fahrplan für diesen Zug verfügbar.',
        consist: 'Zugverband',
        traction: 'Traktion',
        brakeRegime: 'Bremsregime',
        loadWeight: 'Ladegewicht',
        producer: 'Hersteller',
        years: 'Baujahre',
        maxSpeed: 'Höchstgeschwindigkeit',
        tareWeight: 'Eigengewicht',
        requiresDlc: 'Benötigt DLC',
        centre: 'Zentrieren',
        liveView: 'Live-Ansicht öffnen',
        follow: 'Folgen',
        following: 'Folgt',
        delay: 'Verspätung',
        onTime: 'Pünktlich',
        passThrough: 'Durchfahrt',
        technicalStop: 'Technischer Halt'
    },
    station: {
        playerDispatcher: 'Fahrdienstleiter — Spieler',
        aiDispatcher: 'Fahrdienstleiter — KI',
        onDuty: 'Im Dienst',
        aiBox: 'Stellwerk von der KI besetzt',
        aiBoxDesc: 'Frei — Spieler können übernehmen',
        nearby: 'Züge in der Nähe',
        noNearby: 'Keine Züge im Umkreis von 10 km.',
        difficulty: 'Schwierigkeit',
        controlledFrom: 'Gesteuert von',
        playerDispatcherTip: 'Dieses Stellwerk wird von einem echten Spieler bedient.',
        aiDispatcherTip: 'Dieses Stellwerk wird automatisch gesteuert.',
        prefixTip: 'Telegrafisches Kürzel der Station',
        difficultyTip: 'Wie anspruchsvoll dieser Fahrdienstleiterposten ist',
        copyCoords: 'Koordinaten kopieren',
        copied: 'Kopiert!',
        prevPhoto: 'Vorheriges Foto',
        nextPhoto: 'Nächstes Foto',
        photo: 'Foto'
    },
    signal: {
        stop: 'Halt',
        limit40: '40 km/h',
        limit50: '50 km/h',
        limit60: '60 km/h',
        limit100: '100 km/h',
        limit130: '130 km/h',
        clear: 'Freie Fahrt',
        unknown: 'Unbekannt',
        stopDesc: 'Signal zeigt Halt. Nicht vorbeifahren.',
        limit40Desc: 'Dieses Signal begrenzt die Geschwindigkeit auf 40 km/h.',
        limit50Desc: 'Dieses Signal begrenzt die Geschwindigkeit auf 50 km/h.',
        limit60Desc: 'Dieses Signal begrenzt die Geschwindigkeit auf 60 km/h.',
        limit100Desc: 'Dieses Signal begrenzt die Geschwindigkeit auf 100 km/h.',
        limit130Desc: 'Dieses Signal begrenzt die Geschwindigkeit auf 130 km/h.',
        clearDesc: 'Streckengeschwindigkeit — keine Einschränkung.',
        unknownDesc: 'Keine Meldung für dieses Signal.',
        vmax: 'Streckengeschwindigkeit'
    },
    cargo: {
        label: 'Ladung',
        coal: 'Kohle',
        ballast: 'Schotter',
        sand: 'Sand',
        wood: 'Holz',
        petrol: 'Benzin',
        ethanol: 'Ethanol',
        gas: 'Gascontainer',
        containers: 'Container',
        other: 'Sonstige Ladung'
    },
    common: {
        platform: 'Bahnsteig',
        track: 'Gleis',
        continuesAs: 'weiter als',
        close: 'Schließen',
        steamProfile: 'Steam',
        connectionLost: 'Verbindung zur SimRail-API verloren — neuer Versuch',
        loadingNetwork: 'Netz wird geladen…'
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/i18n/locales/cs.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cs",
    ()=>cs
]);
const cs = {
    gate: {
        title: 'SimRail Živá Mapa',
        subtitle: 'Vyber server a sleduj vlaky, výpravčí a návěstidla v reálném čase.',
        search: 'Hledat server…',
        online: 'Online',
        offline: 'Offline',
        enter: 'Vstoupit na mapu',
        loading: 'Načítání serverů…',
        noResults: 'Hledání neodpovídá žádný server.',
        region: 'Region',
        allRegions: 'Vše',
        remember: 'Zapamatovat volbu'
    },
    header: {
        drivers: 'strojvedoucích',
        bots: 'botů',
        boxes: 'stavědel',
        gameTime: 'Herní čas',
        changeServer: 'Změnit server'
    },
    search: {
        title: 'Hledat vlaky',
        placeholder: 'Číslo vlaku…',
        hint: 'Začněte psát číslo vlaku.',
        noResults: 'Žádné vlaky neodpovídají.'
    },
    liveView: {
        backToMap: 'Zpět na mapu',
        live: 'Živě',
        notFound: 'Tento vlak momentálně nejede',
        notFoundDesc: 'Možná dokončil jízdu nebo opustil server.',
        loading: 'Čekání na tento vlak…'
    },
    layers: {
        menuTitle: 'Vrstvy',
        stations: 'Stanice',
        bots: 'Vlaky botů',
        show: 'Zobrazit',
        hide: 'Skrýt',
        railwaySignals: 'Návěstidla (OSM)',
        railwaySpeed: 'Rychlost (OSM)',
        osmCaveat: 'Reálná data OpenStreetMap — nejsou specifická pro SimRail a nejsou zcela přesná.',
        nonPlayableStations: 'Neobsaditelné stanice',
        remoteStations: 'Dálkové řízení'
    },
    settings: {
        title: 'Nastavení',
        language: 'Jazyk',
        appearance: 'Vzhled',
        light: 'Světlý',
        dark: 'Tmavý',
        mapStyle: 'Styl mapy',
        mapDark: 'Tmavá',
        mapLight: 'Světlá',
        mapVoyager: 'Voyager',
        mapTerrain: 'Terén',
        mapSatellite: 'Satelit',
        mapOpenRailwayMap: 'OpenRailwayMap',
        accent: 'Barva zvýraznění',
        sourceCode: 'Zdrojový kód',
        madeBy: 'Vytvořil'
    },
    train: {
        player: 'Hráč',
        bot: 'Bot',
        xbox: 'Hráč na Xboxu',
        xboxDesc: 'Žádný profil Steam k načtení',
        aiDriver: 'Strojvedoucí AI',
        aiDriverDesc: 'Vlak neřídí hráč',
        outsideArea: 'Mimo hratelnou oblast',
        from: 'Z',
        to: 'Do',
        speed: 'Rychlost',
        heading: 'Směr',
        nextSignal: 'Nejbližší návěstidlo',
        noSignal: 'Před tímto vlakem není hlášeno žádné návěstidlo.',
        indicated: 'Návěst',
        distance: 'Vzdálenost',
        timetable: 'Jízdní řád',
        noTimetable: 'Pro tento vlak není k dispozici jízdní řád.',
        consist: 'Souprava',
        traction: 'Trakce',
        brakeRegime: 'Brzdový režim',
        loadWeight: 'Hmotnost nákladu',
        producer: 'Výrobce',
        years: 'Roky výroby',
        maxSpeed: 'Max. rychlost',
        tareWeight: 'Vlastní hmotnost',
        requiresDlc: 'Vyžaduje DLC',
        centre: 'Vystředit',
        liveView: 'Otevřít živý pohled',
        follow: 'Sledovat',
        following: 'Sleduji',
        delay: 'Zpoždění',
        onTime: 'Včas',
        passThrough: 'Průjezd',
        technicalStop: 'Technická zastávka'
    },
    station: {
        playerDispatcher: 'Výpravčí — hráč',
        aiDispatcher: 'Výpravčí — AI',
        onDuty: 'Ve službě',
        aiBox: 'Stavědlo obsluhuje AI',
        aiBoxDesc: 'Volné — hráč jej může převzít',
        nearby: 'Vlaky v okolí',
        noNearby: 'Do 10 km od této stanice nejsou žádné vlaky.',
        difficulty: 'Obtížnost',
        controlledFrom: 'Řízeno z',
        playerDispatcherTip: 'Toto stavědlo řídí skutečný hráč.',
        aiDispatcherTip: 'Toto stavědlo je řízeno automaticky.',
        prefixTip: 'Telegrafická zkratka stanice',
        difficultyTip: 'Jak náročné je toto výpravčí stanoviště',
        copyCoords: 'Kopírovat souřadnice',
        copied: 'Zkopírováno!',
        prevPhoto: 'Předchozí fotka',
        nextPhoto: 'Další fotka',
        photo: 'Fotka'
    },
    signal: {
        stop: 'Stůj',
        limit40: '40 km/h',
        limit50: '50 km/h',
        limit60: '60 km/h',
        limit100: '100 km/h',
        limit130: '130 km/h',
        clear: 'Volno',
        unknown: 'Neznámá',
        stopDesc: 'Návěstidlo ukazuje Stůj. Nesmí se minout.',
        limit40Desc: 'Toto návěstidlo omezuje rychlost na 40 km/h.',
        limit50Desc: 'Toto návěstidlo omezuje rychlost na 50 km/h.',
        limit60Desc: 'Toto návěstidlo omezuje rychlost na 60 km/h.',
        limit100Desc: 'Toto návěstidlo omezuje rychlost na 100 km/h.',
        limit130Desc: 'Toto návěstidlo omezuje rychlost na 130 km/h.',
        clearDesc: 'Traťová rychlost — bez omezení.',
        unknownDesc: 'Pro toto návěstidlo není hlášení.',
        vmax: 'Traťová rychlost'
    },
    cargo: {
        label: 'Náklad',
        coal: 'Uhlí',
        ballast: 'Štěrk',
        sand: 'Písek',
        wood: 'Dřevo',
        petrol: 'Benzin',
        ethanol: 'Etanol',
        gas: 'Plynové kontejnery',
        containers: 'Kontejnery',
        other: 'Jiný náklad'
    },
    common: {
        platform: 'Nástupiště',
        track: 'Kolej',
        continuesAs: 'pokračuje jako',
        close: 'Zavřít',
        steamProfile: 'Steam',
        connectionLost: 'Ztráta spojení s API SimRail — opakuji',
        loadingNetwork: 'Načítání sítě…'
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/i18n/locales/uk.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "uk",
    ()=>uk
]);
const uk = {
    gate: {
        title: 'SimRail Жива Мапа',
        subtitle: 'Обери сервер, щоб стежити за потягами, черговими та світлофорами в реальному часі.',
        search: 'Пошук сервера…',
        online: 'Онлайн',
        offline: 'Офлайн',
        enter: 'Перейти до мапи',
        loading: 'Завантаження серверів…',
        noResults: 'Жоден сервер не відповідає пошуку.',
        region: 'Регіон',
        allRegions: 'Усі',
        remember: 'Запам’ятати вибір'
    },
    header: {
        drivers: 'машиністів',
        bots: 'ботів',
        boxes: 'постів',
        gameTime: 'Ігровий час',
        changeServer: 'Змінити сервер'
    },
    search: {
        title: 'Пошук поїздів',
        placeholder: 'Номер поїзда…',
        hint: 'Почніть вводити номер поїзда.',
        noResults: 'Поїздів не знайдено.'
    },
    liveView: {
        backToMap: 'Назад до карти',
        live: 'Наживо',
        notFound: 'Цей потяг зараз не курсує',
        notFoundDesc: 'Можливо, він завершив рейс або покинув сервер.',
        loading: 'Очікування цього потяга…'
    },
    layers: {
        menuTitle: 'Шари',
        stations: 'Станції',
        bots: 'Потяги ботів',
        show: 'Показати',
        hide: 'Сховати',
        railwaySignals: 'Сигналізація (OSM)',
        railwaySpeed: 'Швидкість (OSM)',
        osmCaveat: 'Реальні дані OpenStreetMap — не специфічні для SimRail і не повністю точні.',
        nonPlayableStations: 'Недоступні станції',
        remoteStations: 'Дистанційне керування'
    },
    settings: {
        title: 'Налаштування',
        language: 'Мова',
        appearance: 'Вигляд',
        light: 'Світла',
        dark: 'Темна',
        mapStyle: 'Стиль мапи',
        mapDark: 'Темна',
        mapLight: 'Світла',
        mapVoyager: 'Voyager',
        mapTerrain: 'Рельєф',
        mapSatellite: 'Супутник',
        mapOpenRailwayMap: 'OpenRailwayMap',
        accent: 'Колір акценту',
        sourceCode: 'Вихідний код',
        madeBy: 'Створено'
    },
    train: {
        player: 'Гравець',
        bot: 'Бот',
        xbox: 'Гравець Xbox',
        xboxDesc: 'Немає профілю Steam',
        aiDriver: 'Машиніст ШІ',
        aiDriverDesc: 'Потягом керує не гравець',
        outsideArea: 'Поза ігровою зоною',
        from: 'Звідки',
        to: 'Куди',
        speed: 'Швидкість',
        heading: 'Напрямок',
        nextSignal: 'Найближчий світлофор',
        noSignal: 'Перед цим потягом світлофор не повідомлено.',
        indicated: 'Показання',
        distance: 'Відстань',
        timetable: 'Розклад',
        noTimetable: 'Для цього потяга розклад недоступний.',
        consist: 'Склад',
        traction: 'Тяга',
        brakeRegime: 'Режим гальмування',
        loadWeight: 'Маса вантажу',
        producer: 'Виробник',
        years: 'Роки випуску',
        maxSpeed: 'Макс. швидкість',
        tareWeight: 'Власна маса',
        requiresDlc: 'Потрібен DLC',
        centre: 'Центрувати',
        liveView: 'Відкрити перегляд наживо',
        follow: 'Стежити',
        following: 'Стежу',
        delay: 'Запізнення',
        onTime: 'Вчасно',
        passThrough: 'Проходження',
        technicalStop: 'Технічна зупинка'
    },
    station: {
        playerDispatcher: 'Черговий — гравець',
        aiDispatcher: 'Черговий — ШІ',
        onDuty: 'На чергуванні',
        aiBox: 'Пост обслуговує ШІ',
        aiBoxDesc: 'Вільний — гравець може зайняти',
        nearby: 'Потяги поруч',
        noNearby: 'У радіусі 10 км від станції потягів немає.',
        difficulty: 'Складність',
        controlledFrom: 'Керується з',
        playerDispatcherTip: 'Цим постом керує реальний гравець.',
        aiDispatcherTip: 'Цей пост керується автоматично.',
        prefixTip: 'Телеграфний код станції',
        difficultyTip: 'Наскільки складний цей диспетчерський пост',
        copyCoords: 'Копіювати координати',
        copied: 'Скопійовано!',
        prevPhoto: 'Попереднє фото',
        nextPhoto: 'Наступне фото',
        photo: 'Фото'
    },
    signal: {
        stop: 'Стій',
        limit40: '40 км/год',
        limit50: '50 км/год',
        limit60: '60 км/год',
        limit100: '100 км/год',
        limit130: '130 км/год',
        clear: 'Вільно',
        unknown: 'Невідомо',
        stopDesc: 'Світлофор показує «Стій». Проїзд заборонено.',
        limit40Desc: 'Цей світлофор обмежує швидкість до 40 км/год.',
        limit50Desc: 'Цей світлофор обмежує швидкість до 50 км/год.',
        limit60Desc: 'Цей світлофор обмежує швидкість до 60 км/год.',
        limit100Desc: 'Цей світлофор обмежує швидкість до 100 км/год.',
        limit130Desc: 'Цей світлофор обмежує швидкість до 130 км/год.',
        clearDesc: 'Швидкість перегону — без обмежень.',
        unknownDesc: 'Для цього світлофора немає даних.',
        vmax: 'Швидкість перегону'
    },
    cargo: {
        label: 'Вантаж',
        coal: 'Вугілля',
        ballast: 'Щебінь',
        sand: 'Пісок',
        wood: 'Деревина',
        petrol: 'Бензин',
        ethanol: 'Етанол',
        gas: 'Газові контейнери',
        containers: 'Контейнери',
        other: 'Інший вантаж'
    },
    common: {
        platform: 'Платформа',
        track: 'Колія',
        continuesAs: 'прямує далі як',
        close: 'Закрити',
        steamProfile: 'Steam',
        connectionLost: 'Втрачено зв’язок з API SimRail — повторюю',
        loadingNetwork: 'Завантаження мережі…'
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/i18n/locales/fr.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fr",
    ()=>fr
]);
const fr = {
    gate: {
        title: 'SimRail Carte en Direct',
        subtitle: 'Choisis un serveur pour suivre les trains, les aiguilleurs et les signaux en temps réel.',
        search: 'Rechercher un serveur…',
        online: 'En ligne',
        offline: 'Hors ligne',
        enter: 'Accéder à la carte',
        loading: 'Chargement des serveurs…',
        noResults: 'Aucun serveur ne correspond à la recherche.',
        region: 'Région',
        allRegions: 'Toutes',
        remember: 'Mémoriser mon choix'
    },
    header: {
        drivers: 'conducteurs',
        bots: 'bots',
        boxes: 'postes',
        gameTime: 'Heure du jeu',
        changeServer: 'Changer de serveur'
    },
    search: {
        title: 'Rechercher un train',
        placeholder: 'Numéro de train…',
        hint: 'Commencez à saisir un numéro de train.',
        noResults: 'Aucun train ne correspond.'
    },
    liveView: {
        backToMap: 'Retour à la carte',
        live: 'En direct',
        notFound: "Ce train ne circule pas actuellement",
        notFoundDesc: 'Il a peut-être terminé son trajet ou quitté le serveur.',
        loading: 'En attente de ce train…'
    },
    layers: {
        menuTitle: 'Calques',
        stations: 'Gares',
        bots: 'Trains bots',
        show: 'Afficher',
        hide: 'Masquer',
        railwaySignals: 'Signalisation (OSM)',
        railwaySpeed: 'Vitesse (OSM)',
        osmCaveat: 'Données réelles OpenStreetMap — non spécifiques à SimRail et pas totalement précises.',
        nonPlayableStations: 'Gares non jouables',
        remoteStations: 'Poste télécommandé'
    },
    settings: {
        title: 'Paramètres',
        language: 'Langue',
        appearance: 'Apparence',
        light: 'Clair',
        dark: 'Sombre',
        mapStyle: 'Style de carte',
        mapDark: 'Sombre',
        mapLight: 'Claire',
        mapVoyager: 'Voyager',
        mapTerrain: 'Relief',
        mapSatellite: 'Satellite',
        mapOpenRailwayMap: 'OpenRailwayMap',
        accent: 'Couleur d’accent',
        sourceCode: 'Code source',
        madeBy: 'Créé par'
    },
    train: {
        player: 'Joueur',
        bot: 'Bot',
        xbox: 'Joueur Xbox',
        xboxDesc: 'Aucun profil Steam à récupérer',
        aiDriver: 'Conducteur IA',
        aiDriverDesc: 'Non piloté par un joueur',
        outsideArea: 'Hors zone jouable',
        from: 'De',
        to: 'À',
        speed: 'Vitesse',
        heading: 'Cap',
        nextSignal: 'Prochain signal',
        noSignal: 'Aucun signal signalé devant ce train.',
        indicated: 'Indication',
        distance: 'Distance',
        timetable: 'Horaire',
        noTimetable: 'Aucun horaire disponible pour ce train.',
        consist: 'Composition',
        traction: 'Traction',
        brakeRegime: 'Régime de freinage',
        loadWeight: 'Poids du chargement',
        producer: 'Constructeur',
        years: 'Années',
        maxSpeed: 'Vitesse max.',
        tareWeight: 'Tare',
        requiresDlc: 'Nécessite un DLC',
        centre: 'Centrer',
        liveView: 'Ouvrir la vue en direct',
        follow: 'Suivre',
        following: 'Suivi',
        delay: 'Retard',
        onTime: 'À l’heure',
        passThrough: 'Passage sans arrêt',
        technicalStop: 'Arrêt technique'
    },
    station: {
        playerDispatcher: 'Aiguilleur — joueur',
        aiDispatcher: 'Aiguilleur — IA',
        onDuty: 'En service',
        aiBox: 'Poste tenu par l’IA',
        aiBoxDesc: 'Libre — un joueur peut le reprendre',
        nearby: 'Trains à proximité',
        noNearby: 'Aucun train dans un rayon de 10 km.',
        difficulty: 'Difficulté',
        controlledFrom: 'Commandé depuis',
        playerDispatcherTip: 'Ce poste est tenu par un vrai joueur.',
        aiDispatcherTip: 'Ce poste est géré automatiquement.',
        prefixTip: 'Code télégraphique de la gare',
        difficultyTip: "Niveau d'exigence de ce poste d'aiguillage",
        copyCoords: 'Copier les coordonnées',
        copied: 'Copié !',
        prevPhoto: 'Photo précédente',
        nextPhoto: 'Photo suivante',
        photo: 'Photo'
    },
    signal: {
        stop: 'Arrêt',
        limit40: '40 km/h',
        limit50: '50 km/h',
        limit60: '60 km/h',
        limit100: '100 km/h',
        limit130: '130 km/h',
        clear: 'Voie libre',
        unknown: 'Inconnu',
        stopDesc: 'Signal fermé. Franchissement interdit.',
        limit40Desc: 'Ce signal limite la vitesse à 40 km/h.',
        limit50Desc: 'Ce signal limite la vitesse à 50 km/h.',
        limit60Desc: 'Ce signal limite la vitesse à 60 km/h.',
        limit100Desc: 'Ce signal limite la vitesse à 100 km/h.',
        limit130Desc: 'Ce signal limite la vitesse à 130 km/h.',
        clearDesc: 'Vitesse de la ligne — aucune restriction.',
        unknownDesc: 'Aucune indication pour ce signal.',
        vmax: 'Vitesse de la ligne'
    },
    cargo: {
        label: 'Fret',
        coal: 'Charbon',
        ballast: 'Ballast',
        sand: 'Sable',
        wood: 'Bois',
        petrol: 'Essence',
        ethanol: 'Éthanol',
        gas: 'Conteneurs de gaz',
        containers: 'Conteneurs',
        other: 'Autre fret'
    },
    common: {
        platform: 'Quai',
        track: 'Voie',
        continuesAs: 'continue en tant que',
        close: 'Fermer',
        steamProfile: 'Steam',
        connectionLost: 'Connexion à l’API SimRail perdue — nouvelle tentative',
        loadingNetwork: 'Chargement du réseau…'
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/i18n/locales/es.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "es",
    ()=>es
]);
const es = {
    gate: {
        title: 'SimRail Mapa en Vivo',
        subtitle: 'Elige un servidor para seguir trenes, jefes de circulación y señales en tiempo real.',
        search: 'Buscar servidor…',
        online: 'En línea',
        offline: 'Desconectado',
        enter: 'Entrar al mapa',
        loading: 'Cargando servidores…',
        noResults: 'Ningún servidor coincide con la búsqueda.',
        region: 'Región',
        allRegions: 'Todas',
        remember: 'Recordar mi elección'
    },
    header: {
        drivers: 'maquinistas',
        bots: 'bots',
        boxes: 'puestos',
        gameTime: 'Hora del juego',
        changeServer: 'Cambiar servidor'
    },
    search: {
        title: 'Buscar trenes',
        placeholder: 'Número de tren…',
        hint: 'Empieza a escribir un número de tren.',
        noResults: 'No hay trenes coincidentes.'
    },
    liveView: {
        backToMap: 'Volver al mapa',
        live: 'En vivo',
        notFound: 'Este tren no está circulando',
        notFoundDesc: 'Puede que haya terminado su trayecto o abandonado el servidor.',
        loading: 'Esperando este tren…'
    },
    layers: {
        menuTitle: 'Capas',
        stations: 'Estaciones',
        bots: 'Trenes bot',
        show: 'Mostrar',
        hide: 'Ocultar',
        railwaySignals: 'Señalización (OSM)',
        railwaySpeed: 'Velocidad (OSM)',
        osmCaveat: 'Datos reales de OpenStreetMap — no específicos de SimRail y no totalmente precisos.',
        nonPlayableStations: 'Estaciones no jugables',
        remoteStations: 'Despacho remoto'
    },
    settings: {
        title: 'Ajustes',
        language: 'Idioma',
        appearance: 'Apariencia',
        light: 'Claro',
        dark: 'Oscuro',
        mapStyle: 'Estilo de mapa',
        mapDark: 'Oscuro',
        mapLight: 'Claro',
        mapVoyager: 'Voyager',
        mapTerrain: 'Relieve',
        mapSatellite: 'Satélite',
        mapOpenRailwayMap: 'OpenRailwayMap',
        accent: 'Color de acento',
        sourceCode: 'Código fuente',
        madeBy: 'Creado por'
    },
    train: {
        player: 'Jugador',
        bot: 'Bot',
        xbox: 'Jugador de Xbox',
        xboxDesc: 'Sin perfil de Steam que consultar',
        aiDriver: 'Maquinista IA',
        aiDriverDesc: 'No lo conduce un jugador',
        outsideArea: 'Fuera del área jugable',
        from: 'Desde',
        to: 'Hasta',
        speed: 'Velocidad',
        heading: 'Rumbo',
        nextSignal: 'Próxima señal',
        noSignal: 'No se informa ninguna señal delante de este tren.',
        indicated: 'Indicación',
        distance: 'Distancia',
        timetable: 'Horario',
        noTimetable: 'No hay horario disponible para este tren.',
        consist: 'Composición',
        traction: 'Tracción',
        brakeRegime: 'Régimen de frenado',
        loadWeight: 'Peso de la carga',
        producer: 'Fabricante',
        years: 'Años',
        maxSpeed: 'Velocidad máx.',
        tareWeight: 'Tara',
        requiresDlc: 'Requiere DLC',
        centre: 'Centrar',
        liveView: 'Abrir vista en vivo',
        follow: 'Seguir',
        following: 'Siguiendo',
        delay: 'Retraso',
        onTime: 'Puntual',
        passThrough: 'Paso sin parada',
        technicalStop: 'Parada técnica'
    },
    station: {
        playerDispatcher: 'Jefe de circulación — jugador',
        aiDispatcher: 'Jefe de circulación — IA',
        onDuty: 'De servicio',
        aiBox: 'Puesto operado por la IA',
        aiBoxDesc: 'Libre — un jugador puede tomarlo',
        nearby: 'Trenes cercanos',
        noNearby: 'No hay trenes en 10 km alrededor de esta estación.',
        difficulty: 'Dificultad',
        controlledFrom: 'Controlada desde',
        playerDispatcherTip: 'Este puesto lo controla un jugador real.',
        aiDispatcherTip: 'Este puesto se controla automáticamente.',
        prefixTip: 'Código telegráfico de la estación',
        difficultyTip: 'Qué tan exigente es este puesto de control',
        copyCoords: 'Copiar coordenadas',
        copied: '¡Copiado!',
        prevPhoto: 'Foto anterior',
        nextPhoto: 'Foto siguiente',
        photo: 'Foto'
    },
    signal: {
        stop: 'Parada',
        limit40: '40 km/h',
        limit50: '50 km/h',
        limit60: '60 km/h',
        limit100: '100 km/h',
        limit130: '130 km/h',
        clear: 'Vía libre',
        unknown: 'Desconocido',
        stopDesc: 'Señal en parada. No rebasar.',
        limit40Desc: 'Esta señal limita la velocidad a 40 km/h.',
        limit50Desc: 'Esta señal limita la velocidad a 50 km/h.',
        limit60Desc: 'Esta señal limita la velocidad a 60 km/h.',
        limit100Desc: 'Esta señal limita la velocidad a 100 km/h.',
        limit130Desc: 'Esta señal limita la velocidad a 130 km/h.',
        clearDesc: 'Velocidad de la línea — sin restricción.',
        unknownDesc: 'Sin lectura para esta señal.',
        vmax: 'Velocidad de la línea'
    },
    cargo: {
        label: 'Carga',
        coal: 'Carbón',
        ballast: 'Balasto',
        sand: 'Arena',
        wood: 'Madera',
        petrol: 'Gasolina',
        ethanol: 'Etanol',
        gas: 'Contenedores de gas',
        containers: 'Contenedores',
        other: 'Otra carga'
    },
    common: {
        platform: 'Andén',
        track: 'Vía',
        continuesAs: 'continúa como',
        close: 'Cerrar',
        steamProfile: 'Steam',
        connectionLost: 'Se perdió la conexión con la API de SimRail — reintentando',
        loadingNetwork: 'Cargando la red…'
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/i18n/locales/it.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "it",
    ()=>it
]);
const it = {
    gate: {
        title: 'SimRail Mappa Live',
        subtitle: 'Scegli un server per seguire treni, dirigenti movimento e segnali in tempo reale.',
        search: 'Cerca server…',
        online: 'Online',
        offline: 'Offline',
        enter: 'Vai alla mappa',
        loading: 'Caricamento server…',
        noResults: 'Nessun server corrisponde alla ricerca.',
        region: 'Regione',
        allRegions: 'Tutte',
        remember: 'Ricorda la scelta'
    },
    header: {
        drivers: 'macchinisti',
        bots: 'bot',
        boxes: 'cabine',
        gameTime: 'Ora di gioco',
        changeServer: 'Cambia server'
    },
    search: {
        title: 'Cerca treni',
        placeholder: 'Numero treno…',
        hint: 'Inizia a digitare un numero di treno.',
        noResults: 'Nessun treno corrisponde.'
    },
    liveView: {
        backToMap: 'Torna alla mappa',
        live: 'In diretta',
        notFound: 'Questo treno non è in circolazione',
        notFoundDesc: 'Potrebbe aver terminato la corsa o aver lasciato il server.',
        loading: 'In attesa di questo treno…'
    },
    layers: {
        menuTitle: 'Livelli',
        stations: 'Stazioni',
        bots: 'Treni bot',
        show: 'Mostra',
        hide: 'Nascondi',
        railwaySignals: 'Segnalamento (OSM)',
        railwaySpeed: 'Velocità (OSM)',
        osmCaveat: 'Dati reali di OpenStreetMap — non specifici di SimRail e non del tutto accurati.',
        nonPlayableStations: 'Stazioni non giocabili',
        remoteStations: 'Comando remoto'
    },
    settings: {
        title: 'Impostazioni',
        language: 'Lingua',
        appearance: 'Aspetto',
        light: 'Chiaro',
        dark: 'Scuro',
        mapStyle: 'Stile mappa',
        mapDark: 'Scura',
        mapLight: 'Chiara',
        mapVoyager: 'Voyager',
        mapTerrain: 'Rilievo',
        mapSatellite: 'Satellite',
        mapOpenRailwayMap: 'OpenRailwayMap',
        accent: 'Colore accento',
        sourceCode: 'Codice sorgente',
        madeBy: 'Creato da'
    },
    train: {
        player: 'Giocatore',
        bot: 'Bot',
        xbox: 'Giocatore Xbox',
        xboxDesc: 'Nessun profilo Steam da recuperare',
        aiDriver: 'Macchinista IA',
        aiDriverDesc: 'Non guidato da un giocatore',
        outsideArea: 'Fuori dall’area giocabile',
        from: 'Da',
        to: 'A',
        speed: 'Velocità',
        heading: 'Direzione',
        nextSignal: 'Segnale successivo',
        noSignal: 'Nessun segnale segnalato davanti a questo treno.',
        indicated: 'Indicazione',
        distance: 'Distanza',
        timetable: 'Orario',
        noTimetable: 'Nessun orario disponibile per questo treno.',
        consist: 'Composizione',
        traction: 'Trazione',
        brakeRegime: 'Regime di frenatura',
        loadWeight: 'Peso del carico',
        producer: 'Costruttore',
        years: 'Anni',
        maxSpeed: 'Velocità max.',
        tareWeight: 'Tara',
        requiresDlc: 'Richiede DLC',
        centre: 'Centra',
        liveView: 'Apri vista dal vivo',
        follow: 'Segui',
        following: 'In corso',
        delay: 'Ritardo',
        onTime: 'In orario',
        passThrough: 'Transito',
        technicalStop: 'Sosta tecnica'
    },
    station: {
        playerDispatcher: 'Dirigente — giocatore',
        aiDispatcher: 'Dirigente — IA',
        onDuty: 'In servizio',
        aiBox: 'Cabina gestita dall’IA',
        aiBoxDesc: 'Libera — un giocatore può subentrare',
        nearby: 'Treni nelle vicinanze',
        noNearby: 'Nessun treno entro 10 km da questa stazione.',
        difficulty: 'Difficoltà',
        controlledFrom: 'Comandata da',
        playerDispatcherTip: 'Questa cabina è gestita da un giocatore reale.',
        aiDispatcherTip: 'Questa cabina è gestita automaticamente.',
        prefixTip: 'Codice telegrafico della stazione',
        difficultyTip: 'Quanto è impegnativa questa postazione',
        copyCoords: 'Copia coordinate',
        copied: 'Copiato!',
        prevPhoto: 'Foto precedente',
        nextPhoto: 'Foto successiva',
        photo: 'Foto'
    },
    signal: {
        stop: 'Arresto',
        limit40: '40 km/h',
        limit50: '50 km/h',
        limit60: '60 km/h',
        limit100: '100 km/h',
        limit130: '130 km/h',
        clear: 'Via libera',
        unknown: 'Sconosciuto',
        stopDesc: 'Segnale a via impedita. Non superare.',
        limit40Desc: 'Questo segnale limita la velocità a 40 km/h.',
        limit50Desc: 'Questo segnale limita la velocità a 50 km/h.',
        limit60Desc: 'Questo segnale limita la velocità a 60 km/h.',
        limit100Desc: 'Questo segnale limita la velocità a 100 km/h.',
        limit130Desc: 'Questo segnale limita la velocità a 130 km/h.',
        clearDesc: 'Velocità di linea — nessuna restrizione.',
        unknownDesc: 'Nessuna lettura per questo segnale.',
        vmax: 'Velocità di linea'
    },
    cargo: {
        label: 'Carico',
        coal: 'Carbone',
        ballast: 'Pietrisco',
        sand: 'Sabbia',
        wood: 'Legname',
        petrol: 'Benzina',
        ethanol: 'Etanolo',
        gas: 'Container di gas',
        containers: 'Container',
        other: 'Altro carico'
    },
    common: {
        platform: 'Marciapiede',
        track: 'Binario',
        continuesAs: 'prosegue come',
        close: 'Chiudi',
        steamProfile: 'Steam',
        connectionLost: 'Connessione all’API SimRail persa — nuovo tentativo',
        loadingNetwork: 'Caricamento della rete…'
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/i18n/locales/ru.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ru",
    ()=>ru
]);
const ru = {
    gate: {
        title: 'SimRail Живая Карта',
        subtitle: 'Выбери сервер, чтобы следить за поездами, дежурными и светофорами в реальном времени.',
        search: 'Поиск сервера…',
        online: 'В сети',
        offline: 'Не в сети',
        enter: 'Перейти к карте',
        loading: 'Загрузка серверов…',
        noResults: 'Ни один сервер не соответствует поиску.',
        region: 'Регион',
        allRegions: 'Все',
        remember: 'Запомнить выбор'
    },
    header: {
        drivers: 'машинистов',
        bots: 'ботов',
        boxes: 'постов',
        gameTime: 'Игровое время',
        changeServer: 'Сменить сервер'
    },
    search: {
        title: 'Поиск поездов',
        placeholder: 'Номер поезда…',
        hint: 'Начните вводить номер поезда.',
        noResults: 'Поезда не найдены.'
    },
    liveView: {
        backToMap: 'Назад к карте',
        live: 'В реальном времени',
        notFound: 'Этот поезд сейчас не в пути',
        notFoundDesc: 'Возможно, он завершил рейс или покинул сервер.',
        loading: 'Ожидание этого поезда…'
    },
    layers: {
        menuTitle: 'Слои',
        stations: 'Станции',
        bots: 'Поезда ботов',
        show: 'Показать',
        hide: 'Скрыть',
        railwaySignals: 'Сигнализация (OSM)',
        railwaySpeed: 'Скорость (OSM)',
        osmCaveat: 'Реальные данные OpenStreetMap — не относятся к SimRail и не полностью точны.',
        nonPlayableStations: 'Недоступные станции',
        remoteStations: 'Дистанционное управление'
    },
    settings: {
        title: 'Настройки',
        language: 'Язык',
        appearance: 'Оформление',
        light: 'Светлая',
        dark: 'Тёмная',
        mapStyle: 'Стиль карты',
        mapDark: 'Тёмная',
        mapLight: 'Светлая',
        mapVoyager: 'Voyager',
        mapTerrain: 'Рельеф',
        mapSatellite: 'Спутник',
        mapOpenRailwayMap: 'OpenRailwayMap',
        accent: 'Акцентный цвет',
        sourceCode: 'Исходный код',
        madeBy: 'Создано'
    },
    train: {
        player: 'Игрок',
        bot: 'Бот',
        xbox: 'Игрок Xbox',
        xboxDesc: 'Нет профиля Steam',
        aiDriver: 'Машинист ИИ',
        aiDriverDesc: 'Поездом управляет не игрок',
        outsideArea: 'Вне игровой зоны',
        from: 'Откуда',
        to: 'Куда',
        speed: 'Скорость',
        heading: 'Направление',
        nextSignal: 'Ближайший светофор',
        noSignal: 'Перед этим поездом светофор не сообщён.',
        indicated: 'Показание',
        distance: 'Расстояние',
        timetable: 'Расписание',
        noTimetable: 'Для этого поезда расписание недоступно.',
        consist: 'Состав',
        traction: 'Тяга',
        brakeRegime: 'Режим торможения',
        loadWeight: 'Масса груза',
        producer: 'Производитель',
        years: 'Годы выпуска',
        maxSpeed: 'Макс. скорость',
        tareWeight: 'Собственная масса',
        requiresDlc: 'Требуется DLC',
        centre: 'Центрировать',
        liveView: 'Открыть live-просмотр',
        follow: 'Следить',
        following: 'Слежение',
        delay: 'Опоздание',
        onTime: 'По расписанию',
        passThrough: 'Проследование',
        technicalStop: 'Техническая остановка'
    },
    station: {
        playerDispatcher: 'Дежурный — игрок',
        aiDispatcher: 'Дежурный — ИИ',
        onDuty: 'На дежурстве',
        aiBox: 'Пост обслуживает ИИ',
        aiBoxDesc: 'Свободен — игрок может занять',
        nearby: 'Поезда рядом',
        noNearby: 'В радиусе 10 км от станции поездов нет.',
        difficulty: 'Сложность',
        controlledFrom: 'Управляется из',
        playerDispatcherTip: 'Этим постом управляет реальный игрок.',
        aiDispatcherTip: 'Этот пост управляется автоматически.',
        prefixTip: 'Телеграфный код станции',
        difficultyTip: 'Насколько сложен этот диспетчерский пост',
        copyCoords: 'Копировать координаты',
        copied: 'Скопировано!',
        prevPhoto: 'Предыдущее фото',
        nextPhoto: 'Следующее фото',
        photo: 'Фото'
    },
    signal: {
        stop: 'Стой',
        limit40: '40 км/ч',
        limit50: '50 км/ч',
        limit60: '60 км/ч',
        limit100: '100 км/ч',
        limit130: '130 км/ч',
        clear: 'Свободно',
        unknown: 'Неизвестно',
        stopDesc: 'Светофор показывает «Стой». Проезд запрещён.',
        limit40Desc: 'Этот светофор ограничивает скорость до 40 км/ч.',
        limit50Desc: 'Этот светофор ограничивает скорость до 50 км/ч.',
        limit60Desc: 'Этот светофор ограничивает скорость до 60 км/ч.',
        limit100Desc: 'Этот светофор ограничивает скорость до 100 км/ч.',
        limit130Desc: 'Этот светофор ограничивает скорость до 130 км/ч.',
        clearDesc: 'Скорость перегона — без ограничений.',
        unknownDesc: 'Для этого светофора нет данных.',
        vmax: 'Скорость перегона'
    },
    cargo: {
        label: 'Груз',
        coal: 'Уголь',
        ballast: 'Щебень',
        sand: 'Песок',
        wood: 'Древесина',
        petrol: 'Бензин',
        ethanol: 'Этанол',
        gas: 'Газовые контейнеры',
        containers: 'Контейнеры',
        other: 'Другой груз'
    },
    common: {
        platform: 'Платформа',
        track: 'Путь',
        continuesAs: 'следует далее как',
        close: 'Закрыть',
        steamProfile: 'Steam',
        connectionLost: 'Потеряна связь с API SimRail — повтор',
        loadingNetwork: 'Загрузка сети…'
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/i18n/locales/zh.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "zh",
    ()=>zh
]);
const zh = {
    gate: {
        title: 'SimRail 实时地图',
        subtitle: '选择一个服务器，实时追踪列车、调度员和信号机。',
        search: '搜索服务器…',
        online: '在线',
        offline: '离线',
        enter: '进入地图',
        loading: '正在加载服务器…',
        noResults: '没有符合搜索条件的服务器。',
        region: '区域',
        allRegions: '全部',
        remember: '记住我的选择'
    },
    header: {
        drivers: '司机',
        bots: '机器人',
        boxes: '信号楼',
        gameTime: '游戏时间',
        changeServer: '切换服务器'
    },
    search: {
        title: '搜索列车',
        placeholder: '列车号…',
        hint: '开始输入列车号。',
        noResults: '没有匹配的列车。'
    },
    liveView: {
        backToMap: '返回地图',
        live: '实时',
        notFound: '该列车目前未在运行',
        notFoundDesc: '可能已完成行程或已离开服务器。',
        loading: '正在等待该列车…'
    },
    layers: {
        menuTitle: '图层',
        stations: '车站',
        bots: '机器人列车',
        show: '显示',
        hide: '隐藏',
        railwaySignals: '信号 (OSM)',
        railwaySpeed: '速度 (OSM)',
        osmCaveat: '真实世界 OpenStreetMap 数据 — 并非 SimRail 专属，也不完全准确。',
        nonPlayableStations: '不可用车站',
        remoteStations: '远程调度'
    },
    settings: {
        title: '设置',
        language: '语言',
        appearance: '外观',
        light: '浅色',
        dark: '深色',
        mapStyle: '地图样式',
        mapDark: '深色',
        mapLight: '浅色',
        mapVoyager: 'Voyager',
        mapTerrain: '地形',
        mapSatellite: '卫星',
        mapOpenRailwayMap: 'OpenRailwayMap',
        accent: '强调色',
        sourceCode: '源代码',
        madeBy: '制作者'
    },
    train: {
        player: '玩家',
        bot: '机器人',
        xbox: 'Xbox 玩家',
        xboxDesc: '无 Steam 资料可查询',
        aiDriver: 'AI 司机',
        aiDriverDesc: '并非由玩家驾驶',
        outsideArea: '在可玩区域之外',
        from: '始发',
        to: '终到',
        speed: '速度',
        heading: '方向',
        nextSignal: '前方信号机',
        noSignal: '该列车前方未报告信号机。',
        indicated: '指示',
        distance: '距离',
        timetable: '时刻表',
        noTimetable: '该列车没有可用的时刻表。',
        consist: '编组',
        traction: '牵引',
        brakeRegime: '制动方式',
        loadWeight: '载重',
        producer: '制造商',
        years: '生产年份',
        maxSpeed: '最高速度',
        tareWeight: '自重',
        requiresDlc: '需要 DLC',
        centre: '居中',
        liveView: '打开实时视图',
        follow: '跟随',
        following: '跟随中',
        delay: '晚点',
        onTime: '准点',
        passThrough: '通过不停车',
        technicalStop: '技术停车'
    },
    station: {
        playerDispatcher: '调度员 — 玩家',
        aiDispatcher: '调度员 — AI',
        onDuty: '值班中',
        aiBox: '信号楼由 AI 操作',
        aiBoxDesc: '空缺 — 玩家可以接管',
        nearby: '附近列车',
        noNearby: '该车站 10 公里范围内没有列车。',
        difficulty: '难度',
        controlledFrom: '调度来自',
        playerDispatcherTip: '该信号楼由真实玩家操作。',
        aiDispatcherTip: '该信号楼由系统自动操作。',
        prefixTip: '车站电报代码',
        difficultyTip: '该调度岗位的难度',
        copyCoords: '复制坐标',
        copied: '已复制！',
        prevPhoto: '上一张照片',
        nextPhoto: '下一张照片',
        photo: '照片'
    },
    signal: {
        stop: '停车',
        limit40: '40 km/h',
        limit50: '50 km/h',
        limit60: '60 km/h',
        limit100: '100 km/h',
        limit130: '130 km/h',
        clear: '通行',
        unknown: '未知',
        stopDesc: '信号机显示停车，禁止越过。',
        limit40Desc: '该信号机将速度限制为 40 km/h。',
        limit50Desc: '该信号机将速度限制为 50 km/h。',
        limit60Desc: '该信号机将速度限制为 60 km/h。',
        limit100Desc: '该信号机将速度限制为 100 km/h。',
        limit130Desc: '该信号机将速度限制为 130 km/h。',
        clearDesc: '按线路速度运行 — 无限制。',
        unknownDesc: '该信号机没有读数。',
        vmax: '线路速度'
    },
    cargo: {
        label: '货物',
        coal: '煤炭',
        ballast: '道砟',
        sand: '砂石',
        wood: '木材',
        petrol: '汽油',
        ethanol: '乙醇',
        gas: '气体罐箱',
        containers: '集装箱',
        other: '其他货物'
    },
    common: {
        platform: '站台',
        track: '股道',
        continuesAs: '续行为',
        close: '关闭',
        steamProfile: 'Steam',
        connectionLost: '与 SimRail API 的连接中断 — 正在重试',
        loadingNetwork: '正在加载路网…'
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/i18n/index.tsx [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "I18nProvider",
    ()=>I18nProvider,
    "useI18n",
    ()=>useI18n,
    "useT",
    ()=>useT
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n/types.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$en$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n/locales/en.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$pl$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n/locales/pl.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$de$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n/locales/de.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$cs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n/locales/cs.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$uk$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n/locales/uk.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$fr$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n/locales/fr.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$es$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n/locales/es.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$it$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n/locales/it.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$ru$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n/locales/ru.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$zh$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n/locales/zh.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
const DICTIONARIES = {
    en: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$en$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["en"],
    pl: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$pl$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pl"],
    de: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$de$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["de"],
    cs: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$cs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cs"],
    uk: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$uk$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["uk"],
    fr: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$fr$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fr"],
    es: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$es$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["es"],
    it: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$it$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["it"],
    ru: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$ru$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ru"],
    zh: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$locales$2f$zh$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["zh"]
};
const STORAGE_KEY = 'simrail-map:locale';
const I18nContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function isLocale(value) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LOCALES"].some((l)=>l.code === value);
}
/** Picks the closest supported locale from the browser's preference list. */ function detectLocale() {
    if (typeof navigator === 'undefined') return 'en';
    for (const tag of navigator.languages ?? [
        navigator.language
    ]){
        const base = tag.split('-')[0]?.toLowerCase() ?? '';
        if (isLocale(base)) return base;
    }
    return 'en';
}
function I18nProvider({ children }) {
    _s();
    // Always start at 'en' so server and first client render agree; the stored or
    // detected locale is applied in an effect to avoid a hydration mismatch.
    const [locale, setLocaleState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('en');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "I18nProvider.useEffect": ()=>{
            const stored = window.localStorage.getItem(STORAGE_KEY);
            setLocaleState(stored && isLocale(stored) ? stored : detectLocale());
        }
    }["I18nProvider.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "I18nProvider.useEffect": ()=>{
            document.documentElement.lang = locale;
        }
    }["I18nProvider.useEffect"], [
        locale
    ]);
    const setLocale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "I18nProvider.useCallback[setLocale]": (code)=>{
            setLocaleState(code);
            window.localStorage.setItem(STORAGE_KEY, code);
        }
    }["I18nProvider.useCallback[setLocale]"], []);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "I18nProvider.useMemo[value]": ()=>({
                locale,
                t: DICTIONARIES[locale],
                setLocale
            })
    }["I18nProvider.useMemo[value]"], [
        locale,
        setLocale
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(I18nContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/lib/i18n/index.tsx",
        lineNumber: 68,
        columnNumber: 10
    }, this);
}
_s(I18nProvider, "PCjUfrJKAPQbtStz8pWn61VOi/U=");
_c = I18nProvider;
function useI18n() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(I18nContext);
    if (!context) throw new Error('useI18n must be used inside <I18nProvider>');
    return context;
}
_s1(useI18n, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
function useT() {
    _s2();
    return useI18n().t;
}
_s2(useT, "6S7w3lED6SJPQav7/pq1n53b1Uc=", false, function() {
    return [
        useI18n
    ];
});
var _c;
__turbopack_context__.k.register(_c, "I18nProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/i18n/index.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "I18nProvider",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["I18nProvider"],
    "LOCALES",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LOCALES"],
    "useI18n",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useI18n"],
    "useT",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useT"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/i18n/index.tsx [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n/types.ts [app-client] (ecmascript)");
}),
"[project]/src/lib/theme/index.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ACCENT_PRESETS",
    ()=>ACCENT_PRESETS,
    "DEFAULT_ACCENT",
    ()=>DEFAULT_ACCENT,
    "MAP_STYLES",
    ()=>MAP_STYLES,
    "ThemeProvider",
    ()=>ThemeProvider,
    "useTheme",
    ()=>useTheme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
const MAP_STYLES = {
    dark: {
        id: 'dark',
        url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        filter: 'brightness(0.85) saturate(0.75)',
        background: '#0a0a0a',
        isLight: false
    },
    light: {
        id: 'light',
        url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        filter: 'saturate(0.9)',
        background: '#f5f5f5',
        isLight: true
    },
    voyager: {
        id: 'voyager',
        url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        filter: 'none',
        background: '#eae5de',
        isLight: true
    },
    terrain: {
        id: 'terrain',
        url: 'https://tile.opentopomap.org/{z}/{x}/{y}.png',
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)',
        filter: 'saturate(0.85)',
        background: '#e8e3d8',
        isLight: true
    },
    satellite: {
        id: 'satellite',
        // Esri's free World Imagery — the standard no-API-key satellite basemap
        // for Leaflet. Note the tile path order: Esri serves z/y/x, not z/x/y.
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        attribution: '&copy; <a href="https://www.esri.com/">Esri</a>, Maxar, Earthstar Geographics, and the GIS community',
        filter: 'brightness(0.9)',
        background: '#0a0a0a',
        isLight: false
    },
    openrailwaymap: {
        id: 'openrailwaymap',
        // Same light base openrailwaymap.org itself composites its overlay onto.
        url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        overlayUrl: 'https://{s}.tiles.openrailwaymap.org/standard/{z}/{x}/{y}.png',
        overlayAttribution: '&copy; <a href="https://www.openrailwaymap.org/">OpenRailwayMap</a>',
        filter: 'saturate(0.9)',
        background: '#f5f5f5',
        isLight: true
    }
};
const ACCENT_PRESETS = [
    {
        id: 'sky',
        hex: '#38bdf8'
    },
    {
        id: 'emerald',
        hex: '#34d399'
    },
    {
        id: 'violet',
        hex: '#a78bfa'
    },
    {
        id: 'amber',
        hex: '#fbbf24'
    },
    {
        id: 'rose',
        hex: '#fb7185'
    },
    {
        id: 'cyan',
        hex: '#22d3ee'
    }
];
const DEFAULT_ACCENT = ACCENT_PRESETS[0].hex;
const ThemeContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
const KEYS = {
    mode: 'simrail-map:theme',
    map: 'simrail-map:mapstyle',
    accent: 'simrail-map:accent'
};
const HEX_PATTERN = /^#[0-9a-f]{6}$/i;
function ThemeProvider({ children }) {
    _s();
    const [mode, setModeState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('dark');
    const [mapStyle, setMapStyleState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('openrailwaymap');
    const [accent, setAccentState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(DEFAULT_ACCENT);
    // Read persisted preferences after mount — see the note in I18nProvider.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ThemeProvider.useEffect": ()=>{
            const storedMode = window.localStorage.getItem(KEYS.mode);
            const storedMap = window.localStorage.getItem(KEYS.map);
            const storedAccent = window.localStorage.getItem(KEYS.accent);
            const resolvedMode = storedMode === 'light' || storedMode === 'dark' ? storedMode : window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
            setModeState(resolvedMode);
            if (storedMap && storedMap in MAP_STYLES) {
                setMapStyleState(storedMap);
            }
            // else: keep the `openrailwaymap` default from useState above — it reads
            // fine in both UI themes since it's a light basemap with a bold overlay,
            // so there's no need to branch on `resolvedMode` here.
            if (storedAccent && HEX_PATTERN.test(storedAccent)) setAccentState(storedAccent);
        }
    }["ThemeProvider.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ThemeProvider.useEffect": ()=>{
            const root = document.documentElement;
            root.classList.toggle('dark', mode === 'dark');
            root.classList.toggle('light', mode === 'light');
            root.style.colorScheme = mode;
        }
    }["ThemeProvider.useEffect"], [
        mode
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ThemeProvider.useEffect": ()=>{
            document.documentElement.style.setProperty('--accent-color', accent);
        }
    }["ThemeProvider.useEffect"], [
        accent
    ]);
    const setMode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ThemeProvider.useCallback[setMode]": (next)=>{
            setModeState(next);
            window.localStorage.setItem(KEYS.mode, next);
        }
    }["ThemeProvider.useCallback[setMode]"], []);
    const setMapStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ThemeProvider.useCallback[setMapStyle]": (next)=>{
            setMapStyleState(next);
            window.localStorage.setItem(KEYS.map, next);
        }
    }["ThemeProvider.useCallback[setMapStyle]"], []);
    const setAccent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ThemeProvider.useCallback[setAccent]": (hex)=>{
            if (!HEX_PATTERN.test(hex)) return;
            setAccentState(hex);
            window.localStorage.setItem(KEYS.accent, hex);
        }
    }["ThemeProvider.useCallback[setAccent]"], []);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ThemeProvider.useMemo[value]": ()=>({
                mode,
                mapStyle,
                accent,
                setMode,
                setMapStyle,
                setAccent
            })
    }["ThemeProvider.useMemo[value]"], [
        mode,
        mapStyle,
        accent,
        setMode,
        setMapStyle,
        setAccent
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ThemeContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/lib/theme/index.tsx",
        lineNumber: 191,
        columnNumber: 10
    }, this);
}
_s(ThemeProvider, "6OOmM0cke8hErre6oxqqh1fpy5w=");
_c = ThemeProvider;
function useTheme() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ThemeContext);
    if (!context) throw new Error('useTheme must be used inside <ThemeProvider>');
    return context;
}
_s1(useTheme, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "ThemeProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_lib_1kq8w3-._.js.map