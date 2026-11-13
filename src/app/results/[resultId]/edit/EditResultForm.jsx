
"use client";

import {
  Button,
  Input,
  Label,
  Surface,
  TextField,
} from "@heroui/react";

import { useRouter } from "next/navigation";
import { useState } from "react";

const EditResultForm = ({ result }) => {
  const router = useRouter();

  const [subjects, setSubjects] = useState({
    environment: Number(result?.subjects?.environment || 0),
    bangla: Number(result?.subjects?.bangla || 0),
    english: Number(result?.subjects?.english || 0),
    math: Number(result?.subjects?.math || 0),
    religion: Number(result?.subjects?.religion || 0),
    others: Number(result?.subjects?.others || 0),
  });

  const [loading, setLoading] = useState(false);

  // Automatic Total
  const total = Object.values(subjects).reduce(
    (sum, mark) => sum + (Number(mark) || 0),
    0
  );

  // Subject Change
  const handleSubjectChange = (e) => {
    const { name, value } = e.target;

    setSubjects((prev) => ({
      ...prev,
      [name]: value === "" ? "" : Number(value),
    }));
  };

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const form = Object.fromEntries(
      new FormData(e.currentTarget)
    );

    const payload = {
      studentId: form.studentId,
      name: form.name,

      academicYear: Number(form.academicYear),

      class: form.class,
      section: form.section,
      examName: form.examName,

      subjects: {
        environment: Number(subjects.environment || 0),
        bangla: Number(subjects.bangla || 0),
        english: Number(subjects.english || 0),
        math: Number(subjects.math || 0),
        religion: Number(subjects.religion || 0),
        others: Number(subjects.others || 0),
      },

      // Backend calculates total and position again
      total,

      attendance: form.attendance,
    };

    try {
      const res = await fetch(
        `http://localhost:8000/results/${result._id}`,
        {
          method: "PATCH",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Update failed"
        );
      }

      alert(
        `ফলাফল সফলভাবে আপডেট হয়েছে!\nমোট নম্বর: ${data.total}\nবর্তমান অবস্থান: ${data.position}`
      );

      router.push("/results");
      router.refresh();

    } catch (error) {
      console.error(error);
      alert(error.message || "Update করতে সমস্যা হয়েছে!");

    } finally {
      setLoading(false);
    }
  };

  return (
    <Surface className="p-6 rounded-xl">

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >

        <TextField name="studentId" defaultValue={result?.studentId}>
          <Label>শিক্ষার্থী আইডি</Label>
          <Input />
        </TextField>

        <TextField name="name" defaultValue={result?.name}>
          <Label>নাম</Label>
          <Input />
        </TextField>

        <TextField name="academicYear" defaultValue={result?.academicYear}>
          <Label>শিক্ষাবর্ষ</Label>
          <Input type="number" />
        </TextField>

        <TextField name="class" defaultValue={result?.class}>
          <Label>শ্রেণি</Label>
          <Input />
        </TextField>

        <TextField name="section" defaultValue={result?.section}>
          <Label>শাখা</Label>
          <Input />
        </TextField>

        <TextField name="examName" defaultValue={result?.examName}>
          <Label>পরীক্ষার নাম</Label>
          <Input />
        </TextField>

        <TextField name="environment">
          <Label>পরিবেশ</Label>
          <Input
            type="number"
            name="environment"
            value={String(subjects.environment)}
            onChange={handleSubjectChange}
          />
        </TextField>

        <TextField name="bangla">
          <Label>বাংলা</Label>
          <Input
            type="number"
            name="bangla"
            value={String(subjects.bangla)}
            onChange={handleSubjectChange}
          />
        </TextField>

        <TextField name="english">
          <Label>ইংরেজি</Label>
          <Input
            type="number"
            name="english"
            value={String(subjects.english)}
            onChange={handleSubjectChange}
          />
        </TextField>

        <TextField name="math">
          <Label>গণিত</Label>
          <Input
            type="number"
            name="math"
            value={String(subjects.math)}
            onChange={handleSubjectChange}
          />
        </TextField>

        <TextField name="religion">
          <Label>ধর্ম</Label>
          <Input
            type="number"
            name="religion"
            value={String(subjects.religion)}
            onChange={handleSubjectChange}
          />
        </TextField>

        <TextField name="others">
          <Label>অন্যান্য</Label>
          <Input
            type="number"
            name="others"
            value={String(subjects.others)}
            onChange={handleSubjectChange}
          />
        </TextField>

        {/* Automatic Total */}
        <TextField>
          <Label>মোট নম্বর (Automatic)</Label>
          <Input
            type="number"
            value={String(total)}
            readOnly
          />
        </TextField>

        {/* Automatic Position */}
        <TextField>
          <Label>বর্তমান অবস্থান (Automatic)</Label>
          <Input
            type="number"
            value={String(result?.position ?? "")}
            readOnly
          />
        </TextField>

        <TextField name="attendance" defaultValue={result?.attendance}>
          <Label>উপস্থিতি</Label>
          <Input />
        </TextField>

        <div className="md:col-span-2 flex justify-end">

          <Button
            type="submit"
            isDisabled={loading}
          >
            {loading ? "আপডেট হচ্ছে..." : "আপডেট করুন"}
          </Button>

        </div>

      </form>

    </Surface>
  );
};

export default EditResultForm;
