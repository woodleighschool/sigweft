let generation = 0;
let onExpired: (() => void) | undefined;

export const sessionTransport = {
  renew() {
    generation++;
  },
  onExpired(handler: () => void) {
    onExpired = handler;
  },
  fetch: async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const requestGeneration = generation;
    const response = await fetch(input, init);
    if (response.status !== 401 || requestGeneration !== generation) return response;

    generation++;
    onExpired?.();
    return response;
  },
};
