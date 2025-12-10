"use client"

import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"
import {
  Headphones,
  MessageSquare,
  Clock,
  User,
  Bot,
  Send,
  ThumbsUp,
  ThumbsDown,
  ArrowUpRight,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const tickets = [
  {
    id: "#4892",
    customer: "Sarah M.",
    subject: "Order not delivered",
    status: "resolved",
    priority: "high",
    aiHandled: true,
    responseTime: "2m",
    satisfaction: "positive",
    timestamp: "10 mins ago",
  },
  {
    id: "#4891",
    customer: "John D.",
    subject: "Size exchange request",
    status: "in_progress",
    priority: "medium",
    aiHandled: true,
    responseTime: "1m",
    satisfaction: null,
    timestamp: "25 mins ago",
  },
  {
    id: "#4890",
    customer: "Emily R.",
    subject: "Discount code not working",
    status: "resolved",
    priority: "low",
    aiHandled: true,
    responseTime: "45s",
    satisfaction: "positive",
    timestamp: "1 hour ago",
  },
  {
    id: "#4889",
    customer: "Mike T.",
    subject: "Product quality complaint",
    status: "escalated",
    priority: "high",
    aiHandled: false,
    responseTime: "5m",
    satisfaction: "negative",
    timestamp: "2 hours ago",
  },
]

const metrics = [
  { label: "AI Resolution Rate", value: "94.2%", change: "+3.1%", icon: Bot },
  { label: "Avg. Response Time", value: "1m 24s", change: "-45s", icon: Clock },
  { label: "Customer Satisfaction", value: "4.8/5", change: "+0.2", icon: ThumbsUp },
  { label: "Tickets Today", value: "247", change: "+18", icon: MessageSquare },
]

interface Message {
  role: "customer" | "ai"
  message: string
  time: string
}

const aiResponses: Record<string, string> = {
  order:
    "I found your order! It appears there was a slight delay at our fulfillment center. Your package is now in transit and scheduled for delivery tomorrow by 8 PM. I've also added a 15% discount code (SORRY15) for your next order. Is there anything else I can help with?",
  return:
    "I'd be happy to help you with a return! I've initiated the return process for your order. You'll receive a prepaid shipping label via email within the next 5 minutes. Once we receive the item, your refund will be processed within 2-3 business days.",
  discount:
    "I apologize for the inconvenience with your discount code. I've applied a fresh 20% discount directly to your account that will automatically apply to your next purchase. The code 'VIP20' is now active and valid for 30 days!",
  product:
    "Thank you for reaching out about the product. I've reviewed your order and I'm arranging a replacement to be shipped out today with express delivery at no extra cost. You don't need to return the defective item. Is there anything else I can assist you with?",
  default:
    "Thank you for your message! I'm analyzing your request now. Based on your account history, I can see you're a valued customer. Let me find the best solution for you. Could you provide a bit more detail about your concern?",
}

export function SupportContent() {
  const [message, setMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [conversation, setConversation] = useState<Message[]>([
    { role: "customer", message: "Hi, I ordered a jacket 5 days ago and it still hasn't arrived", time: "2:34 PM" },
    {
      role: "ai",
      message:
        "Hi Sarah! I apologize for the delay with your order. Let me check the status right away. Could you please provide your order number?",
      time: "2:34 PM",
    },
    { role: "customer", message: "Yes, it's #ORD-8834721", time: "2:35 PM" },
    {
      role: "ai",
      message:
        "Thank you! I found your order. It appears there was a slight delay at our fulfillment center. Your package is now in transit and scheduled for delivery tomorrow by 8 PM. I've also added a 15% discount code (SORRY15) for your next order. Is there anything else I can help with?",
      time: "2:35 PM",
    },
    { role: "customer", message: "That's great, thank you so much!", time: "2:36 PM" },
  ])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [conversation])

  const getAIResponse = (userMessage: string): string => {
    const lower = userMessage.toLowerCase()
    if (lower.includes("order") || lower.includes("delivery") || lower.includes("ship")) return aiResponses.order
    if (lower.includes("return") || lower.includes("refund")) return aiResponses.return
    if (lower.includes("discount") || lower.includes("code") || lower.includes("coupon")) return aiResponses.discount
    if (lower.includes("product") || lower.includes("quality") || lower.includes("defect")) return aiResponses.product
    return aiResponses.default
  }

  const handleSend = async () => {
    if (!message.trim()) return

    const currentTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    const newMessage: Message = { role: "customer", message, time: currentTime }
    setConversation((prev) => [...prev, newMessage])
    setMessage("")
    setIsTyping(true)

    // Simulate AI typing
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const aiMessage: Message = {
      role: "ai",
      message: getAIResponse(message),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }
    setConversation((prev) => [...prev, aiMessage])
    setIsTyping(false)
  }

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Live Status Banner */}
      <div className="glass-card rounded-xl p-5 border-green-500/30 bg-green-500/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
              <Headphones className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                AI Support Active
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              </h3>
              <p className="text-sm text-muted-foreground">Handling 23 conversations right now</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-400">94.2%</p>
              <p className="text-xs text-muted-foreground">Auto-resolved</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">1m 24s</p>
              <p className="text-xs text-muted-foreground">Avg. response</p>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="glass-card rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                <metric.icon className="w-5 h-5 text-accent" />
              </div>
              <span className="flex items-center gap-1 text-sm font-medium text-green-400">
                <ArrowUpRight className="w-4 h-4" />
                {metric.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">{metric.value}</p>
            <p className="text-sm text-muted-foreground">{metric.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Live Conversation Preview - Interactive */}
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                <User className="w-5 h-5 text-foreground" />
              </div>
              <div>
                <p className="font-medium text-foreground">Sarah M.</p>
                <p className="text-xs text-green-400">AI handling conversation</p>
              </div>
            </div>
            <span className="px-2 py-1 text-xs rounded bg-green-500/20 text-green-400">Live</span>
          </div>

          <div className="p-4 h-72 overflow-y-auto space-y-4 bg-background/50">
            {conversation.map((msg, i) => (
              <div key={i} className={cn("flex gap-3", msg.role === "ai" && "justify-end")}>
                {msg.role === "customer" && (
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
                    <User className="w-4 h-4 text-foreground" />
                  </div>
                )}
                <div
                  className={cn(
                    "max-w-[80%] p-3 rounded-xl",
                    msg.role === "customer" ? "bg-secondary" : "bg-accent/20 border border-accent/30",
                  )}
                >
                  <p className="text-sm text-foreground">{msg.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{msg.time}</p>
                </div>
                {msg.role === "ai" && (
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-accent" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3 justify-end">
                <div className="bg-accent/20 border border-accent/30 p-3 rounded-xl">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <div
                        className="w-2 h-2 rounded-full bg-accent animate-bounce"
                        style={{ animationDelay: "0ms" }}
                      />
                      <div
                        className="w-2 h-2 rounded-full bg-accent animate-bounce"
                        style={{ animationDelay: "150ms" }}
                      />
                      <div
                        className="w-2 h-2 rounded-full bg-accent animate-bounce"
                        style={{ animationDelay: "300ms" }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">AI is typing...</span>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-accent" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type a customer message to test AI..."
                className="flex-1 bg-secondary"
              />
              <Button onClick={handleSend} size="icon" className="bg-accent text-accent-foreground">
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Try: "I want to return my order" or "My discount code isn't working"
            </p>
          </div>
        </div>

        {/* Recent Tickets */}
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold text-foreground">Recent Tickets</h3>
            <p className="text-sm text-muted-foreground">Latest support requests</p>
          </div>

          <div className="divide-y divide-border">
            {tickets.map((ticket) => (
              <div key={ticket.id} className="p-4 hover:bg-secondary/30 transition-colors cursor-pointer">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-foreground">{ticket.id}</span>
                      <span
                        className={cn(
                          "px-2 py-0.5 text-xs rounded-full",
                          ticket.status === "resolved"
                            ? "bg-green-500/20 text-green-400"
                            : ticket.status === "escalated"
                              ? "bg-red-500/20 text-red-400"
                              : "bg-amber-500/20 text-amber-400",
                        )}
                      >
                        {ticket.status.replace("_", " ")}
                      </span>
                      {ticket.aiHandled && (
                        <span className="flex items-center gap-1 text-xs text-accent">
                          <Zap className="w-3 h-3" /> AI
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-foreground truncate">{ticket.subject}</p>
                    <p className="text-xs text-muted-foreground">
                      {ticket.customer} • {ticket.timestamp}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {ticket.satisfaction === "positive" && <ThumbsUp className="w-4 h-4 text-green-400" />}
                    {ticket.satisfaction === "negative" && <ThumbsDown className="w-4 h-4 text-red-400" />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
