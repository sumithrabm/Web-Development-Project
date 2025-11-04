import { db } from './config';
import { collection, addDoc, getDocs, query, orderBy, serverTimestamp } from 'firebase/firestore';

const CONTACTS_COLLECTION = 'contacts';

export const saveContactSubmission = async (formData) => {
  try {
    // Remove any empty fields
    const cleanData = Object.entries(formData).reduce((acc, [key, value]) => {
      if (value !== '' && value !== null && value !== undefined) {
        acc[key] = value;
      }
      return acc;
    }, {});

    const docRef = await addDoc(collection(db, CONTACTS_COLLECTION), {
      ...cleanData,
      createdAt: serverTimestamp(), // Use Firestore server timestamp
      status: 'new' // Add status field for tracking
    });
    return docRef.id;
  } catch (error) {
    console.error('Error saving contact submission:', error);
    throw error;
  }
};

export const getContactSubmissions = async () => {
  try {
    const q = query(
      collection(db, CONTACTS_COLLECTION),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching contact submissions:', error);
    throw error;
  }
};