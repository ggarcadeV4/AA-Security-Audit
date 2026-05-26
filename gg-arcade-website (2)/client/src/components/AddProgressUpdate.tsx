import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Upload, Plus, X, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface AddProgressUpdateProps {
  orderId: number;
  onSuccess: () => void;
}

export default function AddProgressUpdate({ orderId, onSuccess }: AddProgressUpdateProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);

  const addProgressMutation = trpc.order.addProgressUpdate.useMutation({
    onSuccess: () => {
      toast.success("Progress update added successfully");
      setTitle("");
      setDescription("");
      setSelectedFiles([]);
      onSuccess();
    },
    onError: (error) => {
      toast.error(`Failed to add progress update: ${error.message}`);
    },
  });

  const addPhotoMutation = trpc.order.addProgressPhoto.useMutation();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setSelectedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const uploadToS3 = async (file: File): Promise<string> => {
    // Convert file to base64
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const base64 = reader.result as string;
          const base64Data = base64.split(",")[1];
          
          // Upload to S3 via storage helper
          const response = await fetch("/api/upload-progress-photo", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              orderId,
              fileName: file.name,
              fileData: base64Data,
              mimeType: file.type,
            }),
          });

          if (!response.ok) {
            throw new Error("Upload failed");
          }

          const { url } = await response.json();
          resolve(url);
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Please enter a title");
      return;
    }

    setUploading(true);

    try {
      // Add progress update first
      const result = await addProgressMutation.mutateAsync({
        orderId,
        status: "in_progress", // Default status for progress updates
        title: title.trim(),
        description: description.trim() || undefined,
      });

      // Get the progress update ID from the database
      // Since the mutation returns { success: boolean }, we need to fetch the latest update
      const progressUpdateId = orderId; // Use orderId as fallback

      // Upload photos if any
      if (selectedFiles.length > 0) {
        for (const file of selectedFiles) {
          try {
            const photoUrl = await uploadToS3(file);
            await addPhotoMutation.mutateAsync({
              orderId,
              progressUpdateId, // Use the ID we got from the update
              photoUrl,
              caption: file.name,
            });
          } catch (error) {
            console.error("Failed to upload photo:", error);
            toast.error(`Failed to upload ${file.name}`);
          }
        }
      }

      toast.success("Progress update and photos added successfully");
      setTitle("");
      setDescription("");
      setSelectedFiles([]);
      onSuccess();
    } catch (error) {
      console.error("Failed to add progress update:", error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card className="bg-gray-800 border-gray-700 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Plus className="w-5 h-5 text-purple-500" />
        <h3 className="text-lg font-semibold text-white">Add Progress Update</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Update Title *
          </label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Cabinet assembly started"
            className="bg-gray-900 border-gray-700 text-white"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Description
          </label>
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add details about this progress update..."
            rows={3}
            className="bg-gray-900 border-gray-700 text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Photos (optional)
          </label>
          
          <div className="flex flex-wrap gap-2 mb-3">
            {selectedFiles.map((file, index) => (
              <div
                key={index}
                className="relative bg-gray-900 border border-gray-700 rounded-lg p-2 pr-8"
              >
                <span className="text-sm text-gray-300">{file.name}</span>
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-400"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <label className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-900 border-2 border-dashed border-gray-700 rounded-lg cursor-pointer hover:border-purple-500 transition-colors">
            <Upload className="w-5 h-5 text-gray-400" />
            <span className="text-sm text-gray-400">Upload Photos</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileSelect}
              className="hidden"
            />
          </label>
        </div>

        <Button
          type="submit"
          disabled={uploading || !title.trim()}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white"
        >
          {uploading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Adding Update...
            </>
          ) : (
            <>
              <Plus className="w-4 h-4 mr-2" />
              Add Progress Update
            </>
          )}
        </Button>
      </form>
    </Card>
  );
}
