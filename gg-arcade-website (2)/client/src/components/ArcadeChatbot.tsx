import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { MessageCircle, X, Send, Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Streamdown } from "streamdown";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function ArcadeChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [sessionId] = useState(() => `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`);
  const [handoffTriggered, setHandoffTriggered] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hey! I'm **Dewey**, your guide to G&G Arcade. I'm here to help you explore custom cabinets, answer your questions, and point you in the right direction. What can I help you with today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const synthesisRef = useRef<SpeechSynthesisUtterance | null>(null);
  const handleSendRef = useRef<((text: string) => Promise<void>) | null>(null);

  const ttsMutation = trpc.tts.speak.useMutation();
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);

  // Chat session mutations
  const upsertSessionMutation = trpc.chat.upsertSession.useMutation();
  const addMessageMutation = trpc.chat.addMessage.useMutation();
  const updateInterestMutation = trpc.chat.updateInterestLevel.useMutation();
  const requestHandoffMutation = trpc.chat.requestHandoff.useMutation();

  // Initialize session when chat opens
  useEffect(() => {
    if (isOpen && !handoffTriggered) {
      upsertSessionMutation.mutate({ sessionId });
    }
  }, [isOpen]);

  // Detect serious buyer interest and trigger handoff
  const detectHandoffTriggers = (userMessage: string, aiResponse: string) => {
    const lowerMessage = userMessage.toLowerCase();
    const lowerResponse = aiResponse.toLowerCase();
    
    // Serious buyer signals
    const seriousSignals = [
      // Direct contact requests
      /\b(call|phone|speak|talk|contact|reach).*(you|owner|greg|person|human|someone)\b/i,
      /\b(real person|actual person|human|live person)\b/i,
      /\bcan i (talk|speak|call)\b/i,
      
      // Purchase intent
      /\b(buy|purchase|order|place an order|ready to buy)\b/i,
      /\b(how (much|long)|price|cost|quote).*(custom|specific|exact|detailed)\b/i,
      /\b(timeline|when can|how soon|delivery time)\b/i,
      
      // Serious customization
      /\b(custom|specific|special|unique).*(design|artwork|feature|requirement)\b/i,
      /\b(bulk|multiple|several).*(cabinet|order)\b/i,
      /\b(business|commercial|arcade|bar|restaurant)\b/i,
    ];

    const matchesSerious = seriousSignals.some(pattern => pattern.test(lowerMessage));
    
    if (matchesSerious && !handoffTriggered) {
      // Trigger handoff
      setHandoffTriggered(true);
      
      const reason = `Customer shows serious interest: "${userMessage.slice(0, 100)}..."`;
      
      requestHandoffMutation.mutate({
        sessionId,
        reason,
      });

      updateInterestMutation.mutate({
        sessionId,
        level: "serious",
      });

      // Add system message with phone number
      // Note: We always share the phone number for serious inquiries
      const handoffMessage: Message = {
        role: "assistant",
        content: `I can see you're ready to discuss specifics! Let me connect you with Greg, the owner. You can call him at **(434) 278-6393** to leave a message. He reviews all voicemails and will call you back personally to discuss your custom pricing, timelines, and special requirements!`,
        timestamp: new Date(),
      };
      
      setMessages((prev) => [...prev, handoffMessage]);
      
      return true;
    }
    
    return false;
  };

  const chatMutation = trpc.chatbot.sendMessage.useMutation({
    onSuccess: async (response: { message: string }, variables) => {
      // Start voice generation FIRST (highest priority for timing)
      let voicePromise: Promise<any> | null = null;
      if (voiceEnabled) {
        voicePromise = ttsMutation.mutateAsync({ text: response.message });
      }
      
      // Display text immediately (happens in parallel with voice generation)
      const assistantMessage: Message = {
        role: "assistant",
        content: response.message,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      
      // Play audio as soon as it's ready (already generating in background)
      if (voicePromise) {
        voicePromise.then((result) => {
          // Stop any currently playing audio
          if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
          }

          // Create and play new audio immediately
          const audio = new Audio(`data:${result.mimeType};base64,${result.audio}`);
          setCurrentAudio(audio);
          audio.onended = () => setIsSpeaking(false);
          audio.onplay = () => setIsSpeaking(true);
          audio.play().catch((err) => console.error("Audio playback error:", err));
        }).catch((error) => {
          console.error("TTS error:", error);
          setIsSpeaking(false);
        });
      }

      // Save messages to database
      addMessageMutation.mutate({
        sessionId,
        role: "assistant",
        content: response.message,
      });

      // Detect handoff triggers
      const userMessage = variables.message;
      detectHandoffTriggers(userMessage, response.message);
    },
  });

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Initialize speech recognition (only once)
  useEffect(() => {
    if (!recognitionRef.current && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
        // User will manually click Send button after dictating
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (synthesisRef.current && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (error) {
        console.error('Speech recognition error:', error);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };



  const stopSpeaking = () => {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      setIsSpeaking(false);
    }
  };

  const handleSendWithText = useCallback(async (text: string) => {
    if (!text.trim() || chatMutation.isPending) return;

    const userMessage: Message = {
      role: "user",
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    
    // Save user message to database
    addMessageMutation.mutate({
      sessionId,
      role: "user",
      content: text,
    });
    
    setInput("");

    // Stop any ongoing speech
    stopSpeaking();

    await chatMutation.mutateAsync({
      message: text,
      conversationHistory: messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    });
  }, [chatMutation, addMessageMutation, sessionId, messages]);
  
  // Keep ref updated with latest function
  useEffect(() => {
    handleSendRef.current = handleSendWithText;
  }, [handleSendWithText]);

  const handleSend = async () => {
    await handleSendWithText(input);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50"
        size="icon"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    );
  }

  return (
    <Card className="fixed bottom-4 right-4 w-[calc(100vw-2rem)] max-w-96 h-[calc(100vh-2rem)] max-h-[600px] md:bottom-6 md:right-6 md:w-96 md:h-[600px] shadow-2xl z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b bg-primary text-primary-foreground rounded-t-lg">
        <div className="flex items-center gap-2">
          <MessageCircle className="h-5 w-5" />
          <div>
            <h3 className="font-semibold">Dewey</h3>
            <p className="text-xs opacity-90">Powered by Gemini AI</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
            onClick={() => setVoiceEnabled(!voiceEnabled)}
            title={voiceEnabled ? "Disable voice" : "Enable voice"}
          >
            {voiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
            onClick={() => {
              // Stop any playing audio when closing chatbot
              if (currentAudio) {
                currentAudio.pause();
                currentAudio.currentTime = 0;
                setCurrentAudio(null);
              }
              setIsSpeaking(false);
              setIsOpen(false);
            }}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                message.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted"
              }`}
            >
              {message.role === "assistant" ? (
                <Streamdown className="text-sm">
                  {message.content}
                </Streamdown>
              ) : (
                <p className="text-sm">{message.content}</p>
              )}
              <p className="text-xs opacity-70 mt-1">
                {message.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}
        {chatMutation.isPending && (
          <div className="flex justify-start">
            <div className="bg-muted rounded-lg p-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={isListening ? "Listening..." : "Ask me anything..."}
            disabled={chatMutation.isPending || isListening}
            className="flex-1"
          />
          <Button
            onClick={isListening ? stopListening : startListening}
            variant={isListening ? "destructive" : "outline"}
            size="icon"
            disabled={chatMutation.isPending}
            title={isListening ? "Stop listening" : "Start voice input"}
          >
            {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </Button>
          <Button
            onClick={handleSend}
            disabled={!input.trim() || chatMutation.isPending}
            size="icon"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
        {isSpeaking && (
          <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Volume2 className="h-3 w-3 animate-pulse" />
              Speaking...
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={stopSpeaking}
              className="h-6 text-xs"
            >
              Stop
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
