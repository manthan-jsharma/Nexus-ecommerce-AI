"use client"

import { useState, useEffect, useRef } from "react"
import { X, Sparkles, Send, Bot, User, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface Message {
  role: "user" | "ai"
  content: string
  timestamp: Date
}

const aiResponses: Record<string, string> = {
  default:
    "I've analyzed your store data. Based on current trends, I recommend focusing on email marketing - your welcome series has a 68% open rate which is exceptional. Would you like me to suggest some optimization strategies?",
  revenue:
    "Your revenue is up 23.5% compared to last period. The main drivers are: 1) Abandoned cart recovery (+34% revenue), 2) New customer acquisition campaign, and 3) VIP loyalty program showing strong repeat purchases. Would you like detailed breakdown?",
  ads: "Your ad campaigns are performing well with an average ROAS of 3.8x. However, I've identified 3 campaigns that could improve by 23% with automated bid adjustments. The 'Brand Awareness - TikTok' campaign is underperforming - consider reallocating that budget.",
  email:
    "Email marketing is your strongest channel! Key insights: Welcome Series (68% open rate, $34K revenue), Abandoned Cart (52% open, $67K revenue - your best performer). I've generated 12 new subject lines predicted to increase opens by 15-22%.",
  support:
    "AI Support is handling 94.2% of tickets automatically with 1m 24s average response time. Customer satisfaction is at 4.8/5. There are 3 escalated tickets that need human attention - should I prioritize those for you?",
  products:
    "5 products are predicted to sell out within 7 days. 'Organic Protein Powder' has only 12 units left but is trending +45%. I recommend immediate reorder. Also, 3 products have pricing optimization opportunities worth ~$12,400/month.",
}

export function AskAIModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      content:
        "Hi! I'm your AI assistant. Ask me anything about your store performance, campaigns, or get recommendations.",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getAIResponse = (userMessage: string): string => {
    const lower = userMessage.toLowerCase()
    if (lower.includes("revenue") || lower.includes("sales") || lower.includes("money")) return aiResponses.revenue
    if (lower.includes("ad") || lower.includes("campaign") || lower.includes("roas")) return aiResponses.ads
    if (lower.includes("email") || lower.includes("newsletter")) return aiResponses.email
    if (lower.includes("support") || lower.includes("ticket") || lower.includes("customer")) return aiResponses.support
    if (lower.includes("product") || lower.includes("inventory") || lower.includes("stock")) return aiResponses.products
    return aiResponses.default
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = { role: "user", content: input, timestamp: new Date() }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    // Simulate AI thinking
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const aiResponse: Message = { role: "ai", content: getAIResponse(input), timestamp: new Date() }
    setMessages((prev) => [...prev, aiResponse])
    setIsTyping(false)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-2xl h-[600px] glass-card rounded-2xl border border-accent/30 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between bg-accent/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">NexusAI Assistant</h3>
              <p className="text-xs text-muted-foreground">Powered by GPT-4</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={cn("flex gap-3", msg.role === "user" && "justify-end")}>
              {msg.role === "ai" && (
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-accent" />
                </div>
              )}
              <div
                className={cn(
                  "max-w-[80%] p-4 rounded-2xl",
                  msg.role === "user" ? "bg-accent text-accent-foreground" : "bg-secondary",
                )}
              >
                <p className="text-sm">{msg.content}</p>
                <p className="text-xs mt-2 opacity-60">
                  {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
              {msg.role === "user" && (
                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-foreground" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-accent" />
              </div>
              <div className="bg-secondary p-4 rounded-2xl">
                <div className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-accent" />
                  <span className="text-sm text-muted-foreground">Analyzing your data...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask about revenue, campaigns, products..."
              className="flex-1 bg-secondary h-12"
            />
            <Button onClick={handleSend} className="h-12 px-6 bg-accent text-accent-foreground">
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex gap-2 mt-3">
            {["How's my revenue?", "Ad performance", "Product insights"].map((q) => (
              <button
                key={q}
                onClick={() => setInput(q)}
                className="px-3 py-1.5 text-xs rounded-full bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
