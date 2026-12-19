"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiBell, FiClock, FiEye, FiArrowRight, FiFileText } from "react-icons/fi";

// নোটিশের ডেটা (বাস্তবে এটি API থেকে আসতে পারে)
const notices = [
  {
    id: 1,
    title: "২০২৭ শিক্ষাবর্ষের নতুন সেশনের ভর্তি বিজ্ঞপ্তি",
    category: "ভর্তি",
    date: "2026-12-15",
    publishDate: "2026-12-10",
    isImportant: true,
    views: 1250,
    content: `সম্মানিত অভিভাবকগণ,

গয়হাট্টা মডেল সরকারি প্রাথমিক বিদ্যালয়ে ২০২৭ শিক্ষাবর্ষের নতুন সেশনের জন্য ভর্তি বিজ্ঞপ্তি প্রকাশ করা হলো। classe ১ থেকে ৫ পর্যন্ত এর জন্য ভর্তি পরীক্ষা অনুষ্ঠান করা হবে।

**ভর্তির শর্তাবলী:**
- বয়স: ৬+ বছর (১ জানুয়ারি, ২০২৭ হিসাব থেকে)
- জন্ম নিবন্ধন সনদ আবশ্যক
- পূর্ব স্কুলের ট্রান্সফার সার্টিফিকেট (যদি থাকে)

**গুরুত্বপূর্ণ তারিখ:**
- আবেদন শুরু: ১৫ ডিসেম্বর, ২০২৬
- আবেদন শেষ: ৩১ ডিসেম্বর, ২০২৬
- ভর্তি পরীক্ষা: ৫ জানুয়ারি, ২০২৭
- ফলাফল প্রকাশ: ১০ জানুয়ারি, ২০২৭

আবেদন অনলাইন ও অফলাইন উভয় পদ্ধতিতে করা যাবে। বিস্তারিত জানতে স্কুল অফিসের সাথে যোগাযোগ করুন।`,
    attachments: ["admission-form-2027.pdf", "নির্দেশিকা.pdf"],
  },
  {
    id: 2,
    title: "বার্ষিক পরীক্ষার রুটিন প্রকাশ",
    category: "পরীক্ষা",
    date: "2026-12-12",
    publishDate: "2026-12-12",
    isImportant: true,
    views: 980,
    content: `সকল শিক্ষার্থী ও অভিভাবককে জানানো যাচ্ছে যে, ২০২৬ সালের বার্ষিক পরীক্ষার রুটিন প্রকাশ করা হলো।

**পরীক্ষার routine:**
- ১ম দিন (১০ জানুয়ারি): বাংলা ১ম পত্র, ইংরেজি ১ম পত্র
- ২য় দিন (১১ জানুয়ারি): বাংলা ২য় পত্র, ইংরেজি ২য় পত্র
- ৩য় দিন (১২ জানুয়ারি): গণিত, বিজ্ঞান
- ৪র্থ দিন (১৩ জানুয়ারি): বাংলাদেশ ও বিশ্বপরিচয়, ধর্মশিক্ষা

**মূল্যবান পরামর্শ:**
- সমস্ত বিষয়ের পড়াশোনা नियमित राखुन
- परीक्षा हलेर ३० मिनिट आगे उपस्थित हों
- অ্যাডমিট কার্ড আবশ্যক {[FiFileText]}`,
    attachments: ["বার্ষিক_পরীক্ষা_রুটিন_২০২৬.pdf"],
  },
  {
    id: 3,
    title: "শীতকালীন ছুটির বিজ্ঞপ্তি",
    category: "ছুটি",
    date: "2024-12-10",
    publishDate: "2024-12-10",
    isImportant: false,
    views: 650,
    content: `সম্মানিত সকলে জানানো যাচ্ছে যে, শীতকালীন আওয়ারের কারণে বিদ্যালয় ১৫ ডিসেম্বর, ২০২৪ থেকে ৩১ ডিসেম্বর, ২০২৪ পর্যন্ত বন্ধ থাকবে। ১ জানুয়ারি, ২০২৫ থেকে পুনः নিয়মিত ক্লাস শুরু হবে।

ছুটির সময় শিক্ষার্থীদের বাসায় থেকে পড়াশোনা চালিয়ে যাওয়ার জন্য অনলাইন ক্লাসের ব্যবস্থা করা হয়েছে। ক্লাসের লিংক ও সময়সূচি শ্রেণি শিক্ষকের মাধ্যমে জানানো হবে।`,
    attachments: [],
  },
  {
    id: 4,
    title: "অভিভাবক-শিক্ষক সভা অনুষ্ঠান",
    category: "সাম্প্রতিক",
    date: "2024-12-08",
    publishDate: "2024-12-05",
    isImportant: false,
    views: 720,
    content: `প্রতিবর্ষের মত এই বছরও অভিভাবক-শিক্ষক সভা অনুষ্ঠান করা হবে। এই সভায় শিক্ষার্থীদের অর্ধবার্ষিক ফলাফল ও শেখার ইতিবৃত্ত আলোচনা করা হবে।

**তারিখ:** ২০ ডিসেম্বর, ২০২৪ (শুক্রবার)
**সময়:** সকাল ৯:০০ টা থেকে দুপুর ১:০০ টা পর্যন্ত
**স্থান:** বিদ্যালয় প্রাঙ্গণ

সকল অভিভাবকদের উপস্থিত থাকার অনুরোধ জানায়।`,
    attachments: [],
  },
  {
    id: 5,
    title: "নতুন কম্পিউটার ল্যাব উদ্বোধন",
    category: "সুবিধা",
    date: "2024-12-01",
    publishDate: "2024-11-28",
    isImportant: false,
    views: 540,
    content: `আমাদের বিদ্যালয়ে আধুনিক সaristeচের সुसজ্জিত একটি নতুন কম্পিউটার ল্যাব উদ্বোধন করা হয়েছে। এতে ৩০টি কম্পিউটার, প্রজেক্টর, হাই-স্পিড ইন্টারনেট সংযোগ এবং এসি সুবিধা রয়েছে।

শিক্ষার্থীরা এখন থেকে ক্লাসের সময়ে কম্পিউটার শিক্ষা গ্রহণ করতে পারবেন। এছাড়া ক্লাসের বাইরে প্র্যাকটিসের জন্যও ল্যাব খোলা থাকবে।`,
    attachments: [],
  },
  {
    id: 6,
    title: "জাতীয় শিক্ষা সপ্তাহ আয়োজন",
    category: "অনুষ্ঠান",
    date: "2024-11-25",
    publishDate: "2024-11-20",
    isImportant: false,
    views: 430,
    content: `জাতীয় শিক্ষা সপ্তাহের উপলক্ষে বিদ্যালয়ে সপ্তাহব্যাপী різenoord অনুষ্ঠান করতে হবে। এর মধ্যে বিতর্ক প্রতিযোগিতা, সৃজনশীল লেখা, ছবি আঁকা, সাংস্কৃতিক অনুষ্ঠান এবং ক্রীড়া প্রতিযোগিতা থাকবে।

সর্বোচ্চ نشان প্রাপক শিক্ষার্থীদের পুরস্কৃত করা হবে। সকলে অংশগ্রহণ করুন।`,
    attachments: [],
  },
];

