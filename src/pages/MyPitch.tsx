import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Video, Upload, Edit2, MapPin, Building2, TrendingUp, 
  Save, Play, PlayCircle, Clock, BookOpen
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/hooks/use-toast';

const industries = ['FinTech', 'HealthTech', 'AI', 'CleanTech', 'EdTech', 'E-commerce', 'AgriTech', 'SaaS'];
const stages = ['Pre-seed', 'Seed', 'Series A', 'Series B', 'Series C+'];
const locations = ['Cairo, Egypt', 'Alexandria, Egypt', 'Giza, Egypt', 'New Cairo, Egypt', 'Smart Village, Egypt'];

// Mock startup data for the founder
const mockFounderStartup = {
  name: 'TechVenture',
  description: 'AI-powered platform revolutionizing how startups connect with investors through smart matching algorithms',
  industry: 'AI',
  stage: 'Seed',
  location: 'Cairo, Egypt',
  pitchVideoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
};

// Educational videos for the Stream section
const streamVideos = [
  {
    id: 1,
    title: 'How to Create a 60-Second Pitch',
    description: 'Learn the essentials of crafting a compelling pitch that captures investor attention.',
    thumbnail: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400',
    duration: '5:32',
    views: '12.4K',
  },
  {
    id: 2,
    title: 'Storytelling for Startups',
    description: 'Master the art of narrative to make your pitch memorable and impactful.',
    thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
    duration: '8:15',
    views: '8.7K',
  },
  {
    id: 3,
    title: 'Common Pitch Mistakes to Avoid',
    description: 'Learn from others\' mistakes and polish your pitch presentation.',
    thumbnail: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400',
    duration: '6:48',
    views: '15.2K',
  },
  {
    id: 4,
    title: 'Body Language & Confidence',
    description: 'Present with confidence and use body language to reinforce your message.',
    thumbnail: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400',
    duration: '7:20',
    views: '9.1K',
  },
];

