import { Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

function languageName(code: string) {
  try {
    return new Intl.DisplayNames([code], { type: 'language' }).of(code) ?? code;
  } catch {
    return code;
  }
}

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const codes = Object.keys(i18n.options.resources ?? {});
  if (codes.length < 2) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="h-10 w-10 rounded-xl bg-card" aria-label={t('layout.language', { defaultValue: 'اللغة' })}>
          <Languages className="h-[18px] w-[18px]" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {codes.map((code) => (
          <DropdownMenuItem key={code} onClick={() => i18n.changeLanguage(code)} className={code === i18n.language ? 'font-semibold' : ''}>
            {languageName(code)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}