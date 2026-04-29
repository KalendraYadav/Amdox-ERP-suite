import { env } from "@/src/config/env";
import type { ApiResponse, QueryParams } from "@/src/types";

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) { this.baseUrl = baseUrl; }

  private buildUrl(path: string, params?: QueryParams): string {
    const url = new URL(`${this.baseUrl}${path}`);
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined) url.searchParams.set(k, String(v));
      });
    }
    return url.toString();
  }

  async get<T>(path: string, params?: QueryParams): Promise<ApiResponse<T>> {
    const res = await fetch(this.buildUrl(path, params), {
      headers: { "Content-Type": "application/json" },
    });
    if (!res.ok) throw new Error(`API error ${res.status}`);
    return res.json();
  }

  async post<T>(path: string, body: unknown): Promise<ApiResponse<T>> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`API error ${res.status}`);
    return res.json();
  }

  async put<T>(path: string, body: unknown): Promise<ApiResponse<T>> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`API error ${res.status}`);
    return res.json();
  }

  async delete<T>(path: string): Promise<ApiResponse<T>> {
    const res = await fetch(`${this.baseUrl}${path}`, { method: "DELETE" });
    if (!res.ok) throw new Error(`API error ${res.status}`);
    return res.json();
  }
}

export const api = new ApiClient(env.apiUrl);
