"use client"

import { useState } from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"
import type { FilterSettings } from "@/components/profile-matcher-app"

type FiltersViewProps = {
  filters: FilterSettings
  onFiltersChange: (filters: FilterSettings) => void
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

const dietOptions = ["Vegetarian", "Strictly Vegetarian", "Non-Vegetarian"]

const religionOptions = ["Sikhism", "Hinduism", "Islam"]

const countryOptions = ["Germany", "Austria", "Switzerland"]

const ethnicityOptions = ["Punjabi"]

const genderOptions = [
  { value: "all", label: "All" },
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
]

export function FiltersView({ filters, onFiltersChange }: FiltersViewProps) {
  const [localFilters, setLocalFilters] = useState(filters)

  const handleAgeChange = (value: number[]) => {
    setLocalFilters((prev) => ({
      ...prev,
      ageRange: [value[0], value[1]] as [number, number],
    }))
  }

  const toggleInterest = (interest: string) => {
    setLocalFilters((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }))
  }

  const toggleDiet = (diet: string) => {
    setLocalFilters((prev) => ({
      ...prev,
      diet: prev.diet.includes(diet) ? prev.diet.filter((d) => d !== diet) : [...prev.diet, diet],
    }))
  }

  const toggleReligion = (religion: string) => {
    setLocalFilters((prev) => ({
      ...prev,
      religion: prev.religion.includes(religion)
        ? prev.religion.filter((r) => r !== religion)
        : [...prev.religion, religion],
    }))
  }

  const toggleCountry = (country: string) => {
    setLocalFilters((prev) => ({
      ...prev,
      country: prev.country.includes(country)
        ? prev.country.filter((c) => c !== country)
        : [...prev.country, country],
    }))
  }

  const toggleEthnicity = (ethnicity: string) => {
    setLocalFilters((prev) => ({
      ...prev,
      ethnicity: prev.ethnicity.includes(ethnicity)
        ? prev.ethnicity.filter((e) => e !== ethnicity)
        : [...prev.ethnicity, ethnicity],
    }))
  }

  const handleGenderChange = (gender: string) => {
    setLocalFilters((prev) => ({
      ...prev,
      gender,
    }))
  }

  const handleApply = () => {
    onFiltersChange(localFilters)
  }

  const handleReset = () => {
    const defaultFilters: FilterSettings = {
      ageRange: [18, 50],
      maxDistance: 100,
      interests: [],
      diet: [],
      religion: [],
      country: [],
      ethnicity: [],
      gender: "all",
    }
    setLocalFilters(defaultFilters)
    onFiltersChange(defaultFilters)
  }

  return (
    <div className="flex flex-col h-full p-4">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Filters</h1>
        <p className="text-sm text-muted-foreground mt-1">Customize your discovery preferences</p>
      </header>

      <div className="flex-1 overflow-y-auto space-y-6">
        {/* Gender */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">Looking for</label>
          <div className="flex gap-2">
            {genderOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleGenderChange(option.value)}
                className={cn(
                  "flex-1 px-4 py-2.5 rounded-full text-sm font-medium transition-colors",
                  localFilters.gender === option.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Age Range */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-foreground">Age Range</label>
            <span className="text-sm text-primary font-semibold">
              {localFilters.ageRange[0]} - {localFilters.ageRange[1]}
            </span>
          </div>
          <Slider
            value={localFilters.ageRange}
            onValueChange={handleAgeChange}
            min={18}
            max={60}
            step={1}
            className="w-full"
          />
        </div>

        {/* Country */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">Country</label>
          <div className="flex flex-wrap gap-2">
            {countryOptions.map((country) => {
              const isSelected = localFilters.country.includes(country)
              return (
                <button
                  key={country}
                  onClick={() => toggleCountry(country)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-colors",
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                  )}
                >
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                  {country}
                </button>
              )
            })}
          </div>
        </div>

        {/* Ethnicity */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">Ethnicity</label>
          <div className="flex flex-wrap gap-2">
            {ethnicityOptions.map((ethnicity) => {
              const isSelected = localFilters.ethnicity.includes(ethnicity)
              return (
                <button
                  key={ethnicity}
                  onClick={() => toggleEthnicity(ethnicity)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-colors",
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                  )}
                >
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                  {ethnicity}
                </button>
              )
            })}
          </div>
        </div>

        {/* Religion */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">Religion</label>
          <div className="flex flex-wrap gap-2">
            {religionOptions.map((religion) => {
              const isSelected = localFilters.religion.includes(religion)
              return (
                <button
                  key={religion}
                  onClick={() => toggleReligion(religion)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-colors",
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                  )}
                >
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                  {religion}
                </button>
              )
            })}
          </div>
        </div>

        {/* Diet */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">Dietary Preference</label>
          <div className="flex flex-wrap gap-2">
            {dietOptions.map((diet) => {
              const isSelected = localFilters.diet.includes(diet)
              return (
                <button
                  key={diet}
                  onClick={() => toggleDiet(diet)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-colors",
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                  )}
                >
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                  {diet}
                </button>
              )
            })}
          </div>
        </div>

        {/* Interests */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">Interests</label>
          <div className="flex flex-wrap gap-2">
            {availableInterests.map((interest) => {
              const isSelected = localFilters.interests.includes(interest)
              return (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-colors",
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                  )}
                >
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                  {interest}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <Button variant="outline" className="flex-1 rounded-full bg-transparent" onClick={handleReset}>
          Reset
        </Button>
        <Button className="flex-1 rounded-full" onClick={handleApply}>
          Apply Filters
        </Button>
      </div>
    </div>
  )
}
