"use client";

export default function ContactButton() {
  return (
    <button
      onClick={() => {
        alert("Contact button clicked!");
      }}
      className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
    >
      Contact Us
    </button>
  );
}