import Image from "next/image";

export default function Places() {
  const places = [
    {
      title: "Turkey – Alanya",
      year: "2023",
      description:
        "Alanya is known as one of the youngest and most lively coastal cities in Turkey. During my trip, I also visited the city of Denizli and Pamukkale — a place that feels like a natural wonder of the world. The white terraces and turquoise thermal waters were unforgettable.",
      image: "/images/turkey2.jpg",
    },
    {
      title: "UAE – Dubai",
      year: "2024",
      description:
        "Dubai is a city of the future — modern, bright, luxurious, and unique. My trip in 2024 felt like stepping into another world filled with skyscrapers and glowing lights. Visiting the Burj Khalifa was unforgettable.",
      image: "/images/dubai.jpg",
    },
    {
      title: "China – Sanya",
      year: "2025",
      description:
        "Sanya is a true tropical paradise with warm weather, palm trees, and a magical sea with waves. The beaches felt peaceful and endless. It became one of the warmest memories of 2025.",
      image: "/images/IMG_7326.JPG",
    },
    {
      title: "Kazakhstan – Burabay",
      year: "2025",
      description:
        "Burabay is a national pride of Kazakhstan — mountains, forests, fresh air, and beautiful lakes. In winter it becomes magical with snow-covered trees and frozen lakes.",
      image: "/images/burabay.jpg",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto p-6 pt-10">
      <h1 className="text-5xl font-bold text-pink-600 mb-10 text-center">
        My Travels
      </h1>

      <div className="flex flex-col gap-10">
        {places.map((place, index) => (
          <div
            key={index}
            className="flex gap-6 bg-pink-50 p-6 rounded-xl shadow-md hover:shadow-xl transition"
          >
            <Image
              src={place.image}
              alt={place.title}
              width={260}
              height={180}
              className="rounded-xl shadow-md object-cover flex-shrink-0"
            />

            <div className="flex flex-col max-w-[600px]">
              <h2 className="text-3xl font-bold text-pink-700">
                {place.title} — {place.year}
              </h2>

              <p className="mt-3 text-gray-700 leading-relaxed text-lg">
                {place.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
