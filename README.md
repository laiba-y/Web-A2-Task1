# 🎨 Art Studio - Creative Learning Platform

A comprehensive React-based web application for an art studio offering painting, dance, and guitar classes with integrated booking system and AI assistant.

## 🌟 Features

- **Multi-Service Platform**: Painting, Dance, and Guitar classes
- **Interactive Booking System**: Real-time class scheduling and reservations
- **AI-Powered Chat Assistant**: Intelligent responses about classes and services
- **Responsive Design**: Mobile-first approach with dark/light theme support
- **Firebase Integration**: Secure data storage and booking management
- **Public API Integration**: Weather information display

## 🛠️ Technologies Used

- **Frontend**: React.js, CSS, HTML
- **Backend**: Firebase Firestore
- **APIs**: 
  - Hugging Face Inference API (AI Chat)
  - Open-Meteo Weather API

## 📡 APIs & Endpoints

### 1. Hugging Face Inference API
- **Endpoint**: `https://api-inference.huggingface.co/models/microsoft/DialoGPT-small`
- **Purpose**: AI-powered chat responses for customer inquiries
- **Method**: POST
- **Headers**: `Content-Type: application/json`
- **Parameters**: `max_length: 150`

### 2. Open-Meteo Weather API
- **Endpoint**: `https://api.open-meteo.com/v1/forecast?latitude=33.69&longitude=73.06&current_weather=true`
- **Purpose**: Display local weather information
- **Method**: GET
- **Data**: Temperature, weather conditions for Islamabad

### 3. Firebase Firestore
- **Collections**: `bookings`, `test`
- **Operations**: Create, Read booking records
- **Security**: Client-side initialization with config

## 🚀 Setup & Installation

### Prerequisites
- Node.js 
- npm or yarn
- Firebase account

### Installation Steps

1. **Go to the specific directory**
   ```bash
   cd art-studio-react
   ```
2. **Install Depedencies**
    ```bash
    npm install
    ```
3. **Firebase Configuration**
    - Create a new Firebase project
    - Enable Firestore database
    - Update firebaseConfig in services/firebase.js with your credentials

4. **Run the development server**
    ```bash
    npm start 
    ```


## 📁 Project Structure
art-studio-react/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Footer.js
│   │   ├── AIChatBox.js
│   │   ├── ProcessStep.js
│   │   └── TestimonialCard.js
│   ├── pages/
│   │   ├── HomePage.js
│   │   ├── ServicesPage.js
│   │   ├── PaintingPage.js
│   │   ├── DancePage.js
│   │   ├── GuitarPage.js
│   │   └── BookingsPage.js
│   ├── services/
│   │   └── firebase.js
│   ├── data/
│   │   └── index.json
│   ├── App.js
│   ├── App.css
│   └── index.js
└── package.json


## 🎯 Key Features Implementation
### 1. Booking System
- Real-time form validation
- Local storage for draft saving
- Firebase database integration

### 2. AI Assistant
- Context-aware responses
- Fallback local response system
- Suggested questions for quick access
- Real-time typing indicators

### 3. Responsive Design
- Mobile-first CSS approach
- Dark/Light theme toggle
- Flexible grid layouts


##👥 Team Contributions
#### Member 1: Shaezmina Amin

- Page Components: Service pages (Painting, Dance, Guitar)
- Firebase Integration: Database setup and booking system
- AI Chat Implementation: Hugging Face API integration
- Responsive Design: CSS styling and mobile optimization
- API Integration: Weather API and external services
- Booking System: Form handling and validation

#### Member 2: Heba Hammad
- Frontend Architecture: React component structure and routing
- Data Management: JSON structure and content organization
- UI/UX Design: Visual elements and user experience
- Testing & Debugging: Functionality verification and bug fixes
- Project Documentation: README and setup instructions

#### Member 3: Laiba Yousuf 
- Task 2 


## Screenshots
- Home page ( Weather API)
![Home Page Weather API](./images/home%20page%20weather%20api.png)

<br>

- Home page ( AI Chat Bot)
![Home Page Weather API](./images/ai%20chat.png)

<br>

- Services Page (Filtering)
![Home Page Weather API](./images/filtering.png)

    ![Home Page Weather API](./images/services%20page.png)

<br>

- Painting Page
![Home Page Weather API](./images/painting%20page.png)

    ![Home Page Weather API](./images/painting%20page2.png)

    ![Home Page Weather API](./images/painting%20page3.png)

<br>

- Dance Page
![Home Page Weather API](./images/dance%20page.png)

    ![Home Page Weather API](./images/dance%20page%20video.png)

    ![Home Page Weather API](./images/dance%20page%20schedule.png)

<br>

- Guitar Page
![Home Page Weather API](./images/guitar%20page.png)

   ![Home Page Weather API](./images/guitar%20page%20filtering.png)

<br>

- Bookings
![Home Page Weather API](./images/bookings%20page.png)

    ![Home Page Weather API](./images/firebase.png)





