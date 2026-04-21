'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PrescriptionAIChat } from '@/components/prescription-ai-chat';

export default function UploadPrescriptionPage() {
  const router = useRouter();
  const [isDragOver, setIsDragOver] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [doctorName, setDoctorName] = useState('');
  const [hospitalName, setHospitalName] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles.length > 0) {
      setFile(droppedFiles[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.currentTarget.files;
    if (selectedFiles && selectedFiles.length > 0) {
      setFile(selectedFiles[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !doctorName.trim() || !hospitalName.trim()) {
      alert('Please fill in all fields');
      return;
    }

    setIsUploading(true);
    try {
      // Simulate upload and analysis
      await new Promise((resolve) => setTimeout(resolve, 1500));
      router.push('/prescriptions/analysis');
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <>
      <Navbar title="Upload Prescription" />
      <div className="flex-1 overflow-auto">
        <div className="p-8 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Upload Form */}
            <div className="lg:col-span-2">
              <Card className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
              {/* File Upload */}
              <div className="space-y-3">
                <Label>Prescription Image</Label>
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors cursor-pointer ${
                    isDragOver
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <input
                    type="file"
                    id="file-upload"
                    accept="image/*,.pdf"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <div className="space-y-2">
                      <p className="text-4xl">📸</p>
                      <p className="text-lg font-semibold text-foreground">
                        {file ? file.name : 'Drop prescription here'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {file ? 'Click to change' : 'or click to browse'}
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Doctor Name */}
              <div className="space-y-2">
                <Label htmlFor="doctorName">Doctor Name</Label>
                <Input
                  id="doctorName"
                  placeholder="Dr. John Smith"
                  value={doctorName}
                  onChange={(e) => setDoctorName(e.target.value)}
                  disabled={isUploading}
                  required
                />
              </div>

              {/* Hospital Name */}
              <div className="space-y-2">
                <Label htmlFor="hospitalName">Hospital / Clinic Name</Label>
                <Input
                  id="hospitalName"
                  placeholder="City Medical Center"
                  value={hospitalName}
                  onChange={(e) => setHospitalName(e.target.value)}
                  disabled={isUploading}
                  required
                />
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 pt-6">
                <Button
                  type="submit"
                  className="flex-1"
                  disabled={isUploading || !file}
                >
                  {isUploading ? 'Analyzing...' : 'Upload & Analyze'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => router.back()}
                  disabled={isUploading}
                >
                  Cancel
                </Button>
              </div>
            </form>
            </Card>

            {/* Info Box */}
            <Card className="p-4 bg-secondary/20 border-secondary/30">
              <p className="text-sm text-foreground">
                <span className="font-semibold">💡 Tip:</span> Take a clear photo of your prescription for best results. Make sure all text is readable and the document is well-lit.
              </p>
            </Card>
            </div>

            {/* AI Chat Sidebar */}
            <div className="lg:col-span-1">
              <PrescriptionAIChat fileName={file?.name} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
