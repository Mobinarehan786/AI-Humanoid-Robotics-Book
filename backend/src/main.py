from fastapi import FastAPI

app = FastAPI()

@app.get("/")
async def root():
    return {"message": "Backend service is running!"}

# You would integrate your RAG chatbot logic here.
# For example, by importing from services/ and api/
