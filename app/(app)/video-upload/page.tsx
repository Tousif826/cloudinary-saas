"use client"
import React, { useState } from 'react'

const page = () => {
    const [title, setTitle] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if(!file) return;
        
        
        const formData = new FormData();
        formData.append("file", file);
        formData.append("originalSize",String(file.size));
        formData.append("title",title);
        formData.append("description",description);
        try {
const response = await fetch("/api/video-upload", {
  method: "POST",
  body: formData,
});
if (!response.ok) {
  const errorText = await response.text();
  throw new Error(errorText || "Upload failed");
}
const data = await response.json();
console.log(data,"video upload response");
        } catch (error) {
            console.log(error)
            alert("Failed to upload video");
        }
    };
  return (
        <div className="container mx-auto p-4 max-w-4xl">
            <div>
                <h1 className='text-2xl pb-2'>Title</h1>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="input input-bordered w-full mb-4"/>
            </div>
            <div>
                <h1 className='text-2xl pb-2'>Description</h1>
                <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className="input input-bordered w-full mb-4"/>
                
            </div>
            <div className="mb-6">
          <h1 className="text-3xl font-bold mb-6 text-center">
            Video Upload
          </h1>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Choose a video file</span>
                </label>
                <input
                  type="file"
                  accept="video/mp4"
                  onChange={handleFileUpload}
                  className="file-input file-input-bordered file-input-primary w-full"
                />
              </div>
        </div>
  )
}

export default page
