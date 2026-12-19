"use client";

import { useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  teachers,
  schoolInfo,
  periods,
  buildPhoneLink,
  buildWhatsAppPhone,
  isValidEmail,
} from "@/data/teachers";

export default function TeacherDetailPage() {
  const params = useParams();
  const pageRef = useRef(null);

  const teacher = teachers.find((item) => String(item.id) === String(params?.id));

  if (!teacher) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#eef3e8] text-[#113D43]">
        <h1 className="text-2xl font-bold mb-3">শিক্ষকের তথ্য পাওয়া যায়নি</h1>
        <Link
          href="/teachers"
          className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-semibold"
        >
          শিক্ষকদের তালিকায় ফিরুন
        </Link>
      </main>
    );
  }

  const phoneLink = buildPhoneLink(teacher.phone);
  const waPhone = buildWhatsAppPhone(teacher.phone);
  const cleanEmail = teacher.email?.trim();
  const hasEmail = isValidEmail(cleanEmail);

  async function handleDownloadPDF() {
    if (!pageRef.current) return;
    const html2pdf = (await import("html2pdf.js")).default;
    document.body.classList.add("pdf-mode");

    const element = pageRef.current;
    const rect = element.getBoundingClientRect();
    const scale = Math.max(0.72, Math.min(1, (1122 - 40) / rect.height));

    if (scale < 1) {
      element.style.transform = `scale(${scale})`;
      element.style.transformOrigin = "top left";
    }

    try {
      await html2pdf()
        .set({
          margin: 0.3,
          filename: `teacher-${teacher.slug || teacher.id}.pdf`,
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: {
            scale: 2,
            useCORS: true,
            onclone: (clonedDoc) => {
              const all = clonedDoc.querySelectorAll("*");
              all.forEach((el) => {
                const style = clonedDoc.defaultView?.getComputedStyle(el);
                if (!style) return;
                if (style.color?.includes("oklch")) {
                  el.style.color = "#113D43";
                }
                if (style.backgroundColor?.includes("oklch")) {
                  el.style.backgroundColor = "#ffffff";
                }
                if (style.borderColor?.includes("oklch")) {
                  el.style.borderColor = "#cbd5e1";
                }
              });
            },
          },
          jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
          pagebreak: { mode: ["avoid-all"] },
        })
        .from(element)
        .save();
    } finally {
      element.style.transform = "";
      element.style.transformOrigin = "";
      document.body.classList.remove("pdf-mode");
    }
  }

  const infoRows = [
    { label: "নাম", value: teacher.name },
    { label: "পদবী", value: teacher.designation },
    { label: "সর্বোচ্চ শিক্ষাগত যোগ্যতা", value: teacher.qualification },
    { label: "জন্ম তারিখ", value: teacher.birthDate },
    { label: "শিক্ষকতায় প্রথম যোগদান", value: teacher.firstJoining },
    { label: "বর্তমান পদে যোগদান", value: teacher.currentPostJoining },
    { label: "বর্তমান বিদ্যালয়ে যোগদান", value: teacher.schoolJoining },
    { label: "অবসর গ্রহণের তারিখ", value: teacher.retirementDate },
    { label: "মোবাইল", value: teacher.phone },
    { label: "ই-মেইল", value: teacher.email },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0F2BD] to-[#B8CFCE] text-[#113D43] pb-20">
      <div
        ref={pageRef}
        id="page-content"
        className="max-w-5xl mx-auto px-4 sm:px-6 pt-6"
      >
        {/* প্রিন্ট ও PDF-এ দৃশ্যমান স্কুল হেডার */}
        <div className="print-only hidden items-center justify-center gap-4 mb-5">
          <img
            src={schoolInfo.logo}
            alt="বিদ্যালয়ের লোগো"
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className="text-center">
            <h1 className="text-xl font-bold text-blue-600">{schoolInfo.name}</h1>
            <p className="text-sm text-slate-600">{schoolInfo.address}</p>
          </div>
        </div>

        {/* Profile Section */}
        <section className="bg-white rounded-xl shadow-md p-5 sm:p-6 mb-5 flex flex-col md:flex-row gap-6 items-center md:items-start">
          <img
            src={teacher.image || "/images/teachers/teacher-default.jpg"}
            alt={`${teacher.name} এর ছবি`}
            className="w-40 h-40 sm:w-44 sm:h-44 rounded-xl border-2 border-slate-200 object-cover shrink-0"
          />

          <div className="flex-1 w-full">
            <h2 className="text-xl font-bold text-blue-600 mb-3">
              {teacher.name} — বিস্তারিত তথ্য
            </h2>

            <div className="space-y-1.5 text-sm sm:text-base">
              {infoRows.map((row) => (
                <div key={row.label} className="flex flex-wrap">
                  <span className="font-bold w-48 sm:w-56 shrink-0">
                    {row.label}
                  </span>
                  <span>: {row.value || "—"}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="no-print mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3.5 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium cursor-pointer"
              >
                🖨️ প্রিন্ট
              </button>

              <button
                type="button"
                onClick={handleDownloadPDF}
                className="px-3.5 py-2 rounded-md bg-green-600 hover:bg-green-700 text-white text-sm font-medium cursor-pointer"
              >
                ⬇️ ডাউনলোড
              </button>

              {phoneLink && (
                <a
                  href={phoneLink}
                  className="px-3.5 py-2 rounded-md bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium"
                >
                  📞 কল করুন
                </a>
              )}

              {hasEmail && cleanEmail && (
                <a
                  href={`mailto:${encodeURIComponent(cleanEmail)}`}
                  className="px-3.5 py-2 rounded-md bg-gray-500 hover:bg-gray-600 text-white text-sm font-medium"
                >
                  ✉️ ই-মেইল
                </a>
              )}

              {waPhone && (
                <a
                  href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                    `${schoolInfo.name} সম্পর্কে জানতে চাই`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-md bg-[#25D366] hover:brightness-95 text-white text-sm font-medium"
                >
                  💬 WhatsApp
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Class Routine Table */}
        <section className="bg-white rounded-xl shadow-md p-5 sm:p-6 overflow-x-auto">
          <h2 className="text-center text-xl font-bold text-blue-600 mb-4">
            ক্লাস রুটিন
          </h2>

          {teacher.routine?.length ? (
            <table className="w-full border-collapse text-sm min-w-[650px]">
              <thead>
                <tr>
                  <th className="border border-slate-300 bg-blue-600 text-white p-2">
                    বার
                  </th>
                  {periods.map((p) => (
                    <th
                      key={p.label}
                      className="border border-slate-300 bg-blue-600 text-white p-2"
                    >
                      {p.label}
                      <br />
                      <span className="font-normal text-xs">{p.time}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {teacher.routine.map((row) => (
                  <tr key={row.day} className="even:bg-slate-50">
                    <td className="border border-slate-300 p-2 text-center font-medium">
                      {row.day}
                    </td>
                    {row.subjects.map((subj, idx) => (
                      <td
                        key={`${row.day}-${idx}`}
                        className="border border-slate-300 p-2 text-center"
                      >
                        {subj}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-center text-slate-600 py-4">
              এই শিক্ষকের ক্লাস রুটিন এখনো যুক্ত করা হয়নি।
            </p>
          )}
        </section>
      </div>

      {/* Back Button */}
      <Link
        href="/teachers"
        className="no-print fixed right-4 bottom-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold shadow-lg z-50"
      >
        ← শিক্ষকদের তালিকা
      </Link>

      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 0.3in;
          }
          body {
            background: #fff !important;
          }
          .no-print {
            display: none !important;
          }
          .print-only {
            display: flex !important;
          }
        }
        .pdf-mode .no-print {
          display: none !important;
        }
        .pdf-mode .print-only {
          display: flex !important;
        }
      `}</style>
    </div>
  );
}