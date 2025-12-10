"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    quote:
      "We've been waiting for something like this. Managing 8 different tools is killing our efficiency. This could change everything.",
    author: "Sarah Chen",
    role: "Head of E-Commerce",
    company: "Scale Brands",
    avatar: "SC",
  },
  {
    quote:
      "The fragmentation in e-commerce tools is the biggest pain point for operators. Whoever solves this owns the market.",
    author: "Marcus Williams",
    role: "Founder & CEO",
    company: "DTC Collective",
    avatar: "MW",
  },
  {
    quote:
      "I'd pay premium for a unified platform that actually works. The time savings alone would be worth 10x the cost.",
    author: "Emily Rodriguez",
    role: "Growth Director",
    company: "Velocity Commerce",
    avatar: "ER",
  },
]

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length)
  const prev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            What <span className="text-accent">Operators</span> Are Saying
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Testimonial Card */}
          <div className="glass-card rounded-2xl p-8 sm:p-12">
            <Quote className="w-12 h-12 text-accent/30 mb-6" />
            <blockquote className="text-xl sm:text-2xl lg:text-3xl font-medium text-foreground leading-relaxed mb-8">
              "{testimonials[activeIndex].quote}"
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
                {testimonials[activeIndex].avatar}
              </div>
              <div>
                <p className="font-semibold text-foreground">{testimonials[activeIndex].author}</p>
                <p className="text-sm text-muted-foreground">
                  {testimonials[activeIndex].role} at {testimonials[activeIndex].company}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={cn(
                    "w-2 h-2 rounded-full transition-colors",
                    i === activeIndex ? "bg-accent" : "bg-muted-foreground/30",
                  )}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
