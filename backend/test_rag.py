from services.rag_service import RAGService

rag = RAGService()

query = "medicine for fever"

results = rag.retrieve(query)

print("\nTop Results:\n")
for r in results:
    print(r)
    print("-" * 50)