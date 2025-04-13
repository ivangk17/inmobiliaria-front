export default function SectionHeader({ title, subtitle, className = "" }) {
    return (
      <header className={`mb-6 ${className}`}>
        <h2 className="text-xl font-bold text-gray-900 sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-2 text-gray-500">{subtitle}</p>}
      </header>
    );
  }