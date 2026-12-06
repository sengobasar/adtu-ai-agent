# AdtU AI Agent (AnythingLLM Fork)

A custom, locally-hosted AI assistant for **Assam Down Town University (AdtU)**. This project is built on top of the open-source [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm) repository. 

The goal of this project is to provide a private, fast, and accurate RAG (Retrieval-Augmented Generation) system for university admissions counseling, academic queries, and student services.

## Architecture & Modifications

We are using the AnythingLLM core as our engine, but we have made the following customizations for AdtU:

1. **Local LLM (Ollama):** We swapped the default cloud providers for a local **Ollama** setup (`llama3.2:3b` or `qwen3.5:4b`) to ensure zero API costs and complete data privacy.
2. **Local Embedder:** We are using Ollama's `nomic-embed-text` model to handle document embeddings locally on the CPU.
3. **Custom Knowledge Base:** We converted the messy AdtU JSON data into a structured Markdown format (`AdtU_Knowledge_Base.md`) and ingested it into the workspace.
4. **Strict System Prompt:** We configured the system prompt to prevent hallucinations, ensuring the AI only answers based on the provided AdtU documents and refuses to guess fees or unlisted courses.

## How to Run Locally

Because we removed the heavy Docker dependencies, you can run this natively on Windows.

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [Ollama](https://ollama.com/) installed and running.

### 2. Pull the Models
```bash
ollama run llama3.2:3b
ollama pull nomic-embed-text
3. Install Dependencies
Run this in the root, server, frontend, and collector folders:

bash
npm install --legacy-peer-deps
4. Start the Services
You need three separate terminal windows:

Terminal 1 (Backend):

bash
cd server
npx cross-env NODE_ENV=development node index.js
Terminal 2 (Document Collector):

bash
cd collector
npx cross-env NODE_ENV=development node index.js
Terminal 3 (Frontend):

bash
cd frontend
npx cross-env NODE_ENV=development npx vite --host=0.0.0.0
5. Access the App
Open your browser and go to http://localhost:3000.

Select Ollama as your LLM provider.

Select nomic-embed-text as your Embedder.

Upload the AdtU_Knowledge_Base.md file into your workspace.

Roadmap
□ Connect the AnythingLLM API to the AdtU Voice Agent (LiveKit + Deepgram + Sarvam).
□ Customize the React frontend to hide the admin upload buttons from students.
□ Deploy to a production server with a GPU for faster inference.
Based on the MIT-licensed AnythingLLM by Mintplex Labs.

text

***

Save that file, then run:
```powershell
git add README.md
git commit -m "docs: custom README for AdtU AI Agent"
git push -u origin main