
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

import {
  Button,
  Input,
  Label,
  Modal,
  Surface,
  TextField,
} from "@heroui/react";

// ======================================
// SUBJECT CONFIGURATION
// ======================================

const subjectGroups = {
  lower: [
    { name: "bangla", label: "বাংলা" },
    { name: "english", label: "ইংরেজি" },
    { name: "math", label: "গণিত" },
    { name: "environment", label: "পরিবেশ পরিচিতি" },
    { name: "religion", label: "ধর্ম" },
    { name: "others", label: "অন্যান্য" },
  ],

  upper: [
    { name: "bangla", label: "বাংলা" },
    { name: "english", label: "ইংরেজি" },
    { name: "math", label: "গণিত" },
    { name: "science", label: "বিজ্ঞান" },
    { name: "bawobi", label: "বাংলাদেশ ও বিশ্বপরিচয়" },
    { name: "religion", label: "ধর্ম" },
    { name: "others", label: "অন্যান্য" },
  ],
};

// ======================================
// GET SUBJECTS
// ======================================

const getSubjects = (className) => {
  if (["প্রথম", "দ্বিতীয়"].includes(className)) {
    return subjectGroups.lower;
  }

  return subjectGroups.upper;
};

// ======================================
// EMPTY SUBJECTS
// ======================================

const emptySubjects = {
  bangla: "",
  english: "",
  math: "",
  environment: "",
  science: "",
  bawobi: "",
  religion: "",
  others: "",
};

// ======================================
// MAIN COMPONENT
// ======================================

