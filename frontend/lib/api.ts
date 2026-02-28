export const NEXT_PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

export function getAuthToken(): string | null {
    if (typeof window === "undefined") return null
    return localStorage.getItem("pharmagenie_token")
}

export function setAuthToken(token: string) {
    if (typeof window !== "undefined") {
        localStorage.setItem("pharmagenie_token", token)
    }
}

export function clearAuthToken() {
    if (typeof window !== "undefined") {
        localStorage.removeItem("pharmagenie_token")
    }
}

export interface ApiError {
    message: string
    code?: string
    details?: any
}

export async function fetchWithAuth(url: string, options: RequestInit = {}) {
    const token = getAuthToken()

    const headers = new Headers(options.headers || {})
    if (token) {
        headers.set("Authorization", `Bearer ${token}`)
    }
    if (!headers.has("Content-Type") && !(options.body instanceof FormData)) {
        headers.set("Content-Type", "application/json")
    }

    const response = await fetch(`${NEXT_PUBLIC_API_URL}${url}`, {
        ...options,
        headers,
    })

    // Handle 401 Unauthorized
    if (response.status === 401) {
        clearAuthToken()
        if (typeof window !== "undefined" && !window.location.pathname.includes("/login")) {
            window.location.href = "/"
        }
        throw new Error("Unauthorized: Please login again")
    }

    // Handle 403 Forbidden (Role-based access denied)
    if (response.status === 403) {
        if (typeof window !== "undefined") {
            // Show toast notification if available
            const event = new CustomEvent("api-error", { 
                detail: { 
                    title: "Access Denied", 
                    message: "You don't have permission to perform this action" 
                } 
            })
            window.dispatchEvent(event)
        }
        throw new Error("Forbidden: Insufficient permissions")
    }

    // Handle 429 Too Many Requests (Rate Limiting)
    if (response.status === 429) {
        const retryAfter = response.headers.get("Retry-After") || "60"
        if (typeof window !== "undefined") {
            const event = new CustomEvent("api-error", { 
                detail: { 
                    title: "Rate Limited", 
                    message: `Too many requests. Please wait ${retryAfter} seconds and try again.` 
                } 
            })
            window.dispatchEvent(event)
        }
        throw new Error(`Rate limited: Retry after ${retryAfter}s`)
    }

    // Handle other errors
    if (!response.ok && response.status >= 500) {
        if (typeof window !== "undefined") {
            const event = new CustomEvent("api-error", { 
                detail: { 
                    title: "Server Error", 
                    message: "Something went wrong on our end. Please try again." 
                } 
            })
            window.dispatchEvent(event)
        }
    }

    return response
}
