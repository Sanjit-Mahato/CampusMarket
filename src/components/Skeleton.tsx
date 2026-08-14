export function CardSkeleton() {
  return (
    <div className="elevare-card overflow-hidden bg-white">
      <div className="skeleton h-56 rounded-none" />
      <div className="p-5 space-y-3">
        <div className="skeleton h-5 w-3/4" />
        <div className="skeleton h-3 w-1/2" />
        <div className="pt-3 border-t border-[#F0EBE1] flex items-center justify-between">
          <div className="flex gap-1.5">
            <div className="skeleton h-4 w-12 rounded-full" />
            <div className="skeleton h-4 w-12 rounded-full" />
          </div>
          <div className="skeleton h-5 w-10" />
        </div>
      </div>
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="page-enter max-w-5xl mx-auto px-4 pt-32 pb-16">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="skeleton h-96 rounded-2xl" />
        </div>
        <div className="md:col-span-7 space-y-5">
          <div className="skeleton h-4 w-28 rounded-full" />
          <div className="skeleton h-10 w-4/5" />
          <div className="skeleton h-6 w-1/2" />
          <div className="skeleton h-8 w-24" />
          <div className="skeleton h-28 rounded-xl" />
          <div className="skeleton h-12 w-full rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function FormSkeleton() {
  return (
    <div className="page-enter max-w-2xl mx-auto px-4 pt-32 pb-16 space-y-6">
      <div className="skeleton h-10 w-1/3 mb-8" />
      {[...Array(5)].map((_, i) => (
        <div key={i} className="space-y-2">
          <div className="skeleton h-4 w-24" />
          <div className="skeleton h-12 rounded-xl" />
        </div>
      ))}
    </div>
  );
}
