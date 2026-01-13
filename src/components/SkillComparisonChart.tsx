import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, Check, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface SkillComparisonChartProps {
  requiredSkills: string[];
  matchingSkills: string[];
  missingSkills: string[];
}

export const SkillComparisonChart: React.FC<SkillComparisonChartProps> = ({
  requiredSkills,
  matchingSkills,
  missingSkills,
}) => {
  const { t } = useLanguage();
  
  const matchPercentage = Math.round((matchingSkills.length / requiredSkills.length) * 100);

  return (
    <Card elevated className="glass-card">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-primary" />
          <CardTitle>{t('chart.title')}</CardTitle>
        </div>
        <div className="flex items-center gap-3 mt-3">
          <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-700"
              style={{ width: `${matchPercentage}%` }}
            />
          </div>
          <span className="text-lg font-bold text-primary">{matchPercentage}%</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {requiredSkills.map((skill) => {
            const isMatched = matchingSkills.includes(skill);
            return (
              <div key={skill} className="flex items-center gap-3">
                <div className={cn(
                  "flex items-center justify-center w-6 h-6 rounded-full flex-shrink-0",
                  isMatched ? "bg-fit-strong/10" : "bg-fit-partial/10"
                )}>
                  {isMatched ? (
                    <Check className="w-3.5 h-3.5 text-fit-strong" />
                  ) : (
                    <X className="w-3.5 h-3.5 text-fit-partial" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className={cn(
                      "text-sm font-medium truncate",
                      isMatched ? "text-foreground" : "text-muted-foreground"
                    )}>
                      {skill}
                    </span>
                    <span className={cn(
                      "text-xs px-2 py-0.5 rounded-full flex-shrink-0",
                      isMatched 
                        ? "bg-fit-strong/10 text-fit-strong" 
                        : "bg-fit-partial/10 text-fit-partial"
                    )}>
                      {isMatched ? t('chart.matched') : t('chart.gap')}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        isMatched ? "bg-fit-strong" : "bg-fit-partial/40"
                      )}
                      style={{ width: isMatched ? '100%' : '30%' }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-6 pt-4 border-t border-border/50">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-fit-strong" />
              <span className="text-muted-foreground">
                {t('chart.strengths')}: <span className="font-medium text-foreground">{matchingSkills.length}</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-fit-partial" />
              <span className="text-muted-foreground">
                {t('chart.gaps')}: <span className="font-medium text-foreground">{missingSkills.length}</span>
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
