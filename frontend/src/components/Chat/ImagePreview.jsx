export const ImagePreview = ({ imagePreview, onRemove }) => {
  if (!imagePreview) return null;

  return (
    <div className="relative inline-block mb-4">
      <img
        src={imagePreview}
        alt="업로드된 이미지"
        className="max-w-xs max-h-48 rounded-lg shadow-md"
      />
      <button
        onClick={onRemove}
        className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm transition-colors"
      >
        ×
      </button>
    </div>
  );
};
