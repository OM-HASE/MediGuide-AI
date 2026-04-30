import chromadb
from chromadb.config import Settings
import pandas as pd
from embeddings.embedder import Embedder


class ChromaStore:
    def __init__(self):
        self.client = chromadb.Client(Settings(
            persist_directory="./chroma_db"
        ))
        self.collection = self.client.get_or_create_collection(name="medicines")
        self.embedder = Embedder()

    def load_data(self, csv_path):
        df = pd.read_csv(csv_path, sep="\t")
        df.columns = df.columns.str.strip().str.replace(" ", "_")

        documents = []
        ids = []

        for i, row in df.iterrows():
            doc = f"""
            Medicine Name: {row.get('Medicine_Name', '')}
            Strength: {row.get('Strength', '')}
            Use Case: {row.get('Use_Case', '')}
            Alternative: {row.get('Alternative', '')}
            Stock: {row.get('Stock', '')}
            Dosage: {row.get('Dosage_Instruction', '')}
            """
            documents.append(doc.strip())
            ids.append(str(i))

        # Generate embeddings
        embeddings = self.embedder.embed(documents)

        # Store in Chroma
        self.collection.add(
            documents=documents,
            embeddings=embeddings.tolist(),
            ids=ids
        )

    def query(self, user_query, top_k=3):
        query_embedding = self.embedder.embed([user_query])[0]

        results = self.collection.query(
            query_embeddings=[query_embedding.tolist()],
            n_results=top_k
        )

        return results["documents"][0]