import Image from "next/image";
import Link from "next/link";
import { Envelope } from "@gravity-ui/icons";
import {
  teachers,
  schoolInfo,
  buildPhoneLink,
  isValidEmail,
} from "@/data/teachers";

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
            {schoolInfo.name}-এর অভিজ্ঞ ও দক্ষ শিক্ষকগণ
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
            const phoneLink = buildPhoneLink(teacher.phone);
            const cleanEmail = teacher.email?.trim();
            const hasEmail = isValidEmail(cleanEmail);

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
                  {/* Name + Details Button + Designation */}
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 flex-wrap">
                      <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100">
                        {teacher.name}
                      </h3>
                      <Link
                        href={`/teachers/${teacher.id}`}
                        className="inline-flex items-center rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-2.5 py-1 transition-colors"
                      >
                        বিস্তারিত
                      </Link>
                    </div>
                    <p className="text-blue-600 dark:text-sky-400 font-medium text-sm mt-1">
                      {teacher.designation}
                    </p>
                  </div>

                  {/* Teacher Information */}
                  <div className="mt-5 space-y-3">
                    <div className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <span className="shrink-0">🎓</span>
                      <span>{teacher.qualification}</span>
                    </div>

                    <div className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <span className="shrink-0">💼</span>
                      <span>অভিজ্ঞতা: {teacher.experience}</span>
                    </div>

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
                        <span>ফোন নম্বর দেওয়া হয়নি</span>
                      )}
                    </div>

                    <div className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <span className="shrink-0 mt-0.5">
                        <Envelope />
                      </span>
                      {hasEmail && cleanEmail ? (
                        <a
                          href={`mailto:${encodeURIComponent(cleanEmail)}`}
                          className="text-blue-600 dark:text-sky-400 hover:underline break-all cursor-pointer"
                          title="ইমেইল পাঠাতে ক্লিক করুন"
                        >
                          {cleanEmail}
                        </a>
                      ) : (
                        <span>ইমেইল দেওয়া হয়নি</span>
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