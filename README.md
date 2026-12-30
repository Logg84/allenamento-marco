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
