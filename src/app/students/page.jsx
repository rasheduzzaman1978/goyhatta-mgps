import { FiUsers, FiDownload, FiBookOpen } from "react-icons/fi";

const studentStats = [
  { class: "প্রাক-প্রাথমিক (৪+)", boys: 5, girls: 6, total: 11 },
  { class: "প্রাক-প্রাথমিক (৫+)", boys: 15, girls: 21, total: 36 },
  { class: "প্রথম", boys: 29, girls: 42, total: 71 },
  { class: "দ্বিতীয়", boys: 61, girls: 32, total: 93 },
  { class: "তৃতীয়", boys: 63, girls: 54, total: 117 },
  { class: "চতুর্থ", boys: 52, girls: 60, total: 112 },
  { class: "পঞ্চম", boys: 43, girls: 48, total: 91 },
];

const classDetails = [
  {
    name: "শিশু শ্রেণি",
    sections: [
      { title: "প্রাক-প্রাথমিক (৪+)", total: 11, boys: 5, girls: 6, file: "students-shishu-ka.xlsx" },
      { title: "প্রাক-প্রাথমিক (৫+)", total: 36, boys: 15, girls: 21, file: "students-shishu-kha.xlsx" },
    ],
  },
  {
    name: "প্রথম শ্রেণি",
    sections: [
      { title: "প্রথম শ্রেণি (ক শাখা)", total: 35, boys: 9, girls: 26, file: "students-class1-ka.xlsx" },
      { title: "প্রথম শ্রেণি (খ শাখা)", total: 32, boys: 16, girls: 15, file: "students-class1-kha.xlsx" },
    ],
  },
  {
    name: "দ্বিতীয় শ্রেণি",
    sections: [
      { title: "দ্বিতীয় শ্রেণি (ক শাখা)", total: 46, boys: 30, girls: 16, file: "students-class2-ka.xlsx" },
      { title: "দ্বিতীয় শ্রেণি (খ শাখা)", total: 47, boys: 31, girls: 16, file: "students-class2-kha.xlsx" },
    ],
  },
  {
    name: "তৃতীয় শ্রেণি",
    sections: [
      { title: "তৃতীয় শ্রেণি (ক শাখা)", total: 59, boys: 30, girls: 29, file: "students-class3-ka.xlsx" },
      { title: "তৃতীয় শ্রেণি (খ শাখা)", total: 61, boys: 36, girls: 25, file: "students-class3-kha.xlsx" },
    ],
  },
  {
    name: "চতুর্থ শ্রেণি",
    sections: [
      { title: "চতুর্থ শ্রেণি (ক শাখা)", total: 54, boys: 32, girls: 22, file: "students-class4-ka.xlsx" },
      { title: "চতুর্থ শ্রেণি (খ শাখা)", total: 57, boys: 19, girls: 38, file: "students-class4-kha.xlsx" },
    ],
  },
  {
    name: "পঞ্চম শ্রেণি",
    sections: [
      { title: "পঞ্চম শ্রেণি (ক শাখা)", total: 43, boys: 20, girls: 23, file: "students-class5-ka.xlsx" },
      { title: "পঞ্চম শ্রেণি (খ শাখা)", total: 48, boys: 25, girls: 23, file: "students-class5-kha.xlsx" },
    ],
  },
];

