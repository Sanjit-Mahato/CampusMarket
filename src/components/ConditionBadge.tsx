import type { BookCondition } from '../types';

const config: Record<
  BookCondition,
  { label: string; bg: string; text: string; border: string; dot: string }
> = {
  new: {
    label: 'Brand New',
    bg: '#EDF3EF',
    text: '#2F4538',
    border: '#D3E2D8',
    dot: '#2F4538',
  },
  'like-new': {
    label: 'Like New',
    bg: '#EAF1F5',
    text: '#23495D',
    border: '#CBE0EC',
    dot: '#23495D',
  },
  good: {
    label: 'Good Condition',
    bg: '#FAF4E6',
    text: '#8A621E',
    border: '#EFE2C2',
    dot: '#BD8E36',
  },
  fair: {
    label: 'Fair Condition',
    bg: '#F8ECE8',
    text: '#9C3E29',
    border: '#EED0C8',
    dot: '#C25741',
  },
};

export default function ConditionBadge({
  condition,
  size = 'sm',
}: {
  condition: BookCondition;
  size?: 'sm' | 'md';
}) {
  const c = config[condition] || config.good;
  const sizeClasses = size === 'md' ? 'px-3 py-1 text-xs' : 'px-2.5 py-0.5 text-[10px]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold uppercase tracking-wider transition-colors ${sizeClasses}`}
      style={{
        backgroundColor: c.bg,
        color: c.text,
        border: `1px solid ${c.border}`,
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ backgroundColor: c.dot }}
      />
      {c.label}
    </span>
  );
}
