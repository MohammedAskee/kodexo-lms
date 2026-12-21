"use client";

import { FileRejection, useDropzone } from "react-dropzone";
import React, { useCallback, useEffect, useState } from "react";
import { Card, CardContent } from "../ui/card";
import { cn } from "@/lib/utils";
import { RenderEmptyState, RenderErrorState, RenderUploadedState, RenderUploadingState } from "./RenderState";
import { toast } from "sonner";
import { v4 as uuidv4 } from "uuid";
import { useConstructUrl } from "@/hooks/use-construct-url";

const MAX_SIZE_BYTES = 5 * 1024 * 1024;

interface UploaderState {
    id: string | null;
    file: File | null;
    uploading: boolean;
    progress: number;
    key?: string;
    isDeleting: boolean;
    error: boolean;
    objectUrl?: string;
    fileType: "image";
}

interface iAppProps {
    value?: string;
    onChange?: (value: string) => void;
}

export function Uploader({ value, onChange }: iAppProps) {
    const fileUrl = useConstructUrl(value);

    const [fileState, setFileState] = useState<UploaderState>({
        error: false,
        file: null,
        id: null,
        uploading: false,
        progress: 0,
        isDeleting: false,
        fileType: "image",
        key: value,
        objectUrl: fileUrl || undefined,
    });

    const uploadFile = useCallback(async (file: File) => {
        setFileState((prev) => ({
            ...prev,
            uploading: true,
            progress: 0,
        }));


        try {
            // Get Presigned URL from the server
            const presignedResponse = await fetch("/api/s3/upload", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    fileName: file.name,
                    contentType: file.type,
                    size: file.size,
                    isImage: true,
                }),
            });

            if (!presignedResponse.ok) {
                toast.error("Failed to get presigned URL");

                setFileState((prev) => ({
                    ...prev,
                    uploading: false,
                    progress: 0,
                    error: true,
                }));
                return;
            }

            const { presignedUrl, key } = await presignedResponse.json();

            await new Promise<void>((resolve, reject) => {
                const xhr = new XMLHttpRequest();

                xhr.upload.onprogress = (event) => {
                    if (event.lengthComputable) {
                        const percentageCompleted = (event.loaded / event.total) * 100;

                        setFileState((prev) => ({
                            ...prev,
                            progress: Math.round(percentageCompleted)
                        }))

                    }
                }

                xhr.onload = () => {
                    if (xhr.status === 200 || xhr.status === 204) {
                        setFileState((prev) => ({
                            ...prev,
                            uploading: false,
                            progress: 100,
                            key: key,
                        }));

                        onChange?.(key);

                        toast.success("File uploaded successfully");
                        resolve();
                    } else {
                        reject(new Error("Failed to upload file"));
                    }
                }

                xhr.onerror = () => {
                    reject(new Error("Upload failed"));
                }

                xhr.open("PUT", presignedUrl);
                xhr.setRequestHeader("Content-Type", file.type);
                xhr.send(file);


            })
        } catch {
            toast.error("Something went wrong while uploading");

            setFileState((prev) => ({
                ...prev,
                uploading: false,
                progress: 0,
                error: true,
            }));
        }
    }, [onChange]);

    const onDrop = useCallback((acceptedFiles: File[]) => {
        // Handle the accepted files here
        if (acceptedFiles.length > 0) {
            const file = acceptedFiles[0];

            if (fileState.objectUrl && !fileState.objectUrl.startsWith("http")) {
                URL.revokeObjectURL(fileState.objectUrl);
            }

            setFileState({
                file: file,
                uploading: false,
                progress: 0,
                objectUrl: URL.createObjectURL(file),
                error: false,
                id: uuidv4(),
                isDeleting: false,
                fileType: "image",
            });

            uploadFile(file);
        }
    }, [fileState.objectUrl, uploadFile]);


    async function handleRemoveFile() {
        if (fileState.isDeleting || !fileState.objectUrl) return;

        try {
            setFileState((prev) => ({
                ...prev,
                isDeleting: true,
            }));

            const response = await fetch("/api/s3/delete", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ key: fileState.key }),
            });

            if (!response.ok) {
                toast.error("Failed to delete file");

                setFileState((prev) => ({
                    ...prev,
                    isDeleting: false,
                    error: true,
                }));
                return;
            }

            if (fileState.objectUrl && !fileState.objectUrl.startsWith("http")) {
                URL.revokeObjectURL(fileState.objectUrl);
            }

            onChange?.("");

            setFileState((prev) => ({
                ...prev,
                file: null,
                uploading: false,
                progress: 0,
                isDeleting: false,
                objectUrl: undefined,
                key: undefined,
                error: false,
                fileType: "image",
                id: null,
            }));

            toast.success("File deleted successfully");

        } catch {
            toast.error("Something went wrong while deleting the file");

            setFileState((prev) => ({
                ...prev,
                isDeleting: false,
                error: true,
            }));
        }
    }

    function rejectedFiles(fileRejection: FileRejection[]) {
        if (fileRejection.length) {
            const tooManyFiles = fileRejection.find(
                (rejection) => rejection.errors[0].code === "too-many-files"
            );

            const fileSizeTooBig = fileRejection.find(
                (rejection) => rejection.errors[0].code === "file-too-large"
            );

            if (tooManyFiles) {
                toast.error("You can only upload one file at a time.");
            }
            if (fileSizeTooBig) {
                toast.error("File size is too big. Please upload a file smaller than 5MB.");
            }
        }
    }

    function renderContent() {
        if (fileState.uploading) {
            return (
                <RenderUploadingState file={fileState.file as File} progress={fileState.progress} />
            )
        }

        if (fileState.error) {
            return <RenderErrorState />
        }

        if (fileState.objectUrl) {
            return (
                <RenderUploadedState previewUrl={fileState.objectUrl} handleRemoveFile={handleRemoveFile} isDeleting={fileState.isDeleting} />
            )
        }

        return <RenderEmptyState isDragActive={isDragActive} />
    }

    // Cleanup the object URL when the component unmounts or when a new file is selected
    useEffect(() => {
        return () => {
            // Revoke the object URL to free up memory
            if (fileState.objectUrl && !fileState.objectUrl.startsWith("http")) {
                URL.revokeObjectURL(fileState.objectUrl);
            }
        }
    }, [fileState.objectUrl]);

    const { acceptedFiles, getRootProps, getInputProps, isDragActive } =
        useDropzone({
            onDrop,
            accept: { "image/*": [] },
            maxFiles: 1,
            multiple: false,
            maxSize: MAX_SIZE_BYTES,
            onDropRejected: rejectedFiles,
            disabled: fileState.uploading || (!!fileState.objectUrl && !fileState.error),
        });

    const files = acceptedFiles.map((file) => (
        <li key={file.name}>
            {file.name} - {file.size} bytes
        </li>
    ));

    return (
        <section className="container">
            <Card
                {...getRootProps({ className: "dropzone" })}
                className={cn(
                    "relative border-2 border-dashed transition-colors duration-200 ease-in-out w-full h-80",
                    isDragActive
                        ? "border-primary bg-primary/10 border-solid"
                        : "border-border hover:border-primary"
                )}
            >
                <CardContent className="flex items-center justify-center h-full w-full p-4">
                    <input {...getInputProps()} />
                    {renderContent()}
                </CardContent>
            </Card>
            <aside className="mt-4">
                <h4 className="font-semibold">Files</h4>
                <ul>{files}</ul>
            </aside>
        </section>
    );
}
