# PRD: Super Mario Bros (NES Remake)

## 1. Inleiding

### 1.1 Doel van het Document

Dit PRD beschrijft de eisen voor een browser-based remake van *Super Mario Bros.* (NES, 1985). Het doel is een pixel-perfect side-scrolling platformer te bouwen met Angular, draaiend op moderne browsers.

### 1.2 Scope

- **In Scope:** World 1 (1-1 t/m 1-4), Side-scrolling engine, Mario physics, Power-up systeem.
- **Out of Scope:** World 2-8, Multiplayer, Level Editor.

### 1.3 Doelgroep

- Retro-gamers en Angular developers.

## 2. Functionele Eisen

### 2.1 Core Gameplay

- **Genre:** Side-scrolling 2D Platformer.
- **Controls:** Links/Rechts lopen, Springen (variable hoohte), Rennen (B-button).
- **Physics:** AABB Collision, Momentum-based movement (acceleratie/frictie).

### 2.2 Entities & World

- **Player:** Small Mario, Super Mario (Mushroom), Fire Mario (Flower).
- **Enemies:** Goomba, Koopa Troopa, Piranha Plant, Bowser (1-4).
- **Interactive:** Bricks (break/bonk), ? Blocks (coins/items), Pipes (teleport), Flagpole (level end).
- **Items:** Super Mushroom (Groeien), Fire Flower (Schieten), Starman (Onsterfelijkheid), 1-Up Mushroom.

### 2.3 Levels

- **World 1-1:** Overworld (Basic tutorial).
- **World 1-2:** Underground (Blue/Dark theme, warp zones).
- **World 1-3:** Athletics (Moving platforms/Tree tops).
- **World 1-4:** Castle (Bowser fight).

## 3. Niet-Functionele Eisen

- **Performance:** Stabiele 60 FPS via `requestAnimationFrame` en Canvas API.
- **Assets:** Original NES graphics en sounds (reeds aanwezig).
- **Tech Stack:** Angular + TypeScript + Custom Game Engine (geen zware 3rd party game libs).

## 4. Technische Specificaties

### 4.1 Architectuur

- **Game Loop:** Los van Angular change detection.
- **Rendering:** Tile-based rendering (optimalisatie: render alleen viewport + buffer).
- **State:** Hybrid (GameLoop voor physics, NgRx voor HUD/Score).

### 4.2 Folder Structure & Assets

- **Sprites:** `assets/sprites/` (Sprite sheets).
- **Audio:** `assets/sounds/` (WAV/MP3).
- **Mapping:** JSON map definitions voor levels.

## 5. Bijlagen

- Assets locatie: `src/assets/`
