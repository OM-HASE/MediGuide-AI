from sentence_transformers import SentenceTransformer

class Embedder:
    def __init__(self):
        # Lightweight + good performance
        self.model = SentenceTransformer('all-MiniLM-L6-v2')

    def embed(self, texts):
        """
        Convert list of texts → embeddings
        """
        return self.model.encode(texts)