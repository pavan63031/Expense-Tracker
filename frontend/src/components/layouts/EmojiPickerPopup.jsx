import { useState, useRef } from "react";
import EmojiPicker from "emoji-picker-react";
import { LuImage, LuX } from "react-icons/lu";
import { useOnClickOutside } from "./useOnClickOutside"; // Adjust path as needed

const EmojiPickerPopup = ({ icon, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const pickerRef = useRef(null);

  // Close picker when clicking outside
  useOnClickOutside(pickerRef, () => setIsOpen(false));

  const handleEmojiSelect = (emoji) => {
    onSelect(emoji?.imageUrl || "");  // ✅ consistent with parent prop
    setIsOpen(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      setIsOpen(true);
    }
  };

  return (
    <div className="relative" ref={pickerRef}>
      {/* Trigger to open the picker */}
      <div
        className="flex items-center gap-2 cursor-pointer p-1 rounded-md transition-colors hover:bg-gray-100"
        onClick={() => setIsOpen(true)}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <div className="w-10 h-10 border rounded flex items-center justify-center bg-white">
          {icon ? (
            <img src={icon} alt="Selected Icon" className="w-8 h-8" />
          ) : (
            <LuImage size={24} className="text-gray-500" />
          )}
        </div>
        <p className="text-sm font-medium text-gray-700">
          {icon ? "Change Icon" : "Pick Icon"}
        </p>
      </div>

      {/* Popup */}
      {isOpen && (
        <div 
          className="absolute z-10 mt-2 transition-opacity duration-200 ease-in-out"
          style={{ opacity: isOpen ? 1 : 0 }}
        >
          <button
            className="absolute top-2 right-2 text-gray-400 rounded-full p-1 transition-colors hover:bg-gray-200 hover:text-gray-600"
            onClick={() => setIsOpen(false)}
            aria-label="Close emoji picker"
          >
            <LuX size={20} />
          </button>
          <EmojiPicker
            open={isOpen}
            onEmojiClick={handleEmojiSelect}
            height={400}
            width={350}
          />
        </div>
      )}
    </div>
  );
};

export default EmojiPickerPopup;
