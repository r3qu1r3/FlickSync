import { useRef, useState } from 'react';
import { useChatStore } from '../../store/useChatStore';
import { Send, Image as ImageIcon, Trash } from 'lucide-react';
import toast from 'react-hot-toast';

const MessageInput = () => {
  const [text, setText] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);
  const { sendMessage, selectedUser } = useChatStore();

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (text.trim() === "" && !imagePreview) return;

    try { 
        await sendMessage({
            text: text.trim()
        });
    } catch (error) {
        toast.error(error.response.data.message);
    } finally {
        setText("");
        setImagePreview(null);
        if (fileInputRef.current) fileInputRef.current.value = ""; 
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="w-full p-8 pt-0">
      {/* Image Preview Above the Input Bar */}
      {imagePreview && (
        <div className="mb-2">
          <div className="group relative inline-block">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-16 h-16 object-cover rounded-lg"
            />
            <button
              onClick={() => setImagePreview(null)}
              className="absolute inset-0 flex justify-center rounded-lg items-center bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSendMessage} className="flex items-center gap-2 p-2 bg-base-200 rounded-lg shadow">
        {/* Image Attachment Button */}
        <button
          type="button"
          onClick={() => fileInputRef.current.click()}
          className="text-accent"
        >
          <ImageIcon className="w-6 h-6" />
        </button>

        {/* Message Input */}
        <input
          type="text"
          className="w-full bg-transparent focus:outline-none placeholder-gray-500"
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button type="submit" className="text-primary">
          <Send className="w-6 h-6" />
        </button>

        {/* Hidden File Input */}
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          onChange={handleImageChange}
        />
      </form>
    </div>
  );
};

export default MessageInput;
