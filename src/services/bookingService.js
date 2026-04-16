import {
  collection,
  addDoc,
  updateDoc,
  doc,
  query,
  where,
  getDocs,
  getDoc,
  serverTimestamp,
  orderBy,
} from 'firebase/firestore';
import { db } from '../config/firebase';

// Get all available time slots (with occupancy info)
export const getAvailableTimeSlots = async (date) => {
  try {
    const slotsRef = collection(db, 'timeSlots');
    const q = query(slotsRef, where('date', '==', date));
    const querySnapshot = await getDocs(q);

    const slots = [];
    querySnapshot.forEach((doc) => {
      slots.push({ id: doc.id, ...doc.data() });
    });

    return slots;
  } catch (error) {
    console.error('Error fetching time slots:', error);
    throw error;
  }
};

// Get all bookings for a user
export const getUserBookings = async (uid) => {
  try {
    const bookingsRef = collection(db, 'bookings');
    const q = query(
      bookingsRef,
      where('userId', '==', uid),
      orderBy('date', 'desc')
    );
    const querySnapshot = await getDocs(q);

    const bookings = [];
    querySnapshot.forEach((doc) => {
      bookings.push({ id: doc.id, ...doc.data() });
    });

    return bookings;
  } catch (error) {
    console.error('Error fetching user bookings:', error);
    throw error;
  }
};

// Get all bookings (for admin)
export const getAllBookings = async () => {
  try {
    const bookingsRef = collection(db, 'bookings');
    const q = query(bookingsRef, orderBy('date', 'desc'));
    const querySnapshot = await getDocs(q);

    const bookings = [];
    querySnapshot.forEach((doc) => {
      bookings.push({ id: doc.id, ...doc.data() });
    });

    return bookings;
  } catch (error) {
    console.error('Error fetching all bookings:', error);
    throw error;
  }
};

// Create a new booking
export const createBooking = async (bookingData) => {
  try {
    const bookingsRef = collection(db, 'bookings');

    // Check if slot is already booked (only check approved bookings)
    const existingBooking = query(
      bookingsRef,
      where('date', '==', bookingData.date),
      where('time', '==', bookingData.time),
      where('service', '==', bookingData.service),
      where('status', '==', 'approved')
    );
    const existingSnapshot = await getDocs(existingBooking);

    if (!existingSnapshot.empty) {
      throw new Error('This time slot is already booked for this service');
    }

    // Add booking document
    const docRef = await addDoc(bookingsRef, {
      ...bookingData,
      status: 'pending', // 'pending', 'approved', 'rejected', 'cancelled'
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return { id: docRef.id, ...bookingData };
  } catch (error) {
    console.error('Error creating booking:', error);
    throw error;
  }
};

// Update booking status (for admin)
export const updateBookingStatus = async (bookingId, status) => {
  try {
    const bookingRef = doc(db, 'bookings', bookingId);
    await updateDoc(bookingRef, {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error updating booking status:', error);
    throw error;
  }
};

// Cancel a booking
export const cancelBooking = async (bookingId) => {
  try {
    const bookingRef = doc(db, 'bookings', bookingId);
    await updateDoc(bookingRef, {
      status: 'cancelled',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error cancelling booking:', error);
    throw error;
  }
};

// Get booking details
export const getBookingById = async (bookingId) => {
  try {
    const bookingRef = doc(db, 'bookings', bookingId);
    const bookingSnap = await getDoc(bookingRef);

    if (bookingSnap.exists()) {
      return { id: bookingSnap.id, ...bookingSnap.data() };
    }
    throw new Error('Booking not found');
  } catch (error) {
    console.error('Error fetching booking:', error);
    throw error;
  }
};

// Get available services
export const getServices = async () => {
  try {
    const servicesRef = collection(db, 'services');
    const querySnapshot = await getDocs(servicesRef);

    const services = [];
    querySnapshot.forEach((doc) => {
      services.push({ id: doc.id, ...doc.data() });
    });

    return services;
  } catch (error) {
    console.error('Error fetching services:', error);
    throw error;
  }
};

// Initialize default time slots for admin
export const initializeTimeSlots = async (date, times = []) => {
  try {
    const slotsRef = collection(db, 'timeSlots');
    const defaultTimes = times.length > 0 ? times : [
      '09:00', '10:00', '11:00', '12:00',
      '14:00', '15:00', '16:00', '17:00'
    ];

    for (const time of defaultTimes) {
      await addDoc(slotsRef, {
        date,
        time,
        available: true,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    console.error('Error initializing time slots:', error);
    throw error;
  }
};
