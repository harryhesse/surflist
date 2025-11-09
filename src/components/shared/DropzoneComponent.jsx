import { ImagePlusIcon, XIcon } from "lucide-react";
import React, { useState, useEffect, useCallback } from "react";
import { useDropzone } from "react-dropzone";

function DropzoneComponent({ files = [], setFiles }) {
  const onDrop = (acceptedFiles) => {
    // RHF expects a new array, not nested arrays
    const newFiles = [
      ...files,
      ...acceptedFiles.map((file) =>
        Object.assign(file, { preview: URL.createObjectURL(file) }),
      ),
    ];
    setFiles(newFiles);
  };

  const onDelete = (file) => {
    setFiles((prev) => {
      const updated = prev.filter((f) => f.preview !== file.preview);
      URL.revokeObjectURL(file.preview); // revoke memory
      return updated;
    });
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  useEffect(() => {
    return () => {
      files.forEach((file) => URL.revokeObjectURL(file.preview));
    };
  }, [files]);

  console.log(files);
  return (
    <div
      className="min-h-48 w-full rounded-lg bg-slate-100 p-6"
      {...getRootProps()}
    >
      <input {...getInputProps()} />
      {isDragActive ? (
        <p>Drop the files here ...</p>
      ) : files.length ? (
        <div className="grid grid-cols-[repeat(auto-fill,7rem)] gap-2">
          {files.map((file) => (
            <div
              className="relative"
              onClick={(event) => event.stopPropagation()}
              key={file.name}
            >
              <img
                className="h-28 w-28 rounded-md object-cover"
                src={file.preview}
                alt={file.name}
              />
              <button
                onClick={() => onDelete(file)}
                className="absolute top-1 right-1 cursor-pointer bg-slate-500 text-white transition-colors hover:bg-slate-600"
              >
                <XIcon />
              </button>
            </div>
          ))}
          <div className="grid h-28 w-28 cursor-pointer place-content-center rounded-md bg-slate-300 transition-colors hover:bg-slate-400">
            <ImagePlusIcon />
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <p>Arrastra hasta 9 fotos aquí - o -</p>
          <button
            type="button"
            className="h-8 cursor-pointer rounded-sm border border-slate-500 px-4 transition-colors hover:bg-slate-200"
          >
            Selecciónalas de tu ordenador
          </button>
        </div>
      )}
    </div>
  );
}

export default DropzoneComponent;
