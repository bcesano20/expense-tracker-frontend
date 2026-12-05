interface FeatureListProps {
  features: string[]
}

// On small screens the list is centered as a block, keeping its items left aligned
export const FeatureList = ({ features }: FeatureListProps) => {
  return (
    <ul className="mt-8 space-y-4 text-left max-lg:mx-auto max-lg:w-fit">
      {features.map(feature => (
        <li key={feature} className="flex items-center gap-3 text-gray-800">
          <span
            aria-hidden="true"
            className="flex size-5.5 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs text-primary-600"
          >
            ✓
          </span>
          {feature}
        </li>
      ))}
    </ul>
  )
}
