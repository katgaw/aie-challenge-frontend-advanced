"use client"

import { useState } from "react"
import { TurkeySelector } from "@/components/turkey-selector"
import { ThanksgivingQuestionnaire } from "@/components/thanksgiving-questionnaire"
import { ThanksgivingChat } from "@/components/thanksgiving-chat"

export default function Home() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null)
  const [showChat, setShowChat] = useState(false)
  const [userInfo, setUserInfo] = useState({
    mood: "",
    familyMembers: 0,
    craziness: "",
    drinksPer: 0,
    politicsLevel: "",
    cookingSkill: "",
  })

  const handleTurkeySelect = (mood: string) => {
    console.log("Turkey selected with mood:", mood)
    setSelectedMood(mood)
    setUserInfo((prev) => ({ ...prev, mood }))
  }

  const handleStartChat = (info: {
    familyMembers: number
    craziness: string
    drinksPer: number
    politicsLevel: string
    cookingSkill: string
  }) => {
    // Preserve the mood from userInfo (which was set when turkey was selected)
    const currentMood = userInfo.mood || selectedMood || ""
    console.log("Starting chat with mood:", currentMood, "selectedMood:", selectedMood, "userInfo.mood:", userInfo.mood)
    setUserInfo({ ...info, mood: currentMood })
    setShowChat(true)
  }

  const handleReset = () => {
    setSelectedMood(null)
    setShowChat(false)
    setUserInfo({
      mood: "",
      familyMembers: 0,
      craziness: "",
      drinksPer: 0,
      politicsLevel: "",
      cookingSkill: "",
    })
  }

  return (
    <main className="min-h-screen">
      {selectedMood === null ? (
        <TurkeySelector onSelect={handleTurkeySelect} />
      ) : !showChat ? (
        <ThanksgivingQuestionnaire onComplete={handleStartChat} />
      ) : (
        <ThanksgivingChat userInfo={userInfo} onReset={handleReset} />
      )}
    </main>
  )
}
