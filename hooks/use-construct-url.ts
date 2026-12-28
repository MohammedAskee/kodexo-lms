import { env } from "@/lib/env";

export function useConstructUrl(key?: string | null): string {
    if (!key) return "";
    return `${env.NEXT_PUBLIC_AWS_URL_S3}/object/public/${env.NEXT_PUBLIC_S3_BUCKET_NAME_IMAGES}/${encodeURIComponent(key)}`;
}