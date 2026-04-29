import re

class QueryClassifier:

    def classify(self, query: str) -> str:
        query = query.lower()

        # Stock related queries
        if any(word in query for word in ["available", "have", "in stock", "do you have"]):
            return "STOCK_CHECK"

        # Alternative related queries
        if any(word in query for word in ["alternative", "substitute", "instead"]):
            return "ALTERNATIVE"

        # Dosage related queries
        if any(word in query for word in ["dosage", "how much", "how often"]):
            return "DOSAGE"

        # General medical queries
        if any(word in query for word in ["used for", "treat", "what is"]):
            return "GENERAL"

        return "GENERAL"