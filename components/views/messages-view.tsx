"use client"

import { useMemo, useState } from "react"
import { Search, MessageCircle, MapPin, ArrowLeft, Send } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Profile } from "@/components/data/profiles"

type MessagesViewProps = {
  likedProfiles: Profile[]
  selectedChatProfile?: Profile | null
  onClearSelectedChat?: () => void
}

// Random test messages for demo purposes
const testMessages = [
  "Hey! I noticed we both love hiking. What's your favorite trail?",
  "Hi there! Your profile caught my eye. How's your day going?",
  "I love your taste in music! Have you been to any concerts lately?",
  "Your travel photos are amazing! Where's your next adventure?",
  "Hey! I see you're into cooking too. What's your signature dish?",
  "Hi! I'd love to hear more about your photography hobby!",
  "Your bio made me laugh! You seem like a fun person to know 😊",
  "Hey, fellow book lover! What are you reading right now?",
  "I noticed we're both foodies. Any restaurant recommendations?",
  "Hi! Your energy seems so positive. Would love to chat more!",
  "Start a conversation...",
  "Hey! Just wanted to say hi 👋",
  "Your profile is really interesting! Tell me more about yourself?",
]

const timeAgo = [
  "Just now",
  "2 min ago",
  "5 min ago",
  "15 min ago",
  "30 min ago",
  "1 hour ago",
  "2 hours ago",
  "Yesterday",
]

// Sample conversation messages
const sampleConversations: { [key: string]: { sender: "me" | "them"; text: string; time: string }[] } = {}

const getConversationForProfile = (profileId: string) => {
  if (!sampleConversations[profileId]) {
    const hash = profileId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    const messageIndex = hash % testMessages.length
    
    // Generate a sample conversation
    sampleConversations[profileId] = [
      { sender: "them", text: testMessages[messageIndex], time: "Yesterday" },
      { sender: "me", text: "Hey! Nice to meet you! 😊", time: "Yesterday" },
      { sender: "them", text: `Thanks for matching with me! I really liked your profile.`, time: "2 hours ago" },
      { sender: "me", text: "Same here! Your interests caught my attention.", time: "1 hour ago" },
      { sender: "them", text: "So what do you like to do on weekends?", time: "30 min ago" },
    ]
  }
  return sampleConversations[profileId]
}

// Function to get a consistent random message for each profile
const getMessageForProfile = (profileId: string): string => {
  const hash = profileId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return testMessages[hash % testMessages.length]
}

const getTimeForProfile = (profileId: string): string => {
  const hash = profileId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return timeAgo[hash % timeAgo.length]
}

export function MessagesView({ likedProfiles, selectedChatProfile, onClearSelectedChat }: MessagesViewProps) {
  const [selectedChat, setSelectedChat] = useState<Profile | null>(null)
  const [newMessage, setNewMessage] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [localConversations, setLocalConversations] = useState<{ [key: string]: { sender: "me" | "them"; text: string; time: string }[] }>({})
  const activeChat = selectedChatProfile ?? selectedChat

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const visibleProfiles = useMemo(() => {
    if (!normalizedQuery) return likedProfiles

    return likedProfiles.filter((profile) => {
      return (
        profile.name.toLowerCase().includes(normalizedQuery) ||
        profile.location.toLowerCase().includes(normalizedQuery) ||
        profile.country.toLowerCase().includes(normalizedQuery)
      )
    })
  }, [likedProfiles, normalizedQuery])

  const getConversation = (profileId: string) => {
    if (localConversations[profileId]) {
      return localConversations[profileId]
    }
    return getConversationForProfile(profileId)
  }

  const handleSendMessage = () => {
    if (!newMessage.trim() || !activeChat) return
    
    const currentConvo = getConversation(activeChat.id)
    const newConvo = [
      ...currentConvo,
      { sender: "me" as const, text: newMessage, time: "Just now" }
    ]
    
    setLocalConversations(prev => ({
      ...prev,
      [activeChat.id]: newConvo
    }))
    setNewMessage("")
  }

  // Chat conversation view
  if (activeChat) {
    const conversation = getConversation(activeChat.id)
    
    const handleBack = () => {
      setSelectedChat(null)
      onClearSelectedChat?.()
    }
    
    return (
      <div className="flex flex-col h-full min-h-0">
        {/* Chat Header */}
        <header className="flex items-center gap-3 p-4 border-b border-border">
          <Button 
            variant="ghost" 
            size="icon" 
            className="w-8 h-8"
            onClick={handleBack}
            aria-label="Back to conversations"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <img
            src={activeChat.image || "/placeholder.svg"}
            alt={activeChat.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex-1">
            <h2 className="font-semibold text-foreground">{activeChat.name}</h2>
            <p className="text-xs text-muted-foreground">{activeChat.location}, {activeChat.country}</p>
          </div>
          <div className="w-2 h-2 bg-green-500 rounded-full" />
        </header>

        {/* Messages */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3">
          {conversation.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[75%] px-4 py-2 rounded-2xl ${
                  msg.sender === "me"
                    ? "bg-primary text-primary-foreground rounded-br-md"
                    : "bg-muted text-foreground rounded-bl-md"
                }`}
              >
                <p className="text-sm">{msg.text}</p>
                <p className={`text-xs mt-1 ${msg.sender === "me" ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="sticky bottom-0 z-10 p-4 border-t border-border bg-background/95 backdrop-blur safe-area-bottom">
          <div className="flex items-center gap-2">
            <Input
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              className="flex-1 rounded-full min-h-11"
              aria-label="Type a message"
            />
            <Button 
              size="icon" 
              className="rounded-full w-11 h-11"
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Conversations list view
  return (
    <div className="flex flex-col h-full min-h-0 p-4">
      <header className="mb-4">
        <h1 className="text-2xl font-bold text-foreground">Messages</h1>
        <p className="text-sm text-muted-foreground mt-1">Connect with your matches</p>
      </header>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search conversations..."
          className="pl-10 rounded-full bg-secondary border-0"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          aria-label="Search conversations"
        />
      </div>

      {likedProfiles.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <MessageCircle className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-2">No Messages Yet</h2>
          <p className="text-muted-foreground">Like some profiles to start chatting!</p>
        </div>
      ) : visibleProfiles.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-4">
            <Search className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-2">No Matches Found</h2>
          <p className="text-muted-foreground">Try a different name or location.</p>
        </div>
      ) : (
        <div className="flex-1 min-h-0 overflow-y-auto space-y-2">
          {visibleProfiles.map((profile) => (
            <button
              key={profile.id}
              className="w-full flex items-center gap-4 p-3 bg-card rounded-2xl border border-border hover:bg-muted transition-colors text-left"
              onClick={() => setSelectedChat(profile)}
            >
              <div className="relative">
                <img
                  src={profile.image || "/placeholder.svg"}
                  alt={profile.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-card" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-card-foreground truncate">{profile.name}</h3>
                  <span className="text-xs text-muted-foreground">{getTimeForProfile(profile.id)}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                  <MapPin className="w-3 h-3" />
                  <span className="truncate">
                    {profile.location}, {profile.country}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground truncate">{getMessageForProfile(profile.id)}</p>
              </div>
              <Badge variant="outline" className="text-xs flex-shrink-0">
                {profile.religion}
              </Badge>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
