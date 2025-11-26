import React from "react";

export default function ArrowEditorPopup({ arrow, onChange, onDelete, onClose }) {
  if (!arrow) return null;
const isVertical = arrow.angle === 90 || arrow.angle === 270;
const lengthValue = isVertical ? arrow.h : arrow.w;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40" onClick={onClose}></div>

      {/* Popup card */}
      <div className="relative bg-white w-80 p-4 rounded-lg shadow-lg z-50">
        
        <h2 className="text-lg font-bold mb-3">Arrow Properties</h2>

        {/* Length */}
        <label className="block mb-2 text-sm font-semibold">Length</label>
        <input
  type="number"
  className="border p-2 rounded w-full mb-3"
  value={lengthValue}
  onChange={(e) => {
    const val = parseInt(e.target.value, 10);
    if (isVertical) {
      onChange({ h: val }); // vertical arrows use height for length
    } else {
      onChange({ w: val }); // horizontal arrows use width for length
    }
  }}
/>


        {/* Color */}
        <label className="block mb-2 text-sm font-semibold">Color</label>
        <input
          type="color"
          className="w-full h-10 rounded mb-3"
          value={arrow.color}
          onChange={(e) => onChange({ color: e.target.value })}
        />

        {/* Angle */}
        <label className="block mb-2 text-sm font-semibold">Angle (°)</label>
        <input
          type="number"
          className="border p-2 rounded w-full mb-3"
          value={arrow.angle}
          onChange={(e) => onChange({ angle: parseInt(e.target.value, 10) })}
        />

        {/* Delete */}
        <button
          className="w-full bg-red-500 text-white p-2 rounded mt-3"
          onClick={onDelete}
        >
          Delete Arrow
        </button>

        <button
          className="w-full bg-gray-700 text-white p-2 rounded mt-3"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
}
