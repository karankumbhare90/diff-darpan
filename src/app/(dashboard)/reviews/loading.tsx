export default function ReviewsLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="space-y-2">
        <div className="h-8 w-36 rounded-lg bg-border" />
        <div className="h-4 w-72 rounded bg-border" />
      </div>
      <div className="h-56 rounded-xl bg-card border border-border" />
    </div>
  );
}
