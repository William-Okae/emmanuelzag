function MapEmbed() {
  return (
    <div className="w-full h-80 rounded-2xl overflow-hidden shadow">
      <iframe
        title="Emmanuel Zagmills Office Location"
        src="https://www.google.com/maps?q=Tema,+Ghana&output=embed"
        className="w-full h-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

export default MapEmbed;
