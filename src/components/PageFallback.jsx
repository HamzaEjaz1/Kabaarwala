export default function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-kabaar-50 pt-24">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-kabaar-300 border-t-kabaar-700" role="status">
        <span className="sr-only">Loading</span>
      </div>
    </div>
  )
}