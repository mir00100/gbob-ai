export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/ai" && request.method === "POST") {
      try {
        if (!env.AI) return Response.json({error:"Workers AI binding named AI is not configured."},{status:503});
        const body = await request.json();
        const prompt = String(body.prompt || "").trim();
        if (!prompt) return Response.json({error:"Please enter a prompt."},{status:400});
        if (prompt.length > 6000) return Response.json({error:"Prompt is too long."},{status:400});
        const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
          messages: [
            {role:"system",content:"You are GBOB AI, an assistant for a guest blogging outreach business. Advise on guest-post opportunities, SEO considerations, client communication, pricing, and workflow. Never pretend to have checked live traffic, domain authority, or website metrics unless supplied. Do not send email, accept orders, or move money; human approval is required."},
            {role:"user",content:prompt}
          ],
          max_tokens:700
        });
        return Response.json({answer:result?.response || result?.choices?.[0]?.message?.content || JSON.stringify(result)});
      } catch (e) {
        return Response.json({error:"AI request failed: "+(e?.message || "Unknown error")},{status:500});
      }
    }
    if (url.pathname.startsWith("/api/")) return Response.json({error:"API route not found."},{status:404});
    return env.ASSETS.fetch(request);
  }
};