export default function MyPitch() {
  const [startup, setStartup] = useState(mockFounderStartup);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    setIsEditing(false);
    toast({ title: 'Pitch updated', description: 'Your changes have been saved.' });
  };

  const handleVideoUpload = () => {
    toast({ title: 'Coming soon', description: 'Video replacement lands in the next release.' });
  };

  const handlePlayStream = (videoId: number) => {
    toast({ title: 'Coming soon', description: 'The lesson player lands in the next release.' });
  };

  return (
    <div className="min-h-[100dvh] cosmic-bg pb-28 lg:pl-60">
      <Header title="My Pitch" />

      <main className="mx-auto max-w-lg px-4 py-6">
        <Tabs defaultValue="pitch" className="w-full">
          <TabsList className="w-full bg-white/[0.03] border border-white/[0.08] p-1 rounded-xl mb-6">
            <TabsTrigger 
              value="pitch" 
              className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg"
            >
              <Video className="h-4 w-4 mr-2" />
              Pitch
            </TabsTrigger>
            <TabsTrigger 
              value="stream" 
              className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg"
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Stream
            </TabsTrigger>
          </TabsList>

          {/* Pitch Tab */}
          <TabsContent value="pitch" className="space-y-6 mt-0">
            {/* Video Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
            >
              <div className="p-4 border-b border-white/[0.06] flex items-center justify-between">
                <h2 className="font-semibold text-foreground flex items-center gap-2">
                  <Video className="h-4 w-4 text-primary" />
                  Pitch Video
                </h2>
                <Button variant="ghost" size="sm" onClick={handleVideoUpload} className="text-primary">
                  <Upload className="h-4 w-4 mr-1" />
                  Replace
                </Button>
              </div>
              
              <div className="relative aspect-video bg-black">
                <video
                  src={startup.pitchVideoUrl}
                  className="w-full h-full object-cover"
                  poster="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button 
                    className="h-16 w-16 rounded-full bg-white/[0.15] backdrop-blur-xl border border-white/[0.2] flex items-center justify-center hover:bg-white/[0.25] transition-colors"
                    onClick={() => {
                      const video = document.querySelector('video');
                      if (video) video.paused ? video.play() : video.pause();
                    }}
                  >
                    <Play className="h-6 w-6 text-white ml-1" />
                  </button>
                </div>
              </div>
              
              <div className="p-4 bg-white/[0.02]">
                <p className="text-xs text-muted-foreground text-center">
                  60-second maximum • MP4 or MOV • 1080p recommended
                </p>
              </div>
            </motion.div>

            {/* Startup Info Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
            >
              <div className="p-4 border-b border-white/[0.06] flex items-center justify-between">
                <h2 className="font-semibold text-foreground flex items-center gap-2">
                  <Edit2 className="h-4 w-4 text-primary" />
                  Startup Details
                </h2>
                {!isEditing ? (
                  <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)} className="text-primary">
                    Edit
                  </Button>
                ) : (
                  <Button variant="ghost" size="sm" onClick={handleSave} disabled={isSaving} className="text-success">
                    <Save className="h-4 w-4 mr-1" />
                    {isSaving ? 'Saving...' : 'Save'}
                  </Button>
                )}
              </div>

              <div className="p-4 space-y-4">
                {/* Startup Name */}
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Startup Name</label>
                  {isEditing ? (
                    <Input
                      value={startup.name}
                      onChange={(e) => setStartup({ ...startup, name: e.target.value })}
                      className="bg-white/[0.04] border-white/[0.1] rounded-xl"
                    />
                  ) : (
                    <p className="font-display font-semibold text-foreground">{startup.name}</p>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Short Description</label>
                  {isEditing ? (
                    <Textarea
                      value={startup.description}
                      onChange={(e) => setStartup({ ...startup, description: e.target.value })}
                      className="bg-white/[0.04] border-white/[0.1] rounded-xl resize-none"
                      rows={3}
                    />
                  ) : (
                    <p className="text-sm text-white/70 leading-relaxed">{startup.description}</p>
                  )}
                </div>

                {/* Industry, Stage, Location */}
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block flex items-center gap-1">
                      <Building2 className="h-3 w-3" />
                      Industry
                    </label>
                    {isEditing ? (
                      <Select value={startup.industry} onValueChange={(v) => setStartup({ ...startup, industry: v })}>
                        <SelectTrigger className="bg-white/[0.04] border-white/[0.1] rounded-xl text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {industries.map(i => <SelectItem key={i} value={i}>{i}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    ) : (
                      <p className="text-sm font-medium text-foreground">{startup.industry}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      Stage
                    </label>
                    {isEditing ? (
                      <Select value={startup.stage} onValueChange={(v) => setStartup({ ...startup, stage: v })}>
                        <SelectTrigger className="bg-white/[0.04] border-white/[0.1] rounded-xl text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {stages.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    ) : (
                      <p className="text-sm font-medium text-foreground">{startup.stage}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      Location
                    </label>
                    {isEditing ? (
                      <Select value={startup.location} onValueChange={(v) => setStartup({ ...startup, location: v })}>
                        <SelectTrigger className="bg-white/[0.04] border-white/[0.1] rounded-xl text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {locations.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    ) : (
                      <p className="text-sm font-medium text-foreground">{startup.location.split(',')[0]}</p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </TabsContent>

          {/* Stream Tab */}
          <TabsContent value="stream" className="mt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
            >
              <div className="p-4 border-b border-white/[0.06]">
                <h2 className="font-semibold text-foreground flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-primary" />
                  Learn to Pitch
                </h2>
                <p className="text-xs text-muted-foreground mt-1">Master the art of the perfect pitch</p>
              </div>

              <div className="p-4 space-y-3">
                {streamVideos.map((video) => (
                  <motion.div
                    key={video.id}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => handlePlayStream(video.id)}
                    className="flex gap-3 p-2 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-primary/30 transition-all cursor-pointer group"
                  >
                    {/* Thumbnail */}
                    <div className="relative w-28 h-16 rounded-lg overflow-hidden shrink-0">
                      <img 
                        src={video.thumbnail} 
                        alt={video.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-colors">
                        <PlayCircle className="h-8 w-8 text-white/90" />
                      </div>
                      <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/70 text-[10px] text-white flex items-center gap-1">
                        <Clock className="h-2.5 w-2.5" />
                        {video.duration}
                      </div>
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                        {video.title}
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
                        {video.description}
                      </p>
                      <p className="text-[10px] text-white/40 mt-1.5">
                        {video.views} views
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="p-4 pt-0">
                <Button variant="ghost" className="w-full text-primary text-sm">
                  View All Tutorials
                </Button>
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </main>

      <BottomNav />
    </div>
  );
}
