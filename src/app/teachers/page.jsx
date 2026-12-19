
import Image from "next/image";
import { Envelope } from "@gravity-ui/icons";

// শিক্ষকদের তথ্য
const teachers = [
  {
    id: 1,
    name: "শূন্যপদ",
    designation: "প্রধান শিক্ষক",
    qualification: "বি.এ, সি.ইন.এড",
    experience: "২৩ বছর",
    phone: "০১৭১৬-৬৫১৯৪৬",
    email: "rashedzaman1978@gmail.com",
    image: "/images/teachers/logo.jpg",
    bio: "বাংলা ভাষা ও সাহিত্যে বিশেষজ্ঞ। শিক্ষার্থীদের সৃজনশীল লেখার দক্ষতা গড়ে তুলতে উৎসাহিত করেন।",
  },
  {
    id: 2,
    name: "মোঃ রাশেদুজ্জামান",
    designation: "প্রধান শিক্ষক (ভারপ্রাপ্ত)",
    qualification: "বি.এ, সি.ইন.এড",
    experience: "২৩ বছর",
    phone: "০১৭১৬-৬৫১৯৪৬",
    email: "rashedzaman1978@gmail.com",
    image: "/images/teachers/rashed.jpg",
    bio: "বাংলা ভাষা ও সাহিত্যে বিশেষজ্ঞ। শিক্ষার্থীদের সৃজনশীল লেখার দক্ষতা গড়ে তুলতে উৎসাহিত করেন।",
  },
  {
    id: 3,
    name: "মোছাঃ লুৎফুন নাহার",
    designation: "সহকারী শিক্ষক",
    qualification: "বিএসসি (গণিত), সি.ইন.এড",
    experience: "২৩ বছর",
    phone: "০১৭১২-৩৪৫৬৭৮",
    email: "roksana@example.com",
    image: "/images/teachers/at-lutfun.jpg",
    bio: "গণিত শিক্ষায় দক্ষ। জটিল গাণিতিক সমস্যাগুলো সহজ ও আনন্দদায়ক পদ্ধতিতে শেখান।",
  },
  {
    id: 4,
    name: "মোছাঃ তাহমিনা খাতুন",
    designation: "সহকারী শিক্ষক",
    qualification: "বিএ, সি.ইন.এড",
    experience: "২০ বছর",
    phone: "০১৭১৩-৪৫৬৭৮৯",
    email: "tahmina@example.com",
    image: "/images/teachers/at-tahmina.jpg",
    bio: "বিজ্ঞান বিষয়ে আগ্রহী। শিক্ষার্থীদের মধ্যে বৈজ্ঞানিক চেতনা ও গবেষণামূলক মানসিকতা গড়ে তুলতে কাজ করেন।",
  },
  {
    id: 5,
    name: "মোছাঃ সাহেরা খাতুন",
    designation: "সহকারী শিক্ষক",
    qualification: "বি.এ, সি.ইন.এড",
    experience: "৮ বছর",
    phone: "০১৭১৪-৫৬৭৮৯০",
    email: "nasrin@example.com",
    image: "/images/teachers/at-shahera.jpg",
    bio: "ইংরেজি ভাষা ও সাহিত্যে দক্ষ। শিক্ষার্থীদের ইংরেজিতে কথা বলা ও লেখার দক্ষতা উন্নত করতে বিশেষ পদ্ধতি ব্যবহার করেন।",
  },
  {
    id: 6,
    name: "মোছাঃ সুলতানা খাতুন",
    designation: "সহকারী শিক্ষক",
    qualification: "বিএসসি (রসায়ন), সি.ইন.এড",
    experience: "১৬ বছর",
    phone: "০১৭১৫-৬৭৮৯০১",
    email: "mamun@example.com",
    image: "/images/teachers/at-sultana.jpg",
    bio: "রসায়ন ও পরিবেশ বিজ্ঞানে বিশেষজ্ঞ। শিক্ষার্থীদের ব্যবহারিক বিজ্ঞান শেখাতে পরীক্ষা-নিরীক্ষা করতে উৎসাহিত করেন।",
  },
  {
    id: 7,
    name: "মোঃ মহসিন হোসেন",
    designation: "সহকারী শিক্ষক",
    qualification: "বিএ (ইতিহাস), বিএড",
    experience: "১১ বছর",
    phone: "০১৭১৬-৭৮৯০১২",
    email: "fatema@example.com",
    image: "/images/teachers/at-mohosin.jpg",
    bio: "ইতিহাস ও বাংলাদেশ বিষয়াবলীতে দক্ষ। শিক্ষার্থীদের দেশপ্রেম ও ইতিহাস চেতনায় উজ্জীবিত করেন।",
  },
  {
    id: 8,
    name: "মোছাঃ হনুফা খাতুন",
    designation: "সহকারী শিক্ষক",
    qualification: "বিএ (ইতিহাস), বিএড",
    experience: "১১ বছর",
    phone: "০১৭১৬-৭৮৯০১২",
    email: "fatema@example.com",
    image: "/images/teachers/at-honufa.jpg",
    bio: "ইতিহাস ও বাংলাদেশ বিষয়াবলীতে দক্ষ। শিক্ষার্থীদের দেশপ্রেম ও ইতিহাস চেতনায় উজ্জীবিত করেন।",
  },
  {
    id: 9,
    name: "মাহমুদুল হাসান",
    designation: "সহকারী শিক্ষক",
    qualification: "এম.এস.এস (ইতিহাস), বিএড",
    experience: "১১ বছর",
    phone: "০১৭১৬-৭৮৯০১২",
    email: "fatema@example.com",
    image: "/images/teachers/at-mahmudul.jpg",
    bio: "ইতিহাস ও বাংলাদেশ বিষয়াবলীতে দক্ষ। শিক্ষার্থীদের দেশপ্রেম ও ইতিহাস চেতনায় উজ্জীবিত করেন।",
  },
  {
    id: 10,
    name: "মোঃ আলী রেজা",
    designation: "সহকারী শিক্ষক",
    qualification: "বিএ (ইতিহাস), বিএড",
    experience: "১১ বছর",
    phone: "০১৭১৬-৭৮৯০১২",
    email: "fatema@example.com",
    image: "/images/teachers/at-alireza.jpg",
    bio: "ইতিহাস ও বাংলাদেশ বিষয়াবলীতে দক্ষ। শিক্ষার্থীদের দেশপ্রেম ও ইতিহাস চেতনায় উজ্জীবিত করেন।",
  },
];

