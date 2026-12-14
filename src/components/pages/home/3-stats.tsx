const stats = [
  { value: "[XX]", label: "Acres of farmland" },
  { value: "[XX]", label: "Years of farming" },
  { value: "[XX]", label: "Mango varieties" },
];

export function Stats() {
  return (
    <section aria-label="Farm at a glance" className="bg-parchment">
      <dl className="page-container grid grid-cols-3 divide-x divide-sand py-10 md:py-16">
        {stats.map((stat) => (
          // dt must come first in the markup; flex-col-reverse shows the value on top.
          <div
            key={stat.label}
            className="flex flex-col-reverse items-center px-2 py-4 text-center md:p-8"
          >
            <dt className="mt-2 text-[11px] font-medium tracking-[1px] text-olive uppercase sm:text-sm">
              {stat.label}
            </dt>
            <dd className="font-serif text-4xl leading-none sm:text-5xl lg:text-[56px]">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
