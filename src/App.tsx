export default function App() {
  const params = new URLSearchParams(window.location.search);
  const showPilot = params.get('episode') === 'EP000';
  params.delete('episode');
  const player = showPilot
    ? 'episodes/EP000-bridge-load-test/player.html'
    : 'episodes/EP001-bridge-from-scratch/index.html';
  const query = params.toString();
  return (
    <iframe
      className="fixed inset-0 h-full w-full border-0"
      title={`Builder Studio · ${showPilot ? 'EP000' : 'EP001'}`}
      src={`./${player}${query ? `?${query}` : ''}${window.location.hash}`}
      allowFullScreen
      allow="autoplay"
      onLoad={event => event.currentTarget.contentWindow?.focus()}
    />
  );
}
