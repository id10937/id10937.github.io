import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, Search, ArrowLeft, Phone, Video, MoreVertical, Briefcase, Rocket } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';

interface ChatMessage {
  id: string;
  content: string;
  timestamp: string;
  isMe: boolean;
}

interface ChatThread {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  startup?: string;
  role: 'investor' | 'founder';
  messages: ChatMessage[];
}

// Mock threads for investors (talking to founders)
const investorThreads: ChatThread[] = [
  {
    id: '1',
    name: 'Sarah Martinez',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    lastMessage: "Thanks for your interest! I'd love to discuss our AI approach.",
    timestamp: '2m ago',
    unread: 2,
    startup: 'NeuraTech',
    role: 'founder',
    messages: [
      { id: '1', content: "Hi Sarah! I saw NeuraTech's pitch and I'm very interested in learning more about your AI technology.", timestamp: '10:30 AM', isMe: true },
      { id: '2', content: "Thanks for reaching out! We're excited about our neural network approach.", timestamp: '10:32 AM', isMe: false },
      { id: '3', content: "What makes your solution different from existing players?", timestamp: '10:35 AM', isMe: true },
      { id: '4', content: "Thanks for your interest! I'd love to discuss our AI approach.", timestamp: '10:38 AM', isMe: false },
    ],
  },
  {
    id: '2',
    name: 'David Kim',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face',
    lastMessage: 'Our latest metrics show 25% month-over-month growth.',
    timestamp: '1h ago',
    unread: 0,
    startup: 'FinBot',
    role: 'founder',
    messages: [
      { id: '1', content: "Hi David, impressive pitch! Can you share more about your traction?", timestamp: 'Yesterday', isMe: true },
      { id: '2', content: "Absolutely! We've onboarded 50+ enterprise clients this quarter.", timestamp: 'Yesterday', isMe: false },
      { id: '3', content: "That's great! What's your MRR looking like?", timestamp: 'Yesterday', isMe: true },
      { id: '4', content: 'Our latest metrics show 25% month-over-month growth.', timestamp: '1h ago', isMe: false },
    ],
  },
  {
    id: '3',
    name: 'Omar Khalil',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    lastMessage: 'Would you be available for a demo next week?',
    timestamp: '3h ago',
    unread: 1,
    startup: 'CloudMind',
    role: 'founder',
    messages: [
      { id: '1', content: "CloudMind looks promising. Tell me about your tech stack.", timestamp: '2 days ago', isMe: true },
      { id: '2', content: "We use a microservices architecture with Kubernetes.", timestamp: '2 days ago', isMe: false },
      { id: '3', content: 'Would you be available for a demo next week?', timestamp: '3h ago', isMe: false },
    ],
  },
];

// Mock threads for founders (talking to investors)
const founderThreads: ChatThread[] = [
  {
    id: '1',
    name: 'Michael Chen',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    lastMessage: "I'd like to schedule a call to discuss investment terms.",
    timestamp: '5m ago',
    unread: 1,
    startup: 'Angel Investor',
    role: 'investor',
    messages: [
      { id: '1', content: "Hi! I watched your pitch and I'm impressed with your traction.", timestamp: '11:00 AM', isMe: false },
      { id: '2', content: "Thank you Michael! We're excited about our growth trajectory.", timestamp: '11:05 AM', isMe: true },
      { id: '3', content: "What's your current funding situation?", timestamp: '11:10 AM', isMe: false },
      { id: '4', content: "We're raising a $2M seed round at $10M valuation.", timestamp: '11:15 AM', isMe: true },
      { id: '5', content: "I'd like to schedule a call to discuss investment terms.", timestamp: '11:20 AM', isMe: false },
    ],
  },
  {
    id: '2',
    name: 'Jessica Wong',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    lastMessage: "Can you send over your pitch deck?",
    timestamp: '2h ago',
    unread: 0,
    startup: 'VC Partner',
    role: 'investor',
    messages: [
      { id: '1', content: "Your 60-second pitch was compelling!", timestamp: 'Yesterday', isMe: false },
      { id: '2', content: "Thank you! We've been working hard on refining our message.", timestamp: 'Yesterday', isMe: true },
      { id: '3', content: "Can you send over your pitch deck?", timestamp: '2h ago', isMe: false },
    ],
  },
  {
    id: '3',
    name: 'Robert Taylor',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    lastMessage: "Our fund focuses on AI startups. Very interested.",
    timestamp: '1d ago',
    unread: 0,
    startup: 'Tech Fund',
    role: 'investor',
    messages: [
      { id: '1', content: "Our fund focuses on AI startups. Very interested.", timestamp: '1d ago', isMe: false },
    ],
  },
];

