export interface PriceRowProps {
  label: string;
  amount?: string;
  prefix?: string;
  unit?: string;
}

export function PriceRow({
  label,
  amount,
  prefix = "от",
  unit = "тг/м²",
}: PriceRowProps) {
  return (
    <div className="flex items-baseline border-b border-border py-2.5 text-[15px] last:border-b-0">
      <span>{label}</span>
      <span className="mx-sm mb-[5px] min-w-[12px] flex-1 border-b border-dotted border-border-visible" />
      {amount ? (
        <>
          {prefix && (
            <span className="mr-xs text-[13px] text-text-2">{prefix}</span>
          )}
          <span className="font-display text-[18px] font-semibold leading-none tabular-nums whitespace-nowrap">
            {amount}
          </span>
          <span className="ml-xs text-[13px] text-text-2 whitespace-nowrap">
            {unit}
          </span>
        </>
      ) : (
        <span className="text-[13px] text-text-2 whitespace-nowrap">
          {unit}
        </span>
      )}
    </div>
  );
}
