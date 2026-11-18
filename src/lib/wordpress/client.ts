const API_URL = process.env.WORDPRESS_API_URL;

type ApiResponse<T> = {
  success: boolean;
  data: T;
  meta?: unknown;
};

// SEMENTARA: 60 detik selama fase mengisi data CMS. Naikkan lagi (mis. 3600) saat peluncuran.
const REVALIDATE_SECONDS = process.env.NODE_ENV === "development" ? 0 : 60;

export class WpApiError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "WpApiError";
    this.status = status;
  }
}

export async function wpFetch<T>(path: string): Promise<T> {
  if (!API_URL) {
    throw new Error("WORDPRESS_API_URL belum diisi di .env.local");
  }

  const res = await fetch(`${API_URL}${path}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!res.ok) {
    throw new WpApiError(
      `WordPress API error ${res.status} di ${path}`,
      res.status,
    );
  }

  const json = (await res.json()) as ApiResponse<T>;

  if (!json.success) {
    throw new Error(`WordPress API mengembalikan success=false di ${path}`);
  }

  return json.data;
}