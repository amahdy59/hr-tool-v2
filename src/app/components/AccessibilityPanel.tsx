import React from 'react';
import {
  Accessibility,
  Eye,
  Highlighter,
  Target,
  Type,
  ZoomIn,
  X,
  Moon,
  Sun,
  Monitor,
  Languages,
  Sparkles,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Popover, PopoverTrigger, PopoverContent, PopoverClose } from './ui/popover';
import { Sheet, SheetTrigger, SheetContent, SheetTitle } from './ui/sheet';
import { Switch } from './ui/switch';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';

export interface AccessibilitySettings {
  highContrast: boolean;
  setHighContrast: (v: boolean) => void;
  largeTargets: boolean;
  setLargeTargets: (v: boolean) => void;
  largeText: boolean;
  setLargeText: (v: boolean) => void;
  dyslexic: boolean;
  setDyslexic: (v: boolean) => void;
  focusHeavy: boolean;
  setFocusHeavy: (v: boolean) => void;
  theme: 'light' | 'dark' | 'system';
  setTheme: (v: 'light' | 'dark' | 'system') => void;
  language: 'en' | 'ar';
  setLanguage: (v: 'en' | 'ar') => void;
}

interface AccessibilityPanelProps {
  settings: AccessibilitySettings;
}

type OptionDef = {
  id: string;
  icon: React.ElementType;
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  ariaLabel: string;
};

type SegmentedChoice<T extends string> = {
  value: T;
  label: string;
  icon: React.ElementType;
  description?: string;
};

const triggerHaptic = () => {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    navigator.vibrate(12);
  }
};

const SegmentedControl = <T extends string>({
  ariaLabel,
  value,
  onChange,
  options,
  columnsClassName = 'grid-cols-3',
}: {
  ariaLabel: string;
  value: T;
  onChange: (next: T) => void;
  options: SegmentedChoice<T>[];
  columnsClassName?: string;
}) => {
  const selectedIndex = options.findIndex((option) => option.value === value);

  const moveSelection = (direction: 1 | -1) => {
    const nextIndex = (selectedIndex + direction + options.length) % options.length;
    onChange(options[nextIndex].value);
    triggerHaptic();
  };

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn('grid gap-2 rounded-[var(--radius-card)] border border-border/70 bg-muted/30 p-1.5', columnsClassName)}
    >
      {options.map((option) => {
        const Icon = option.icon;
        const checked = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={checked}
            onClick={() => {
              onChange(option.value);
              triggerHaptic();
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                event.preventDefault();
                moveSelection(1);
              }
              if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                event.preventDefault();
                moveSelection(-1);
              }
            }}
            className={cn(
              'group flex min-h-16 flex-col items-center justify-center gap-1.5 rounded-[calc(var(--radius-card)-4px)] border px-3 py-2 text-center transition-all duration-200',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
              checked
                ? 'border-primary/30 bg-background text-foreground shadow-sm'
                : 'border-transparent text-muted-foreground hover:bg-background/80 hover:text-foreground'
            )}
          >
            <Icon className={cn('h-4 w-4 transition-transform duration-200', checked && 'scale-110 text-primary')} aria-hidden="true" />
            <span className="text-xs font-semibold">{option.label}</span>
            {option.description ? <span className="text-[11px] leading-tight text-muted-foreground">{option.description}</span> : null}
          </button>
        );
      })}
    </div>
  );
};

