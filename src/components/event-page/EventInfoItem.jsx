export default function EventInfoItem({ label, children }) {
  return (
    <div>
      <dt className="mb-2 text-xs uppercase tracking-widest text-gray-400">
        {label}
      </dt>

      <dd className="text-base font-medium md:text-lg">
        {children}
      </dd>
    </div>
  );
}