import { cn } from "@/lib/utils";
import { CloudUploadIcon, ImageIcon, Loader2Icon, Trash2Icon, XIcon } from "lucide-react";
import { Button } from "../ui/button";
import Image from "next/image"

export function RenderEmptyState({ isDragActive }: { isDragActive: boolean }) {
    return (
        <div className="text-center">
            <div className="flex items-center mx-auto justify-center size-12 rounded-full bg-muted mb-4">
                <CloudUploadIcon className={cn("size-6 text-muted-foreground", isDragActive && "text-primary")} />
            </div>
            <p className="text-base text-foreground">Drop files here or <span className="font-bold text-primary cursor-pointer">Click to upload</span></p>

            <Button type="button" className="mt-4 p-4">Select Files</Button>
        </div>
    )
}

export function RenderErrorState() {
    return (
        <div className="text-center">
            <div className="flex items-center mx-auto justify-center size-12 rounded-full bg-destructive/30 mb-4">
                <ImageIcon className={cn("size-6 text-destructive")} />
            </div>
            <p className="text-base font-semibold">Failed to upload files</p>
            <p className="text-xs mt-1 text-muted-foreground">Something went wrong. Please try again.</p>
            <Button type="button" className="mt-4 p-4">Click or Drag files to retry</Button>
        </div>
    )
}

export function RenderUploadedState({
    previewUrl,
    isDeleting,
    handleRemoveFile,
    fileType
}: {
    previewUrl: string;
    isDeleting: boolean;
    handleRemoveFile: () => void;
    fileType: "image" | "video";
}) {
    return (
        <div className="relative group w-full h-full flex items-center justify-center">
            {fileType === "video" ? (
                <video
                    src={previewUrl}
                    controls className="w-full h-full rounded-md " controlsList="nodownload noplaybackrate"
                    onContextMenu={(e) => e.preventDefault()} />
            ) : (
                <Image
                    src={previewUrl}
                    alt="Uploaded File" className="object-contain" sizes="(max-width: 768px) 100vw, 50vw" fill />
            )}
            <Button type="button" variant="destructive" size="icon" className={cn(
                "absolute top-4 right-4",
            )} disabled={isDeleting} onClick={handleRemoveFile}>
                {isDeleting
                    ? <Loader2Icon className="size-4 animate-spin" />
                    : <Trash2Icon className="size-4" />
                }
            </Button>
        </div>
    )
}

export function RenderUploadingState({ progress, file }: { progress: number; file: File; }) {
    return (
        <div className="text-center flex justify-center items-center flex-col">
            <p className="text-xl"> {progress}% </p>
            <p className="mt-2 text-sm font-medium text-foreground">Uploading...</p>
            <p className="mt-1 text-xs text-muted-foreground truncate max-w-xs">{file.name}</p>
        </div>
    )
}