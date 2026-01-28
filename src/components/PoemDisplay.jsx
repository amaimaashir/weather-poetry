export default function PoemDisplay({ poem, onShare }) {
  return (
    <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-white/30 max-w-2xl">
      <h3 className="text-2xl font-semibold text-white mb-6 text-center">
        ✨ Your Weather Poem
      </h3>
      <div className="text-white/95 text-lg leading-relaxed italic text-center whitespace-pre-line mb-6">
        {poem}
      </div>
      <button
        onClick={onShare}
        className="w-full px-6 py-3 bg-white/30 backdrop-blur-sm rounded-lg hover:bg-white/40 transition-all text-white font-medium"
      >
        📤 Share Poem
      </button>
    </div>
  );
}