const categories = [
  "সকল",
  "ভর্তি",
  "পরীক্ষা",
  "ছুটি",
  "সাম্প্রতিক",
  "সুবিধা",
  "অনুষ্ঠান",
];

export default function NoticesPage() {
  const [activeCategory, setActiveCategory] = useState("সকল");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredNotices = notices.filter((notice) => {
    const matchesCategory =
      activeCategory === "সকল" || notice.category === activeCategory;
    const matchesSearch =
      notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notice.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatDate = (dateStr) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString('bn-BD', options);
  };

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-zinc-950 py-10 px-4 transition-colors duration-300">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-10 rounded-2xl bg-gradient-to-r from-amber-600 to-orange-600 p-8 text-white shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold flex items-center gap-3">
                <FiBell className="text-3xl" />
                নোটিশ বোর্ড
              </h1>
              <p className="mt-2 text-white/90">
                গয়হাট্টা মডেল সরকারি প্রাথমিক বিদ্যালয়ের সর্বশেষ ঘোষণাগুলো
              </p>
            </div>
            <div className="flex gap-2">
              <Link
                href="/contact"
                className="bg-white/20 hover:bg-white/30 text-white px-5 py-2.5 rounded-xl font-medium transition-colors"
              >
                যোগাযোগ করুন
              </Link>
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="mb-8 rounded-2xl bg-white dark:bg-zinc-900 p-5 shadow-md border border-slate-200 dark:border-zinc-800">
          {/* Search */}
          <div className="mb-4">
            <label htmlFor="search" className="sr-only">
              নোটিশ খুঁজুন
            </label>
            <div className="relative">
              <FiFileText className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={20} />
              <input
                id="search"
                type="text"
                placeholder="নোটিশ খুঁজুন (শিরোনাম, বিষয়, তারিখ)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-slate-300 dark:border-zinc-700 rounded-xl bg-white dark:bg-zinc-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-amber-600 text-white shadow-md"
                    : "bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-slate-300 hover:bg-amber-100 dark:hover:bg-amber-900/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Notices Grid */}
        <div className="space-y-5">
          {filteredNotices.length === 0 ? (
            <div className="text-center py-16">
              <FiBell className="mx-auto text-6xl text-slate-300 dark:text-slate-600 mb-4" />
              <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-2">
                কোনো নোটিশ পাওয়া যায়নি
              </h3>
              <p className="text-slate-500 dark:text-slate-400">
                আপনার খোঁজা ক্যাটাগরি বা শব্দের সাথে মিলে কোনো নোটিশ নেই।
              </p>
            </div>
          ) : (
            filteredNotices.map((notice) => (
              <article
                key={notice.id}
                className={`rounded-2xl bg-white dark:bg-zinc-900 shadow-md border ${
                  notice.isImportant
                    ? "border-amber-300 dark:border-amber-700 shadow-amber-100/50 dark:shadow-amber-900/20"
                    : "border-slate-200 dark:border-zinc-800"
                } overflow-hidden hover:shadow-xl transition-all duration-300 ${
                  notice.isImportant ? "ring-2 ring-amber-200 dark:ring-amber-800" : ""
                }`}
              >
                <div className={`p-6 ${
                  notice.isImportant ? "bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20" : ""
                }`}>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        {notice.isImportant && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 rounded-full text-xs font-medium">
                            <FiBell size={12} /> গুরুত্বপূর্ণ
                          </span>
                        )}
                        <span className="px-2.5 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded-full text-xs font-medium">
                          {notice.category}
                        </span>
                        <span className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                          <FiClock size={14} />
                          প্রকাশ: {formatDate(notice.publishDate)}
                        </span>
                        <span className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                          <FiEye size={14} />
                          {notice.views} দেখা
                        </span>
                      </div>

                      <h2 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-100 mb-3">
                        {notice.title}
                      </h2>

                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                        {notice.content.substring(0, 200)}...
                      </p>
                    </div>

                    <div className="flex-shrink-0">
                      <Link
                        href={`/notices/${notice.id}`}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-xl transition-colors"
                      >
                        বিস্তারিত পড়ুন
                        <FiArrowRight size={16} />
                      </Link>
                    </div>
                  </div>

                  {notice.attachments.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-200 dark:border-zinc-700">
                      <div className="flex flex-wrap gap-2">
                        {notice.attachments.map((att, idx) => (
                          <a
                            key={idx}
                            href={`/downloads/${att}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded-lg text-sm hover:bg-blue-200 transition"
                          >
                            <FiFileText size={14} />
                            {att}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            ))
          )}
        </div>

        {/* Pagination (Demo) */}
        {filteredNotices.length > 3 && (
          <div className="mt-10 flex justify-center gap-2">
            <button className="px-4 py-2 border border-slate-300 dark:border-zinc-700 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-zinc-800 transition">
              ← আগের
            </button>
            <button className="px-4 py-2 bg-amber-600 text-white rounded-lg">১</button>
            <button className="px-4 py-2 border border-slate-300 dark:border-zinc-700 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-zinc-800 transition">
              ২
            </button>
            <button className="px-4 py-2 border border-slate-300 dark:border-zinc-700 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-zinc-800 transition">
              ৩
            </button>
            <button className="px-4 py-2 border border-slate-300 dark:border-zinc-700 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-zinc-800 transition">
              পরের →
            </button>
          </div>
        )}
      </div>
    </main>
  );
}