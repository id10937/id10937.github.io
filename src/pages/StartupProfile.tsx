import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Bookmark, MessageCircle, MapPin, TrendingUp, Users, Target, BarChart3, DollarSign, Brain, Star, AlertTriangle, Lightbulb, ExternalLink, Video, Mail, Play, Building2, Globe, Sparkles, Zap, FileText, Image, Calendar } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { mockStartups } from '@/data/mockData';
import { useFeed } from '@/contexts/FeedContext';
import { cn } from '@/lib/utils';
import { BottomNav } from '@/components/layout/BottomNav';

export default function StartupProfile() {
  const { id } = useParams();
  const { feedItems, toggleLike, toggleSave, toggleFollow } = useFeed();
  const [showBookingDialog, setShowBookingDialog] = useState(false);
  const [showMessageDialog, setShowMessageDialog] = useState(false);
  const [message, setMessage] = useState('');
  
  const feedItem = feedItems.find(item => item.id === id);
  const startup = feedItem || mockStartups.find(s => s.id === id);

  const handleBookConsultation = () => {
    toast.success('Consultation requested', {
      description: `${startup?.founderName} will get your booking request.`
    });
    setShowBookingDialog(false);
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      toast.success('Message sent', {
        description: `Your message went to ${startup?.founderName}.`
      });
      setMessage('');
      setShowMessageDialog(false);
    }
  };

  if (!startup) {
    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-4 cosmic-bg px-6 text-center">
        <p className="text-muted-foreground">We couldn't find that startup.</p>
        <Link to="/home">
          <Button variant="outline" className="rounded-full border-white/10 bg-white/[0.03] hover:bg-white/[0.07]">
            Back to home
          </Button>
        </Link>
      </div>
    );
  }

  const fundingProgress = (startup.raisedAmount / startup.fundingGoal) * 100;

  return (
    <div className="min-h-[100dvh] cosmic-bg pb-28 lg:pl-60">
      {/* Header */}
      <div className="sticky top-0 z-40 border-b border-white/[0.06] bg-background/70 backdrop-blur-xl">
        <div className="mx-auto max-w-lg flex items-center gap-4 px-4 h-14">
          <Link to="/home">
            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full hover:bg-white/[0.08]">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex-1 min-w-0">
            <h1 className="font-display truncate font-bold text-foreground">{startup.name}</h1>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => feedItem && toggleLike(startup.id)}
              className={cn(
                "h-9 w-9 rounded-full transition-all",
                feedItem?.isLiked ? 'text-destructive bg-destructive/10' : 'hover:bg-white/[0.08]'
              )}
            >
              <Heart className={cn('h-5 w-5 transition-transform', feedItem?.isLiked && 'fill-current scale-110')} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => feedItem && toggleSave(startup.id)}
              className={cn(
                "h-9 w-9 rounded-full transition-all",
                feedItem?.isSaved ? 'text-primary bg-primary/10' : 'hover:bg-white/[0.08]'
              )}
            >
              <Bookmark className={cn('h-5 w-5 transition-transform', feedItem?.isSaved && 'fill-current scale-110')} />
            </Button>
          </div>
        </div>
      </div>

      {/* Hero Card */}
      <div className="mx-auto max-w-lg px-4 py-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-2xl overflow-hidden"
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img src={startup.thumbnailUrl} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/95 to-background/60" />
          </div>
          
          {/* Content */}
          <div className="relative p-5 pt-20 border border-white/[0.08] rounded-2xl">
            <div className="flex items-end gap-4">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-br from-primary to-accent rounded-xl blur opacity-50" />
                <img
                  src={startup.founderAvatar}
                  alt={startup.founderName}
                  className="relative h-16 w-16 rounded-xl object-cover border-2 border-white/[0.15]"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-display text-xl font-bold text-foreground">{startup.name}</h2>
                <p className="text-sm text-muted-foreground truncate">{startup.founderName} • {startup.industry}</p>
              </div>
            </div>
            
            <p className="text-sm text-white/70 mt-4 line-clamp-2">{startup.description}</p>
            
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-primary/20 text-primary border border-primary/30">
                <TrendingUp className="h-3 w-3 mr-1.5" />
                {startup.stage}
              </span>
              <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-white/[0.05] text-white/70">
                <MapPin className="h-3 w-3 mr-1.5" />
                {startup.location}
              </span>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3 mt-5 pt-5 border-t border-white/[0.08]">
              <div className="text-center">
                <div className="font-display tnum text-lg font-bold gradient-text">${(startup.raisedAmount / 1000000).toFixed(1)}M</div>
                <div className="text-xs text-white/50">Raised</div>
              </div>
              <div className="text-center border-x border-white/[0.08]">
                <div className="font-display tnum text-lg font-bold gradient-text">{startup.interests}</div>
                <div className="text-xs text-white/50">Interested</div>
              </div>
              <div className="text-center">
                <div className="font-display tnum text-lg font-bold gradient-text">{Math.round(fundingProgress)}%</div>
                <div className="text-xs text-white/50">Funded</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-5">
              <Button
                variant={feedItem?.isFollowed ? 'default' : 'outline'}
                size="sm"
                className={cn(
                  "flex-1 rounded-full transition-all",
                  feedItem?.isFollowed && "gradient-accent shadow-glow"
                )}
                onClick={() => feedItem && toggleFollow(startup.id)}
              >
                <Sparkles className={cn('h-4 w-4 mr-1.5', feedItem?.isFollowed && 'animate-pulse')} />
                {feedItem?.isFollowed ? 'Following' : 'Follow'}
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="rounded-full h-9 w-9 shrink-0 border-white/[0.1] hover:bg-white/[0.05]"
                onClick={() => setShowMessageDialog(true)}
              >
                <Mail className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="rounded-full h-9 w-9 shrink-0 border-white/[0.1] hover:bg-white/[0.05]"
                onClick={() => setShowBookingDialog(true)}
              >
                <Video className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tabbed Content */}
      <div className="mx-auto max-w-lg px-4">
        <Tabs defaultValue="canvas" className="w-full">
          <TabsList className="w-full grid grid-cols-3 mb-4 p-1 bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-full">
            <TabsTrigger 
              value="canvas" 
              className="flex items-center gap-1.5 rounded-full data-[state=active]:bg-white/[0.1] data-[state=active]:text-primary transition-all"
            >
              <Building2 className="h-4 w-4" />
              <span className="text-xs font-medium">Business</span>
            </TabsTrigger>
            <TabsTrigger 
              value="posts" 
              className="flex items-center gap-1.5 rounded-full data-[state=active]:bg-white/[0.1] data-[state=active]:text-primary transition-all"
            >
              <FileText className="h-4 w-4" />
              <span className="text-xs font-medium">Posts</span>
            </TabsTrigger>
            <TabsTrigger 
              value="analysis" 
              className="flex items-center gap-1.5 rounded-full data-[state=active]:bg-white/[0.1] data-[state=active]:text-primary transition-all"
            >
              <Brain className="h-4 w-4" />
              <span className="text-xs font-medium">AI</span>
            </TabsTrigger>
          </TabsList>

          {/* Business Model Canvas Tab */}
          <TabsContent value="canvas" className="space-y-3 mt-0">
            {/* Pitch Video */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl overflow-hidden border border-primary/30"
            >
              <div className="aspect-video bg-navy relative group">
                <video
                  src={startup.pitchVideoUrl}
                  poster={startup.thumbnailUrl}
                  controls
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-3 bg-white/[0.02] border-t border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-lg gradient-accent flex items-center justify-center">
                    <Play className="h-3.5 w-3.5 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xs text-foreground">60-Second Pitch</h3>
                    <p className="text-[10px] text-white/50">Watch {startup.founderName}'s vision</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Problem & Solution Grid */}
            <div className="grid grid-cols-2 gap-3">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="rounded-2xl bg-white/[0.03] backdrop-blur-xl p-4 border border-destructive/20 hover:border-destructive/40 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-8 w-8 rounded-lg bg-destructive/10 flex items-center justify-center">
                    <Target className="h-4 w-4 text-destructive" />
                  </div>
                  <h3 className="font-semibold text-sm text-foreground">Problem</h3>
                </div>
                <p className="text-xs text-white/60 line-clamp-4">{startup.problem}</p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="rounded-2xl bg-white/[0.03] backdrop-blur-xl p-4 border border-warning/20 hover:border-warning/40 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-8 w-8 rounded-lg bg-warning/10 flex items-center justify-center">
                    <Lightbulb className="h-4 w-4 text-warning" />
                  </div>
                  <h3 className="font-semibold text-sm text-foreground">Solution</h3>
                </div>
                <p className="text-xs text-white/60 line-clamp-4">{startup.solution}</p>
              </motion.div>
            </div>

            {/* Market */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl bg-white/[0.03] backdrop-blur-xl p-4 border border-primary/20 hover:border-primary/40 transition-colors"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Globe className="h-4 w-4 text-primary" />
                </div>
                <h3 className="font-semibold text-sm text-foreground">Market Opportunity</h3>
              </div>
              <p className="text-xs text-white/60">{startup.market}</p>
            </motion.div>

            {/* Traction */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="rounded-2xl bg-white/[0.03] backdrop-blur-xl p-4 border border-success/20 hover:border-success/40 transition-colors"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="h-8 w-8 rounded-lg bg-success/10 flex items-center justify-center">
                  <BarChart3 className="h-4 w-4 text-success" />
                </div>
                <h3 className="font-semibold text-sm text-foreground">Traction</h3>
              </div>
              <p className="text-xs text-white/60">{startup.traction}</p>
            </motion.div>

            {/* Funding Progress */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl bg-white/[0.03] backdrop-blur-xl p-4 border border-primary/30"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg gradient-accent flex items-center justify-center">
                    <DollarSign className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-sm text-foreground">Funding Round</h3>
                </div>
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-primary/20 text-primary">{startup.stage}</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-white/50">Progress</span>
                  <span className="font-semibold text-foreground">
                    ${(startup.raisedAmount / 1000000).toFixed(1)}M / ${(startup.fundingGoal / 1000000).toFixed(1)}M
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-white/[0.05] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${fundingProgress}%` }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="h-full rounded-full gradient-accent relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[gradientShift_2s_ease-in-out_infinite]" />
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Team */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="rounded-2xl bg-white/[0.03] backdrop-blur-xl p-4 border border-white/[0.08]"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Users className="h-4 w-4 text-primary" />
                </div>
                <h3 className="font-semibold text-sm text-foreground">Founding Team</h3>
              </div>
              <div className="space-y-2">
                {startup.team.map((member, index) => (
                  <motion.div 
                    key={index} 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/[0.04] transition-colors"
                  >
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="h-9 w-9 rounded-full object-cover ring-2 ring-white/[0.1]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground text-sm truncate">{member.name}</p>
                      <p className="text-xs text-white/50 truncate">{member.role}</p>
                    </div>
                    {member.linkedin && (
                      <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full hover:bg-white/[0.08]">
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Button>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </TabsContent>

          {/* Posts Tab */}
          <TabsContent value="posts" className="space-y-3 mt-0">
            {/* Mock Posts */}
            {[
              {
                id: 1,
                type: 'update',
                title: 'Milestone Reached: 10,000 Users!',
                content: "We're thrilled to announce that we've crossed 10,000 active users on our platform. Thank you to all our early adopters and investors who believed in us!",
                date: '2 days ago',
                likes: 45,
                comments: 12,
                image: startup.thumbnailUrl
              },
              {
                id: 2,
                type: 'announcement',
                title: 'New Partnership Announcement',
                content: "Excited to share that we've partnered with a leading enterprise client. This validates our B2B strategy and opens doors to new opportunities.",
                date: '1 week ago',
                likes: 78,
                comments: 23,
              },
              {
                id: 3,
                type: 'update',
                title: 'Product Update: Version 2.0',
                content: "We've just shipped our biggest update yet! New features include AI-powered analytics, enhanced security, and a completely redesigned dashboard.",
                date: '2 weeks ago',
                likes: 92,
                comments: 31,
                image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop'
              }
            ].map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] overflow-hidden hover:border-white/[0.15] transition-colors"
              >
                {post.image && (
                  <div className="aspect-video relative">
                    <img src={post.image} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  </div>
                )}
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={cn(
                      "text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase",
                      post.type === 'update' ? "bg-primary/20 text-primary" : "bg-success/20 text-success"
                    )}>
                      {post.type}
                    </span>
                    <span className="text-[10px] text-white/40 flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </span>
                  </div>
                  <h3 className="font-semibold text-sm text-foreground mb-2">{post.title}</h3>
                  <p className="text-xs text-white/60 line-clamp-3">{post.content}</p>
                  
                  <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/[0.06]">
                    <button className="flex items-center gap-1.5 text-xs text-white/50 hover:text-primary transition-colors">
                      <Heart className="h-3.5 w-3.5" />
                      {post.likes}
                    </button>
                    <button className="flex items-center gap-1.5 text-xs text-white/50 hover:text-primary transition-colors">
                      <MessageCircle className="h-3.5 w-3.5" />
                      {post.comments}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </TabsContent>

          {/* AI Analysis Tab */}
          <TabsContent value="analysis" className="space-y-3 mt-0">
            {startup.aiAnalysis ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                {/* AI Score Card */}
                <div className="relative rounded-2xl overflow-hidden border border-primary/30">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent" />
                  <div className="relative p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Brain className="h-5 w-5 text-primary" />
                          <h3 className="font-semibold text-foreground">AI Investment Score</h3>
                        </div>
                        <p className="text-xs text-white/50">Powered by machine learning analysis</p>
                      </div>
                      <div className="relative h-20 w-20">
                        <svg className="h-20 w-20 -rotate-90 transform">
                          <circle
                            cx="40"
                            cy="40"
                            r="34"
                            stroke="currentColor"
                            strokeWidth="6"
                            fill="none"
                            className="text-white/[0.08]"
                          />
                          <motion.circle
                            cx="40"
                            cy="40"
                            r="34"
                            stroke="currentColor"
                            strokeWidth="6"
                            fill="none"
                            initial={{ strokeDasharray: "0 214" }}
                            animate={{ strokeDasharray: `${startup.aiAnalysis.score * 2.14} 214` }}
                            transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
                            className="text-primary"
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="font-display tnum absolute inset-0 flex items-center justify-center text-2xl font-bold gradient-text">
                          {startup.aiAnalysis.score}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-white/70 leading-relaxed">{startup.aiAnalysis.summary}</p>
                  </div>
                </div>

                {/* Strengths */}
                <div className="rounded-2xl bg-white/[0.03] backdrop-blur-xl p-4 border border-success/20">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-8 w-8 rounded-lg bg-success/10 flex items-center justify-center">
                      <Star className="h-4 w-4 text-success" />
                    </div>
                    <h4 className="font-semibold text-sm text-foreground">Key Strengths</h4>
                  </div>
                  <ul className="space-y-2">
                    {startup.aiAnalysis.strengths.map((strength, i) => (
                      <motion.li 
                        key={i} 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.05 }}
                        className="text-xs text-white/60 flex items-start gap-2 p-2 rounded-xl bg-success/5"
                      >
                        <Zap className="h-3.5 w-3.5 text-success mt-0.5 shrink-0" />
                        {strength}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Risks */}
                <div className="rounded-2xl bg-white/[0.03] backdrop-blur-xl p-4 border border-destructive/20">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-8 w-8 rounded-lg bg-destructive/10 flex items-center justify-center">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                    </div>
                    <h4 className="font-semibold text-sm text-foreground">Risk Factors</h4>
                  </div>
                  <ul className="space-y-2">
                    {startup.aiAnalysis.risks.map((risk, i) => (
                      <motion.li 
                        key={i} 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + i * 0.05 }}
                        className="text-xs text-white/60 flex items-start gap-2 p-2 rounded-xl bg-destructive/5"
                      >
                        <AlertTriangle className="h-3.5 w-3.5 text-destructive mt-0.5 shrink-0" />
                        {risk}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Potential */}
                <div className="rounded-2xl bg-white/[0.03] backdrop-blur-xl p-4 border border-primary/30">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-8 w-8 rounded-lg gradient-accent flex items-center justify-center">
                      <TrendingUp className="h-4 w-4 text-primary-foreground" />
                    </div>
                    <h4 className="font-semibold text-sm text-foreground">Growth Potential</h4>
                  </div>
                  <p className="text-xs text-white/60 leading-relaxed">{startup.aiAnalysis.potential}</p>
                </div>
              </motion.div>
            ) : (
              <div className="text-center py-16">
                <div className="h-16 w-16 rounded-full bg-white/[0.04] flex items-center justify-center mx-auto mb-4">
                  <Brain className="h-8 w-8 text-white/30" />
                </div>
                <p className="text-white/50 text-sm">AI analysis not available</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Bottom Nav */}
      <BottomNav />

      {/* Book Consultation Dialog */}
      <Dialog open={showBookingDialog} onOpenChange={setShowBookingDialog}>
        <DialogContent className="sm:max-w-md rounded-2xl bg-background/95 backdrop-blur-xl border-white/[0.1]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Video className="h-5 w-5 text-primary" />
              Book Video Consultation
            </DialogTitle>
            <DialogDescription>
              Request a 30-minute video call with {startup.founderName} from {startup.name}.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.04]">
              <img
                src={startup.founderAvatar}
                alt={startup.founderName}
                className="h-12 w-12 rounded-full object-cover ring-2 ring-primary/20"
              />
              <div>
                <p className="font-medium text-foreground">{startup.founderName}</p>
                <p className="text-sm text-white/50">Founder at {startup.name}</p>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Preferred Time Slots</label>
              <div className="grid grid-cols-2 gap-2">
                {['Morning', 'Afternoon', 'Evening', 'Flexible'].map((slot) => (
                  <Button key={slot} variant="outline" size="sm" className="justify-start rounded-xl border-white/[0.1] hover:bg-white/[0.05]">
                    {slot}
                  </Button>
                ))}
              </div>
            </div>
            <Button className="w-full gradient-accent rounded-full" onClick={handleBookConsultation}>
              Send Booking Request
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Message Dialog */}
      <Dialog open={showMessageDialog} onOpenChange={setShowMessageDialog}>
        <DialogContent className="sm:max-w-md rounded-2xl bg-background/95 backdrop-blur-xl border-white/[0.1]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-primary" />
              Message {startup.founderName}
            </DialogTitle>
            <DialogDescription>
              Send a direct message to the founder of {startup.name}.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.04]">
              <img
                src={startup.founderAvatar}
                alt={startup.founderName}
                className="h-12 w-12 rounded-full object-cover ring-2 ring-primary/20"
              />
              <div>
                <p className="font-medium text-foreground">{startup.founderName}</p>
                <p className="text-sm text-white/50">Founder at {startup.name}</p>
              </div>
            </div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message..."
              className="w-full min-h-[120px] p-3 rounded-xl border border-white/[0.1] bg-white/[0.03] text-foreground placeholder:text-white/40 resize-none focus:outline-none focus:ring-2 focus:ring-primary text-sm"
            />
            <Button className="w-full gradient-accent rounded-full" onClick={handleSendMessage} disabled={!message.trim()}>
              Send Message
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
