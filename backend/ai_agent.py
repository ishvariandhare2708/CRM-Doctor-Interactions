import os
from langchain_groq import ChatGroq
from dotenv import load_dotenv

load_dotenv()

llm = ChatGroq(
    model="gemma2-9b-it",
    temperature=0.4
)

def generate_followup(doctor_name, hospital, discussion):

    return f"""
Hello Dr. {doctor_name},

Thank you for meeting with us at {hospital}.
It was great discussing: {discussion}.

We appreciate your time and look forward to working together.
Please let us know if you need any additional information.

Best regards,
Medical Representative
"""
