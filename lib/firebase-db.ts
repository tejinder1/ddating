import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore'
import { db } from './firebase'
import type { Profile } from '@/components/data/profiles'

// ============ PROFILES ============

// Get all profiles
export async function getProfiles(): Promise<Profile[]> {
  const profilesRef = collection(db, 'profiles')
  const snapshot = await getDocs(profilesRef)
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  })) as Profile[]
}

// Get profiles with filters
export async function getFilteredProfiles(filters: {
  ageRange?: [number, number]
  gender?: string
  diet?: string[]
  religion?: string[]
}): Promise<Profile[]> {
  const profilesRef = collection(db, 'profiles')
  const q = query(profilesRef)
  
  // Note: Firestore has limitations on compound queries
  // For complex filtering, you may need to filter client-side
  const snapshot = await getDocs(q)
  let profiles = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  })) as Profile[]
  
  // Client-side filtering for complex conditions
  if (filters.ageRange) {
    profiles = profiles.filter(p => p.age >= filters.ageRange![0] && p.age <= filters.ageRange![1])
  }
  if (filters.gender && filters.gender !== 'all') {
    profiles = profiles.filter(p => p.gender.toLowerCase() === filters.gender!.toLowerCase())
  }
  if (filters.diet && filters.diet.length > 0) {
    profiles = profiles.filter(p => filters.diet!.some(d => p.diet.toLowerCase().includes(d.toLowerCase())))
  }
  if (filters.religion && filters.religion.length > 0) {
    profiles = profiles.filter(p => filters.religion!.includes(p.religion))
  }
  
  return profiles
}

// Get a single profile by ID
export async function getProfile(id: string): Promise<Profile | null> {
  const docRef = doc(db, 'profiles', id)
  const docSnap = await getDoc(docRef)
  
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as Profile
  }
  return null
}

// Create a new profile
export async function createProfile(profile: Omit<Profile, 'id'>): Promise<string> {
  const profilesRef = collection(db, 'profiles')
  const docRef = await addDoc(profilesRef, {
    ...profile,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return docRef.id
}

// Update a profile
export async function updateProfile(id: string, updates: Partial<Profile>): Promise<void> {
  const docRef = doc(db, 'profiles', id)
  await updateDoc(docRef, {
    ...updates,
    updatedAt: serverTimestamp(),
  })
}

// ============ LIKES ============

export interface Like {
  id: string
  userId: string
  likedUserId: string
  createdAt: Timestamp
}

// Like a profile
export async function likeProfile(userId: string, likedUserId: string): Promise<string> {
  const likesRef = collection(db, 'likes')
  const docRef = await addDoc(likesRef, {
    userId,
    likedUserId,
    createdAt: serverTimestamp(),
  })
  return docRef.id
}

// Get profiles liked by a user
export async function getLikedProfiles(userId: string): Promise<Profile[]> {
  const likesRef = collection(db, 'likes')
  const q = query(likesRef, where('userId', '==', userId))
  const snapshot = await getDocs(q)
  
  const likedUserIds = snapshot.docs.map(doc => doc.data().likedUserId)
  
  if (likedUserIds.length === 0) return []
  
  // Fetch the actual profiles
  const profiles: Profile[] = []
  for (const likedId of likedUserIds) {
    const profile = await getProfile(likedId)
    if (profile) profiles.push(profile)
  }
  
  return profiles
}

// Check if user has liked another user
export async function hasLiked(userId: string, likedUserId: string): Promise<boolean> {
  const likesRef = collection(db, 'likes')
  const q = query(
    likesRef,
    where('userId', '==', userId),
    where('likedUserId', '==', likedUserId)
  )
  const snapshot = await getDocs(q)
  return !snapshot.empty
}

// Check for mutual like (match)
export async function checkMutualLike(userId: string, otherUserId: string): Promise<boolean> {
  return await hasLiked(otherUserId, userId)
}

// Unlike a profile
export async function unlikeProfile(userId: string, likedUserId: string): Promise<void> {
  const likesRef = collection(db, 'likes')
  const q = query(
    likesRef,
    where('userId', '==', userId),
    where('likedUserId', '==', likedUserId)
  )
  const snapshot = await getDocs(q)
  
  for (const docSnap of snapshot.docs) {
    await deleteDoc(doc(db, 'likes', docSnap.id))
  }
}

// ============ SKIPS ============

// Skip a profile
export async function skipProfile(userId: string, skippedUserId: string): Promise<void> {
  const skipsRef = collection(db, 'skips')
  await addDoc(skipsRef, {
    userId,
    skippedUserId,
    createdAt: serverTimestamp(),
  })
}

// Get skipped profile IDs
export async function getSkippedProfileIds(userId: string): Promise<string[]> {
  const skipsRef = collection(db, 'skips')
  const q = query(skipsRef, where('userId', '==', userId))
  const snapshot = await getDocs(q)
  return snapshot.docs.map(doc => doc.data().skippedUserId)
}

// ============ MESSAGES ============

export interface Message {
  id: string
  senderId: string
  receiverId: string
  content: string
  read: boolean
  createdAt: Timestamp
}

// Send a message
export async function sendMessage(
  senderId: string,
  receiverId: string,
  content: string
): Promise<string> {
  const messagesRef = collection(db, 'messages')
  const docRef = await addDoc(messagesRef, {
    senderId,
    receiverId,
    content,
    read: false,
    createdAt: serverTimestamp(),
  })
  return docRef.id
}

// Get conversation between two users
export async function getConversation(userId: string, otherUserId: string): Promise<Message[]> {
  const messagesRef = collection(db, 'messages')
  
  // Get messages in both directions
  const q1 = query(
    messagesRef,
    where('senderId', '==', userId),
    where('receiverId', '==', otherUserId)
  )
  const q2 = query(
    messagesRef,
    where('senderId', '==', otherUserId),
    where('receiverId', '==', userId)
  )
  
  const [snapshot1, snapshot2] = await Promise.all([getDocs(q1), getDocs(q2)])
  
  const messages = [
    ...snapshot1.docs.map(doc => ({ id: doc.id, ...doc.data() })),
    ...snapshot2.docs.map(doc => ({ id: doc.id, ...doc.data() })),
  ] as Message[]
  
  // Sort by createdAt
  return messages.sort((a, b) => {
    const timeA = a.createdAt?.toMillis?.() || 0
    const timeB = b.createdAt?.toMillis?.() || 0
    return timeA - timeB
  })
}

// Subscribe to messages in real-time
export function subscribeToConversation(
  userId: string,
  otherUserId: string,
  callback: (messages: Message[]) => void
) {
  const messagesRef = collection(db, 'messages')
  
  // This is a simplified version - for production you'd want a more sophisticated approach
  const q = query(messagesRef, orderBy('createdAt', 'asc'))
  
  return onSnapshot(q, (snapshot) => {
    const messages = snapshot.docs
      .map(doc => ({ id: doc.id, ...doc.data() }) as Message)
      .filter(msg => 
        (msg.senderId === userId && msg.receiverId === otherUserId) ||
        (msg.senderId === otherUserId && msg.receiverId === userId)
      )
    callback(messages)
  })
}

// Mark messages as read
export async function markMessagesAsRead(userId: string, senderId: string): Promise<void> {
  const messagesRef = collection(db, 'messages')
  const q = query(
    messagesRef,
    where('senderId', '==', senderId),
    where('receiverId', '==', userId),
    where('read', '==', false)
  )
  
  const snapshot = await getDocs(q)
  
  for (const docSnap of snapshot.docs) {
    await updateDoc(doc(db, 'messages', docSnap.id), { read: true })
  }
}
