type Props = {
  title: string;
  description: string;
  status: string;
};

export default function ProductCard({
  title,
  description,
  status
}: Props) {
  return (
    <div
      className="
      rounded-2xl
      border
      border-white/10
      bg-white/5
      p-6
      backdrop-blur
    "
    >
      <span
        className="
        rounded-full
        bg-blue-600
        px-3
        py-1
        text-xs
      "
      >
        {status}
      </span>

      <h3 className="mt-4 mb-3 text-xl font-semibold">
        {title}
      </h3>

      <p className="text-gray-400">
        {description}
      </p>
    </div>
  );
}