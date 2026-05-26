import { useState, useEffect, useRef } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, Send, User, Clock, AlertCircle, CheckCircle, XCircle, 
  ArrowLeft, Circle, Bell, BellOff, Zap, Tag, StickyNote, X, Plus
} from "lucide-react";
import { Streamdown } from "streamdown";
import { useLocation } from "wouter";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function LiveChatDashboard() {
  const [, setLocation] = useLocation();
  
  // Get user from tRPC
  const { data: user } = trpc.auth.me.useQuery();
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>("default");
  
  // Notes and tags state
  const [sessionNotes, setSessionNotes] = useState("");
  const [sessionTags, setSessionTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");
  const [tagFilter, setTagFilter] = useState<string | null>(null);
  
  // Quick reply state
  const [showQuickReplyDialog, setShowQuickReplyDialog] = useState(false);
  const [quickReplyLabel, setQuickReplyLabel] = useState("");
  const [quickReplyMessage, setQuickReplyMessage] = useState("");
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const previousHandoffCountRef = useRef(0);

  // Redirect non-admin users
  useEffect(() => {
    if (user && user.role !== "admin") {
      setLocation("/");
    }
  }, [user, setLocation]);

  // Check notification permission on mount
  useEffect(() => {
    if ("Notification" in window) {
      setNotificationPermission(Notification.permission);
      setNotificationsEnabled(Notification.permission === "granted");
    }
  }, []);

  // Request notification permission
  const requestNotificationPermission = async () => {
    if (!("Notification" in window)) {
      alert("This browser does not support notifications");
      return;
    }

    const permission = await Notification.requestPermission();
    setNotificationPermission(permission);
    setNotificationsEnabled(permission === "granted");
  };

  // Owner status
  const { data: statusData } = trpc.auth.getStatus.useQuery(undefined, {
    refetchInterval: 10000,
  });
  
  const updateStatusMutation = trpc.auth.updateStatus.useMutation({
    onSuccess: () => {
      trpc.useUtils().auth.getStatus.invalidate();
    },
  });

  const currentStatus = statusData?.status || "available";

  // Fetch sessions
  const { data: handoffSessions = [], refetch: refetchHandoff } = trpc.chat.getHandoffSessions.useQuery(undefined, {
    refetchInterval: 5000,
  });

  const { data: ownerActiveSessions = [], refetch: refetchOwnerActive } = trpc.chat.getOwnerActiveSessions.useQuery(undefined, {
    refetchInterval: 5000,
  });

  const { data: activeSessions = [], refetch: refetchActive } = trpc.chat.getActiveSessions.useQuery(undefined, {
    refetchInterval: 10000,
  });

  // Quick replies
  const { data: quickReplies = [] } = trpc.quickReplies.getAll.useQuery();
  const createQuickReplyMutation = trpc.quickReplies.create.useMutation({
    onSuccess: () => {
      trpc.useUtils().quickReplies.getAll.invalidate();
      setShowQuickReplyDialog(false);
      setQuickReplyLabel("");
      setQuickReplyMessage("");
    },
  });
  const deleteQuickReplyMutation = trpc.quickReplies.delete.useMutation({
    onSuccess: () => {
      trpc.useUtils().quickReplies.getAll.invalidate();
    },
  });

  // Fetch messages for selected session
  const { data: messages = [], refetch: refetchMessages } = trpc.chat.getMessages.useQuery(
    { sessionId: selectedSessionId || "" },
    {
      enabled: !!selectedSessionId,
      refetchInterval: 3000,
    }
  );

  const { data: selectedSession, refetch: refetchSession } = trpc.chat.getSession.useQuery(
    { sessionId: selectedSessionId || "" },
    {
      enabled: !!selectedSessionId,
      refetchInterval: 3000,
    }
  );

  // Update notes/tags when session changes
  useEffect(() => {
    if (selectedSession) {
      setSessionNotes(selectedSession.ownerNotes || "");
      setSessionTags(selectedSession.tags ? JSON.parse(selectedSession.tags) : []);
    }
  }, [selectedSession]);

  // Push notification when new handoff appears
  useEffect(() => {
    if (notificationsEnabled && handoffSessions.length > previousHandoffCountRef.current) {
      const newHandoffs = handoffSessions.length - previousHandoffCountRef.current;
      new Notification("New Customer Needs Help!", {
        body: `${newHandoffs} customer${newHandoffs > 1 ? 's' : ''} requesting assistance`,
        icon: "/favicon.ico",
        tag: "handoff-alert",
      });
    }
    previousHandoffCountRef.current = handoffSessions.length;
  }, [handoffSessions.length, notificationsEnabled]);

  // Mutations
  const takeOverMutation = trpc.chat.ownerTakeOver.useMutation({
    onSuccess: () => {
      refetchHandoff();
      refetchOwnerActive();
      refetchSession();
    },
  });

  const releaseMutation = trpc.chat.ownerRelease.useMutation({
    onSuccess: () => {
      refetchOwnerActive();
      refetchActive();
      refetchSession();
      setSelectedSessionId(null);
    },
  });

  const addMessageMutation = trpc.chat.addMessage.useMutation({
    onSuccess: () => {
      refetchMessages();
      setReplyMessage("");
    },
  });

  const updateNotesAndTagsMutation = trpc.chat.updateNotesAndTags.useMutation({
    onSuccess: () => {
      refetchSession();
    },
  });

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleTakeOver = async (sessionId: string) => {
    await takeOverMutation.mutateAsync({ sessionId });
    setSelectedSessionId(sessionId);
  };

  const handleRelease = async () => {
    if (!selectedSessionId) return;
    await releaseMutation.mutateAsync({ sessionId: selectedSessionId });
  };

  const handleSendMessage = async () => {
    if (!selectedSessionId || !replyMessage.trim()) return;

    await addMessageMutation.mutateAsync({
      sessionId: selectedSessionId,
      role: "owner",
      content: replyMessage,
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleStatusChange = (status: "available" | "away" | "busy") => {
    updateStatusMutation.mutate({ status });
  };

  const handleQuickReply = (message: string) => {
    setReplyMessage(message);
  };

  const handleSaveNotesAndTags = () => {
    if (!selectedSessionId) return;
    
    updateNotesAndTagsMutation.mutate({
      sessionId: selectedSessionId,
      notes: sessionNotes || null,
      tags: sessionTags.length > 0 ? sessionTags : null,
    });
  };

  const handleAddTag = () => {
    if (newTag.trim() && !sessionTags.includes(newTag.trim())) {
      setSessionTags([...sessionTags, newTag.trim()]);
      setNewTag("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    setSessionTags(sessionTags.filter(t => t !== tag));
  };

  const handleCreateQuickReply = () => {
    if (!quickReplyLabel.trim() || !quickReplyMessage.trim()) return;
    
    createQuickReplyMutation.mutate({
      label: quickReplyLabel,
      message: quickReplyMessage,
      sortOrder: quickReplies.length,
    });
  };

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-6">
          <p className="text-muted-foreground">Access denied. Admin only.</p>
        </Card>
      </div>
    );
  }

  // Filter sessions by tag
  const filteredActiveSessions = tagFilter
    ? activeSessions.filter(s => {
        const tags = s.tags ? JSON.parse(s.tags) : [];
        return tags.includes(tagFilter);
      })
    : activeSessions;

  // Mobile: Show conversation view when session is selected
  if (selectedSessionId) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        {/* Mobile Header */}
        <div className="sticky top-0 z-10 bg-background border-b p-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSelectedSessionId(null)}
              className="lg:hidden"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex-1">
              <h3 className="font-semibold text-sm sm:text-base">Session {selectedSessionId.slice(0, 8)}</h3>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <Badge variant={selectedSession?.status === "owner_active" ? "default" : "outline"} className="text-xs">
                  {selectedSession?.status}
                </Badge>
                <Badge variant="outline" className="text-xs">{selectedSession?.interestLevel}</Badge>
                {sessionTags.map(tag => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    <Tag className="h-2 w-2 mr-1" />
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            {selectedSession?.status === "owner_active" && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleRelease}
                disabled={releaseMutation.isPending}
                className="text-xs"
              >
                <XCircle className="h-3 w-3 sm:mr-2" />
                <span className="hidden sm:inline">Release</span>
              </Button>
            )}
            {selectedSession?.status === "handed_off" && (
              <Button
                size="sm"
                onClick={() => handleTakeOver(selectedSessionId)}
                disabled={takeOverMutation.isPending}
                className="text-xs"
              >
                <CheckCircle className="h-3 w-3 sm:mr-2" />
                <span className="hidden sm:inline">Take Over</span>
              </Button>
            )}
          </div>

          {/* Notes and Tags Section */}
          <div className="mt-3 space-y-2">
            <div>
              <label className="text-xs font-medium mb-1 block">Notes:</label>
              <Textarea
                value={sessionNotes}
                onChange={(e) => setSessionNotes(e.target.value)}
                placeholder="Add private notes about this customer..."
                className="text-xs min-h-[60px]"
                onBlur={handleSaveNotesAndTags}
              />
            </div>
            <div>
              <label className="text-xs font-medium mb-1 block">Tags:</label>
              <div className="flex flex-wrap gap-1 mb-2">
                {sessionTags.map(tag => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                    <button
                      onClick={() => {
                        handleRemoveTag(tag);
                        setTimeout(handleSaveNotesAndTags, 100);
                      }}
                      className="ml-1 hover:text-destructive"
                    >
                      <X className="h-2 w-2" />
                    </button>
                  </Badge>
                ))}
              </div>
              <div className="flex gap-1">
                <Input
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="Add tag..."
                  className="text-xs flex-1"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      handleAddTag();
                      setTimeout(handleSaveNotesAndTags, 100);
                    }
                  }}
                />
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    handleAddTag();
                    setTimeout(handleSaveNotesAndTags, 100);
                  }}
                  className="text-xs"
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[80%] rounded-lg p-2.5 sm:p-3 ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : message.role === "owner"
                    ? "bg-green-600 text-white"
                    : "bg-muted"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  {message.role === "owner" && (
                    <Badge variant="secondary" className="text-xs">You</Badge>
                  )}
                  {message.role === "assistant" && (
                    <Badge variant="secondary" className="text-xs">AI</Badge>
                  )}
                </div>
                {message.role === "assistant" ? (
                  <Streamdown className="text-xs sm:text-sm">{message.content}</Streamdown>
                ) : (
                  <p className="text-xs sm:text-sm">{message.content}</p>
                )}
                <p className="text-xs opacity-70 mt-1">
                  {new Date(message.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Reply Input (only if owner has taken over) */}
        {selectedSession?.status === "owner_active" && (
          <div className="sticky bottom-0 p-3 sm:p-4 border-t bg-background space-y-2">
            {/* Quick Replies */}
            {quickReplies.length > 0 && (
              <div className="flex gap-1 flex-wrap">
                {quickReplies.map((qr) => (
                  <Button
                    key={qr.id}
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickReply(qr.message)}
                    className="text-xs"
                  >
                    <Zap className="h-3 w-3 mr-1" />
                    {qr.label}
                  </Button>
                ))}
              </div>
            )}
            
            <div className="flex gap-2">
              <Input
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                disabled={addMessageMutation.isPending}
                className="flex-1 text-sm"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!replyMessage.trim() || addMessageMutation.isPending}
                size="icon"
                className="shrink-0"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Desktop/Tablet: Full dashboard view
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-3 sm:p-6">
        {/* Header with Status Controls */}
        <div className="mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">Live Chat Dashboard</h1>
              <p className="text-sm text-muted-foreground">Manage customer conversations</p>
            </div>
            
            <div className="flex items-center gap-2 flex-wrap">
              {/* Notification Toggle */}
              <Button
                variant={notificationsEnabled ? "default" : "outline"}
                size="sm"
                onClick={requestNotificationPermission}
                disabled={notificationPermission === "denied"}
                className="text-xs sm:text-sm"
              >
                {notificationsEnabled ? <Bell className="h-3 w-3 mr-2" /> : <BellOff className="h-3 w-3 mr-2" />}
                <span className="hidden sm:inline">
                  {notificationPermission === "denied" ? "Blocked" : notificationsEnabled ? "Alerts On" : "Enable Alerts"}
                </span>
                <span className="sm:hidden">
                  {notificationPermission === "denied" ? "X" : notificationsEnabled ? "On" : "Off"}
                </span>
              </Button>

              {/* Quick Reply Manager */}
              <Dialog open={showQuickReplyDialog} onOpenChange={setShowQuickReplyDialog}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="text-xs sm:text-sm">
                    <Zap className="h-3 w-3 mr-2" />
                    Quick Replies
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Manage Quick Replies</DialogTitle>
                    <DialogDescription>
                      Create templates for common responses
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-1 block">Label</label>
                      <Input
                        value={quickReplyLabel}
                        onChange={(e) => setQuickReplyLabel(e.target.value)}
                        placeholder="e.g., Call in 5 min"
                        className="text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">Message</label>
                      <Textarea
                        value={quickReplyMessage}
                        onChange={(e) => setQuickReplyMessage(e.target.value)}
                        placeholder="e.g., Thanks! I'll call you in 5 minutes to discuss details."
                        className="text-sm min-h-[80px]"
                      />
                    </div>
                    <Button
                      onClick={handleCreateQuickReply}
                      disabled={!quickReplyLabel.trim() || !quickReplyMessage.trim() || createQuickReplyMutation.isPending}
                      className="w-full"
                    >
                      Create Template
                    </Button>

                    {/* Existing Templates */}
                    {quickReplies.length > 0 && (
                      <div className="space-y-2 mt-4">
                        <h4 className="text-sm font-medium">Your Templates:</h4>
                        {quickReplies.map((qr) => (
                          <Card key={qr.id} className="p-3">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <p className="font-medium text-sm">{qr.label}</p>
                                <p className="text-xs text-muted-foreground mt-1">{qr.message}</p>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteQuickReplyMutation.mutate({ id: qr.id })}
                                disabled={deleteQuickReplyMutation.isPending}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          </Card>
                        ))}
                      </div>
                    )}
                  </div>
                </DialogContent>
              </Dialog>

              {/* Status Selector */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Status:</span>
                <div className="flex gap-1 sm:gap-2">
                  <Button
                    variant={currentStatus === "available" ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleStatusChange("available")}
                    disabled={updateStatusMutation.isPending}
                    className="text-xs sm:text-sm"
                  >
                    <Circle className={`h-3 w-3 mr-1 sm:mr-2 ${currentStatus === "available" ? "fill-green-500 text-green-500" : ""}`} />
                    <span className="hidden sm:inline">Available</span>
                    <span className="sm:hidden">Avail</span>
                  </Button>
                  <Button
                    variant={currentStatus === "away" ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleStatusChange("away")}
                    disabled={updateStatusMutation.isPending}
                    className="text-xs sm:text-sm"
                  >
                    <Circle className={`h-3 w-3 mr-1 sm:mr-2 ${currentStatus === "away" ? "fill-yellow-500 text-yellow-500" : ""}`} />
                    Away
                  </Button>
                  <Button
                    variant={currentStatus === "busy" ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleStatusChange("busy")}
                    disabled={updateStatusMutation.isPending}
                    className="text-xs sm:text-sm"
                  >
                    <Circle className={`h-3 w-3 mr-1 sm:mr-2 ${currentStatus === "busy" ? "fill-red-500 text-red-500" : ""}`} />
                    Busy
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tag Filter */}
        {activeSessions.some(s => s.tags) && (
          <div className="mb-4 flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Filter by tag:</span>
            <Select value={tagFilter || "all"} onValueChange={(v) => setTagFilter(v === "all" ? null : v)}>
              <SelectTrigger className="w-[180px] text-sm">
                <SelectValue placeholder="All sessions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All sessions</SelectItem>
                {Array.from(new Set(
                  activeSessions
                    .filter(s => s.tags)
                    .flatMap(s => JSON.parse(s.tags!))
                )).map(tag => (
                  <SelectItem key={tag} value={tag}>{tag}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Sessions List */}
        <Tabs defaultValue="handoff" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="handoff" className="relative text-xs sm:text-sm">
              Handoff
              {handoffSessions.length > 0 && (
                <Badge variant="destructive" className="ml-1 sm:ml-2 h-4 w-4 sm:h-5 sm:w-5 p-0 flex items-center justify-center text-xs">
                  {handoffSessions.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="active" className="text-xs sm:text-sm">
              Active
              {ownerActiveSessions.length > 0 && (
                <Badge variant="default" className="ml-1 sm:ml-2 h-4 w-4 sm:h-5 sm:w-5 p-0 flex items-center justify-center text-xs">
                  {ownerActiveSessions.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="all" className="text-xs sm:text-sm">All</TabsTrigger>
          </TabsList>

          {/* Handoff Requests */}
          <TabsContent value="handoff" className="space-y-2 mt-4">
            {handoffSessions.length === 0 ? (
              <Card className="p-6 text-center">
                <CheckCircle className="h-10 w-10 sm:h-12 sm:w-12 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">No handoff requests</p>
              </Card>
            ) : (
              handoffSessions.map((session) => (
                <Card
                  key={session.id}
                  className="p-3 sm:p-4 cursor-pointer hover:bg-accent transition-colors"
                  onClick={() => setSelectedSessionId(session.sessionId)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-xs sm:text-sm">Session {session.sessionId.slice(0, 8)}</span>
                    </div>
                    <Badge variant="destructive" className="text-xs">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      Needs Help
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{session.handoffReason}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                    <Clock className="h-3 w-3" />
                    {session.handoffRequestedAt && new Date(session.handoffRequestedAt).toLocaleString()}
                  </div>
                  <Button
                    size="sm"
                    className="w-full text-xs sm:text-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTakeOver(session.sessionId);
                    }}
                  >
                    Take Over
                  </Button>
                </Card>
              ))
            )}
          </TabsContent>

          {/* Owner Active Sessions */}
          <TabsContent value="active" className="space-y-2 mt-4">
            {ownerActiveSessions.length === 0 ? (
              <Card className="p-6 text-center">
                <MessageCircle className="h-10 w-10 sm:h-12 sm:w-12 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">No active conversations</p>
              </Card>
            ) : (
              ownerActiveSessions.map((session) => (
                <Card
                  key={session.id}
                  className="p-3 sm:p-4 cursor-pointer hover:bg-accent transition-colors"
                  onClick={() => setSelectedSessionId(session.sessionId)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-xs sm:text-sm">Session {session.sessionId.slice(0, 8)}</span>
                    </div>
                    <Badge variant="default" className="text-xs">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      You're Active
                    </Badge>
                  </div>
                  {session.tags && (
                    <div className="flex gap-1 mb-2 flex-wrap">
                      {JSON.parse(session.tags).map((tag: string) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          <Tag className="h-2 w-2 mr-1" />
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    Last: {session.lastMessageAt && new Date(session.lastMessageAt).toLocaleString()}
                  </div>
                </Card>
              ))
            )}
          </TabsContent>

          {/* All Active Sessions */}
          <TabsContent value="all" className="space-y-2 mt-4">
            {filteredActiveSessions.length === 0 ? (
              <Card className="p-6 text-center">
                <MessageCircle className="h-10 w-10 sm:h-12 sm:w-12 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  {tagFilter ? `No sessions with tag "${tagFilter}"` : "No active sessions"}
                </p>
              </Card>
            ) : (
              filteredActiveSessions.map((session) => (
                <Card
                  key={session.id}
                  className="p-3 sm:p-4 cursor-pointer hover:bg-accent transition-colors"
                  onClick={() => setSelectedSessionId(session.sessionId)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-xs sm:text-sm">Session {session.sessionId.slice(0, 8)}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {session.interestLevel}
                    </Badge>
                  </div>
                  {session.tags && (
                    <div className="flex gap-1 mb-2 flex-wrap">
                      {JSON.parse(session.tags).map((tag: string) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          <Tag className="h-2 w-2 mr-1" />
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                  {session.ownerNotes && (
                    <div className="flex items-start gap-2 mb-2">
                      <StickyNote className="h-3 w-3 text-muted-foreground mt-0.5" />
                      <p className="text-xs text-muted-foreground line-clamp-2">{session.ownerNotes}</p>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    Last: {session.lastMessageAt && new Date(session.lastMessageAt).toLocaleString()}
                  </div>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
