export default function CallToAction() {
  return (
    <section className="py-28">
      <div className="overflow-x-clip p-4 flex">
        <div className="flex flex-none gap-16 text-7xl font-medium">
          {Array.from({ length: 10 }).map((_, i) => (
            <div className="flex justify-center items-center gap-16" key={i}>
              <span className="text-lime-400 text-7xl">&#10038;</span>
              <span>Try it for free</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
