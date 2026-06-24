type Props = {
  title: string;
  description: string;
};

export default function ServiceCard({
  title,
  description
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
      transition-all
      hover:border-blue-500
      hover:scale-105
    "
    >
      <h3 className="mb-4 text-xl font-semibold">
        {title}
      </h3>

      <p className="text-gray-400">
        {description}
      </p>
    </div>
  );
}