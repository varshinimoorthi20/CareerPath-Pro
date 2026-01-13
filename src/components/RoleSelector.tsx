import React, { useState } from 'react';
import { Target, Cpu, Briefcase, Palette, FlaskConical, ChevronDown, Check } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { roleCategories, Role, RoleCategory } from '@/data/roles';
import { cn } from '@/lib/utils';

interface RoleSelectorProps {
  selectedRole: Role | null;
  onRoleSelect: (role: Role) => void;
}

const categoryIcons: Record<string, React.ReactNode> = {
  engineering: <Cpu className="w-5 h-5" />,
  business: <Briefcase className="w-5 h-5" />,
  creative: <Palette className="w-5 h-5" />,
  core: <FlaskConical className="w-5 h-5" />,
};

const categoryColors: Record<string, string> = {
  engineering: 'bg-blue-500/10 text-blue-600 border-blue-200',
  business: 'bg-emerald-500/10 text-emerald-600 border-emerald-200',
  creative: 'bg-purple-500/10 text-purple-600 border-purple-200',
  core: 'bg-orange-500/10 text-orange-600 border-orange-200',
};

export const RoleSelector: React.FC<RoleSelectorProps> = ({
  selectedRole,
  onRoleSelect,
}) => {
  const { t } = useLanguage();
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  return (
    <Card elevated className="glass-card glass-card-hover">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10">
            <Target className="w-5 h-5 text-primary" />
          </div>
          <div>
            <CardTitle>{t('role.title')}</CardTitle>
            <CardDescription>{t('role.description')}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {roleCategories.map((category) => (
          <div key={category.id} className="overflow-hidden rounded-xl border border-border/50">
            <button
              onClick={() => toggleCategory(category.id)}
              className={cn(
                'w-full flex items-center justify-between p-4 text-left transition-all duration-200',
                expandedCategory === category.id
                  ? 'bg-muted/50'
                  : 'hover:bg-muted/30'
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn('flex items-center justify-center w-9 h-9 rounded-lg border', categoryColors[category.id])}>
                  {categoryIcons[category.id]}
                </div>
                <span className="font-medium text-foreground">{t(category.name)}</span>
              </div>
              <ChevronDown
                className={cn(
                  'w-5 h-5 text-muted-foreground transition-transform duration-200',
                  expandedCategory === category.id && 'rotate-180'
                )}
              />
            </button>
            
            {expandedCategory === category.id && (
              <div className="p-2 bg-muted/20 border-t border-border/50">
                <div className="grid gap-2">
                  {category.roles.map((role) => (
                    <button
                      key={role.id}
                      onClick={() => onRoleSelect(role)}
                      className={cn(
                        'w-full flex items-center justify-between p-3 rounded-lg text-left transition-all duration-200',
                        selectedRole?.id === role.id
                          ? 'bg-primary/10 border border-primary/30'
                          : 'hover:bg-muted/50 border border-transparent'
                      )}
                    >
                      <div className="flex-1">
                        <p className="font-medium text-sm text-foreground">{role.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                          {role.description}
                        </p>
                      </div>
                      {selectedRole?.id === role.id && (
                        <Check className="w-4 h-4 text-primary ml-2 flex-shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        {selectedRole && (
          <div className="mt-4 p-4 rounded-xl bg-primary/5 border border-primary/20">
            <div className="flex items-center gap-2 mb-2">
              <Check className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Selected: {selectedRole.title}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedRole.skills.slice(0, 4).map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-1 text-xs rounded-md bg-muted text-muted-foreground"
                >
                  {skill}
                </span>
              ))}
              {selectedRole.skills.length > 4 && (
                <span className="px-2 py-1 text-xs rounded-md bg-muted text-muted-foreground">
                  +{selectedRole.skills.length - 4} more
                </span>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
