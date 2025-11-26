"use client";

export default function CalendarEmbed() {
  return (
    <div className="relative w-full pb-[75%] overflow-hidden rounded-lg">
      <iframe
        className="absolute top-0 left-0 w-full h-full border-0 overflow-hidden"
        src = "https://calendar.app.google/MvBk8niLr4a3Seks5"
        style={{ border: "none", overflow: "hidden", backgroundColor: "white" }}
      ></iframe>
    </div>
  );
}
