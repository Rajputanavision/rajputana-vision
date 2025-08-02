import React, { useState } from "react";

const UploadMedia = () => {
  const [media, setMedia] = useState(null);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    setMedia(URL.createObjectURL(file));
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg text-white">
      <h2 className="text-xl font-semibold mb-2">📤 Upload Voice / Image / Video</h2>
      <input type="file" accept="audio/,image/,video/*" onChange={handleUpload} />
      {media && (
        <div className="mt-4">
          <p className="text-sm mb-1">Preview:</p>
          {media.includes("audio") ? (
            <audio controls src={media} />
          ) : media.includes("video") ? (
            <video src={media} controls width="300" />
          ) : (
            <img src={media} alt="Preview" className="w-60 rounded" />
          )}
        </div>
      )}
    </div>
  );
};

export default UploadMedia;