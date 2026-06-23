const BASE_URL = "https://api.scrumwise.com/service/api/v1";

export class ScrumwiseClient {
  private email: string;
  private apiKey: string;

  constructor(email: string, apiKey: string) {
    if (!email) throw new Error("SCRUMWISE_EMAIL is required");
    if (!apiKey) throw new Error("SCRUMWISE_API_KEY is required");
    this.email = email;
    this.apiKey = apiKey;
  }

  async callMethod(
    method: string,
    params: Record<string, string | undefined>
  ): Promise<unknown> {
    const url = `${BASE_URL}/${method}`;
    const body = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) {
        body.append(key, value);
      }
    }

    const credentials = btoa(`${this.email}:${this.apiKey}`);

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body.toString(),
    });

    const text = await response.text();

    if (!response.ok) {
      throw new Error(`Scrumwise API error (${response.status}): ${text}`);
    }

    try {
      return JSON.parse(text);
    } catch {
      return text;
    }
  }
}
