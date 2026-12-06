import dotenv from "dotenv";
import OpenAI from "openai";
import readline from "readline";

dotenv.config({ quiet: true });

const r1 = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const client = new OpenAI({
  apiKey: process.env.GROK_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

function chat(messages) {
  r1.question("You==>", async (ques) => {
    const userQ = { role: "user", content: ques };
    messages.push(userQ);
    const response = await client.chat.completions.create({
      messages: messages,
      model: "openai/gpt-oss-20b",
    });
    const assistantRes = {
      role: "assistant",
      content: response.choices[0].message.content,
    };
    messages.push(assistantRes);
    console.log("Assistant==>", response.choices[0].message.content);
    console.log("-----");
    chat(messages);
  });
}

function main() {
  const messages = []; //State
  chat(messages);
}
main();
