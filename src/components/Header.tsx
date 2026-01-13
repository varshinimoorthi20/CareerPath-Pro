import React from 'react';
import { Globe, User, LogOut, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { useLanguage, Language } from '@/contexts/LanguageContext';

interface HeaderProps {
  isLoggedIn?: boolean;
  onLoginClick?: () => void;
  onLogoutClick?: () => void;
  userName?: string;
}

const languages: { code: Language; name: string; flag: string; region: string }[] = [
  { code: 'en', name: 'English', flag: '🇺🇸', region: 'Global' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳', region: 'India' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳', region: 'India' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳', region: 'India' },
  { code: 'ml', name: 'മലയാളം', flag: '🇮🇳', region: 'India' },
  { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳', region: 'India' },
  { code: 'mr', name: 'मराठी', flag: '🇮🇳', region: 'India' },
  { code: 'bn', name: 'বাংলা', flag: '🇮🇳', region: 'India' },
  { code: 'es', name: 'Español', flag: '🇪🇸', region: 'Europe' },
  { code: 'fr', name: 'Français', flag: '🇫🇷', region: 'Europe' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪', region: 'Europe' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦', region: 'Middle East' },
];

export const Header: React.FC<HeaderProps> = ({
  isLoggedIn = false,
  onLoginClick,
  onLogoutClick,
  userName,
}) => {
  const { language, setLanguage, t } = useLanguage();

  const currentLanguage = languages.find((l) => l.code === language);

  // Group languages by region
  const groupedLanguages = languages.reduce((acc, lang) => {
    if (!acc[lang.region]) {
      acc[lang.region] = [];
    }
    acc[lang.region].push(lang);
    return acc;
  }, {} as Record<string, typeof languages>);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-hero">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-heading font-bold text-foreground">
              {t('app.title')}
            </span>
            <span className="text-xs text-muted-foreground hidden sm:block">
              {t('app.tagline')}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Language Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2">
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline">{currentLanguage?.flag}</span>
                <span className="hidden md:inline">{currentLanguage?.name}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[180px] max-h-[400px] overflow-y-auto">
              {Object.entries(groupedLanguages).map(([region, langs], regionIndex) => (
                <React.Fragment key={region}>
                  {regionIndex > 0 && <DropdownMenuSeparator />}
                  <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {region}
                  </div>
                  {langs.map((lang) => (
                    <DropdownMenuItem
                      key={lang.code}
                      onClick={() => setLanguage(lang.code)}
                      className={language === lang.code ? 'bg-accent' : ''}
                    >
                      <span className="mr-2">{lang.flag}</span>
                      {lang.name}
                    </DropdownMenuItem>
                  ))}
                </React.Fragment>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Auth Button */}
          {isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">{userName || 'User'}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={onLogoutClick}>
                  <LogOut className="w-4 h-4 mr-2" />
                  {t('auth.logout')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button variant="default" size="sm" onClick={onLoginClick}>
              {t('auth.login')}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};
