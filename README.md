# Allenamento Marco

Applicazione di allenamento offline per Android, basata sull'applicazione web originale e impacchettata con Capacitor.

- Nome Android: **Allenamento Marco**
- Application ID: `it.marco.schedaallenamento`
- Dati: salvati localmente sul dispositivo tramite `localStorage`.
- I vecchi dati non vengono importati: l'app parte con archivio allenamenti vuoto e scheda predefinita.
- Build APK tramite GitHub Actions.

## Creazione APK

Ogni push sul branch `main` avvia la compilazione. È possibile avviarla anche manualmente dalla scheda **Actions**. Al termine, scaricare l'artefatto **Allenamento-Marco-debug-apk**.

L'APK debug è destinato all'installazione e ai test. Per la distribuzione pubblica su Play Store servirà successivamente una build firmata release.
