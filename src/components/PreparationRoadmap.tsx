import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Route, Clock, Target, Rocket, GraduationCap, MessageSquare, Code } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface RoadmapPhase {
  id: string;
  title: string;
  duration: string;
  type: 'short' | 'mid' | 'long';
  skills: string[];
  interviewTopics: string[];
  projects: string[];
}

interface PreparationRoadmapProps {
  phases: RoadmapPhase[];
  targetRole: string;
}

const phaseConfig = {
  short: {
    icon: Target,
    color: 'text-fit-strong',
    bgColor: 'bg-fit-strong/10',
    borderColor: 'border-fit-strong/30',
  },
  mid: {
    icon: Rocket,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
    borderColor: 'border-primary/30',
  },
  long: {
    icon: GraduationCap,
    color: 'text-accent',
    bgColor: 'bg-accent/10',
    borderColor: 'border-accent/30',
  },
};

export const PreparationRoadmap: React.FC<PreparationRoadmapProps> = ({ phases, targetRole }) => {
  const { t } = useLanguage();

  return (
    <Card elevated className="glass-card">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Route className="w-5 h-5 text-primary" />
          <CardTitle>{t('roadmap.title')}</CardTitle>
        </div>
        <CardDescription>
          {t('roadmap.subtitle').replace('{role}', targetRole)}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {phases.map((phase, index) => {
          const config = phaseConfig[phase.type];
          const Icon = config.icon;
          
          return (
            <div key={phase.id} className="relative">
              {index < phases.length - 1 && (
                <div className="absolute left-5 top-16 bottom-0 w-0.5 bg-border -mb-6" />
              )}
              
              <div className={cn(
                "p-5 rounded-xl border-2 transition-colors duration-200",
                config.bgColor,
                config.borderColor
              )}>
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "flex items-center justify-center w-10 h-10 rounded-xl flex-shrink-0",
                    config.bgColor,
                    config.color
                  )}>
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h4 className={cn("font-semibold text-lg", config.color)}>
                        {phase.title}
                      </h4>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground bg-background/50 px-2 py-1 rounded-md">
                        <Clock className="w-3.5 h-3.5" />
                        {phase.duration}
                      </div>
                    </div>

                    {/* Skills to Learn */}
                    <div className="mb-4">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2 flex items-center gap-1.5">
                        <Target className="w-3 h-3" />
                        {t('roadmap.skills')}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {phase.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-1 text-xs rounded-md bg-background/60 text-foreground font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Interview Topics */}
                    <div className="mb-4">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2 flex items-center gap-1.5">
                        <MessageSquare className="w-3 h-3" />
                        {t('roadmap.interview')}
                      </p>
                      <ul className="space-y-1">
                        {phase.interviewTopics.map((topic) => (
                          <li key={topic} className="text-sm text-foreground flex items-start gap-2">
                            <span className="text-primary mt-1">•</span>
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Projects */}
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2 flex items-center gap-1.5">
                        <Code className="w-3 h-3" />
                        {t('roadmap.projects')}
                      </p>
                      <ul className="space-y-1">
                        {phase.projects.map((project) => (
                          <li key={project} className="text-sm text-foreground flex items-start gap-2">
                            <span className="text-accent mt-1">→</span>
                            {project}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};
