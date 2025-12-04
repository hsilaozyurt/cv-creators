from app.core.database import Base, engine, SessionLocal
from app.models.skill_suggestion import SkillSuggestion

# Tabloyu oluştur
Base.metadata.create_all(bind=engine)


suggestions = [
  "Python", "Java", "C++", "C#", "JavaScript", "TypeScript", "HTML", "CSS", "React", "Angular", "Vue.js",
  "Node.js", "Express.js", "Django", "Flask", "Spring Boot", "PHP", "Laravel", "SQL", "MySQL", "PostgreSQL",
  "MongoDB", "SQLite", "Git", "GitHub", "Bitbucket", "Docker", "Kubernetes", "Jenkins", "Firebase",
  "AWS", "Azure", "Google Cloud", "REST APIs", "GraphQL", "Linux", "CI/CD", "Agile", "Scrum", "Jira",
  "Figma", "Adobe XD", "UI/UX Design", "Excel", "Power BI", "Tableau", "Data Analysis", "Machine Learning",
  "Leadership", "Teamwork", "Communication", "Problem Solving", "Project Management", "Creativity",
  "Critical Thinking", "Negotiation", "Collaboration", "Public Speaking", "Emotional Intelligence"

]


db = SessionLocal()
for skill in suggestions:
    exists = db.query(SkillSuggestion).filter_by(name=skill).first()
    if not exists:
        db.add(SkillSuggestion(name=skill))
db.commit()
db.close()

print("✅ Skill suggestions seeded successfully.")
