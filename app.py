from flask import Flask, render_template, request
import PyPDF2
import os
import re
import webbrowser
from threading import Timer


app = Flask(__name__)


job_roles = {

    "Python Developer": [
        "python",
        "django",
        "flask",
        "fastapi",
        "sql",
        "mysql",
        "postgresql",
        "git",
        "github",
        "rest api",
        "html",
        "css",
        "javascript",
        "docker",
        "aws",
        "kubernetes",
        "pandas",
        "numpy",
        "pytest"
    ],

    "Web Developer": [
        "html",
        "css",
        "javascript",
        "react",
        "node.js",
        "express",
        "bootstrap",
        "tailwind",
        "git",
        "github",
        "rest api",
        "sql",
        "mysql",
        "mongodb",
        "docker",
        "aws",
        "typescript",
        "figma",
        "responsive design"
    ],

    "Data Analyst": [
        "python",
        "sql",
        "excel",
        "power bi",
        "tableau",
        "pandas",
        "numpy",
        "matplotlib",
        "seaborn",
        "statistics",
        "data visualization",
        "mysql",
        "postgresql",
        "power query",
        "pivot tables",
        "data cleaning",
        "data analysis",
        "git",
        "jupyter"
    ],

    "Java Developer": [
        "java",
        "spring",
        "spring boot",
        "hibernate",
        "mysql",
        "sql",
        "git",
        "github",
        "rest api",
        "maven",
        "docker",
        "junit",
        "microservices",
        "jdbc",
        "servlets",
        "jsp",
        "aws",
        "mongodb",
        "kafka"
    ]

}


def extract_text_from_pdf(file):

    reader = PyPDF2.PdfReader(file)

    text = ""

    for page in reader.pages:

        page_text = page.extract_text()

        if page_text:

            text += page_text + " "

    return text.lower()


def skill_exists(skill, resume_text):

    pattern = (
        r"(?<!\w)"
        + re.escape(skill.lower())
        + r"(?!\w)"
    )

    return re.search(
        pattern,
        resume_text
    ) is not None


@app.route("/", methods=["GET", "POST"])
def index():

    score = None

    matched = []

    missing = []

    role_selected = ""


    if request.method == "POST":

        role_selected = request.form.get("role")

        file = request.files.get("resume")


        if file and role_selected in job_roles:

            try:

                resume_text = extract_text_from_pdf(file)


                required_skills = job_roles[role_selected]


                for skill in required_skills:

                    if skill_exists(
                        skill,
                        resume_text
                    ):

                        matched.append(skill)

                    else:

                        missing.append(skill)


                if required_skills:

                    score = int(
                        (
                            len(matched) /
                            len(required_skills)
                        ) * 100
                    )


            except Exception as e:

                print(
                    "Error:",
                    e
                )


    return render_template(

        "index.html",

        score=score,

        matched=matched,

        missing=missing,

        role_selected=role_selected

    )


if __name__ == "__main__":

    port = int(
        os.environ.get(
            "PORT",
            5000
        )
    )


    # Automatically open browser
    Timer(
        1,
        lambda: webbrowser.open(
            f"http://127.0.0.1:{port}"
        )
    ).start()


    app.run(

        host="0.0.0.0",

        port=port,

        debug=True,

        use_reloader=False

    )