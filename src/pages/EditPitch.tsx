import { useState } from 'react';
import { motion } from 'framer-motion';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Upload, Play, Save, Check } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function EditPitch() {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: 'My Startup',
    description: 'A revolutionary platform that...',
    industry: 'FinTech',
    stage: 'Seed',
    location: 'San Francisco, CA',
    problem: '',
    solution: '',
    market: '',
    traction: '',
    fundingGoal: '',
  });

  const handleSave = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    toast({
      title: 'Changes saved',
      description: 'Your pitch has been updated.',
    });
  };

  return (
    <div className="min-h-[100dvh] cosmic-bg pb-28 lg:pl-60">
      <Header title="Edit Pitch" />

      <main className="mx-auto max-w-lg px-4 py-6">
        {/* Video Upload */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="aspect-video rounded-2xl bg-navy border-2 border-dashed border-primary/30 flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 transition-colors">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/20 mb-4">
              <Upload className="h-8 w-8 text-primary" />
            </div>
            <p className="text-primary-foreground font-medium">Upload Pitch Video</p>
            <p className="text-sm text-primary-foreground/60">60 seconds max, MP4 or MOV</p>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6"
        >
          {/* Basic Info */}
          <div className="rounded-2xl bg-card p-5 shadow-card space-y-4">
            <h3 className="font-semibold text-foreground">Basic Information</h3>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Startup Name</label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter startup name"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Short Description</label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe your startup in one sentence"
                rows={2}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Industry</label>
                <Input
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  placeholder="e.g., FinTech"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Stage</label>
                <Input
                  value={formData.stage}
                  onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
                  placeholder="e.g., Seed"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Location</label>
              <Input
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g., San Francisco, CA"
              />
            </div>
          </div>

          {/* Pitch Details */}
          <div className="rounded-2xl bg-card p-5 shadow-card space-y-4">
            <h3 className="font-semibold text-foreground">Pitch Details</h3>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">The Problem</label>
              <Textarea
                value={formData.problem}
                onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                placeholder="What problem are you solving?"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Your Solution</label>
              <Textarea
                value={formData.solution}
                onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                placeholder="How do you solve it?"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Market Opportunity</label>
              <Textarea
                value={formData.market}
                onChange={(e) => setFormData({ ...formData, market: e.target.value })}
                placeholder="TAM, SAM, SOM..."
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Traction</label>
              <Textarea
                value={formData.traction}
                onChange={(e) => setFormData({ ...formData, traction: e.target.value })}
                placeholder="Users, revenue, growth..."
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Funding Goal</label>
              <Input
                type="number"
                value={formData.fundingGoal}
                onChange={(e) => setFormData({ ...formData, fundingGoal: e.target.value })}
                placeholder="e.g., 2000000"
              />
            </div>
          </div>

          <Button
            className="w-full"
            variant="gradient"
            size="lg"
            onClick={handleSave}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="animate-pulse">Saving...</span>
            ) : (
              <>
                <Save className="h-5 w-5" />
                Save Changes
              </>
            )}
          </Button>
        </motion.div>
      </main>

      <BottomNav />
    </div>
  );
}
