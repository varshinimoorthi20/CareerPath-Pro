import React, { useState, useCallback } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { ResumeUpload } from '@/components/ResumeUpload';
import { JobDescription } from '@/components/JobDescription';
import { RoleSelector } from '@/components/RoleSelector';
import { AnalysisResults, FitLevel } from '@/components/AnalysisResults';
import { SkillComparisonChart } from '@/components/SkillComparisonChart';
import { JobRecommendations, JobRecommendation } from '@/components/JobRecommendations';
import { PreparationRoadmap } from '@/components/PreparationRoadmap';
import { AuthModal } from '@/components/AuthModal';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { Role, getAllRoles } from '@/data/roles';

interface UserSession {
  email: string;
  name?: string;
}

const Index: React.FC = () => {
  const { t } = useLanguage();
  const { toast } = useToast();

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [user, setUser] = useState<UserSession | null>(() => {
    const saved = localStorage.getItem('userSession');
    return saved ? JSON.parse(saved) : null;
  });

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [selectedRole, setSelectedRole] = useState<Role | null>(() => {
    const savedRoleId = localStorage.getItem('lastSelectedRole');
    if (savedRoleId) {
      return getAllRoles().find(r => r.id === savedRoleId) || null;
    }
    return null;
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<{
    fitLevel: FitLevel;
    matchingSkills: string[];
    missingSkills: string[];
    alternativeRoles: any[];
    careerGuidance: string[];
    learningPath: any[];
    jobRecommendations: JobRecommendation[];
    roadmapPhases: any[];
  } | null>(null);

  const handleFileUpload = useCallback((file: File) => {
    setUploadedFile(file);
    toast({ title: t('upload.success'), description: file.name });
  }, [t, toast]);

  const handleRemoveFile = useCallback(() => setUploadedFile(null), []);

  const handleRoleSelect = useCallback((role: Role) => {
    setSelectedRole(role);
    localStorage.setItem('lastSelectedRole', role.id);
  }, []);

  const handleAuth = useCallback(async (email: string, password: string, isSignup: boolean) => {
    const session: UserSession = { email, name: email.split('@')[0] };
    setUser(session);
    localStorage.setItem('userSession', JSON.stringify(session));
    setIsAuthModalOpen(false);
    toast({ title: t('general.success'), description: isSignup ? 'Account created!' : 'Welcome back!' });
  }, [t, toast]);

  const handleLogout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('userSession');
    toast({ title: 'Logged out', description: 'See you next time!' });
  }, [toast]);

  const handleAnalyze = useCallback(async () => {
    if (!uploadedFile || !selectedRole) {
      toast({ title: 'Missing information', description: 'Please upload your resume and select a target role.', variant: 'destructive' });
      return;
    }

    setIsAnalyzing(true);
    await new Promise(resolve => setTimeout(resolve, 2500));

    const allRoles = getAllRoles();
    const randomSkills = selectedRole.skills;
    const matchingCount = Math.floor(Math.random() * 3) + 2;
    const matchingSkills = randomSkills.slice(0, matchingCount);
    const missingSkills = randomSkills.slice(matchingCount);

    const fitLevel: FitLevel = matchingCount >= 4 ? 'strong' : matchingCount >= 2 ? 'partial' : 'elsewhere';

    const alternativeRoles = allRoles.filter(r => r.id !== selectedRole.id).slice(0, 3).map(role => ({
      role,
      matchScore: Math.floor(Math.random() * 30) + 60,
      reason: `Your background shows strong alignment with ${role.title} requirements.`,
      supportingSkills: role.skills.slice(0, 3),
    }));

    const jobRecommendations: JobRecommendation[] = [
      {
        id: '1',
        title: `Junior ${selectedRole.title}`,
        company: 'TechCorp Solutions',
        location: 'Bangalore, India',
        type: 'Full-time',
        matchScore: 85,
        matchReason: `Your skills in ${matchingSkills.slice(0, 2).join(' and ')} make you a strong candidate for this entry-level position.`,
        requiredSkills: selectedRole.skills.slice(0, 5),
        matchedSkills: matchingSkills,
        applyUrl: 'https://linkedin.com/jobs',
        companyUrl: 'https://example.com',
      },
      {
        id: '2',
        title: selectedRole.title,
        company: 'Innovation Labs',
        location: 'Remote',
        type: 'Remote',
        matchScore: 78,
        matchReason: `Your profile demonstrates potential in ${selectedRole.category} with transferable skills.`,
        requiredSkills: selectedRole.skills.slice(0, 4),
        matchedSkills: matchingSkills.slice(0, 2),
        applyUrl: 'https://indeed.com',
      },
    ];

    const roadmapPhases = [
      {
        id: 'short',
        title: t('roadmap.short'),
        duration: '1-2 months',
        type: 'short' as const,
        skills: missingSkills.slice(0, 2),
        interviewTopics: ['Basic concepts', 'Problem-solving approach', 'Communication skills'],
        projects: ['Build a portfolio project', 'Complete online certifications'],
      },
      {
        id: 'mid',
        title: t('roadmap.mid'),
        duration: '3-6 months',
        type: 'mid' as const,
        skills: missingSkills.slice(2, 4),
        interviewTopics: ['Technical depth', 'System design basics', 'Behavioral questions'],
        projects: ['Contribute to open source', 'Build end-to-end applications'],
      },
      {
        id: 'long',
        title: t('roadmap.long'),
        duration: '6-12 months',
        type: 'long' as const,
        skills: ['Leadership', 'Advanced problem solving'],
        interviewTopics: ['Architecture decisions', 'Team collaboration', 'Industry trends'],
        projects: ['Lead a team project', 'Mentor junior developers'],
      },
    ];

    const careerGuidance = [
      `Focus on building ${missingSkills[0] || 'core skills'} through hands-on projects.`,
      `Network with professionals in the ${selectedRole.category} field.`,
      `Prepare for interviews by practicing common ${selectedRole.title} questions.`,
    ];

    const learningPath = [
      { title: 'Foundation', description: 'Master fundamentals', duration: '4-6 weeks', resources: [{ name: 'Coursera', url: 'https://coursera.org' }] },
      { title: 'Practice', description: 'Apply through projects', duration: '6-8 weeks', resources: [{ name: 'GitHub', url: 'https://github.com' }] },
    ];

    setAnalysisResults({ fitLevel, matchingSkills, missingSkills, alternativeRoles, careerGuidance, learningPath, jobRecommendations, roadmapPhases });
    setIsAnalyzing(false);

    if (user) {
      const history = JSON.parse(localStorage.getItem('analysisHistory') || '[]');
      history.unshift({ date: new Date().toISOString(), role: selectedRole.title, fitLevel });
      localStorage.setItem('analysisHistory', JSON.stringify(history.slice(0, 10)));
    }
  }, [uploadedFile, selectedRole, user, toast, t]);

  const canAnalyze = uploadedFile && selectedRole;

  return (
    <div className="min-h-screen">
      <Header isLoggedIn={!!user} userName={user?.name} onLoginClick={() => setIsAuthModalOpen(true)} onLogoutClick={handleLogout} />
      <main>
        <HeroSection />
        <section className="pb-16 md:pb-24">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-6 mb-8">
              <ResumeUpload onFileUpload={handleFileUpload} uploadedFile={uploadedFile} onRemoveFile={handleRemoveFile} />
              <JobDescription value={jobDescription} onChange={setJobDescription} />
            </div>
            <div className="mb-8">
              <RoleSelector selectedRole={selectedRole} onRoleSelect={handleRoleSelect} />
            </div>
            <div className="flex justify-center mb-12">
              <Button variant="hero" size="xl" onClick={handleAnalyze} disabled={!canAnalyze || isAnalyzing} className="min-w-[240px]">
                {isAnalyzing ? (<><Loader2 className="w-5 h-5 animate-spin" />{t('analyze.loading')}</>) : (<><Sparkles className="w-5 h-5" />{t('analyze.button')}</>)}
              </Button>
            </div>

            {analysisResults && selectedRole && (
              <div className="space-y-6">
                <AnalysisResults {...analysisResults} targetRole={selectedRole} />
                <SkillComparisonChart requiredSkills={selectedRole.skills} matchingSkills={analysisResults.matchingSkills} missingSkills={analysisResults.missingSkills} />
                <PreparationRoadmap phases={analysisResults.roadmapPhases} targetRole={selectedRole.title} />
                <JobRecommendations jobs={analysisResults.jobRecommendations} userSkills={analysisResults.matchingSkills} />
              </div>
            )}
          </div>
        </section>
      </main>
      <footer className="border-t border-border/40 py-8 bg-muted/30">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2"><Sparkles className="w-5 h-5 text-primary" /><span className="font-heading font-semibold">CareerPath Pro</span></div>
          <p className="text-sm text-muted-foreground text-center">Empowering careers through intelligent guidance.</p>
        </div>
      </footer>
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} onAuth={handleAuth} />
    </div>
  );
};

export default Index;
