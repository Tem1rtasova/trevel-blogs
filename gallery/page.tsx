import Image from "next/image";

export default function Gallery() {
  const photos = [
    "/gallery/photo2.jpg",
    "/gallery/photo3.jpg",
    "/gallery/photo4.jpg",
    "/gallery/photo5.jpg",
    "/gallery/photo6.jpg",
    "/gallery/photo10.jpg",
    "/gallery/photo12.jpg",
    "/gallery/photo18.jpg",
    "/gallery/photo19.jpg",
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 pt-24">
      <h1 className="text-4xl font-bold text-pink-600 mb-10 text-center">
        Photo Gallery
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {photos.map((src, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-2 border border-pink-200"
          >
            <Image
              src={src}
              alt={`Photo ${index + 1}`}
              width={500}
              height={350}
              className="rounded-lg object-cover w-full h-[260px]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
