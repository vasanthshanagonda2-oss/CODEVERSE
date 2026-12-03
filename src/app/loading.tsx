export default function Loading() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="text-center">
        <div className="mx-auto mb-6 h-14 w-14 rounded-2xl bg-emerald-500/15 flex items-center justify-center">
          <div className="h-8 w-8 rounded-full border-4 border-emerald-400/25 border-t-emerald-400 animate-spin" />
        </div>
        <h2 className="text-xl font-bold">Preparing your Codeverse</h2>
        <p className="mt-2 text-sm text-slate-400">
          Getting your learning space ready...
        </p>
      </div>
    </main>
  );
}
