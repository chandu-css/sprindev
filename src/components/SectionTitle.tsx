type Props = {
  title: string;
  subtitle?: string;
};

export default function SectionTitle({
  title,
  subtitle
}: Props) {
  return (
    <div className="mb-12 text-center">
      <h2 className="mb-4 text-4xl font-bold">
        {title}
      </h2>

      {subtitle && (
        <p className="mx-auto max-w-3xl text-gray-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}