export default function StudentsPage() {
  const totalBoys = studentStats.reduce((sum, s) => sum + s.boys, 0);
  const totalGirls = studentStats.reduce((sum, s) => sum + s.girls, 0);
  const grandTotal = totalBoys + totalGirls;

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-zinc-950 py-10 px-4 transition-colors duration-300">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-10 rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-600 p-8 text-white shadow-lg">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold flex items-center gap-3">
            <FiUsers className="text-3xl" />
            শিক্ষার্থীদের তথ্য
          </h1>
          <p className="mt-2 text-white/90">
            গয়হাট্টা মডেল সরকারি প্রাথমিক বিদ্যালয়ের শিক্ষার্থী পরিসংখ্যান ও তালিকা
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Side: Summary Table */}
          <section className="rounded-2xl bg-white dark:bg-zinc-900 p-6 shadow-md border border-slate-200 dark:border-zinc-800">
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">গয়হাট্টা মডেল সরকারি প্রাথমিক বিদ্যালয়</h2>
              <p className="text-slate-500 dark:text-slate-400">উল্লাপাড়া, সিরাজগঞ্জ।</p>
              <div className="mt-2 h-1 w-20 bg-teal-500 mx-auto rounded-full" />
              <p className="mt-4 font-semibold text-slate-700 dark:text-slate-300">বিদ্যালয়ের শিক্ষার্থীদের তালিকা</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-slate-200">
                    <th className="p-3 text-left border-b border-slate-200 dark:border-zinc-700">শ্রেণি</th>
                    <th className="p-3 text-center border-b border-slate-200 dark:border-zinc-700">ছাত্র</th>
                    <th className="p-3 text-center border-b border-slate-200 dark:border-zinc-700">ছাত্রী</th>
                    <th className="p-3 text-center border-b border-slate-200 dark:border-zinc-700">সর্বমোট</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
                  {studentStats.map((stat, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-zinc-800/50 transition-colors">
                      <td className="p-3 text-slate-700 dark:text-slate-300 font-medium">{stat.class}</td>
                      <td className="p-3 text-center text-slate-600 dark:text-slate-400">{stat.boys}</td>
                      <td className="p-3 text-center text-slate-600 dark:text-slate-400">{stat.girls}</td>
                      <td className="p-3 text-center text-slate-800 dark:text-slate-100 font-bold">{stat.total}</td>
                    </tr>
                  ))}
                  <tr className="bg-teal-600 text-white font-bold">
                    <td className="p-3 rounded-bl-xl text-lg">সর্বমোট</td>
                    <td className="p-3 text-center">{totalBoys}</td>
                    <td className="p-3 text-center">{totalGirls}</td>
                    <td className="p-3 text-center rounded-br-xl">{grandTotal}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Right Side: Accordion Menu Interaction */}
          <section className="space-y-6">
            <div className="rounded-2xl bg-teal-600 p-6 text-white text-center shadow-md">
              <h2 className="text-xl font-bold mb-2">শ্রেণিভিত্তিক শিক্ষার্থীর তথ্য</h2>
              <div className="h-px bg-white/20 mb-3" />
              <p className="text-lg">
                মোট শিক্ষার্থী: {grandTotal} জন | ছাত্র: {totalBoys} জন | ছাত্রী: {totalGirls} জন
              </p>
            </div>

            <div className="space-y-3">
              {classDetails.map((item, idx) => (
                <div key={idx} className="group relative">
                  {/* Class Row */}
                  <div className="bg-[#1e3c72] hover:bg-[#2a5298] text-white p-4 font-bold flex items-center gap-3 rounded-xl shadow-md cursor-pointer transition-colors">
                    <FiBookOpen className="text-teal-400" />
                    {item.name}
                  </div>

                  {/* Sections Dropdown (Shown on Hover) */}
                  <div className="absolute left-0 w-full bg-white dark:bg-zinc-900 shadow-xl rounded-xl border border-slate-200 dark:border-zinc-800 p-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    {item.sections.map((section, sIdx) => (
                      <div key={sIdx} className="group/section relative p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors flex items-center justify-between cursor-pointer">
                        <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{section.title}</span>
                        <FiDownload className="text-teal-600 dark:text-teal-400" />

                        {/* Stat Tooltip (Shown on Hovering Section, positioned above) */}
                        <div className="absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 px-3 py-2 bg-slate-800 dark:bg-slate-700 text-white text-xs rounded-lg opacity-0 invisible group-hover/section:opacity-100 group-hover/section:visible transition-all duration-200 whitespace-nowrap shadow-xl z-[60]">
                          মোট: {section.total} | ছাত্র: {section.boys} | ছাত্রী: {section.girls}
                          <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-800 dark:border-t-slate-700"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
