export default function TrustBar() {
  const items = [
    "Bunga Segar Setiap Hari",
    "Hand-crafted dengan Cinta",
    "Packaging Aman & Estetik",
    "Same Day Delivery",
    "Eco-Friendly Packaging",
    "1000+ Pelanggan Bahagia",
  ];

  return (
    <div
      className="py-3 overflow-hidden"
      style={{ backgroundColor: "#2C2416" }}
    >
      <div className="animate-marquee flex items-center gap-6 whitespace-nowrap">
        {[1, 2].map((key) => (
          <div key={key} className="flex items-center gap-6">
            {items.map((item) => (
              <span
                key={item}
                className="flex items-center gap-2 text-sm"
                style={{
                  color: "#C4A882",
                  fontFamily: "var(--font-lato)",
                  fontWeight: 400,
                }}
              >
                <span>✿</span>
                <span>{item}</span>
                <span
                  className="mx-3 text-xs"
                  style={{ color: "#8B6F47" }}
                >
                  ·
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}