"use client";

import { calendarFile } from "@/lib/calendar";

type Props = {
  label: string;
  title: string;
  date: string;
  time: string | null;
  description: string;
};

const FILE_NAME = "letter.ics";

export function CalendarLink({ label, ...entry }: Props) {
  function download() {
    const url = URL.createObjectURL(new Blob([calendarFile(entry)], { type: "text/calendar" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = FILE_NAME;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <button type="button" className="text-button" onClick={download}>
      {label}
    </button>
  );
}
