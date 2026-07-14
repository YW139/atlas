interface Props {
  title: string;
  subtitle?: string;
}

export default function SectionTitle({
  title,
  subtitle,
}: Props) {
  return (
    <>
      <h2 className="heading-font text-5xl text-white">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-6 max-w-2xl text-lg text-gray-400">
          {subtitle}
        </p>
      )}
    </>
  );
}