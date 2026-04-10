"use client";

import { useSellForm } from "@/store/SellFormContext";
import { UploadCloud, X, Image as ImageIcon } from "lucide-react";
import { useState, useCallback } from "react";

export default function StepPhotos() {
  const { data, updateData, nextStep, prevStep } = useSellForm();
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const newFiles = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
      updateData({ images: [...data.images, ...newFiles] });
    }
  }, [data.images, updateData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const newFiles = Array.from(e.target.files).filter(file => file.type.startsWith('image/'));
      updateData({ images: [...data.images, ...newFiles] });
    }
  };

  const removeImage = (index: number) => {
    const newImages = [...data.images];
    newImages.splice(index, 1);
    updateData({ images: newImages });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    nextStep();
  };

  return (
    <div className="max-w-3xl mx-auto animate-in slide-in-from-right fade-in">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-foreground mb-3">Add Photos</h2>
        <p className="text-muted">High quality photos make your property stand out.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        <div 
          className={`border-2 border-dashed rounded-3xl p-12 text-center transition-all ${
            dragActive ? 'border-primary bg-primary/5' : 'border-border bg-white hover:border-primary/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <UploadCloud className={`w-12 h-12 mx-auto mb-4 ${dragActive ? 'text-primary' : 'text-muted'}`} />
          <h3 className="text-lg font-bold text-foreground mb-2">Drag & Drop your photos here</h3>
          <p className="text-sm text-muted mb-6">Supported formats: JPG, PNG. Max 5MB per photo.</p>
          
          <label className="bg-primary text-white font-bold py-3 px-6 rounded-xl hover:bg-primary-dark transition-all cursor-pointer shadow-sm inline-block">
            <span>Browse Files</span>
            <input type="file" multiple accept="image/*" className="hidden" onChange={handleChange} />
          </label>
        </div>

        {data.images.length > 0 && (
          <div>
            <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <ImageIcon className="w-5 h-5" /> Uploaded Photos ({data.images.length})
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {data.images.map((file, idx) => (
                <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-border group">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={URL.createObjectURL(file)} alt="preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      type="button" 
                      onClick={() => removeImage(idx)}
                      className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  {idx === 0 && <span className="absolute top-2 left-2 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded">Cover</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-6 border-t border-border mt-8">
          <button 
            type="button" 
            onClick={prevStep}
            className="text-muted hover:text-foreground font-semibold px-6 py-3 transition-colors"
          >
            Back
          </button>
          <button 
            type="submit"
            disabled={data.images.length === 0}
            className="bg-primary text-white font-bold py-3.5 px-8 rounded-xl hover:bg-primary-dark transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue to Review
          </button>
        </div>
      </form>
    </div>
  );
}
