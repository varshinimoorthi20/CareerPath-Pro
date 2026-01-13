import React from 'react';
import { ClipboardList } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useLanguage } from '@/contexts/LanguageContext';

interface JobDescriptionProps {
  value: string;
  onChange: (value: string) => void;
}

export const JobDescription: React.FC<JobDescriptionProps> = ({ value, onChange }) => {
  const { t } = useLanguage();

  return (
    <Card elevated className="glass-card glass-card-hover">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent/10">
            <ClipboardList className="w-5 h-5 text-accent" />
          </div>
          <div>
            <CardTitle>{t('job.title')}</CardTitle>
            <CardDescription>{t('job.description')}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t('job.placeholder')}
          className="min-h-[160px] resize-none rounded-xl border-border/50 bg-muted/30 focus:bg-background transition-colors duration-200"
        />
      </CardContent>
    </Card>
  );
};
