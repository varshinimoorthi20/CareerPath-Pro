import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Briefcase, ExternalLink, MapPin, Building2, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

export interface JobRecommendation {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  matchScore: number;
  matchReason: string;
  requiredSkills: string[];
  matchedSkills: string[];
  applyUrl: string;
  companyUrl?: string;
}

interface JobRecommendationsProps {
  jobs: JobRecommendation[];
  userSkills: string[];
}

export const JobRecommendations: React.FC<JobRecommendationsProps> = ({ jobs, userSkills }) => {
  const { t } = useLanguage();

  return (
    <Card elevated className="glass-card">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-primary" />
          <CardTitle>{t('jobs.title')}</CardTitle>
        </div>
        <CardDescription>{t('jobs.subtitle')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="p-4 rounded-xl bg-muted/30 border border-border/50 hover:border-primary/30 transition-colors duration-200"
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-foreground text-lg">{job.title}</h4>
                <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5" />
                    {job.company}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {job.location}
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary/10">
                  <TrendingUp className="w-3.5 h-3.5 text-primary" />
                  <span className="text-sm font-semibold text-primary">{job.matchScore}%</span>
                </div>
                <span className={cn(
                  "text-xs px-2 py-0.5 rounded-full",
                  job.type === 'Remote' ? 'bg-accent/10 text-accent' : 'bg-muted text-muted-foreground'
                )}>
                  {job.type}
                </span>
              </div>
            </div>

            <div className="mb-3">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                {t('jobs.whyMatch')}
              </p>
              <p className="text-sm text-foreground">{job.matchReason}</p>
            </div>

            <div className="mb-4">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                {t('jobs.skills')}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {job.requiredSkills.map((skill) => {
                  const isMatched = job.matchedSkills.includes(skill);
                  return (
                    <span
                      key={skill}
                      className={cn(
                        "px-2 py-1 text-xs rounded-md font-medium",
                        isMatched
                          ? "bg-fit-strong/10 text-fit-strong"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {skill}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant="default"
                size="sm"
                className="flex-1"
                onClick={() => window.open(job.applyUrl, '_blank')}
              >
                {t('jobs.apply')}
                <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
              </Button>
              {job.companyUrl && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(job.companyUrl, '_blank')}
                >
                  {t('jobs.viewCompany')}
                </Button>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
