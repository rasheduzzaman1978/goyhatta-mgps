import Image from "next/image";

const galleryImages = [
  { id: 1, title: "বিদ্যালয় প্রাঙ্গণ", src: "/images/school-1.jpg" },
  { id: 2, title: "শ্রেণীকক্ষ", src: "/images/school-2.jpg" },
  { id: 3, title: "ক্রীড়া প্রতিযোগিতা", src: "/images/school-3.jpg" },
  { id: 4, title: "সাংস্কৃতিক অনুষ্ঠান", src: "/images/school-4.jpg" },
  { id: 5, title: "কম্পিউটার ল্যাব", src: "/images/school-5.jpg" },
  { id: 6, title: "পুরস্কার বিতরণী", src: "/images/school-6.jpg" },
  { id: 7, title: "বিদ্যালয়ের দৃশ্য", src: "/images/school-7.jpg" },
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-zinc-950 py-10 px-4 transition-colors duration-300">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 p-8 text-white shadow-lg">
          <h1 className="text-3xl lg:text-4xl font-bold">📸 বিদ্যালয় গ্যালারি</h1>
          <p className="mt-2 text-white/90">আমাদের বিদ্যালয় কার্যক্রমের কিছু মুহূর্ত</p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
            >
              <Image
                src={image.src}
                alt={image.title}
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <h3 className="text-white text-lg font-bold">{image.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
