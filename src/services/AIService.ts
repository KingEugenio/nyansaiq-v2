export class AIService {
  /**
   * Post standard query payloads to secure, server-side proxied endpoints
   */
  async predictBECE(studentData: any): Promise<any> {
    try {
      const response = await fetch("/api/predict-bece", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studentData)
      });
      if (!response.ok) {
        throw new Error(`AI Gateway Error: ${response.statusText}`);
      }
      return await response.json();
    } catch (e) {
      console.error("[AIService] predictBECE error:", e);
      throw e;
    }
  }

  async generateComment(payload: { subject: string; score: number; behavior: string; position: string }): Promise<any> {
    try {
      const response = await fetch("/api/generate-comment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        throw new Error(`AI Gateway Error: ${response.statusText}`);
      }
      return await response.json();
    } catch (e) {
      console.error("[AIService] generateComment error:", e);
      throw e;
    }
  }

  async chatWithConsultant(message: string, history: any[]): Promise<string> {
    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history })
      });
      if (!response.ok) {
        throw new Error(`AI Gateway Error: ${response.statusText}`);
      }
      const data = await response.json();
      return data.reply;
    } catch (e) {
      console.error("[AIService] chatWithConsultant error:", e);
      throw e;
    }
  }
}
