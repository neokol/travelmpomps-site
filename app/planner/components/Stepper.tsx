type Props = {
    label: string;
    value: number;
    min: number;
    max: number;
    onChange: (value: number) => void;
};

export default function Stepper({ label, value, min, max, onChange }: Props) {
    const button =
        'w-8 h-8 rounded-md border border-gray-300 text-lg leading-none disabled:opacity-30 hover:border-[#F76808]';
    return (
        <div className="flex items-center gap-2">
            <span className="text-sm text-[#70706F]">{label}</span>
            <button type="button" className={button} disabled={value <= min} onClick={() => onChange(value - 1)} aria-label={`${label}: μείον`}>
                −
            </button>
            <span className="w-6 text-center font-semibold" aria-live="polite">{value}</span>
            <button type="button" className={button} disabled={value >= max} onClick={() => onChange(value + 1)} aria-label={`${label}: συν`}>
                +
            </button>
        </div>
    );
}
