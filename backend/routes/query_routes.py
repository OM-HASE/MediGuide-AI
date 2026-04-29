from flask import Blueprint, request, jsonify
from services.agent_service import handle_query

query_bp = Blueprint("query", __name__)

@query_bp.route("/ask", methods=["POST"])
def ask():
    try:
        data = request.get_json()
        user_query = data.get("query", "")

        if not user_query:
            return jsonify({"error": "Query is required"}), 400

        response = handle_query(user_query)

        return jsonify({
            "query": user_query,
            "response": response
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500