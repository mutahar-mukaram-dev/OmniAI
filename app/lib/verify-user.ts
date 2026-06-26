export type AuthUserPayload = {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string;
  provider?: string;
};

export async function verifyUser(user: AuthUserPayload) {
  const response = await fetch("/api/auth/verify", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.error || "Failed to verify user");
  }

  return response.json();
}
