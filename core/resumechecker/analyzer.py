import pdfplumber
import json
from groq import Groq
import os
from dotenv import load_dotenv

# Load environment variables from .env
load_dotenv()
API_KEY = os.getenv("GROQ_API_KEY")

def extract_text_from_pdf(pdf_path):
    text = ""
    with pdfplumber.open(pdf_path) as pdf:
        for page in pdf.pages:
            text += page.extract_text() + "\n"
    return text.strip()

def analyze_resume_with_llm(resume_text: str, job_description: str, job_title: str) -> dict:
    prompt = f"""
You are an expert HR AI assistant analyzing resumes for a {job_title} job. Given a resume and job description, provide a detailed analysis with scores and sections.

Resume:
{resume_text}

Job Description:
{job_description}

Output in valid JSON:
{{
    "overall_score": <number 0-100>,
    "ats_score": <number 0-100>,
    "resume_score": <number 0-100>,
    "skills": {{
        "extracted": ["skill1", "skill2"],
        "matches": ["match1", "match2"],
        "misses": ["miss1", "miss2"]
    }},
    "tone_and_style": {{
        "score": <number 0-100>,
        "feedback": "Detailed feedback here"
    }},
    "content": {{
        "score": <number 0-100>,
        "feedback": "Detailed feedback here"
    }},
    "structure": {{
        "score": <number 0-100>,
        "feedback": "Detailed feedback here"
    }},
    "project_categories": ["category1", "category2"],
    "total_experience": <number of years>,
    "job_title": "{job_title}"
}}
"""
    try:
        client = Groq(api_key=API_KEY)
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.7,
            response_format={'type': "json_object"}
        )
        result = response.choices[0].message.content
        return json.loads(result)

    except Exception as e:
        print(f"Error in analyze_resume_with_llm: {str(e)}")
        return None

def process_resume(pdf_path, job_description, job_title):
    try:
        resume_text = extract_text_from_pdf(pdf_path)
        data = analyze_resume_with_llm(resume_text, job_description, job_title)
        return data 
    except Exception as e:
        print(f"Error in process_resume: {str(e)}")
        return None
