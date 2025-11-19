// services/firebase.js - DEBUG VERSION
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA3WFc8COJUWP7vnHcP05xdxTLPIwRedy0",
  authDomain: "art-studio-react.firebaseapp.com",
  projectId: "art-studio-react",
  storageBucket: "art-studio-react.firebasestorage.app",
  messagingSenderId: "114950879922",
  appId: "1:114950879922:web:5e004bc4cdbce44cc4a7ab",
  measurementId: "G-X21SW773HT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Debug function to test Firestore connection
export const testFirestore = async () => {
  try {
    console.log('🧪 Testing Firestore connection...');
    const testDoc = await addDoc(collection(db, 'test'), {
      message: 'Test connection',
      timestamp: serverTimestamp()
    });
    console.log('✅ Firestore test successful! Document ID:', testDoc.id);
    return { success: true, id: testDoc.id };
  } catch (error) {
    console.error('❌ Firestore test failed:', error);
    return { success: false, error: error.message };
  }
};

// Main booking function
export const addBooking = async (bookingData) => {
  try {
    console.log('📦 Attempting to save booking:', bookingData);
    
    const docRef = await addDoc(collection(db, 'bookings'), {
      name: bookingData.name,
      email: bookingData.email,
      phone: bookingData.phone,
      class: bookingData.class,
      slot: bookingData.slot,
      notes: bookingData.notes,
      createdAt: serverTimestamp(),
      status: 'pending',
      read: false
    });
    
    console.log('✅ Booking saved successfully! ID:', docRef.id);
    return { success: true, id: docRef.id };
    
  } catch (error) {
    console.error('❌ Booking failed:', error);
    console.error('Error code:', error.code);
    console.error('Error message:', error.message);
    return { success: false, error: error.message };
  }
};