const AccessibilityOption: React.FC<{ option: OptionDef }> = ({ option }) => {
  const { id, icon: Icon, label, description, checked, onChange, ariaLabel } = option;

  return (
    <label
      htmlFor={id}
      className={cn(
        'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-[var(--radius-card)] px-4 py-3 cursor-pointer transition-all duration-200 group relative border',
        'has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2',
        checked
          ? 'bg-primary/[0.08] border-primary/25 shadow-sm'
          : 'bg-card border-border/80 hover:border-primary/35 hover:bg-muted/40'
      )}
    >
      <div className="flex gap-3 items-start min-w-0">
        <div className={cn("mt-0.5 flex items-center justify-center w-9 h-9 rounded-full transition-colors", checked ? "bg-primary/15" : "bg-muted")}>
          <Icon
            className={cn(
              'w-4 h-4 shrink-0 transition-colors duration-200',
              checked ? 'text-primary' : 'text-muted-foreground'
            )}
            aria-hidden="true"
          />
        </div>
        <div className="min-w-0 flex flex-col gap-0.5">
          <span
            className={cn(
              'text-sm font-semibold block transition-colors duration-200',
              'text-foreground'
            )}
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {label}
          </span>
          <span
            className={cn(
              'text-xs block leading-relaxed transition-colors duration-200 text-muted-foreground'
            )}
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {description}
          </span>
        </div>
      </div>
      <Switch
        id={id}
        checked={checked}
        onCheckedChange={(next) => {
          onChange(next);
          triggerHaptic();
        }}
        aria-label={ariaLabel}
        className="shrink-0"
      />
    </label>
  );
};

