type Spec = {
  label: string;
  value: string;
};

type SpecsGridProps = {
  specs: Spec[];
};

export function SpecsGrid({ specs }: SpecsGridProps) {
  return (
    <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
      {specs.map((spec) => (
        <div key={spec.label} className="bg-bone p-6">
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-ink/50">
            {spec.label}
          </p>
          <p className="mt-3 text-lg leading-7 tracking-[-0.015em] text-ink">
            {spec.value}
          </p>
        </div>
      ))}
    </div>
  );
}
