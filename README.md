# Allenamento Marco

App Android offline per la gestione della scheda di allenamento.

- Nome: **Allenamento Marco**
- Android application ID: `it.marco.schedaallenamento`
- Sorgenti web usate da Capacitor: cartella `web/`
- Dati degli allenamenti: salvati sul dispositivo; nessun vecchio archivio viene importato.
- Illustrazioni: `web/exercises.svg` (SVG locale, disponibile anche offline).

## Compilare l'APK

La compilazione viene eseguita tramite **Codemagic**; non servono Android Studio né installazioni sul PC.

1. Aprire Codemagic e selezionare **Allenamento Marco**.
2. Scegliere il workflow **Allenamento Marco - Android APK** sul branch `main`.
3. Premere **Start new build**.
4. A build completata, scaricare l'APK debug dagli artefatti.

Il workflow installa Node e Java, genera il progetto Android con Capacitor e compila `app-debug.apk`. È una build debug per installazione e test, non una release firmata per Play Store.

## Revisione scheda allenamento

La scheda predefinita è stata rivista mantenendo 4 giornate, 22 voci e gli stessi valori di serie, ripetizioni e recupero per gli esercizi mantenuti.

- **G1 – Spinta:** petto, deltoidi laterali e tricipiti.
- **G2 – Trazione:** dorsali, rematore, deltoidi posteriori e bicipiti.
- **G3 – Gambe e core:** hack squat, stacco rumeno, leg curl, polpacci e addome.
- **G4 – Parte superiore B:** richiamo per petto, dorsali, spalle, braccia e quadricipiti.

La pressa è stata sostituita dallo stacco rumeno per introdurre un movimento di hip hinge e completare il lavoro della catena posteriore. Il pullover ai cavi nel quarto giorno aggiunge un secondo stimolo per i dorsali; la leg extension aggiunge un richiamo per i quadricipiti. La panca piana è stata resa una scelta univoca (manubri), così come gli altri esercizi con alternative biomeccanicamente differenti.

Le illustrazioni SVG sono state ridisegnate con attrezzi, posizioni e direzioni di movimento più riconoscibili; il tocco apre la versione ingrandita. Le indicazioni testuali sotto ogni esercizio descrivono i principali punti tecnici.

La nuova scheda usa una chiave locale versionata (scheda.marco.days.v3): al primo avvio della nuova versione viene caricata la scheda aggiornata. Lo storico dei carichi resta nella chiave separata e non viene cancellato.
