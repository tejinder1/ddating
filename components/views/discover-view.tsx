"use client"

import { useState } from "react"
import { Heart, X, MapPin, Sparkles, Briefcase, GraduationCap, Utensils, ChevronLeft, ChevronRight, Info, Home, Users, Target, BookOpen, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import type { Profile } from "@/components/data/profiles"

type DiscoverViewProps = {
  profile: Profile | undefined
  onLike: () => void
  onSkip: () => void
  hasMoreProfiles: boolean
  remainingCount: number
  onRefreshProfiles: () => void
}

function stableHash(value: string): number {
  let hash = 0
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0
  }
  return hash
}

function getStableImageOrder(images: string[], seed: string): string[] {
  return [...images].sort((left, right) => {
    const leftScore = stableHash(`${seed}:${left}`)
    const rightScore = stableHash(`${seed}:${right}`)
    return leftScore - rightScore
  })
}

export function DiscoverView({ profile, onLike, onSkip, hasMoreProfiles, onRefreshProfiles }: DiscoverViewProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isPhotoEnlarged, setIsPhotoEnlarged] = useState(false)

  const shuffledImages = profile
    ? getStableImageOrder(
        profile.images && profile.images.length > 0 ? profile.images : [profile.image],
        profile.id,
      )
    : []

  const handleLike = () => {
    setCurrentImageIndex(0)
    onLike()
  }

  const handleSkip = () => {
    setCurrentImageIndex(0)
    onSkip()
  }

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

  if (!hasMoreProfiles || !profile) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
          <Sparkles className="w-12 h-12 text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">No More Profiles</h2>
        <p className="text-muted-foreground mb-6">{"You've seen everyone! Check back later or adjust your filters."}</p>
        <Button variant="outline" className="rounded-full bg-transparent" onClick={onRefreshProfiles}>
          Refresh Profiles
        </Button>
      </div>
    )
  }

  const images = shuffledImages

  return (
    <div className="flex flex-col h-full p-4">
      <header className="mb-4">
        <h1 className="text-2xl font-bold text-foreground">Discover</h1>
      </header>

      {/* Enlarged Photo Dialog */}
      <Dialog open={isPhotoEnlarged} onOpenChange={setIsPhotoEnlarged}>
        <DialogContent className="max-w-[90vw] max-h-[90vh] p-0 overflow-hidden">
          <img
            src={images[currentImageIndex] || "/placeholder.svg"}
            alt={`${profile.name} enlarged photo`}
            className="w-full h-full object-contain"
          />
        </DialogContent>
      </Dialog>

      <div className="flex-1 relative overflow-hidden">
        <div className="absolute inset-0 bg-card rounded-3xl overflow-hidden shadow-lg border border-border flex flex-col">
          <div className="relative h-[45%] flex-shrink-0">
            <img
              src={images[currentImageIndex] || "/placeholder.svg"}
              alt={`${profile.name} photo ${currentImageIndex + 1}`}
              className="w-full h-full object-cover transition-opacity duration-300 cursor-pointer"
              onClick={() => setIsPhotoEnlarged(true)}
            />

            {images.length > 1 && (
              <Button
                size="icon"
                variant="ghost"
                className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/60 hover:bg-background/80 backdrop-blur-sm"
                onClick={prevImage}
              >
                <ChevronLeft className="w-6 h-6 text-foreground" />
                <span className="sr-only">Previous image</span>
              </Button>
            )}

            {images.length > 1 && (
              <Button
                size="icon"
                variant="ghost"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/60 hover:bg-background/80 backdrop-blur-sm"
                onClick={nextImage}
              >
                <ChevronRight className="w-6 h-6 text-foreground" />
                <span className="sr-only">Next image</span>
              </Button>
            )}

            {images.length > 1 && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentImageIndex ? "bg-white w-4" : "bg-white/50 hover:bg-white/75"
                    }`}
                  >
                    <span className="sr-only">Go to image {index + 1}</span>
                  </button>
                ))}
              </div>
            )}

          </div>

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
              <Utensils className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm">{profile.diet}</span>
            </div>

            <div className="flex items-center gap-1 text-muted-foreground">
              <Briefcase className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm">{profile.profession}</span>
            </div>

            <div className="flex items-center gap-1 text-muted-foreground">
              <GraduationCap className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm truncate">{profile.education}</span>
            </div>

            <p className="text-sm text-card-foreground leading-relaxed line-clamp-3">{profile.bio}</p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {profile.interests.slice(0, 4).map((interest) => (
                <Badge key={interest} variant="secondary" className="rounded-full px-2.5 py-0.5 text-xs">
                  {interest}
                </Badge>
              ))}
              {profile.interests.length > 4 && (
                <Badge variant="outline" className="rounded-full px-2.5 py-0.5 text-xs">
                  +{profile.interests.length - 4}
                </Badge>
              )}
            </div>

            {/* More Info Button */}
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="w-full mt-2 rounded-full">
                  <Info className="w-4 h-4 mr-2" />
                  More Info
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md max-h-[80vh]">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    {profile.name}, {profile.age}
                    <Badge variant="secondary">{profile.seeking}</Badge>
                  </DialogTitle>
                </DialogHeader>
                <ScrollArea className="max-h-[60vh] pr-4">
                  <div className="space-y-4">
                    {/* About Me */}
                    {profile.bio && (
                      <div className="space-y-2">
                        <h4 className="font-semibold flex items-center gap-2">
                          <BookOpen className="w-4 h-4" /> About Me
                        </h4>
                        <p className="text-sm text-muted-foreground">{profile.bio}</p>
                      </div>
                    )}

                    <Separator />

                    {/* Partner Preferences */}
                    <div className="space-y-2">
                      <h4 className="font-semibold flex items-center gap-2">
                        <Target className="w-4 h-4" /> Partner Preferences
                      </h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        {profile.partnerAgeRange && (
                          <div>
                            <span className="text-muted-foreground">Age Range:</span>
                            <p>{profile.partnerAgeRange}</p>
                          </div>
                        )}
                        {profile.partnerLocationPref && (
                          <div>
                            <span className="text-muted-foreground">Location:</span>
                            <p>{profile.partnerLocationPref}</p>
                          </div>
                        )}
                        {profile.partnerEducationPref && (
                          <div className="col-span-2">
                            <span className="text-muted-foreground">Education:</span>
                            <p>{profile.partnerEducationPref}</p>
                          </div>
                        )}
                        {profile.partnerCoreValues && (
                          <div className="col-span-2">
                            <span className="text-muted-foreground">Core Values:</span>
                            <p>{profile.partnerCoreValues}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    <Separator />

                    {/* Family Background */}
                    <div className="space-y-2">
                      <h4 className="font-semibold flex items-center gap-2">
                        <Users className="w-4 h-4" /> Family
                      </h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        {profile.fatherName && (
                          <div>
                            <span className="text-muted-foreground">Father:</span>
                            <p>{profile.fatherName}</p>
                            {profile.fatherProfession && (
                              <p className="text-xs text-muted-foreground">{profile.fatherProfession}</p>
                            )}
                          </div>
                        )}
                        {profile.motherName && (
                          <div>
                            <span className="text-muted-foreground">Mother:</span>
                            <p>{profile.motherName}</p>
                            {profile.motherProfession && (
                              <p className="text-xs text-muted-foreground">{profile.motherProfession}</p>
                            )}
                          </div>
                        )}
                        {profile.familyCommunity && (
                          <div>
                            <span className="text-muted-foreground">Community:</span>
                            <p>{profile.familyCommunity}</p>
                          </div>
                        )}
                        {profile.familyReligion && (
                          <div>
                            <span className="text-muted-foreground">Religion:</span>
                            <p>{profile.familyReligion}</p>
                          </div>
                        )}
                      </div>
                      {profile.familyBackground && (
                        <div className="mt-2">
                          <span className="text-muted-foreground text-sm">Background:</span>
                          <p className="text-sm">{profile.familyBackground}</p>
                        </div>
                      )}
                      {profile.familyExpectations && (
                        <div className="mt-2">
                          <span className="text-muted-foreground text-sm">Expectations:</span>
                          <p className="text-sm">{profile.familyExpectations}</p>
                        </div>
                      )}
                    </div>

                    <Separator />

                    {/* Native Place */}
                    <div className="space-y-2">
                      <h4 className="font-semibold flex items-center gap-2">
                        <Globe className="w-4 h-4" /> Native Place
                      </h4>
                      <div className="text-sm">
                        {profile.nativeCity && profile.nativeState && profile.nativeCountry && (
                          <p>{profile.nativeCity}, {profile.nativeState}, {profile.nativeCountry}</p>
                        )}
                      </div>
                    </div>

                    <Separator />

                    {/* Current Location */}
                    <div className="space-y-2">
                      <h4 className="font-semibold flex items-center gap-2">
                        <Home className="w-4 h-4" /> Current Location
                      </h4>
                      <div className="text-sm">
                        <p>{profile.location}, {profile.country}</p>
                      </div>
                    </div>
                  </div>
                </ScrollArea>
              </DialogContent>
            </Dialog>
          </div>

          <div className="flex items-center justify-center gap-6 p-4 pt-2 border-t border-border/60">
            <Button
              size="icon"
              className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 shadow-lg transition-all hover:scale-105"
              onClick={handleSkip}
            >
              <X className="w-7 h-7 text-white" />
              <span className="sr-only">Skip</span>
            </Button>
            <Button
              size="icon"
              className="w-20 h-20 rounded-full bg-green-500 hover:bg-green-600 shadow-lg transition-all hover:scale-105"
              onClick={handleLike}
            >
              <Heart className="w-9 h-9 text-white fill-current" />
              <span className="sr-only">Like</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
