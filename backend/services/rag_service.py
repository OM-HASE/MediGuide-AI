from vectorstore.chroma_store import ChromaStore
from models.llm import generate_response
from utils.prompt_templates import build_prompt


class RAGService:
    def __init__(self):
        self.store = ChromaStore()
        self.store.load_data("data/medicines.csv")

    def query(self, user_query):
        # Step 1: Retrieve relevant docs
        docs = self.store.query(user_query)

        # Step 2: Build prompt
        prompt = build_prompt(user_query, docs)

        # Step 3: Generate response
        response = generate_response(prompt)

        return response