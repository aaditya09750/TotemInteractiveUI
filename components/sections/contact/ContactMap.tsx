export default function ContactMap() {
  return (
    <div className="contact-map-frame">
      <div className="contact-map-bar">
        <span className="about-globe-dot" aria-hidden="true" />
        <span>ANDHERI WEST · MUMBAI 400053</span>
      </div>
      <iframe
        className="map contact-map-dark"
        title="Totem Interactive / Totem Tech — Veera Desai Industrial Estate, Andheri West, Mumbai"
        src="https://maps.google.com/maps?q=Veera%20Desai%20Industrial%20Estate%2C%20Andheri%20West%2C%20Mumbai%20400053&t=&z=15&ie=UTF8&iwloc=&output=embed"
        width={600}
        height={250}
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  )
}