export const AccessibilityPanel: React.FC<AccessibilityPanelProps> = ({ settings }) => {
  const { t } = useTranslation();
  const {
    highContrast,
    setHighContrast,
    largeTargets,
    setLargeTargets,
    largeText,
    setLargeText,
    dyslexic,
    setDyslexic,
    focusHeavy,
    setFocusHeavy,
    theme,
    setTheme,
    language,
    setLanguage,
  } = settings;

  const options: OptionDef[] = [
    {
      id: 'toggle-contrast',
      icon: Eye,
      label: 'AAA High Contrast',
      description: 'Maximizes text readability with stronger color contrast.',
      checked: highContrast,
      onChange: setHighContrast,
      ariaLabel: 'Toggle AAA High Contrast',
    },
    {
      id: 'toggle-targets',
      icon: Target,
      label: 'AAA Large Targets',
      description: 'Uses larger tap and click areas for easier interaction.',
      checked: largeTargets,
      onChange: setLargeTargets,
      ariaLabel: 'Toggle AAA Large Targets',
    },
    {
      id: 'toggle-text-scale',
      icon: ZoomIn,
      label: 'AAA Text Scale',
      description: 'Increases the base text size for easier reading.',
      checked: largeText,
      onChange: setLargeText,
      ariaLabel: 'Toggle AAA Text Scale',
    },
    {
      id: 'toggle-dyslexic',
      icon: Type,
      label: 'Dyslexia Font',
      description: 'Switches to a font style designed for better readability.',
      checked: dyslexic,
      onChange: setDyslexic,
      ariaLabel: 'Toggle Dyslexia Font',
    },
    {
      id: 'toggle-focus',
      icon: Highlighter,
      label: 'Focus Highlights',
      description: 'Makes keyboard focus more visible while tabbing.',
      checked: focusHeavy,
      onChange: setFocusHeavy,
      ariaLabel: 'Toggle Focus Highlights',
    },
  ];

  const activeCount = options.filter((o) => o.checked).length;
  const themeOptions: SegmentedChoice<'light' | 'dark' | 'system'>[] = [
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'system', label: 'System', icon: Monitor },
  ];
  const languageOptions: SegmentedChoice<'en' | 'ar'>[] = [
    { value: 'en', label: 'English', icon: Languages },
    { value: 'ar', label: 'العربية', icon: Languages },
  ];

  const triggerButton = (
    <Button
      variant="outline"
      className="relative flex h-11 w-11 lg:h-11 lg:w-auto lg:px-4 items-center justify-center lg:gap-2 border-border/80 hover:border-primary/50 hover:shadow-sm text-foreground transition-all duration-200"
      aria-label={t('header.accessibility')}
      title={t('header.accessibility')}
    >
      <Accessibility className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
      <span className="hidden lg:inline" style={{ fontFamily: "'Inter', sans-serif" }}>
        {t('header.accessibility')}
      </span>
      {activeCount > 0 && (
        <span className="absolute -top-1.5 -end-1.5 sm:top-auto sm:-translate-y-1/2 sm:start-auto sm:-end-2 bg-primary text-primary-foreground text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-card shadow-sm">
          {activeCount}
        </span>
      )}
    </Button>
  );

  const renderPanelContent = (closeButton: React.ReactNode) => (
    <div className="space-y-1 h-full flex flex-col overflow-hidden min-h-0">
      <div className="border-b border-border/70 pb-4 mb-4 flex items-start justify-between gap-4 shrink-0">
        <div>
          <h2
            className="text-base font-semibold text-foreground flex items-center gap-2"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <Accessibility className="w-4 h-4 text-primary" />
            Accessibility Tools
          </h2>
          <p className="text-xs text-muted-foreground mt-1 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
            Choose display, language, and interaction preferences in one place.
          </p>
        </div>
        {closeButton}
      </div>

      <div className="space-y-5 overflow-y-auto flex-1 pe-1 min-h-0">
        <section className="space-y-3">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
              Appearance
            </p>
            <p className="text-xs text-muted-foreground">Set your theme and reading language.</p>
          </div>
          <div className="space-y-3 rounded-[var(--radius-card)] border border-border/70 bg-card/80 p-3">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">Theme</p>
              <SegmentedControl
                ariaLabel="Theme"
                value={theme}
                onChange={setTheme}
                options={themeOptions}
              />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">Language</p>
              <SegmentedControl
                ariaLabel="Language"
                value={language}
                onChange={setLanguage}
                options={languageOptions}
                columnsClassName="grid-cols-2"
              />
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
              Interaction
            </p>
            <p className="text-xs text-muted-foreground">Improve visibility, targeting, and keyboard clarity.</p>
          </div>
          <div className="space-y-2">
        {options.map((option) => (
          <AccessibilityOption key={option.id} option={option} />
        ))}
          </div>
        </section>
      </div>

      {activeCount > 0 && (
        <div className="border-t border-border/70 pt-3 mt-4 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span>{activeCount} accessibility preference{activeCount === 1 ? '' : 's'} active</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-xs h-8 px-3 hover:bg-destructive/10 hover:text-destructive text-muted-foreground cursor-pointer rounded-[var(--radius-sm)]"
            onClick={() => {
              setHighContrast(false);
              setLargeTargets(false);
              setLargeText(false);
              setDyslexic(false);
              setFocusHeavy(false);
              triggerHaptic();
            }}
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Reset all
          </Button>
        </div>
      )}
    </div>
  );

  return (
    <>
      <div className="sm:hidden h-full flex items-stretch">
        <Sheet>
          <SheetTrigger asChild>
            {triggerButton}
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[100dvh] flex flex-col w-full p-5 border-0 rounded-none bg-card z-[100] overflow-hidden">
            <SheetTitle className="sr-only">Accessibility Settings</SheetTitle>
            {renderPanelContent(null)}
          </SheetContent>
        </Sheet>
      </div>

      <div className="hidden sm:block h-full flex items-stretch">
        <Popover>
          <PopoverTrigger asChild>
            {triggerButton}
          </PopoverTrigger>
          <PopoverContent
            className="w-[24rem] p-5 rounded-[var(--radius-card)] border border-border bg-card shadow-[var(--elevation-lg)] flex flex-col z-[100] max-h-[85vh] overflow-hidden"
            align="end"
            sideOffset={8}
            collisionPadding={16}
          >
            {renderPanelContent(
              <PopoverClose className="p-1 rounded hover:bg-muted text-muted-foreground flex items-center justify-center min-w-8 min-h-8 border border-border/40 cursor-pointer" aria-label="Close accessibility panel">
                <X className="w-4 h-4" />
              </PopoverClose>
            )}
          </PopoverContent>
        </Popover>
      </div>
    </>
  );
};

export default AccessibilityPanel;
