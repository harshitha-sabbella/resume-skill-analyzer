# Resume Skill Analyzer

A Python and Flask web application that analyzes a PDF resume against the skills expected for a selected job role. It helps students and job seekers identify skills already present in their resume and discover areas to improve.

## Key Features

- Upload a PDF resume and extract text using PyPDF2.
- Choose from four predefined roles: Python Developer, Web Developer, Data Analyst and Java Developer.
- Detect technical skills using case-insensitive, rule-based keyword matching.
- View matched skills, missing skills and a percentage match score.
- Explore results through an interactive HTML, CSS and JavaScript interface.

## Technology Stack

| Component | Technologies |
| --- | --- |
| Backend | Python, Flask |
| PDF extraction | PyPDF2 |
| Text processing | Regular expressions and keyword matching |
| Frontend | HTML, CSS, JavaScript |
| Deployment configuration | Gunicorn, Procfile |

## How It Works

1. Upload a text-based PDF resume and select a target job role.
2. The application extracts the text and converts it to lowercase.
3. It compares the extracted text with the required skill list for that role.
4. It displays the skills found, missing skills and the calculated match percentage.

`Match score = (matched skills / required skills) × 100`

## Run Locally

Prerequisites: Python 3, pip and Git.

```bash
git clone https://github.com/harshitha-sabbella/resume-skill-analyzer.git
cd resume-skill-analyzer
python -m pip install -r requirements.txt
python app.py
```

Open [http://127.0.0.1:5000](http://127.0.0.1:5000) in your browser. Select a job role, upload a PDF containing selectable text and submit it for analysis.

## Project Structure

```
resume-skill-analyzer/
├── app.py             # Flask application and matching logic
├── requirements.txt   # Python dependencies
├── Procfile           # Gunicorn deployment configuration
├── templates/         # HTML templates
└── static/            # Frontend assets
```

## Limitations and Future Improvements

The match score is a keyword-coverage indicator, not an employer's ATS score or a prediction of hiring success. Scanned PDFs may need OCR before their text can be analyzed. Future improvements could include custom job descriptions, skill synonyms, OCR and semantic matching.

## Developer

**Sabbella Harshitha** · [GitHub](https://github.com/harshitha-sabbella)
