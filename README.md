# Allenamento Marco

App Android offline per la gestione della scheda di allenamento.

- Nome: **Allenamento Marco**
- Android application ID: `it.marco.schedaallenamento`
- Sorgenti web usate da Capacitor: cartella `www/`
- Dati degli allenamenti: salvati sul dispositivo; nessun vecchio archivio viene importato.
- Illustrazioni: `www/exercises.svg` (SVG locale, disponibile anche offline).

## Compilare l'APK

La compilazione è automatizzata con GitHub Actions e non richiede Android Studio né installazioni sul PC.

1. Aprire la scheda **Actions** della repository.
2. Se richiesto, abilitare i workflow.
3. Selezionare **Build Android APK** e premere **Run workflow**, oppure attendere il build automatico dopo un push su `main`.
4. Aprire l'esecuzione completata e scaricare l'artefatto **Allenamento-Marco-debug-apk**.

Il workflow genera un APK debug installabile per i test. Non è una build firmata per la pubblicazione su Play Store.

La compilazione usa runner GitHub-hosted e installa Node, Java e le dipendenze durante il job. Non serve un file `package-lock.json` preesistente.

## Revisione scheda allenamento

La scheda predefinita è stata rivista mantenendo 4 giornate, 22 voci e gli stessi valori di serie, ripetizioni e recupero per gli esercizi mantenuti.

- **G1 – Spinta:** petto, deltoidi laterali e tricipiti.
- **G2 – Trazione:** dorsali, rematore, deltoidi posteriori e bicipiti.
- **G3 – Gambe e core:** hack squat, stacco rumeno, leg curl, polpacci e addome.
- **G4 – Parte superiore B:** richiamo per petto, dorsali, spalle, braccia e quadricipiti.

La pressa è stata sostituita dallo stacco rumeno per introdurre un movimento di hip hinge e completare il lavoro della catena posteriore. Il pullover ai cavi nel quarto giorno aggiunge un secondo stimolo per i dorsali; la leg extension aggiunge un richiamo per i quadricipiti. La panca piana è stata resa una scelta univoca (manubri), così come gli altri esercizi con alternative biomeccanicamente differenti.

Le illustrazioni SVG sono state ridisegnate con attrezzi, posizioni e direzioni di movimento più riconoscibili; il tocco apre la versione ingrandita. Le indicazioni testuali sotto ogni esercizio descrivono i principali punti tecnici.

La nuova scheda usa una chiave locale versionata (scheda.marco.days.v3): al primo avvio della nuova versione viene caricata la scheda aggiornata. Lo storico dei carichi resta nella chiave separata e non viene cancellato.
