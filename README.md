# 🧠 Understanding Stateless LLMs & Conversation Memory

A small project to understand how Large Language Models (LLMs) process conversations, why they are stateless, and how applications maintain conversation history by sending previous messages along with new requests.

## 🎯 Project Objective

The main objective of this project is to understand how an LLM handles conversations and how we can give it the ability to maintain context using conversation history.

We will explore:
- Why LLMs are stateless.
- How LLMs process user messages.
- What System, User, and Assistant roles mean.
- How conversation memory works.
- How previous chat messages are sent again to the LLM.
- What inference means.

---

## 📚 1. What is an LLM?

**LLM (Large Language Model)** is an AI model trained on huge amounts of text data to learn language patterns, relationships, and context.

During training, it learns numerical parameters (called weights) that help it predict and generate the next token in a sequence.

Examples:
- GPT
- Llama
- Gemini
- Mistral

**Important:** The model's learned knowledge is stored in numerical form through its parameters (weights), not as a normal collection of readable conversations.

## 🔒 2. Why are LLMs Stateless?

Stateless means the model does not automatically remember previous requests or conversations between separate API calls.

For example:

**First request:**

User: My name is Saurabh.

Assistant: Nice to meet you, Saurabh!

**Second request (without conversation history):**

User: What is my name?

Assistant: I don't know your name.

Why?

Because the LLM receives the current request without the previous conversation.

It does not automatically retain the chat history from the previous API call.

## 💬 3. Understanding Message Roles

When communicating with an LLM, we generally send messages with different roles.

| Role | Meaning |
|:---|:---|
| `system` | Provides instructions and defines the assistant's behaviour. |
| `user` | Contains the message or question from the user. |
| `assistant` | Contains the AI assistant's previous or current response. |

Example:

```javascript
const messages = [
  {
    role: "system",
    content: "You are a helpful AI assistant."
  },
  {
    role: "user",
    content: "My name is Saurabh."
  },
  {
    role: "assistant",
    content: "Nice to meet you, Saurabh!"
  },
  {
    role: "user",
    content: "What is my name?"
  }
];
```

Here, we send the previous conversation along with the latest question.

This allows the LLM to understand the context.

## 🧠 4. How Does Conversation Memory Work?

Since LLMs are stateless, our application needs to manage conversation memory.

We achieve this by storing previous messages and sending them again with the latest user message.

### Example: Without Memory

```text
User: My name is Saurabh.
Assistant: Nice to meet you!

User: What is my name?
Assistant: I don't know.
```

The second request does not contain the first conversation.

### Example: With Memory

```text
User: My name is Saurabh.
Assistant: Nice to meet you!

User: What is my name?
Assistant: Your name is Saurabh.
```

Why does it work?

Because the application sends the previous conversation again.

### Conversation Flow

```text
         USER
           |
           v
    "My name is Saurabh"
           |
           v
    APPLICATION
           |
           v
     Store Messages
      (Memory)
           |
           v
       SEND TO LLM
           |
           v
    INFERENCE PROCESS
           |
           v
      LLM RESPONSE
           |
           v
  "Nice to meet you!"
           |
           v
   Store Assistant Reply
           |
           v
    NEXT USER MESSAGE
           |
           v
 Send Previous Messages
 + New User Message
           |
           v
          LLM
           |
           v
    Context-Aware Reply
```

**Key takeaway:** Memory is maintained by our application, not automatically by the stateless LLM.

## ⚙️ 5. What is Inference?

Inference is the process of using a trained AI model to generate an output based on the input provided.

For example:

1. We send a user message to the LLM.
2. The model processes the input using its learned parameters.
3. It predicts and generates tokens.
4. The generated tokens form the response.
5. The response is returned to our application.

In simple words:

**Training teaches the model, while inference uses what the model has learned to generate responses.**

## 🔄 6. How I Built This Project

I created this small project using JavaScript and Node.js to understand how LLMs handle conversations and how application-level memory works.

### Step 1: Initialize Node.js Project

Created a project folder and initialized it:

```bash
npm init
```

This created the `package.json` file.

### Step 2: Install Dependencies

Installed the required packages:

```bash
npm install openai dotenv
```

- `openai`: SDK used to communicate with an OpenAI-compatible API.
- `dotenv`: Loads environment variables from the `.env` file.

### Step 3: Configure Environment Variables

Created a `.env` file to store the API key securely.

```env
GROQ_API_KEY=your_groq_api_key
```

### Step 4: Configure the LLM Client

Used the OpenAI SDK with Groq's inference API endpoint.

```javascript
const OpenAI = require("openai");
require("dotenv").config();

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1"
});
```

### Step 5: Implement Conversation Memory

Maintained a messages array to store the conversation history.

Whenever a user sends a new message:

1. Add the user message to the messages array.
2. Send the complete conversation history to the LLM.
3. Receive the assistant response.
4. Add the assistant response to the messages array.
5. Repeat the process for the next user message.

This demonstrates how we maintain conversation context with a stateless LLM.

### Step 6: Run the Project

Added a start script inside `package.json`:

```json
{
  "scripts": {
    "start": "node index.js"
  }
}
```

Run the project:

```bash
npm start
```

---

## 💡 7. Key Learnings

Through this project, I learned:

- LLMs are stateless between independent API requests unless conversation context is provided.
- Trained knowledge is represented by numerical model parameters (weights).
- System, User, and Assistant roles help structure conversations.
- Conversation memory can be maintained by storing previous messages.
- Previous messages are sent again to provide context for the next response.
- Inference is the process of generating outputs using a trained model.

---

**Learning AI one concept and one project at a time! 🚀**


Response without Memory
![alt text](<Screenshot 2026-12-06 at 3.10.15 PM.png>)

Response with Memory 

![alt text](<Screenshot 2026-12-06 at 3.56.13 PM.png>)