export default function TeachersPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-zinc-950 py-6 sm:py-8 lg:py-10 px-3 sm:px-5 lg:px-8 transition-colors duration-300">

      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <header className="mb-6 sm:mb-8 lg:mb-10 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-5 sm:p-7 lg:p-8 text-white shadow-lg">

          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">
            👨‍🏫 আমাদের শিক্ষকবৃন্দ
          </h1>

          <p className="mt-2 text-sm sm:text-base text-white/90 leading-relaxed">
            গয়হাট্টা মডেল সরকারি প্রাথমিক বিদ্যালয়ের অভিজ্ঞ ও দক্ষ শিক্ষকগণ
          </p>

        </header>

        {/* Introduction */}
        <section className="mb-6 sm:mb-8 lg:mb-10 rounded-2xl bg-white dark:bg-zinc-900 p-4 sm:p-6 shadow-md border border-slate-200 dark:border-zinc-800">

          <h2 className="mb-3 sm:mb-4 text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-100">
            📚 শিক্ষকদের কথা
          </h2>

          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-7 sm:leading-8 text-justify">
            আমাদের বিদ্যালয়ের শিক্ষকবৃন্দ অত্যন্ত দক্ষ, প্রশিক্ষণপ্রাপ্ত ও উৎসাহী।
            প্রত্যেক শিক্ষক শিক্ষার্থীদের মানসম্মত শিক্ষা প্রদান ও তাদের সার্বিক
            বিকাশে নিরলসভাবে কাজ করে থাকেন। আধুনিক শিক্ষাদান পদ্ধতি ও প্রযুক্তির
            ব্যবহারের মাধ্যমে তারা শিক্ষার্থীদের স্বপ্নের পথিকৃতে পরিণত হতে সাহায্য করেন।
          </p>

        </section>

        {/* Teachers Grid */}
        <section
          aria-label="শিক্ষকদের তালিকা"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >

          {teachers.map((teacher) => {

            // বাংলা সংখ্যা থেকে ইংরেজি সংখ্যায় রূপান্তর
            const englishPhone = teacher.phone.replace(/[০-৯]/g, (digit) =>
              "০১২৩৪৫৬৭৮৯".indexOf(digit).toString()
            );

            const phoneDigits = englishPhone.replace(/\D/g, "");

            const phoneLink = phoneDigits
              ? `tel:${phoneDigits.startsWith("0")
                  ? "+88" + phoneDigits
                  : phoneDigits.startsWith("880")
                    ? "+" + phoneDigits
                    : "+880" + phoneDigits}`
              : null;

            return (
              <article
                key={teacher.id}
                className="flex flex-col rounded-2xl bg-white dark:bg-zinc-900 shadow-md border border-slate-200 dark:border-zinc-800 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >

                {/* Image */}
                <div className="relative h-40 w-40 sm:h-44 sm:w-44 lg:h-48 lg:w-48 mx-auto mt-5 rounded-full overflow-hidden border-4 border-blue-100 dark:border-zinc-700 bg-slate-200 dark:bg-zinc-800 shrink-0">

                  <Image
                    src={teacher.image || "/images/teachers/teacher-default.jpg"}
                    alt={teacher.name}
                    fill
                    sizes="(max-width: 639px) 160px, (max-width: 1023px) 176px, 192px"
                    className="object-cover"
                  />

                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-4 sm:p-5">

                  {/* Name & Designation */}
                  <div className="text-center">

                    <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100">
                      {teacher.name}
                    </h3>

                    <p className="text-blue-600 dark:text-sky-400 font-medium text-sm mt-1">
                      {teacher.designation}
                    </p>

                  </div>

                  {/* Teacher Information */}
                  <div className="mt-5 space-y-3">

                    {/* Qualification */}
                    <div className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <span className="shrink-0">🎓</span>
                      <span>{teacher.qualification}</span>
                    </div>

                    {/* Experience */}
                    <div className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <span className="shrink-0">💼</span>
                      <span>অভিজ্ঞতা: {teacher.experience}</span>
                    </div>

                    {/* Phone */}
                                    
                <div className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="shrink-0">📞</span>

                  {phoneLink ? (
                    <a
                      href={phoneLink}
                      className="text-blue-600 dark:text-sky-400 hover:underline break-all cursor-pointer"
                      title="কল করতে ক্লিক করুন"
                    >
                      {teacher.phone}
                    </a>
                  ) : (
                    <span>ফোন নম্বর দেওয়া হয়নি</span>
                  )}
                </div>

                    {/* Email */}
                    
                <div className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="shrink-0"><Envelope /></span>

                  {teacher.email &&
                  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(teacher.email) &&
                  !teacher.email.includes("example.com") ? (
                    <a
                      href={`mailto:${teacher.email}`}
                      className="text-blue-600 dark:text-sky-400 hover:underline break-all cursor-pointer"
                      title="ইমেইল পাঠাতে ক্লিক করুন"
                    >
                      {teacher.email}
                    </a>
                  ) : (
                    <span>ইমেইল দেওয়া হয়নি</span>
                  )}
                </div>

                  </div>

                  {/* Bio */}
                  <div className="mt-5 pt-4 border-t border-slate-200 dark:border-zinc-700">

                    <p className="text-sm text-slate-700 dark:text-slate-300 italic leading-7 text-justify">
                      &quot;{teacher.bio}&quot;
                    </p>

                  </div>

                </div>

              </article>
            );
          })}

        </section>

      </div>

    </main>
  );
}
