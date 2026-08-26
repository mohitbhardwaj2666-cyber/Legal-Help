import React, { useRef, useState } from 'react';
import { UploadCloud, FileText, Image as ImageIcon, X, AlertCircle } from 'lucide-react';
import { FileAttachment } from '../types';

interface FileUploadProps {
  attachments: FileAttachment[];
  onAttachmentsChange: (files: FileAttachment[]) => void;
  maxFiles?: number;
  maxSizeMb?: number;
  label?: string;
  helperText?: string;
}

export function FileUpload({
  attachments,
  onAttachmentsChange,
  maxFiles = 5,
  maxSizeMb = 15,
  label = 'Supporting Documents / File Attachments (Optional)',
  helperText = 'Attach relevant notices, agreements, court orders, FIR, or proof (PDF, DOCX, PNG, JPG up to 15MB each).'
}: FileUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const processFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setErrorMessage(null);

    if (attachments.length + fileList.length > maxFiles) {
      setErrorMessage(`You can upload a maximum of ${maxFiles} files.`);
      return;
    }

    const newAttachments: FileAttachment[] = [];

    Array.from(fileList).forEach(file => {
      if (file.size > maxSizeMb * 1024 * 1024) {
        setErrorMessage(`File "${file.name}" exceeds the ${maxSizeMb}MB size limit.`);
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const item: FileAttachment = {
          id: 'file-' + Math.random().toString(36).substring(2, 9),
          name: file.name,
          size: file.size,
          type: file.type || 'application/octet-stream',
          base64: typeof reader.result === 'string' ? reader.result : undefined,
          uploadedAt: new Date().toISOString()
        };
        newAttachments.push(item);
        if (newAttachments.length === fileList.length) {
          onAttachmentsChange([...attachments, ...newAttachments]);
        }
      };
      reader.readAsDataURL(file);
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleRemove = (id: string) => {
    onAttachmentsChange(attachments.filter(item => item.id !== id));
  };

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-slate-800">{label}</label>
        <span className="text-xs text-slate-500">{attachments.length}/{maxFiles} files</span>
      </div>

      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all ${
          dragActive
            ? 'border-amber-600 bg-amber-50/70 ring-2 ring-amber-500/20'
            : 'border-slate-300 hover:border-slate-400 bg-slate-50/60 hover:bg-slate-50'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.txt"
          onChange={(e) => processFiles(e.target.files)}
          className="hidden"
        />

        <div className="flex flex-col items-center justify-center space-y-2">
          <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800 shadow-xs">
            <UploadCloud size={22} className="text-amber-700" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-900">
              <span className="text-amber-800 font-semibold underline underline-offset-2">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-slate-500 mt-0.5">{helperText}</p>
          </div>
        </div>
      </div>

      {errorMessage && (
        <div className="flex items-center space-x-2 text-xs text-red-600 bg-red-50 p-2.5 rounded border border-red-200">
          <AlertCircle size={14} className="flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {attachments.length > 0 && (
        <div className="space-y-2 pt-1">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Attached Documents</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {attachments.map((file) => {
              const isImage = file.type.startsWith('image/');
              return (
                <div
                  key={file.id}
                  className="flex items-center justify-between p-2.5 bg-white border border-slate-200 rounded-md shadow-xs text-xs"
                >
                  <div className="flex items-center space-x-2 min-w-0 flex-1 pr-2">
                    <div className="w-7 h-7 rounded bg-slate-100 flex items-center justify-center text-slate-700 flex-shrink-0">
                      {isImage ? <ImageIcon size={15} /> : <FileText size={15} />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-slate-900 truncate" title={file.name}>
                        {file.name}
                      </p>
                      <p className="text-slate-500 text-[11px]">{formatFileSize(file.size)}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemove(file.id);
                    }}
                    className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                    title="Remove attachment"
                  >
                    <X size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
