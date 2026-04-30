from services.rag_service import RAGService
from agent.decision import QueryClassifier
from agent.tools import build_structured_response

# Initialize once (avoid reloading every request)
rag = RAGService()
classifier = QueryClassifier()


def handle_query(query: str) -> str:
    """
    Main agent handler:
    1. Classify user intent
    2. Retrieve relevant documents
    3. Route to appropriate logic (tool vs RAG)
    """

    # Step 1: Identify intent
    intent = classifier.classify(query)

    # Step 2: Retrieve relevant documents
    docs = rag.store.query(query)

    # Step 3: Handle specific intents using tools
    if intent == "STOCK_CHECK":
        # Show main medicine + optional alternative context
        docs = docs[:1]
        return build_structured_response(docs)

    elif intent == "DOSAGE":
        docs = docs[:1]
        return build_structured_response(docs)

    elif intent == "ALTERNATIVE":
        docs = docs[:1]
        return build_structured_response(docs)

    # Step 4: General queries → full RAG + LLM
    return rag.query(query)