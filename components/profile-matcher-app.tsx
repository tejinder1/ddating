"use client"

import { useState, useEffect } from "react"
import { DiscoverView } from "@/components/views/discover-view"
import { LikesView } from "@/components/views/likes-view"
import { FiltersView } from "@/components/views/filters-view"
import { ProfileView } from "@/components/views/profile-view"
import { MessagesView } from "@/components/views/messages-view"
import { BottomNav } from "@/components/bottom-nav"
import { profiles as fallbackProfiles, type Profile } from "@/components/data/profiles"
import { getProfiles, getLikedProfiles, likeProfile, unlikeProfile } from "@/lib/firebase-db"
import { useAuth } from "@/contexts/auth-context"

export type { Profile } from "@/components/data/profiles"

// Fisher-Yates shuffle algorithm
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export type FilterSettings = {
  ageRange: [number, number]
  maxDistance: number
  interests: string[]
  diet: string[]
  religion: string[]
  country: string[]
  ethnicity: string[]
  gender: string
}

export function ProfileMatcherApp() {
  const { user, userProfile: authUserProfile, updateUserProfile, signOut } = useAuth()
  
  const [activeTab, setActiveTab] = useState<string>("discover")
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [currentProfileIndex, setCurrentProfileIndex] = useState(0)
  const [likedProfiles, setLikedProfiles] = useState<Profile[]>([])
  const [likedProfileIds, setLikedProfileIds] = useState<Set<string>>(new Set())
  const [filters, setFilters] = useState<FilterSettings>({
    ageRange: [18, 50],
    maxDistance: 100,
    interests: [],
    diet: [],
    religion: [],
    country: [],
    ethnicity: [],
    gender: "all",
  })
  
  // Use profile from Firestore, with defaults for missing fields
  const userProfile = {
    name: authUserProfile?.name || "Your Name",
    age: authUserProfile?.age || 25,
    gender: authUserProfile?.gender,
    location: authUserProfile?.location || "",
    country: authUserProfile?.country || "",
    bio: authUserProfile?.bio || "",
    interests: authUserProfile?.interests || [],
    profession: authUserProfile?.profession || "",
    education: authUserProfile?.education,
    height: authUserProfile?.height,
    religion: authUserProfile?.religion || "",
    diet: authUserProfile?.diet || "",
    ethnicity: authUserProfile?.ethnicity,
    image: authUserProfile?.image || "/placeholder-user.jpg",
    images: authUserProfile?.images,
    email: authUserProfile?.email,
  }

  const handleProfileChange = async (newProfile: Record<string, unknown>) => {
    try {
      await updateUserProfile(newProfile)
    } catch (error) {
      console.error('Error updating profile:', error)
    }
  }

  // Fetch profiles and likes from Firestore on mount
  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true)
        
        // Fetch all profiles
        const firestoreProfiles = await getProfiles()
        if (firestoreProfiles.length > 0) {
          // Filter out the current user's own profile
          const otherProfiles = firestoreProfiles.filter(p => p.id !== user?.uid)
          setProfiles(shuffleArray(otherProfiles))
        } else {
          setProfiles(shuffleArray(fallbackProfiles))
        }
        
        // Fetch user's liked profiles
        if (user) {
          const userLikedProfiles = await getLikedProfiles(user.uid)
          setLikedProfiles(userLikedProfiles)
          setLikedProfileIds(new Set(userLikedProfiles.map(p => p.id)))
        }
      } catch (error) {
        console.error('Error fetching data from Firestore:', error)
        setProfiles(shuffleArray(fallbackProfiles))
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [user])

  const filteredProfiles = profiles.filter((profile) => {
    // Exclude already liked profiles
    if (likedProfileIds.has(profile.id)) return false
    
    const ageMatch = profile.age >= filters.ageRange[0] && profile.age <= filters.ageRange[1]
    const genderMatch = filters.gender === "all" || profile.gender.toLowerCase() === filters.gender.toLowerCase()
    const dietMatch =
      filters.diet.length === 0 || filters.diet.some((d) => profile.diet.toLowerCase().includes(d.toLowerCase()))
    const religionMatch = filters.religion.length === 0 || filters.religion.includes(profile.religion)
    const countryMatch = filters.country.length === 0 || filters.country.includes(profile.country)
    const ethnicityMatch = filters.ethnicity.length === 0 || filters.ethnicity.includes(profile.ethnicity)
    return ageMatch && genderMatch && dietMatch && religionMatch && countryMatch && ethnicityMatch
  })

  const handleLike = async () => {
    if (currentProfileIndex < filteredProfiles.length && user) {
      const likedProfile = filteredProfiles[currentProfileIndex]
      
      // Update local state immediately
      setLikedProfiles((prev) => [...prev, likedProfile])
      setLikedProfileIds((prev) => new Set([...prev, likedProfile.id]))
      setCurrentProfileIndex((prev) => prev + 1)
      
      // Save to Firestore in background
      try {
        await likeProfile(user.uid, likedProfile.id)
      } catch (error) {
        console.error('Error saving like:', error)
      }
    }
  }

  const handleSkip = () => {
    if (filteredProfiles.length > 0) {
      // Loop back to start when reaching the end, so disliked profiles can reappear
      setCurrentProfileIndex((prev) => (prev + 1) % filteredProfiles.length)
    }
  }

  const handleUnlike = async (profileId: string) => {
    // Update local state immediately
    setLikedProfiles((prev) => prev.filter((p) => p.id !== profileId))
    setLikedProfileIds((prev) => {
      const newSet = new Set(prev)
      newSet.delete(profileId)
      return newSet
    })
    
    // Remove from Firestore in background
    if (user) {
      try {
        await unlikeProfile(user.uid, profileId)
      } catch (error) {
        console.error('Error removing like:', error)
      }
    }
  }

  const [selectedChatProfile, setSelectedChatProfile] = useState<Profile | null>(null)

  const refreshProfiles = () => {
    setProfiles((prev) => shuffleArray(prev))
    setCurrentProfileIndex(0)
  }

  const currentProfile = filteredProfiles[currentProfileIndex]

  useEffect(() => {
    if (filteredProfiles.length === 0) {
      if (currentProfileIndex !== 0) {
        setCurrentProfileIndex(0)
      }
      return
    }

    if (currentProfileIndex >= filteredProfiles.length) {
      setCurrentProfileIndex(0)
    }
  }, [filteredProfiles.length, currentProfileIndex])

  // Show loading spinner while fetching profiles
  if (isLoading) {
    return (
      <div className="flex flex-col min-h-dvh h-dvh bg-background max-w-md mx-auto items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        <p className="mt-4 text-muted-foreground">Loading profiles...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-dvh h-dvh bg-background max-w-md mx-auto overflow-hidden safe-area-top">
      <div className="flex-1 min-h-0 overflow-hidden">
        {activeTab === "discover" && (
          <DiscoverView
            profile={currentProfile}
            onLike={handleLike}
            onSkip={handleSkip}
            hasMoreProfiles={currentProfileIndex < filteredProfiles.length}
            remainingCount={Math.max(filteredProfiles.length - currentProfileIndex, 0)}
            onRefreshProfiles={refreshProfiles}
          />
        )}
        {activeTab === "likes" && (
          <LikesView 
            likedProfiles={likedProfiles} 
            onUnlike={handleUnlike}
            onMessage={(profile) => {
              setSelectedChatProfile(profile)
              setActiveTab("messages")
            }}
          />
        )}
        {activeTab === "filters" && <FiltersView filters={filters} onFiltersChange={setFilters} />}
        {activeTab === "profile" && (
          <ProfileView 
            profile={userProfile} 
            onProfileChange={handleProfileChange}
            onSignOut={signOut}
          />
        )}
        {activeTab === "messages" && (
          <MessagesView 
            likedProfiles={likedProfiles} 
            selectedChatProfile={selectedChatProfile}
            onClearSelectedChat={() => setSelectedChatProfile(null)}
          />
        )}
      </div>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}
