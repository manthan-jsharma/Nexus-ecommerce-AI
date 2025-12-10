"use client"

import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"
import {
  Phone,
  PhoneCall,
  PhoneOff,
  Mic,
  MicOff,
  Clock,
  User,
  Bot,
  Play,
  Pause,
  ArrowUpRight,
  Zap,
  Volume2,
  Settings,
  FileText,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const metrics = [
  { label: "Calls Handled", value: "1,247", change: "+156", icon: Phone },
  { label: "Avg. Call Duration", value: "3m 42s", change: "-28s", icon: Clock },
  { label: "Resolution Rate", value: "89.4%", change: "+4.2%", icon: PhoneCall },
  { label: "Customer Satisfaction", value: "4.6/5", change: "+0.3", icon: Volume2 },
]

const recentCalls = [
  {
    id: "CALL-4521",
    customer: "Robert K.",
    phone: "+1 (555) 123-4567",
    duration: "4m 12s",
    status: "completed",
    sentiment: "positive",
    summary: "Order status inquiry - resolved with tracking info",
    timestamp: "5 mins ago",
  },
  {
    id: "CALL-4520",
    customer: "Lisa M.",
    phone: "+1 (555) 987-6543",
    duration: "2m 45s",
    status: "completed",
    sentiment: "positive",
    summary: "Product availability check - suggested alternatives",
    timestamp: "18 mins ago",
  },
  {
    id: "CALL-4519",
    customer: "James W.",
    phone: "+1 (555) 456-7890",
    duration: "6m 30s",
    status: "escalated",
    sentiment: "neutral",
    summary: "Billing dispute - transferred to human agent",
    timestamp: "32 mins ago",
  },
  {
    id: "CALL-4518",
    customer: "Amanda P.",
    phone: "+1 (555) 321-0987",
    duration: "3m 18s",
    status: "completed",
    sentiment: "positive",
    summary: "Return request - generated prepaid label",
    timestamp: "1 hour ago",
  },
]

const callScripts = [
  { name: "Order Inquiry", calls: 423, satisfaction: "94%" },
  { name: "Product Support", calls: 312, satisfaction: "91%" },
  { name: "Returns & Refunds", calls: 287, satisfaction: "88%" },
  { name: "Billing Questions", calls: 156, satisfaction: "86%" },
  { name: "General Inquiry", calls: 69, satisfaction: "92%" },
]

interface TranscriptLine {
  speaker: "ai" | "customer"
  text: string
  timestamp: string
}

export function CallAgentContent() {
  const [isSimulating, setIsSimulating] = useState(false)
  const [callDuration, setCallDuration] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTranscriptIndex, setCurrentTranscriptIndex] = useState(0)
  const transcriptRef = useRef<HTMLDivElement>(null)

  const simulatedTranscript: TranscriptLine[] = [
    {
      speaker: "ai",
      text: "Thank you for calling Acme Store. This is your AI assistant. How may I help you today?",
      timestamp: "0:00",
    },
    {
      speaker: "customer",
      text: "Hi, I placed an order three days ago and I haven't received any shipping confirmation yet.",
      timestamp: "0:08",
    },
    {
      speaker: "ai",
      text: "I'd be happy to help you check on that order. Could you please provide me with your order number or the email address associated with your account?",
      timestamp: "0:15",
    },
    { speaker: "customer", text: "Sure, the order number is ORD-7789234.", timestamp: "0:25" },
    {
      speaker: "ai",
      text: "Thank you. I found your order. I can see it's a premium wireless headphone set. Let me check the shipping status for you.",
      timestamp: "0:32",
    },
    {
      speaker: "ai",
      text: "I apologize for the delay. It looks like your order was processed but there was a slight backlog at our warehouse. The good news is it shipped this morning and you should receive it within 2 business days.",
      timestamp: "0:42",
    },
    { speaker: "customer", text: "Oh that's great news! Can you send me the tracking number?", timestamp: "0:55" },
    {
      speaker: "ai",
      text: "I'm sending the tracking details to your email right now. You should receive it within the next few minutes. As a thank you for your patience, I've also added a 10% discount code for your next purchase.",
      timestamp: "1:02",
    },
    { speaker: "customer", text: "Wow, thank you so much! That's really helpful.", timestamp: "1:15" },
    { speaker: "ai", text: "You're welcome! Is there anything else I can help you with today?", timestamp: "1:20" },
    { speaker: "customer", text: "No, that's all. Thanks again!", timestamp: "1:26" },
    { speaker: "ai", text: "Thank you for calling Acme Store. Have a wonderful day!", timestamp: "1:30" },
  ]

  const [transcript, setTranscript] = useState<TranscriptLine[]>([])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isSimulating) {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isSimulating])

  useEffect(() => {
    if (isSimulating && currentTranscriptIndex < simulatedTranscript.length) {
      const timer = setTimeout(
        () => {
          setTranscript((prev) => [...prev, simulatedTranscript[currentTranscriptIndex]])
          setCurrentTranscriptIndex((prev) => prev + 1)
        },
        currentTranscriptIndex === 0 ? 1000 : 3000,
      )
      return () => clearTimeout(timer)
    } else if (currentTranscriptIndex >= simulatedTranscript.length && isSimulating) {
      setTimeout(() => {
        setIsSimulating(false)
      }, 2000)
    }
  }, [isSimulating, currentTranscriptIndex, simulatedTranscript])

  useEffect(() => {
    if (transcriptRef.current) {
      transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight
    }
  }, [transcript])

  const startSimulation = () => {
    setTranscript([])
    setCurrentTranscriptIndex(0)
    setCallDuration(0)
    setIsSimulating(true)
  }

  const endSimulation = () => {
    setIsSimulating(false)
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Status Banner */}
      <div className="glass-card rounded-xl p-5 border-accent/30 bg-accent/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <Phone className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                AI Call Agent
                <span className="px-2 py-0.5 text-xs rounded-full bg-green-500/20 text-green-400">Active</span>
              </h3>
              <p className="text-sm text-muted-foreground">Handling 8 concurrent calls right now</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" className="bg-secondary">
              <Settings className="w-4 h-4 mr-2" />
              Configure
            </Button>
            <Button variant="outline" className="bg-secondary">
              <FileText className="w-4 h-4 mr-2" />
              View Scripts
            </Button>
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
        {/* Live Call Simulator */}
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-foreground">Call Simulator</h3>
              <p className="text-sm text-muted-foreground">Test the AI call agent</p>
            </div>
            {isSimulating && (
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-sm text-red-400 font-mono">{formatDuration(callDuration)}</span>
              </div>
            )}
          </div>

          {/* Call Interface */}
          <div className="p-6">
            {!isSimulating && transcript.length === 0 ? (
              <div className="text-center py-8">
                <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-10 h-10 text-accent" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">Start a Demo Call</h4>
                <p className="text-sm text-muted-foreground mb-6 max-w-sm mx-auto">
                  Experience how the AI handles customer calls with natural conversation
                </p>
                <Button onClick={startSimulation} className="bg-green-500 hover:bg-green-600 text-white">
                  <PhoneCall className="w-4 h-4 mr-2" />
                  Start Simulated Call
                </Button>
              </div>
            ) : (
              <>
                {/* Transcript */}
                <div
                  ref={transcriptRef}
                  className="h-64 overflow-y-auto space-y-3 mb-4 p-4 rounded-xl bg-background/50"
                >
                  {transcript.map((line, i) => (
                    <div key={i} className={cn("flex gap-3", line.speaker === "ai" && "justify-end")}>
                      {line.speaker === "customer" && (
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
                          <User className="w-4 h-4 text-foreground" />
                        </div>
                      )}
                      <div
                        className={cn(
                          "max-w-[80%] p-3 rounded-xl",
                          line.speaker === "customer" ? "bg-secondary" : "bg-accent/20 border border-accent/30",
                        )}
                      >
                        <p className="text-sm text-foreground">{line.text}</p>
                        <p className="text-xs text-muted-foreground mt-1">{line.timestamp}</p>
                      </div>
                      {line.speaker === "ai" && (
                        <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                          <Bot className="w-4 h-4 text-accent" />
                        </div>
                      )}
                    </div>
                  ))}

                  {isSimulating && currentTranscriptIndex < simulatedTranscript.length && (
                    <div className="flex gap-3 justify-end">
                      <div className="bg-accent/20 border border-accent/30 p-3 rounded-xl">
                        <div className="flex items-center gap-2">
                          <Volume2 className="w-4 h-4 text-accent animate-pulse" />
                          <span className="text-xs text-muted-foreground">
                            {simulatedTranscript[currentTranscriptIndex].speaker === "ai"
                              ? "AI speaking..."
                              : "Customer speaking..."}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Call Controls */}
                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center transition-colors",
                      isMuted ? "bg-red-500/20 text-red-400" : "bg-secondary text-foreground hover:bg-secondary/80",
                    )}
                  >
                    {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </button>

                  {isSimulating ? (
                    <button
                      onClick={endSimulation}
                      className="w-16 h-16 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                    >
                      <PhoneOff className="w-6 h-6" />
                    </button>
                  ) : (
                    <button
                      onClick={startSimulation}
                      className="w-16 h-16 rounded-full bg-green-500 text-white flex items-center justify-center hover:bg-green-600 transition-colors"
                    >
                      <PhoneCall className="w-6 h-6" />
                    </button>
                  )}

                  <button className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-secondary/80">
                    {isSimulating ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Recent Calls & Scripts */}
        <div className="space-y-6">
          {/* Recent Calls */}
          <div className="glass-card rounded-xl overflow-hidden">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold text-foreground">Recent Calls</h3>
              <p className="text-sm text-muted-foreground">Latest AI-handled calls</p>
            </div>
            <div className="divide-y divide-border max-h-[240px] overflow-y-auto">
              {recentCalls.map((call) => (
                <div key={call.id} className="p-4 hover:bg-secondary/30 transition-colors cursor-pointer">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-foreground">{call.customer}</span>
                        <span
                          className={cn(
                            "px-2 py-0.5 text-xs rounded-full",
                            call.status === "completed"
                              ? "bg-green-500/20 text-green-400"
                              : "bg-amber-500/20 text-amber-400",
                          )}
                        >
                          {call.status}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{call.summary}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {call.duration} • {call.timestamp}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call Scripts Performance */}
          <div className="glass-card rounded-xl p-5">
            <h3 className="font-semibold text-foreground mb-4">Script Performance</h3>
            <div className="space-y-3">
              {callScripts.map((script) => (
                <div key={script.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Zap className="w-4 h-4 text-accent" />
                    <span className="text-sm text-foreground">{script.name}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-muted-foreground">{script.calls} calls</span>
                    <span className="text-sm font-medium text-green-400">{script.satisfaction}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
