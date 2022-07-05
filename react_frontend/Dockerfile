# Definieren des Basis Docker Images
FROM node:lts-alpine

# Erstellen des Anwendungsverzeichnisses
WORKDIR /var/frontendapp

# Kopieren der Quelltextdateien
COPY . .

# Installieren der Abhängigkeiten
RUN npm i

# Freigeben des Ports, unter dem der 
# Express-Server läuft
EXPOSE 10124

# Starten des definierten npm-Scripts
RUN [ "npm", "run", "build" ]
CMD [ "npm", "run", "start" ]
# Alternativ Starten im Debug-Modus
# CMD [ "npm", "start:debug" ]