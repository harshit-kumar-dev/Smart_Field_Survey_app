<div align="center">
  <img src="./assets/images/icon.png" alt="Smart Field Survey Logo" width="120" />
  <h1>Smart Field Survey App</h1>

  <p>
    <img src="https://img.shields.io/badge/Expo-1C1E24?style=for-the-badge&logo=expo&logoColor=white" />
    <img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
    <img src="https://img.shields.io/badge/iOS_|_Android-A6C6A0?style=for-the-badge" />
  </p>
</div>

The **Smart Field Survey App** is a purpose-built mobile application designed to streamline the workflow of field agents, inspectors, and surveyors. It completely eliminates the need for paper-based data collection by allowing professionals to quickly log site details, capture photographic evidence, record highly accurate GPS coordinates, and attach local contacts—all within a single, unified interface.

---

## Features

- **Smart Dashboard:** Personalized greeting, quick action cards, and real-time statistics.
- **Dynamic Survey Creation:** Form validation, priority assignment, and rich data entry.
- **Hardware Integration:** Native Camera support for capturing on-site evidence, and GPS Location tracking with precision coordinates.
- **Device Utilities:** Fetch local contacts, read/write to the system clipboard seamlessly.
- **Survey Management:** A robust history view with preview modes, editing, and deletion capabilities.

---

## Tech Stack

- **Framework:** [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/)
- **Routing:** [Expo Router](https://docs.expo.dev/router/introduction/) (File-based navigation)
- **State Management:** React Context API
- **Native Modules:** 
  - `expo-camera` (Image capturing)
  - `expo-location` (GPS tracking)
  - `expo-contacts` (Device contacts integration)
  - `expo-clipboard` (Clipboard utilities)
  - `react-native-maps` (Map visualization)
- **Styling:** Vanilla StyleSheet with a custom Natural Green Theme

---

## Data Architecture

The core data structure powering the application's survey context.

```mermaid
erDiagram
    SURVEY ||--o{ PHOTO : captures
    SURVEY ||--o{ LOCATION : records
    SURVEY ||--o{ CONTACT : references
    
    SURVEY {
        string id PK
        string siteName
        string clientName
        string description
        string priority
        string date
        string notes
    }
    
    PHOTO {
        string uri
        string captureTime
    }
    
    LOCATION {
        float latitude
        float longitude
        float accuracy
    }
    
    CONTACT {
        string name
        string number
    }
    
    USER {
        string id PK
        string name
        string email
        string status
        int completedSurveys
    }
```

---

## Application Workflow

A high-level view of how a user interacts with the app to complete a survey lifecycle.

```mermaid
flowchart TD
    A([App Launch]) --> B{Dashboard}
    
    B -->|Create Survey| C[New Survey Form]
    B -->|View History| G[Survey History List]
    
    C --> D[Capture Evidence: Camera & Location]
    D --> E[Select Contact / Add Notes]
    E --> F([Save Survey to Context])
    
    F --> B
    
    G --> H[Preview Survey Details]
    H --> I{Actions}
    
    I -->|Edit| C
    I -->|Delete| J([Remove from Context])
    I -->|Back| G
```

---

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npx expo start
   ```

3. **Run on your device**
   Use the Expo Go app to scan the generated QR code, or press `a` for Android Emulator / `i` for iOS Simulator.
