const NETWORK_DELAY_MS = 350;

export async function mockFetch<T>(data: T, delayMs = NETWORK_DELAY_MS): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, delayMs));
  return data;
}
