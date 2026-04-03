"use client"

import { useState } from "react"
import { Camera, MapPin, Edit2, Save, X, Briefcase, Utensils, ChevronLeft, ChevronRight, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog"

type UserProfile = {
  name: string
  age: number
  gender?: string
  location: string
  country: string
  bio: string
  interests: string[]
  profession: string
  education?: string
  height?: number
  religion: string
  diet: string
  ethnicity?: string
  image: string
  images?: string[]
  email?: string
}

type ProfileViewProps = {
  profile: UserProfile
  onProfileChange: (profile: UserProfile) => void
  onSignOut?: () => void
}

const availableInterests = [
  "Fitness enthusiast",
  "Outdoor enthusiast",
  "City explorer",
  "Art lover",
  "Loves traveling",
  "Movie buff",
  "Sports fan",
  "Cycling enthusiast",
  "Beach lover",
  "Board game enthusiast",
  "Minimalist",
  "Language learner",
  "Culinary explorer",
  "Science lover",
  "Gardening lover",
  "Wine enthusiast",
  "Coffee connoisseur",
  "Photography lover",
  "Fashion conscious",
  "Volunteering enthusiast",
  "Environmentally conscious",
]

const religionOptions = ["Sikhism", "Hinduism", "Islam", "Christianity", "Not specified"]
const dietOptions = ["Vegetarian", "Strictly Vegetarian", "Non-Vegetarian", "Not specified"]

export function ProfileView({ profile, onProfileChange, onSignOut }: ProfileViewProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedProfile, setEditedProfile] = useState(profile)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const images = profile.images && profile.images.length > 0 ? profile.images : [profile.image]

  const nextImage = () => {
    if (images.length > 1) {
      setCurrentImageIndex((prev) => (prev + 1) % images.length)
    }
  }

  const prevImage = () => {
    if (images.length > 1) {
      setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
    }
  }

  const handleSave = () => {
    onProfileChange(editedProfile)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditedProfile(profile)
    setIsEditing(false)
  }

  const toggleInterest = (interest: string) => {
    setEditedProfile((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }))
  }

  return (
    <div className="flex flex-col h-full p-4">
      <header className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="rounded-full" onClick={() => setIsEditing(true)}>
            <Edit2 className="w-4 h-4 mr-2" />
            Edit
          </Button>
          {onSignOut && (
            <Button 
              variant="ghost" 
              size="sm" 
              className="rounded-full text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={onSignOut}
            >
              <LogOut className="w-4 h-4" />
            </Button>
          )}
        </div>
      </header>

      {/* Profile Card - Same as Discover View */}
      <div className="flex-1 relative overflow-hidden">
        <div className="absolute inset-0 bg-card rounded-3xl overflow-hidden shadow-lg border border-border flex flex-col">
          {/* Image Section - 45% height like discover */}
          <div className="relative h-[45%] flex-shrink-0">
            <img
              src={images[currentImageIndex] || "/placeholder.svg"}
              alt={`${profile.name} photo`}
              className="w-full h-full object-cover transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />

            {images.length > 1 && (
              <Button
                size="icon"
                variant="ghost"
                className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/60 hover:bg-background/80 backdrop-blur-sm"
                aria-label="Previous image"
                onClick={prevImage}
              >
                <ChevronLeft className="w-6 h-6 text-foreground" />
              </Button>
            )}

            {images.length > 1 && (
              <Button
                size="icon"
                variant="ghost"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/60 hover:bg-background/80 backdrop-blur-sm"
                aria-label="Next image"
                onClick={nextImage}
              >
                <ChevronRight className="w-6 h-6 text-foreground" />
              </Button>
            )}

            {images.length > 1 && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    aria-label={`Go to image ${index + 1}`}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentImageIndex ? "bg-white w-4" : "bg-white/50 hover:bg-white/75"
                    }`}
                  />
                ))}
              </div>
            )}

            <div className="absolute top-3 right-3">
              <Badge className="bg-background/80 text-foreground backdrop-blur-sm">{profile.religion}</Badge>
            </div>

            {/* Camera button for changing photo */}
            <button
              className="absolute bottom-3 right-3 w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors"
              type="button"
              aria-label="Change profile photo"
            >
              <Camera className="w-5 h-5 text-primary-foreground" />
            </button>
          </div>

          {/* Profile Details - Same layout as discover */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            <div className="flex items-baseline gap-2">
              <h2 className="text-2xl font-bold text-card-foreground">{profile.name}</h2>
              <span className="text-xl text-muted-foreground">{profile.age}</span>
            </div>

            <div className="flex items-center gap-1 text-muted-foreground">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm">
                {profile.location}, {profile.country}
              </span>
            </div>

            <div className="flex items-center gap-1 text-muted-foreground">
              <Briefcase className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm">{profile.profession}</span>
            </div>

            <div className="flex items-center gap-1 text-muted-foreground">
              <Utensils className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm">{profile.diet}</span>
            </div>

            <p className="text-sm text-card-foreground leading-relaxed">{profile.bio}</p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {profile.interests.map((interest) => (
                <Badge key={interest} variant="secondary" className="rounded-full px-2.5 py-0.5 text-xs">
                  {interest}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditing} onOpenChange={(open) => !open && handleCancel()}>
        <DialogContent className="max-w-md w-[calc(100%-2rem)] max-h-[85vh] overflow-y-auto">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Edit Profile</h2>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="rounded-full" onClick={handleCancel}>
                  <X className="w-5 h-5" />
                </Button>
                <Button size="icon" className="rounded-full" onClick={handleSave}>
                  <Save className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Name</label>
              <Input
                value={editedProfile.name}
                onChange={(e) => setEditedProfile((prev) => ({ ...prev, name: e.target.value }))}
                className="rounded-xl"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Age</label>
                <Input
                  type="number"
                  value={editedProfile.age}
                  onChange={(e) =>
                    setEditedProfile((prev) => ({ ...prev, age: Number.parseInt(e.target.value) || 0 }))
                  }
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Profession</label>
                <Input
                  value={editedProfile.profession}
                  onChange={(e) => setEditedProfile((prev) => ({ ...prev, profession: e.target.value }))}
                  className="rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">City</label>
                <Input
                  value={editedProfile.location}
                  onChange={(e) => setEditedProfile((prev) => ({ ...prev, location: e.target.value }))}
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Country</label>
                <Input
                  value={editedProfile.country}
                  onChange={(e) => setEditedProfile((prev) => ({ ...prev, country: e.target.value }))}
                  className="rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Religion</label>
                <Select
                  value={editedProfile.religion}
                  onValueChange={(value) => setEditedProfile((prev) => ({ ...prev, religion: value }))}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {religionOptions.map((r) => (
                      <SelectItem key={r} value={r}>
                        {r}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Diet</label>
                <Select
                  value={editedProfile.diet}
                  onValueChange={(value) => setEditedProfile((prev) => ({ ...prev, diet: value }))}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {dietOptions.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Bio</label>
              <Textarea
                value={editedProfile.bio}
                onChange={(e) => setEditedProfile((prev) => ({ ...prev, bio: e.target.value }))}
                className="rounded-xl resize-none"
                rows={3}
              />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Interests</label>
              <div className="flex flex-wrap gap-2">
                {availableInterests.map((interest) => {
                  const isSelected = editedProfile.interests.includes(interest)
                  return (
                    <button
                      key={interest}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => toggleInterest(interest)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      }`}
                    >
                      {interest}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
