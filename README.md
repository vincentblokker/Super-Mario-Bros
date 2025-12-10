# README.md

## Project: Browser Mario Bros Remake

### Overzicht

Dit project is een faithful remake van de klassieke NES-game *Mario Bros.*, maar volledig speelbaar in de browser. De game behoudt de originele 2D-platform mechanics, levels en gameplay-elementen, maar is geoptimaliseerd voor moderne webtechnologieën. Het draait op een Hetzner CAX21 server en is gebouwd met Angular (van Google) als frontend-framework, ondersteund door Gemini 3.0 AI voor asset-generatie en optimalisaties waar nodig.

**Doel:** Een nostalgische ervaring bieden aan fans van retro-games, toegankelijk via elke moderne browser zonder downloads.

### Technische Stack

- **Frontend:** Angular (Google's open-source framework voor single-page applications) voor de game logic, UI en rendering.
- **AI Ondersteuning:** Gemini 3.0 (Google's AI-model) als *development assistant* voor code generatie, refactoring en asset variaties.
- **Graphics & Assets:**
  - Sprites: Gedownload van [The Spriters Resource](https://www.spriters-resource.com) (NES Mario Bros. sprite sheets).
  - Sounds: Audio-assets van [Sounds Resource](https://sounds.spriters-resource.com) (originele NES SFX en muziek).
- **Rendering:** HTML5 Canvas met WebGL-ondersteuning voor soepele 2D-animaties.
- **Hosting:** Hetzner CAX21 dedicated server (met NGINX voor statische assets en serving).
- **Build Tools:** Angular CLI voor development en builds; npm/yarn voor package management.
- **Andere:** TypeScript voor type-safety, RxJS voor reactive programming.
- **Project Structuur:**

  ```
  src/
  ├── app/
  │   ├── core/           # Singleton services (Audio, Input)
  │   ├── game-engine/    # Game Loop, Physics, Entities (Framework agnostic logic)
  │   ├── features/       # Angular comp. (GameComponent, HUD, Menu)
  │   ├── shared/         # Utilities, constants
  │   └── state/          # NgRx store (Meta state)
  ├── assets/             # Images, sounds
  └── environments/
  ```

### Installatie & Setup

1. **Prerequisites:**
   - Node.js (v18+) en npm geïnstalleerd.
   - Angular CLI: `npm install -g @angular/cli`.
   - Git voor cloning.

2. **Clonen en Installeren:**

   ```
   git clone <jouw-repo-url>
   cd browser-mario-bros-remake
   npm install
   ```

3. **Development Server Starten:**

   ```
   ng serve
   ```

   Open `http://localhost:4200` in je browser om te spelen.

4. **Build voor Productie:**

   ```
   ng build --prod
   ```

   De geoptimaliseerde assets staan in de `dist/` folder. Upload deze naar je Hetzner CAX21 server via SFTP/SCP.

5. **Deployment op Hetzner CAX21:**
   - Configureer NGINX als reverse proxy voor statische files.
   - Voorbeeld NGINX config (`/etc/nginx/sites-available/mario`):

     ```
     server {
         listen 80;
         server_name jouwdomein.com;

         root /var/www/mario/dist/browser-mario-bros-remake;
         index index.html;

         location / {
             try_files $uri $uri/ /index.html;
         }
     }
     ```

   - Herstart NGINX: `sudo systemctl restart nginx`.
   - Zorg voor HTTPS met Let's Encrypt (Certbot).

### Gameplay

- **Controls:** Arrow keys of WASD voor beweging; Space voor jump; Ctrl voor fire/coin block.
- **Levels:** 8 originele levels + bonus coin heaven stages.
- **Features:**
  - Single-player (Mario only, met optionele Luigi unlock).
  - Pixel-perfect retro graphics (16x16 sprites).
  - Authentic physics (gravity, collision detection).
  - Local storage voor high scores.
- **Browser Compatibiliteit:** Chrome, Firefox, Safari, Edge (ES6+ support).

### Bijdragen

- Fork de repo en maak een pull request.
- Volg Angular style guide.
- Test op verschillende browsers.

### Licentie

MIT License. Assets zijn fan-made recreaties; respecteer Nintendo's IP voor niet-commercieel gebruik.

### Contact

- Ontwikkelaar: [Jouw Naam]
- Issues: Open een ticket op GitHub.

---

*Laatste update: December 10, 2025*
