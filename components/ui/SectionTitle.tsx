type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  light = false,
}: Props) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p
        className={`font-serif text-2xl italic ${
          light ? "text-[#e1a15d]" : "text-[#b87531]"
        }`}
      >
        {eyebrow}
      </p>

      <h2
        className={`mt-3 text-4xl font-black sm:text-5xl ${
          light ? "text-white" : "text-[#3b1f12]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-6 leading-8 ${
            light ? "text-white/70" : "text-[#6b4a35]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}