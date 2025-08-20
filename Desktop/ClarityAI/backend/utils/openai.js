import "dotenv/config";

const getOpenAIPResponse = async (message) => {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: message,
        },
      ],
    }),
  };

  try {
    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      options
    );

    // ✅ First check if it's JSON
    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      console.error("❌ Response is not valid JSON:", text);
      throw new Error("Non-JSON response from OpenAI API");
    }

    if (!response.ok) {
      console.error("❌ OpenAI API error:", data);
      return `Error from OpenAI API: ${data.error?.message || "Unknown error"}`;
    }

    return data.choices?.[0]?.message?.content || "⚠️ No content returned.";
  } catch (e) {
    console.error("Error calling OpenAI:", e);
    return "Something went wrong calling OpenAI.";
  }
};

export default getOpenAIPResponse;
