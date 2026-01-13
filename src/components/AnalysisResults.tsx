import React from 'react';
import {
  CheckCircle,
  AlertCircle,
  ArrowRight,
  TrendingUp,
  BookOpen,
  ExternalLink,
  Lightbulb,
  Award,
  Target,
  Compass,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import { Role } from '@/data/roles';

export type FitLevel = 'strong' | 'partial' | 'elsewhere';

interface AlternativeRole {
  role: Role;
  matchScore: number;
  reason: string;
  supportingSkills: string[];
}

interface LearningStep {
  title: string;
  description: string;
  duration: string;
  resources: { name: string; url: string }[];
}

interface AnalysisResultsProps {
  fitLevel: FitLevel;
  matchingSkills: string[];
  missingSkills: string[];
  alternativeRoles: AlternativeRole[];
  careerGuidance: string[];
  learningPath: LearningStep[];
  targetRole: Role;
}

const fitConfig: Record<FitLevel, { color: string; bgColor: string; icon: React.ReactNode; label: string }> = {
  strong: {
    color: 'text-fit-strong',
    bgColor: 'bg-fit-strong/10 border-fit-strong/30',
    icon: <Award className="w-6 h-6" />,
    label: 'results.fit.strong',
  },
  partial: {
    color: 'text-fit-partial',
    bgColor: 'bg-fit-partial/10 border-fit-partial/30',
    icon: <TrendingUp className="w-6 h-6" />,
    label: 'results.fit.partial',
  },
  elsewhere: {
    color: 'text-fit-elsewhere',
    bgColor: 'bg-fit-elsewhere/10 border-fit-elsewhere/30',
    icon: <Compass className="w-6 h-6" />,
    label: 'results.fit.elsewhere',
  },
};

export const AnalysisResults: React.FC<AnalysisResultsProps> = ({
  fitLevel,
  matchingSkills,
  missingSkills,
  alternativeRoles,
  careerGuidance,
  learningPath,
  targetRole,
}) => {
  const { t } = useLanguage();
  const config = fitConfig[fitLevel];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Fit Level Indicator */}
      <Card elevated className={cn('border-2', config.bgColor)}>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className={cn('flex items-center justify-center w-14 h-14 rounded-2xl', config.bgColor, config.color)}>
              {config.icon}
            </div>
            <div>
              <h3 className={cn('text-2xl font-heading font-bold', config.color)}>
                {t(config.label)}
              </h3>
              <p className="text-muted-foreground mt-1">
                for <span className="font-medium text-foreground">{targetRole.title}</span>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Skills Analysis */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card elevated className="glass-card">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-fit-strong" />
              <CardTitle className="text-base">{t('results.skills.matching')}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {matchingSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm rounded-lg bg-fit-strong/10 text-fit-strong font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card elevated className="glass-card">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-fit-partial" />
              <CardTitle className="text-base">{t('results.skills.missing')}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {missingSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm rounded-lg bg-fit-partial/10 text-fit-partial font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alternative Roles */}
      {alternativeRoles.length > 0 && (
        <Card elevated className="glass-card">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              <CardTitle>{t('results.alternative')}</CardTitle>
            </div>
            <CardDescription>
              Based on your skills and experience, these roles might be a better fit
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {alternativeRoles.map((alt, index) => (
              <div
                key={alt.role.id}
                className="p-4 rounded-xl bg-muted/30 border border-border/50 hover:border-primary/30 transition-colors duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-foreground">{alt.role.title}</h4>
                    <p className="text-sm text-muted-foreground">{alt.role.description}</p>
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-primary/10">
                    <span className="text-sm font-medium text-primary">{alt.matchScore}%</span>
                  </div>
                </div>
                
                <div className="mb-3">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                    {t('results.alternative.why')}
                  </p>
                  <p className="text-sm text-foreground">{alt.reason}</p>
                </div>

                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                    {t('results.alternative.skills')}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {alt.supportingSkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Career Transition Guidance */}
      <Card elevated className="glass-card">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-accent" />
            <CardTitle>{t('results.transition')}</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {careerGuidance.map((guidance, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-accent/10 text-accent text-xs font-bold flex-shrink-0 mt-0.5">
                  {index + 1}
                </div>
                <p className="text-sm text-foreground">{guidance}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Learning Path */}
      <Card elevated className="glass-card">
        <CardHeader>
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <CardTitle>{t('results.learning')}</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative">
            {learningPath.map((step, index) => (
              <div key={index} className="relative pl-8 pb-6 last:pb-0">
                {index < learningPath.length - 1 && (
                  <div className="absolute left-3 top-8 bottom-0 w-0.5 bg-border" />
                )}
                <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-xs font-bold text-primary-foreground">{index + 1}</span>
                </div>
                <div className="bg-muted/30 rounded-xl p-4 border border-border/50">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{step.title}</h4>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
                      {step.duration}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{step.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {step.resources.map((resource) => (
                      <a
                        key={resource.name}
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                      >
                        {resource.name}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
