# data.py - single source of truth for all content

user_info = {
    "name": "Gevolor Peter Agwu",
    "handle": "gevii_",
    "title": "Frontend Developer",
    "location": "Nigeria",
    "email": "gevolorpeter@gmail.com",
    "github": "https://github.com/Geviipeter",
    "linkedin": "#",
    "x": "https://x.com/w3f_gevii",
    "resume_path": "/static/files/gevii_resume.pdf"
}

projects = [
    {
        "id": 1,
        "category": "01 / WEB APP",
        "title": "Anime Hub",
        "description": "A platform for anime fans to discover, track, and explore series. Clean UI with dynamic content.",
        "tech": "HTML / CSS / JAVASCRIPT",
        "live_link": "#",
        "repo_link": "https://github.com/Geviipeter/anime-hub",
        "image": "anime-hub.png"
    },
    {
        "id": 2,
        "category": "02 / WEB APP",
        "title": "Fitzone",
        "description": "A fitness and gym site with workout routines, trainer profiles, and membership info.",
        "tech": "HTML / CSS / JAVASCRIPT",
        "live_link": "#",
        "repo_link": "https://github.com/Geviipeter/fitzone",
        "image": "fitzone.png"
    },
    {
        "id": 3,
        "category": "03 / CONCEPT",
        "title": "More work in orbit",
        "description": "Currently building new interfaces. Check back soon for fresh deployments.",
        "tech": "COMING SOON",
        "live_link": "#",
        "repo_link": "#",
        "image": "p.png"
    }
]

skills = [
    {"name": "HTML", "desc": "Structure", "icon": "< >"},
    {"name": "CSS", "desc": "Layout & motion", "icon": "#"},
    {"name": "JavaScript", "desc": "Interaction", "icon": "JS"},
    {"name": "React", "desc": "Components", "icon": "⚛"},
    {"name": "Python", "desc": "Automation", "icon": "Py"},
    {"name": "Flutter", "desc": "Mobile UI", "icon": "◇"}
]

services = [
    {"id": "01", "title": "Frontend development", "desc": "Responsive websites and web apps, with attention to performance and accessibility."},
    {"id": "02", "title": "UI implementation", "desc": "I turn design files into reusable components, from layout down to hover and focus states."},
    {"id": "03", "title": "Mobile interfaces", "desc": "Cross-platform Flutter interfaces, from early prototypes to working screens."}
]