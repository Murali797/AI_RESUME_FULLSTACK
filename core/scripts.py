import pdfplumber
import spacy


def extract_text_from_pdf(pdf_path):
    text = ""
    with pdfplumber.open(pdf_path) as pdf:
        for page in pdf.pages:
            text += page.extract_text() + "\n"

    return text.strip()

path = r"C:\Users\Admin\Desktop\Resume_analyzer_Fullstack\core\resumechecker\Murali Resume.pdf"
extracted = extract_text_from_pdf(path)

if extracted:
    print(extracted)
else:
    print("⚠️ No text extracted — PDF may be scanned or empty.")