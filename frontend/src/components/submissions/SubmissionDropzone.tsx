import { UploadCloud, File as FileIcon, X } from "lucide-react";
import { useState } from "react";

export function SubmissionDropzone() {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  return (
    <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg p-6 h-full flex flex-col">
      <div className="mb-4">
        <h3 className="text-sm font-medium text-zinc-100">
          Upload Submission
        </h3>
        <p className="text-xs font-medium text-zinc-500 mt-1">
          Drag and drop your assignment file here
        </p>
      </div>

      {!selectedFile ? (
        <div
          className={`flex-1 flex flex-col items-center justify-center rounded-xl border-2 border-dashed transition-all duration-200 cursor-pointer p-8 ${
            dragActive
              ? "border-amber-500 bg-amber-500/5"
              : "border-zinc-800 hover:border-amber-500/50 hover:bg-zinc-800/20"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            className="hidden"
            id="file-upload"
            onChange={handleChange}
            accept=".pdf,.docx,.zip"
          />
          <label
            htmlFor="file-upload"
            className="flex flex-col items-center justify-center w-full h-full cursor-pointer"
          >
            <div className="h-16 w-16 rounded-full bg-zinc-950 flex items-center justify-center mb-4 shadow-inner border border-zinc-800/60 group-hover:scale-105 transition-transform">
              <UploadCloud className="h-8 w-8 text-amber-500" />
            </div>
            <p className="text-sm font-medium text-zinc-300">
              <span className="text-amber-500 hover:text-amber-400">
                Click to browse
              </span>{" "}
              or drag & drop
            </p>
            <p className="text-xs text-zinc-500 mt-2 uppercase tracking-widest">
              PDF, DOCX, ZIP up to 50MB
            </p>
          </label>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-center">
          <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="h-10 w-10 rounded bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
                <FileIcon className="h-5 w-5 text-amber-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-200 line-clamp-1">
                  {selectedFile.name}
                </p>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
            </div>
            <button
              onClick={() => setSelectedFile(null)}
              className="p-2 text-zinc-500 hover:text-rose-400 transition-colors rounded-lg hover:bg-zinc-900"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          <button className="mt-6 w-full py-2.5 px-4 bg-amber-500 hover:bg-amber-400 text-black text-sm font-medium rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-[#0a0a0a] transition-all transform hover:scale-[1.02] active:scale-[0.98]">
            Submit Assignment
          </button>
        </div>
      )}
    </div>
  );
}
