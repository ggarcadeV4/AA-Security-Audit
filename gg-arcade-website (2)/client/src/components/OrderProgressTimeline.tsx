import { trpc } from "@/lib/trpc";
import { Clock, Image as ImageIcon, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";

interface OrderProgressTimelineProps {
  orderId: number;
}

export default function OrderProgressTimeline({ orderId }: OrderProgressTimelineProps) {
  const { data: updates, isLoading } = trpc.order.getProgressUpdates.useQuery({ orderId });
  const { data: photos } = trpc.order.getProgressPhotos.useQuery({ orderId });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="w-6 h-6 animate-spin text-purple-500" />
      </div>
    );
  }

  if (!updates || updates.length === 0) {
    return (
      <Card className="bg-gray-800 border-gray-700 p-6">
        <p className="text-gray-400 text-center">No progress updates yet</p>
      </Card>
    );
  }

  // Group photos by progress update ID
  const photosByUpdate = photos?.reduce((acc: Record<number, any[]>, photo: any) => {
    if (!acc[photo.progressUpdateId]) {
      acc[photo.progressUpdateId] = [];
    }
    acc[photo.progressUpdateId].push(photo);
    return acc;
  }, {} as Record<number, typeof photos>);

  return (
    <div className="space-y-4">
      {updates.map((update: any, index: number) => {
        const updatePhotos = photosByUpdate?.[update.id] || [];
        
        return (
          <Card key={update.id} className="bg-gray-800 border-gray-700 p-4">
            <div className="flex gap-4">
              {/* Timeline dot */}
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-purple-500 mt-1" />
                {index < updates.length - 1 && (
                  <div className="w-0.5 h-full bg-gray-700 mt-2" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-white font-semibold">{update.title}</h4>
                  <div className="flex items-center gap-1 text-sm text-gray-400">
                    <Clock className="w-4 h-4" />
                    {new Date(update.createdAt).toLocaleDateString()}
                  </div>
                </div>

                {update.description && (
                  <p className="text-gray-300 text-sm mb-3">{update.description}</p>
                )}

                {update.status && (
                  <div className="mb-3">
                    <span className="inline-block px-2 py-1 text-xs rounded bg-purple-500/20 text-purple-400 border border-purple-500/30">
                      Status: {update.status.replace("_", " ")}
                    </span>
                  </div>
                )}

                {/* Photos */}
                {updatePhotos.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <ImageIcon className="w-4 h-4" />
                      <span>{updatePhotos.length} photo{updatePhotos.length > 1 ? "s" : ""}</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {updatePhotos.map((photo: any) => (
                        <a
                          key={photo.id}
                          href={photo.photoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block relative aspect-video rounded-lg overflow-hidden bg-gray-900 hover:ring-2 hover:ring-purple-500 transition-all"
                        >
                          <img
                            src={photo.photoUrl}
                            alt={photo.caption || "Progress photo"}
                            className="w-full h-full object-cover"
                          />
                          {photo.caption && (
                            <div className="absolute bottom-0 left-0 right-0 bg-black/70 px-2 py-1">
                              <p className="text-xs text-white truncate">{photo.caption}</p>
                            </div>
                          )}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
