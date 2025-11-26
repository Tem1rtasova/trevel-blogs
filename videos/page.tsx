"use client";

export default function VideosPage() {
  const videos = [
    {
      src: "/videos/video1.mov",
      title: "TURKEY – 2023",
    },
    {
      src: "/videos/video2.mov",
      title: "BURABAY – 2025",
    },
    {
      src: "/videos/video3.mov",
      title: "CHINA – 2025",
    },
    {
      src: "/videos/video4.mov",
      title: "UAE (Dubai) – 2024",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 pt-10">
      <h1 className="text-5xl font-bold text-pink-600 mb-10 text-center">
        My Travel Videos
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {videos.map((v, index) => (
          <div
            key={index}
            className="bg-pink-50 p-4 rounded-xl shadow-lg hover:shadow-2xl transition border border-pink-200"
          >
            <video
              controls
              className="rounded-xl w-full shadow-md"
            >
              <source src={v.src} type="video/mp4" />
              <source src={v.src} type="video/quicktime" />
              Your browser does not support the video tag.
            </video>

            <h2 className="text-2xl font-semibold text-pink-700 mt-4 text-center">
              {v.title}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
}
