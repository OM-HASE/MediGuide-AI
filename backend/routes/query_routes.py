from flask import Blueprint, request, jsonify
from services.agent_service import handle_query
import pandas as pd

query_bp = Blueprint("query", __name__)

# ------------------- CHAT -------------------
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


# ------------------- GET MEDICINES -------------------
@query_bp.route("/api/medicines", methods=["GET"])
def get_medicines():
    try:
        df = pd.read_csv("data/medicines.csv", sep="\t")
        df.columns = df.columns.str.strip()

        result = []
        for _, row in df.iterrows():
            result.append({
                "name": row["Medicine_Name"],
                "strength": row["Strength"],
                "use": row["Use_Case"],
                "alternative": row["Alternative"],
                "dosage": row["Dosage_Instruction"],
                "stock": 10 if str(row["Stock"]).strip() == "Yes" else 0
            })

        return jsonify(result)

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ------------------- ADD MEDICINE -------------------
@query_bp.route("/api/add-medicine", methods=["POST"])
def add_medicine():
    try:
        data = request.json

        df = pd.read_csv("data/medicines.csv", sep="\t")
        df.columns = df.columns.str.strip()

        # ✅ Generate new ID safely
        new_id = int(df["Medicine_ID"].max()) + 1 if len(df) > 0 else 1

        # ✅ FIX FIELD MAPPING
        new_row = {
            "Medicine_ID": new_id,
            "Medicine_Name": data.get("name", ""),
            "Strength": data.get("strength", ""),
            "Use_Case": data.get("use", ""),
            "Alternative": data.get("alternative", ""),
            "Stock": data.get("stock", "Yes"),
            "Dosage_Instruction": data.get("dosage", "")
        }

        # ✅ FIX append (pandas >= 2.0)
        df = pd.concat([df, pd.DataFrame([new_row])], ignore_index=True)

        # ✅ SAVE BACK
        df.to_csv("data/medicines.csv", sep="\t", index=False)

        return jsonify({"message": "Medicine added successfully"})

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ------------------- UPDATE STOCK -------------------
@query_bp.route("/api/update-stock", methods=["POST"])
def update_stock():
    try:
        data = request.json

        df = pd.read_csv("data/medicines.csv", sep="\t")
        df.columns = df.columns.str.strip()

        df.loc[df["Medicine_Name"] == data["name"], "Stock"] = data["stock"]

        df.to_csv("data/medicines.csv", sep="\t", index=False)

        return jsonify({"message": "Stock updated"})

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ------------------- DELETE MEDICINE -------------------
@query_bp.route("/api/delete-medicine", methods=["POST"])
def delete_medicine():
    try:
        data = request.json

        df = pd.read_csv("data/medicines.csv", sep="\t")
        df.columns = df.columns.str.strip()

        df = df[df["Medicine_Name"] != data["name"]]

        df.to_csv("data/medicines.csv", sep="\t", index=False)

        return jsonify({"message": "Medicine deleted"})

    except Exception as e:
        return jsonify({"error": str(e)}), 500
    
@query_bp.route("/api/update-medicine", methods=["POST"])
def update_medicine():
    try:
        data = request.json

        df = pd.read_csv("data/medicines.csv", sep="\t")
        df.columns = df.columns.str.strip()

        # find row
        idx = df[df["Medicine_Name"] == data["original_name"]].index

        if len(idx) == 0:
            return jsonify({"error": "Medicine not found"}), 404

        i = idx[0]

        # update values
        df.at[i, "Medicine_Name"] = data.get("name", df.at[i, "Medicine_Name"])
        df.at[i, "Strength"] = data.get("strength", df.at[i, "Strength"])
        df.at[i, "Use_Case"] = data.get("use", df.at[i, "Use_Case"])
        df.at[i, "Alternative"] = data.get("alternative", df.at[i, "Alternative"])
        df.at[i, "Dosage_Instruction"] = data.get("dosage", df.at[i, "Dosage_Instruction"])
        df.at[i, "Stock"] = data.get("stock", df.at[i, "Stock"])

        df.to_csv("data/medicines.csv", sep="\t", index=False)

        return jsonify({"message": "Medicine updated"})

    except Exception as e:
        return jsonify({"error": str(e)}), 500