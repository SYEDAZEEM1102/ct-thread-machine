from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from generator import generate_thread, refine_thread, generate_hooks

app = FastAPI(title="CT Thread Machine")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"], allow_credentials=True)

class GenerateReq(BaseModel):
    content: str
    style: str = "educational"
    thread_length: str = "medium"
    tone: str = "miles_deutscher"

class RefineReq(BaseModel):
    thread: list[str]
    feedback: str

class HooksReq(BaseModel):
    topic: str

@app.post("/api/generate")
async def api_generate(req: GenerateReq):
    return await generate_thread(req.content, req.style, req.thread_length, req.tone)

@app.post("/api/refine")
async def api_refine(req: RefineReq):
    return await refine_thread(req.thread, req.feedback)

@app.post("/api/hooks")
async def api_hooks(req: HooksReq):
    return await generate_hooks(req.topic)

@app.get("/api/health")
def health():
    return {"status": "ok", "service": "ct-thread-machine"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8003)
