export default function LoadingSpinner({ message }) {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
      <p className="text-white text-lg">{message}</p>
    </div>
  );
}
