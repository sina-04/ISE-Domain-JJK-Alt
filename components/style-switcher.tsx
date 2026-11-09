'use client';

import { useSyncExternalStore, type CSSProperties } from 'react';
import { ChevronDown, Palette } from 'lucide-react';
import { DirectionProvider } from '@/components/ui/direction';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  applyStyle,
  defaultStyle,
  readStyle,
  styleOptions,
  subscribeStyle,
} from '@/lib/style-preferences';
import type { Locale } from '@/lib/domain-config';

export function StyleSwitcher({ locale, theme }: { locale: Locale; theme: string }) {
  const style = useSyncExternalStore(subscribeStyle, readStyle, () => defaultStyle);
  const selected = styleOptions.find(({ id }) => id === style)!;
  const label = locale === 'fa' ? 'سبک' : 'Style';

  return (
    <DirectionProvider direction={locale === 'fa' ? 'rtl' : 'ltr'}>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger
          className="style-trigger"
          aria-label={`${label}: ${selected.name[locale]}`}
        >
          <Palette size={17} aria-hidden="true" />
          <span>{label}</span>
          <span className="style-current">{selected.name[locale]}</span>
          <ChevronDown size={14} aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="style-menu"
          align="end"
          sideOffset={8}
          positionMethod="fixed"
          dir={locale === 'fa' ? 'rtl' : 'ltr'}
          aria-label={locale === 'fa' ? 'انتخاب سبک ظاهری' : 'Choose a visual style'}
        >
          <DropdownMenuRadioGroup value={style} onValueChange={applyStyle}>
            {styleOptions.map((option) => (
              <DropdownMenuRadioItem
                key={option.id}
                value={option.id}
                closeOnClick
                className="style-option"
              >
                <span className="style-swatches" aria-hidden="true">
                  {option[theme === 'light' ? 'light' : 'dark'].map((color) => (
                    <span key={color} style={{ '--swatch': color } as CSSProperties} />
                  ))}
                </span>
                <span className="style-option-copy">
                  <strong>{option.name[locale]}</strong>
                  <span>{option.description[locale]}</span>
                </span>
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </DirectionProvider>
  );
}
