import pdfplumber
import json
from groq import Groq

API_KEY = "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"


def extract_text_from_pdf(pdf_path):
    text = ""
    with pdfplumber.open(pdf_path) as pdf:
        for page in pdf.pages:
            text += page.extract_text() + "\n"
    return text.strip()

def analyze_resume_with_llm(resume_text: str, job_description: str, job_title: str) -> dict:
    prompt = f"""
You are an expert HR AI assistant analyzing resumes for a {job_title} job. Given a resume and job description, provide a detailed analysis with scores and sections.

1. Calculate Overall Score (0-100): How well the resume matches the job description for {job_title} (skills, experience, achievements).
2. Calculate ATS Score (0-100): How ATS-friendly the resume is (keyword matching, simple formatting, no tables/images, standard sections like Education/Experience).
3. Resume Score: Average of Overall and ATS scores (0-100).
4. Skills: List all skills from resume, highlight matches/misses with job description.
5. Tone and Style: Analyze professionalism, conciseness, language (e.g., active voice, no jargon overload).
6. Content: Evaluate relevance, quantifiable achievements, gaps (e.g., missing keywords from job).
7. Structure: Assess organization (e.g., clear sections, bullet points, chronological order).
8. Project Categories: Categorize projects by domain (e.g., AI, Web, Cloud).
9. Total Experience: Calculate years of experience from resume.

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