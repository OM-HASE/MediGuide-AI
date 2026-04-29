def parse_doc(doc):
    data = {}

    for line in doc.split("\n"):
        if ":" in line:
            key, value = line.split(":", 1)
            data[key.strip()] = value.strip()

    return data


def build_structured_response(docs):
    responses = []

    for doc in docs:
        d = parse_doc(doc)

        name = d.get("Medicine Name", "Unknown")
        strength = d.get("Strength", "")
        stock = d.get("Stock", "Unknown")
        use = d.get("Use Case", "")
        alt = d.get("Alternative", "")
        dosage = d.get("Dosage", "")

        status = "✅ In Stock" if stock.lower() == "yes" else "❌ Out of Stock"

        response = f"""
Medicine: {name} ({strength})
Status: {status}

Use:
- {use}

Dosage:
- {dosage}
"""

        if stock.lower() == "no":
            response += f"\nAlternative:\n- {alt}\n"

        response += "\nNote: Consult a doctor before use.\n"

        responses.append(response.strip())

    return "\n\n".join(responses)