# 🥗 MacroZone — Health & Nutrition Tracker

MacroZone is a simple yet powerful **health tracking app** built with React Native (Expo) that helps you monitor your daily nutrition intake.
Track your meals, analyze macros, and stay consistent with reminders — all in one place.

---

## ✨ Features

### 📊 Macro Tracking

* Track **Carbohydrates, Proteins, and Fats** for every meal
* View aggregated macro totals in a clean dashboard

### 🍽️ Meal Management

* Add meals with detailed macro values
* View a list of all recorded meals
* Delete individual meals easily

### 💾 Local Storage (Offline First)

* Uses **AsyncStorage** to persist data locally
* No internet required — your data stays on your device

### 🔔 Smart Reminders

* Daily meal reminders (Lunch & Dinner)
* Helps maintain consistency in tracking

### 🧹 Data Management

* Clear all stored data with a single action
* Reset your tracking anytime

### 📤 Share Your Progress

* Share total macros via:

  * WhatsApp
  * Clipboard
  * Other device sharing options

---

## 📱 Tech Stack

* **React Native (Expo)**
* **Expo Router**
* **AsyncStorage**
* **Expo Notifications**
* **React Hooks (useState, useEffect, useCallback)**

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/macrozone.git
cd macrozone
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the app

```bash
npx expo start
```

---

## ⚠️ Important Note (Notifications)

Due to Expo SDK changes:

* Notifications **do not work in Expo Go (Android)**
* Use one of the following:

  * Development build:

    ```bash
    npx expo run:android
    ```
  * OR build APK:

    ```bash
    npx eas build --profile preview --platform android
    ```

---

## 📂 Project Structure

```
src/
│
├── app/                # Screens (Expo Router)
├── components/         # Reusable UI components
├── storage/            # AsyncStorage logic
├── utils/              # Notifications & helpers
├── styles/             # Global styles
```

---

## 🧠 How It Works

* Meals are stored locally using **AsyncStorage**
* Macro totals are calculated dynamically
* Notifications remind users to log meals daily
* Sharing feature uses native device capabilities

---

## 📸 Screenshots

*(Add your app screenshots here)*

---

## 🛠️ Future Improvements

* 📅 Weekly / Monthly analytics
* 🔥 Calorie goals tracking
* ☁️ Cloud sync (Firebase)
* 👤 User profiles

---

## 🤝 Contributing

Contributions are welcome!
Feel free to fork the repo and submit a PR.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Developed by **Zaid Khan**

---

⭐ If you like this project, consider giving it a star!