export default function Chat() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedThread, setSelectedThread] = useState<ChatThread | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [threads, setThreads] = useState<ChatThread[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Set threads based on user role
  useEffect(() => {
    if (user?.role === 'founder') {
      setThreads(founderThreads);
    } else {
      setThreads(investorThreads);
    }
  }, [user?.role]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedThread?.messages]);

  const filteredThreads = threads.filter(thread =>
    thread.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    thread.startup?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedThread) return;

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      content: newMessage.trim(),
      timestamp: 'Just now',
      isMe: true,
    };

    // Update the selected thread with new message
    const updatedThread = {
      ...selectedThread,
      messages: [...selectedThread.messages, newMsg],
      lastMessage: newMessage.trim(),
      timestamp: 'Just now',
    };

    setSelectedThread(updatedThread);
    setThreads(prev => prev.map(t => t.id === updatedThread.id ? updatedThread : t));
    setNewMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Conversation View
  if (selectedThread) {
    return (
      <div className="flex min-h-[100dvh] flex-col cosmic-bg lg:pl-60">
        {/* Chat Header */}
        <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-background/70 backdrop-blur-xl">
          <div className="mx-auto flex h-14 max-w-lg items-center px-4 gap-3">
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-9 w-9 rounded-full"
              onClick={() => setSelectedThread(null)}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3 flex-1">
              <img
                src={selectedThread.avatar}
                alt={selectedThread.name}
                className="h-10 w-10 rounded-full object-cover ring-2 ring-white/[0.1]"
              />
              <div className="min-w-0">
                <p className="font-display truncate font-semibold text-white">{selectedThread.name}</p>
                <p className="text-xs text-electric">{selectedThread.startup}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full">
                <Phone className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full">
                <Video className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </header>

        {/* Messages */}
        <main className="flex-1 overflow-y-auto pb-20">
          <div className="mx-auto max-w-lg px-4 py-4 space-y-3">
            <AnimatePresence>
              {selectedThread.messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={cn(
                    "flex",
                    message.isMe ? "justify-end" : "justify-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[80%] px-4 py-2.5 rounded-2xl",
                      message.isMe
                        ? "bg-primary text-primary-foreground rounded-br-md"
                        : "bg-white/[0.06] text-white rounded-bl-md"
                    )}
                  >
                    <p className="text-sm leading-relaxed">{message.content}</p>
                    <p className={cn(
                      "text-[10px] mt-1",
                      message.isMe ? "text-primary-foreground/70" : "text-white/40"
                    )}>
                      {message.timestamp}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>
        </main>

        {/* Message Input */}
        <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-xl border-t border-white/[0.08] p-4">
          <div className="mx-auto max-w-lg flex items-center gap-2">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Type a message..."
              className="flex-1 bg-white/[0.04] border-white/[0.08] rounded-full h-11 px-4"
            />
            <Button 
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
              size="icon"
              className="h-11 w-11 rounded-full bg-primary hover:bg-primary/90"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Thread List View
  return (
    <div className="min-h-[100dvh] cosmic-bg pb-28 lg:pl-60">
      <Header title="Messages" />

      <main className="mx-auto max-w-lg px-4 py-4">
        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className="pl-10 bg-white/[0.04] border-white/[0.08] rounded-xl h-11"
            />
          </div>
        </motion.div>

        {/* Role Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-4 flex items-center gap-2 rounded-xl border border-electric/20 bg-electric/[0.08] px-3 py-2"
        >
          {user?.role === 'founder' ? (
            <Briefcase className="h-3.5 w-3.5 shrink-0 text-electric" />
          ) : (
            <Rocket className="h-3.5 w-3.5 shrink-0 text-electric" />
          )}
          <p className="text-xs text-electric">
            {user?.role === 'founder'
              ? 'Conversations with interested investors'
              : 'Conversations with startup founders'}
          </p>
        </motion.div>

        {/* Chat Threads */}
        <div className="space-y-2">
          {filteredThreads.map((thread, index) => (
            <motion.button
              key={thread.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedThread(thread)}
              className={cn(
                "w-full flex items-start gap-3 p-4 rounded-2xl transition-all text-left",
                "bg-white/[0.03] border border-white/[0.06] backdrop-blur-xl",
                "hover:bg-white/[0.06] hover:border-white/[0.1]"
              )}
            >
              <div className="relative shrink-0">
                <img
                  src={thread.avatar}
                  alt={thread.name}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-white/[0.1]"
                />
                {thread.unread > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {thread.unread}
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-medium text-white truncate">{thread.name}</span>
                  <span className="text-[10px] text-white/40 shrink-0">{thread.timestamp}</span>
                </div>
                {thread.startup && (
                  <span className="inline-block text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded-full mb-1">
                    {thread.startup}
                  </span>
                )}
                <p className="text-sm text-white/60 truncate">{thread.lastMessage}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {filteredThreads.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-16 text-center"
          >
            <div className="h-16 w-16 rounded-full bg-white/[0.04] flex items-center justify-center mb-4">
              <MessageCircle className="h-8 w-8 text-white/30" />
            </div>
            <p className="text-white/50">No conversations found</p>
            <p className="text-sm text-white/30 mt-1">
              {user?.role === 'founder' 
                ? 'Investors who show interest will appear here' 
                : 'Express interest in startups to start chatting'}
            </p>
          </motion.div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
