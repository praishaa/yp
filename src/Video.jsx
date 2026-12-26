const VIDEO_ID = "5HALSJufXxI"; // the part after v= or youtu.be/

export default function Video() {
  return (
    <section className="paper video-page">
      <h2>one last thing, YASH</h2>
      <iframe
        className="video-player"
        src={`https://www.youtube.com/embed/${VIDEO_ID}`}
        title="birthday video"
        allow="fullscreen; encrypted-media; picture-in-picture"
        allowFullScreen
      />
      <p className="hand">press play, then tap the full screen button</p>
      <h3>P.S. special thanks to your sister,Riddhi!!!</h3>
    </section>
  );
}
