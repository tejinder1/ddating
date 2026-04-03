"use client"

import { useState } from "react"
import { Heart, X, MessageCircle, MapPin, Briefcase, ChevronLeft, ChevronRight, Utensils, GraduationCap, Info, Home, Users, Target, BookOpen, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import type { Profile } from "@/components/data/profiles"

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

type LikesViewProps = {
  likedProfiles: Profile[]
  onUnlike: (profileId: string) => void
  onMessage: (profile: Profile) => void
}

export function LikesView({ likedProfiles, onUnlike, onMessage }: LikesViewProps) {
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isPhotoEnlarged, setIsPhotoEnlarged] = useState(false)

  const shuffledImages = selectedProfile
    ? getStableImageOrder(
        selectedProfile.images && selectedProfile.images.length > 0
          ? selectedProfile.images
          : [selectedProfile.image],
        selectedProfile.id,
      )
    : []

  const openProfilePopup = (profile: Profile) => {
    setSelectedProfile(profile)
    setCurrentImageIndex(0)
  }

  const closeProfilePopup = () => {
    setSelectedProfile(null)
    setCurrentImageIndex(0)
  }

  const nextImage = () => {
    if (shuffledImages.length > 1) {
      setCurrentImageIndex((prev) => (prev + 1) % shuffledImages.length)
    }
  }

  const prevImage = () => {
    if (shuffledImages.length > 1) {
      setCurrentImageIndex((prev) => (prev - 1 + shuffledImages.length) % shuffledImages.length)
    }
  }

  return (
    <>
    <div className="flex flex-col h-full p-4">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Your Likes</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {likedProfiles.length} {likedProfiles.length === 1 ? "person" : "people"} liked
        </p>
      </header>

      {likedProfiles.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <Heart className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-2">No Likes Yet</h2>
          <p className="text-muted-foreground">Start swiping to find your matches!</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-3">
          {likedProfiles.map((profile) => (
            <div 
              key={profile.id} 
              role="button"
              tabIndex={0}
              aria-label={`Open profile for ${profile.name}`}
              className="flex items-center gap-4 p-3 bg-card rounded-2xl border border-border cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => openProfilePopup(profile)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault()
                  openProfilePopup(profile)
                }
              }}
            >
              <img
                src={profile.image || "/placeholder.svg"}
                alt={profile.name}
                className="w-16 h-16 rounded-xl object-cover"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2">
                  <h3 className="font-semibold text-card-foreground truncate">{profile.name}</h3>
                  <span className="text-sm text-muted-foreground">{profile.age}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  <p className="text-sm truncate">
                    {profile.location}, {profile.country}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Briefcase className="w-3 h-3" />
                  <p className="text-xs truncate">{profile.profession}</p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {profile.religion}
                </Badge>
                <div className="flex items-center gap-1">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="w-9 h-9 rounded-full hover:bg-primary/10"
                    aria-label={`Message ${profile.name}`}
                    onClick={(e) => {
                      e.stopPropagation()
                      onMessage(profile)
                    }}
                  >
                    <MessageCircle className="w-4 h-4 text-primary" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-9 h-9 rounded-full hover:bg-destructive/10"
                    aria-label={`Unlike ${profile.name}`}
                    onClick={(e) => {
                      e.stopPropagation()
                      onUnlike(profile.id)
                    }}
                  >
                    <X className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>

    {/* Enlarged Photo Dialog */}
    <Dialog open={isPhotoEnlarged} onOpenChange={setIsPhotoEnlarged}>
      <DialogContent className="max-w-[90vw] max-h-[90vh] p-0 overflow-hidden">
        {selectedProfile && (
          <img
            src={shuffledImages[currentImageIndex] || "/placeholder.svg"}
            alt={`${selectedProfile.name} enlarged photo`}
            className="w-full h-full object-contain"
          />
        )}
      </DialogContent>
    </Dialog>

    {/* Profile Popup Dialog */}
    <Dialog open={selectedProfile !== null && !isPhotoEnlarged} onOpenChange={(open) => !open && closeProfilePopup()}>
      <DialogContent className="max-w-md w-[calc(100%-2rem)] p-0 overflow-hidden h-[85vh]" showCloseButton={false}>
        {selectedProfile && (
          <div className="flex flex-col h-full">
            {/* Image Section - Same 45% as discover view */}
            <div className="relative h-[45%] flex-shrink-0">
              {(() => {
                const images = shuffledImages
                return (
                  <>
                    <img
                      src={images[currentImageIndex] || "/placeholder.svg"}
                      alt={`${selectedProfile.name} photo ${currentImageIndex + 1}`}
                      className="w-full h-full object-cover cursor-pointer"
                      onClick={() => setIsPhotoEnlarged(true)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent pointer-events-none" />
                    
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
                      <Badge className="bg-background/80 text-foreground backdrop-blur-sm">
                        {selectedProfile.religion}
                      </Badge>
                    </div>

                    <Button
                      size="icon"
                      variant="ghost"
                      className="absolute top-3 left-3 w-8 h-8 rounded-full bg-background/60 hover:bg-background/80 backdrop-blur-sm"
                      aria-label="Close profile"
                      onClick={closeProfilePopup}
                    >
                      <X className="w-4 h-4 text-foreground" />
                    </Button>
                  </>
                )
              })()}
            </div>

            {/* Profile Details Section */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              <div className="flex items-baseline gap-2">
                <h2 className="text-2xl font-bold text-card-foreground">{selectedProfile.name}</h2>
                <span className="text-xl text-muted-foreground">{selectedProfile.age}</span>
              </div>

              <div className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm">
                  {selectedProfile.location}, {selectedProfile.country}
                </span>
              </div>

              <div className="flex items-center gap-1 text-muted-foreground">
                <Briefcase className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm">{selectedProfile.profession}</span>
              </div>

              {selectedProfile.education && (
                <div className="flex items-center gap-1 text-muted-foreground">
                  <GraduationCap className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm">{selectedProfile.education}</span>
                </div>
              )}

              <div className="flex items-center gap-1 text-muted-foreground">
                <Utensils className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm">{selectedProfile.diet}</span>
              </div>

              <p className="text-sm text-card-foreground leading-relaxed">{selectedProfile.bio}</p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {selectedProfile.interests.map((interest) => (
                  <Badge key={interest} variant="secondary" className="rounded-full px-2.5 py-0.5 text-xs">
                    {interest}
                  </Badge>
                ))}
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
                      {selectedProfile.name}, {selectedProfile.age}
                      {selectedProfile.seeking && <Badge variant="secondary">{selectedProfile.seeking}</Badge>}
                    </DialogTitle>
                  </DialogHeader>
                  <ScrollArea className="max-h-[60vh] pr-4">
                    <div className="space-y-4">
                      {/* About Me */}
                      {selectedProfile.bio && (
                        <div className="space-y-2">
                          <h4 className="font-semibold flex items-center gap-2">
                            <BookOpen className="w-4 h-4" /> About Me
                          </h4>
                          <p className="text-sm text-muted-foreground">{selectedProfile.bio}</p>
                        </div>
                      )}

                      <Separator />

                      {/* Partner Preferences */}
                      <div className="space-y-2">
                        <h4 className="font-semibold flex items-center gap-2">
                          <Target className="w-4 h-4" /> Partner Preferences
                        </h4>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          {selectedProfile.partnerAgeRange && (
                            <div>
                              <span className="text-muted-foreground">Age Range:</span>
                              <p>{selectedProfile.partnerAgeRange}</p>
                            </div>
                          )}
                          {selectedProfile.partnerLocationPref && (
                            <div>
                              <span className="text-muted-foreground">Location:</span>
                              <p>{Array.isArray(selectedProfile.partnerLocationPref) ? selectedProfile.partnerLocationPref.join(", ") : selectedProfile.partnerLocationPref}</p>
                            </div>
                          )}
                          {selectedProfile.partnerEducationPref && (
                            <div className="col-span-2">
                              <span className="text-muted-foreground">Education:</span>
                              <p>{selectedProfile.partnerEducationPref}</p>
                            </div>
                          )}
                          {selectedProfile.partnerCoreValues && (
                            <div className="col-span-2">
                              <span className="text-muted-foreground">Core Values:</span>
                              <p>{selectedProfile.partnerCoreValues}</p>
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
                          {selectedProfile.fatherName && (
                            <div>
                              <span className="text-muted-foreground">Father:</span>
                              <p>{selectedProfile.fatherName}</p>
                              {selectedProfile.fatherProfession && (
                                <p className="text-xs text-muted-foreground">{selectedProfile.fatherProfession}</p>
                              )}
                            </div>
                          )}
                          {selectedProfile.motherName && (
                            <div>
                              <span className="text-muted-foreground">Mother:</span>
                              <p>{selectedProfile.motherName}</p>
                              {selectedProfile.motherProfession && (
                                <p className="text-xs text-muted-foreground">{selectedProfile.motherProfession}</p>
                              )}
                            </div>
                          )}
                          {selectedProfile.familyCommunity && (
                            <div>
                              <span className="text-muted-foreground">Community:</span>
                              <p>{selectedProfile.familyCommunity}</p>
                            </div>
                          )}
                          {selectedProfile.familyReligion && (
                            <div>
                              <span className="text-muted-foreground">Religion:</span>
                              <p>{selectedProfile.familyReligion}</p>
                            </div>
                          )}
                        </div>
                        {selectedProfile.familyBackground && (
                          <div className="mt-2">
                            <span className="text-muted-foreground text-sm">Background:</span>
                            <p className="text-sm">{selectedProfile.familyBackground}</p>
                          </div>
                        )}
                        {selectedProfile.familyExpectations && (
                          <div className="mt-2">
                            <span className="text-muted-foreground text-sm">Expectations:</span>
                            <p className="text-sm">{selectedProfile.familyExpectations}</p>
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
                          {selectedProfile.nativeCity && selectedProfile.nativeState && selectedProfile.nativeCountry && (
                            <p>{selectedProfile.nativeCity}, {selectedProfile.nativeState}, {selectedProfile.nativeCountry}</p>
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
                          <p>{selectedProfile.location}, {selectedProfile.country}</p>
                        </div>
                      </div>
                    </div>
                  </ScrollArea>
                </DialogContent>
              </Dialog>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-center gap-4 p-4 border-t border-border">
              <Button
                variant="outline"
                className="flex-1 rounded-full"
                onClick={() => {
                  onUnlike(selectedProfile.id)
                  closeProfilePopup()
                }}
              >
                <X className="w-4 h-4 mr-2" />
                Unlike
              </Button>
              <Button 
                className="flex-1 rounded-full"
                onClick={() => {
                  onMessage(selectedProfile)
                  closeProfilePopup()
                }}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Message
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
    </>
  )
}
