# 🐟 MolaGotchi

A goofy, derpy, Tamagotchi-style **Sunfish virtual pet** built with React Native + Expo!

Take care of the silliest creature in the ocean: feed it, clean its tank, let it nap, and keep it entertained. But be careful… Mola are famously clumsy. Ignore it for too long and it might “ascend into Maximum Goofiness.” 💀✨
(Don’t worry — you’ll get a new egg!)

---

## 🌞 What is MolaGotchi?

MolaGotchi is a virtual pet game where you raise your own **derpy Sunfish**.
The game is designed to be lighthearted, cute, and full of silly surprises.
Your Mola has needs that slowly decrease over time, just like a classic Tamagotchi:

* **Hunger**
* **Energy**
* **Fun**
* **Cleanliness**

If these reach zero… well… your Mola might have a *goofy accident*.

---

## 🎉 Features

* 🐠 A living, wiggling Sunfish that reacts to your actions
* 🍤 Feed your Mola weird ocean snacks
* ✨ Random derpy behaviors (spinning, drifting sideways, bonking the glass…)
* 🧼 Tank cleaning system
* 😴 Nap mechanic
* 💾 Automatic save/load with AsyncStorage
* 📱 Mobile-friendly UI using Expo
* 🥚 Egg + respawn system

---

## 📸 Screenshots

*(Coming soon!)*
Add your images like this later:

```
/assets/screenshots/home.png
/assets/screenshots/feed.png
/assets/screenshots/asleep.png
```

---

## 🛠 Tech Stack

* **React Native**
* **Expo**
* **AsyncStorage**
* **JavaScript / TypeScript (optional)**
* **Lottie or PNG sprite animations**

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/yourusername/MolaGotchi.git
cd MolaGotchi
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the app

```bash
npx expo start
```

Open it on your phone using Expo Go, or run it in an emulator.

---

## 🧠 How the Game Works (Internally)

* A background timer decreases stats every few minutes
* Data is saved in AsyncStorage so your pet keeps living even when the app is closed
* UI updates based on stats and pet state
* If stats reach zero → “Ascension + new egg”
* Player can interact through buttons: Feed, Play, Clean, Pet, Light, etc.

---

## 📅 Roadmap

### MVP

* [ ] Basic Sunfish sprite + idle animation
* [ ] Stat system (hunger, fun, energy, cleanliness)
* [ ] Buttons for actions
* [ ] Save/load system
* [ ] Simple death + egg reset

### Future Ideas

* [ ] Unlockable cosmetics
* [ ] Different tank themes
* [ ] Achievements
* [ ] Mini-games
* [ ] Push notifications (“Your Mola misses you!”)
* [ ] Let your Mola learn tricks (badly 😂)

---