const AddResultModal = ({ addResultAction }) => {
  const router = useRouter();

  const [selectedClass, setSelectedClass] =
    useState("প্রথম");

  const [studentId, setStudentId] =
    useState("");

  const [subjects, setSubjects] =
    useState({ ...emptySubjects });

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const currentSubjects = getSubjects(selectedClass);

  // ======================================
  // AUTOMATIC TOTAL
  // ======================================

  const total = currentSubjects.reduce(
    (sum, subject) => {
      return (
        sum +
        (Number(subjects[subject.name]) || 0)
      );
    },
    0
  );

  // ======================================
  // CLASS CHANGE
  // ======================================

  const handleClassChange = (e) => {
    setSelectedClass(e.target.value);

    setSubjects({ ...emptySubjects });
  };

  // ======================================
  // STUDENT ID CHANGE
  // ======================================

  const handleStudentIdChange = (e) => {
    setStudentId(e.target.value);
  };

  // ======================================
  // SUBJECT CHANGE
  // ======================================

  const handleSubjectChange = (e) => {
    const { name, value } = e.target;

    if (value !== "") {
      const mark = Number(value);

      if (!Number.isFinite(mark) || mark < 0) {
        return;
      }
    }

    setSubjects((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ======================================
  // DROPDOWN STYLE
  // ======================================

  const selectStyle = `
    w-full h-10 px-3 rounded-lg
    border border-default-300
    bg-white dark:bg-[#1f2937]
    text-gray-900 dark:text-white
    outline-none focus:border-blue-500
  `;

  // ======================================
  // SUBMIT
  // ======================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      const form = e.currentTarget;

      const formData = new FormData(form);

      // Student ID
      formData.set(
        "studentId",
        studentId.trim()
      );

      // Class
      formData.set(
        "class",
        selectedClass
      );

      // Selected subject marks
      currentSubjects.forEach((subject) => {
        formData.set(
          subject.name,
          String(subjects[subject.name])
        );
      });

      // Send to Server Action
      const response = await addResultAction(formData);

      if (!response?.success) {
        alert(
          response?.message ||
          "ফলাফল সংরক্ষণ করা যায়নি।"
        );

        return;
      }

      alert(
        response.message ||
        "ফলাফল সফলভাবে সংরক্ষণ হয়েছে!"
      );

      // Reset
      form.reset();

      setStudentId("");
      setSelectedClass("প্রথম");
      setSubjects({ ...emptySubjects });

      router.refresh();

    } catch (error) {
      console.error("Submit Error:", error);

      alert(
        error.message ||
        "ফলাফল সংরক্ষণ করতে সমস্যা হয়েছে।"
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  // ======================================
  // RETURN UI
  // ======================================

  return (
    <Modal>

      <Button variant="secondary">
        ফলাফল যোগ করুন
      </Button>

      <Modal.Backdrop>

        <Modal.Container placement="auto">

          <Modal.Dialog className="sm:max-w-2xl max-h-[90vh] overflow-hidden">

            <Modal.CloseTrigger />

            <Modal.Header>

              <Modal.Heading>
                শিক্ষার্থীর ফলাফল
              </Modal.Heading>

              <p className="mt-1 text-sm text-muted">
                শিক্ষার্থীর পরীক্ষার তথ্য প্রদান করুন
              </p>

            </Modal.Header>

            <Modal.Body className="overflow-y-auto p-6">

              <Surface className="p-4">

                <form
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >

                  {/* STUDENT ID */}

                  <TextField name="studentId" isRequired>

                    <Label>শিক্ষার্থী আইডি *</Label>

                    <Input
                      name="studentId"
                      value={studentId}
                      onChange={handleStudentIdChange}
                      placeholder="শিক্ষার্থী আইডি লিখুন"
                      disabled={isSubmitting}
                      required
                    />

                  </TextField>

                  {/* NAME */}

                  <TextField name="name" isRequired>

                    <Label>শিক্ষার্থীর নাম *</Label>

                    <Input
                      name="name"
                      placeholder="নাম লিখুন"
                      required
                      disabled={isSubmitting}
                    />

                  </TextField>

                  {/* ACADEMIC YEAR */}

                  <TextField
                    name="academicYear"
                    isRequired
                  >

                    <Label>শিক্ষাবর্ষ *</Label>

                    <Input
                      name="academicYear"
                      type="number"
                      defaultValue="2026"
                      min="2000"
                      required
                      disabled={isSubmitting}
                    />

                  </TextField>

                  {/* CLASS */}

                  <div className="flex flex-col gap-2">

                    <Label>শ্রেণি *</Label>

                    <select
                      name="class"
                      value={selectedClass}
                      onChange={handleClassChange}
                      required
                      disabled={isSubmitting}
                      className={selectStyle}
                    >

                      <option value="প্রথম">প্রথম</option>
                      <option value="দ্বিতীয়">দ্বিতীয়</option>
                      <option value="তৃতীয়">তৃতীয়</option>
                      <option value="চতুর্থ">চতুর্থ</option>
                      <option value="পঞ্চম">পঞ্চম</option>

                    </select>

                  </div>

                  {/* SECTION */}

                  <div className="flex flex-col gap-2">

                    <Label>শাখা *</Label>

                    <select
                      name="section"
                      defaultValue="ক"
                      required
                      disabled={isSubmitting}
                      className={selectStyle}
                    >

                      <option value="ক">ক</option>
                      <option value="খ">খ</option>
                      <option value="গ">গ</option>

                    </select>

                  </div>

                  {/* EXAM */}

                  <div className="flex flex-col gap-2">

                    <Label>পরীক্ষার নাম *</Label>

                    <select
                      name="examName"
                      defaultValue="১ম প্রান্তিক মূল্যায়ন"
                      required
                      disabled={isSubmitting}
                      className={selectStyle}
                    >

                      <option value="১ম প্রান্তিক মূল্যায়ন">
                        ১ম প্রান্তিক মূল্যায়ন
                      </option>

                      <option value="২য় প্রান্তিক মূল্যায়ন">
                        ২য় প্রান্তিক মূল্যায়ন
                      </option>

                      <option value="বার্ষিক মূল্যায়ন">
                        বার্ষিক মূল্যায়ন
                      </option>

                      <option value="চূড়ান্ত মূল্যায়ন">
                        চূড়ান্ত মূল্যায়ন
                      </option>

                    </select>

                  </div>

                  {/* DYNAMIC SUBJECTS */}

                  {currentSubjects.map((subject) => (

                    <TextField
                      key={subject.name}
                      name={subject.name}
                      isRequired
                    >

                      <Label>
                        {subject.label} *
                      </Label>

                      <Input
                        name={subject.name}
                        type="number"
                        min="0"
                        value={String(
                          subjects[subject.name]
                        )}
                        onChange={handleSubjectChange}
                        placeholder="নম্বর লিখুন"
                        required
                        disabled={isSubmitting}
                      />

                    </TextField>

                  ))}

                  {/* AUTOMATIC TOTAL */}

                  <TextField>

                    <Label>
                      মোট নম্বর (Automatic)
                    </Label>

                    <Input
                      type="number"
                      value={String(total)}
                      readOnly
                    />

                  </TextField>

                  {/* ATTENDANCE */}

                  <div className="flex flex-col gap-2">

                    <Label>উপস্থিতি *</Label>

                    <select
                      name="attendance"
                      defaultValue="উপস্থিত"
                      required
                      disabled={isSubmitting}
                      className={selectStyle}
                    >

                      <option value="উপস্থিত">
                        উপস্থিত
                      </option>

                      <option value="অনুপস্থিত">
                        অনুপস্থিত
                      </option>

                    </select>

                  </div>

                  {/* BUTTONS */}

                  <div className="md:col-span-2 flex justify-end gap-3 mt-5">

                    <Button
                      slot="close"
                      type="button"
                      variant="secondary"
                      isDisabled={isSubmitting}
                    >
                      বাতিল
                    </Button>

                    <Button
                      type="submit"
                      isDisabled={isSubmitting}
                      className="bg-green-600 text-white hover:bg-green-700"
                    >

                      {isSubmitting
                        ? "সংরক্ষণ হচ্ছে..."
                        : "সংরক্ষণ করুন"}

                    </Button>

                  </div>

                </form>

              </Surface>

            </Modal.Body>

          </Modal.Dialog>

        </Modal.Container>

      </Modal.Backdrop>

    </Modal>
  );
};

export default AddResultModal;
