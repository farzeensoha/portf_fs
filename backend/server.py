from fastapi import FastAPI, APIRouter, HTTPException, Header, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import secrets
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'change_me')
ADMIN_TOKEN_SECRET = os.environ.get('ADMIN_TOKEN_SECRET', 'fallback_secret')
# Single static admin token derived from secret. Simple & portable.
ADMIN_TOKEN = secrets.token_urlsafe(32) + ADMIN_TOKEN_SECRET[:8]

app = FastAPI(title="Farzeen Portfolio API")
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


# ---------------- Auth ----------------
async def require_admin(x_admin_token: Optional[str] = Header(None)):
    if not x_admin_token or x_admin_token != ADMIN_TOKEN:
        raise HTTPException(status_code=401, detail="Unauthorized")
    return True


class LoginPayload(BaseModel):
    password: str


@api_router.post("/admin/login")
async def admin_login(payload: LoginPayload):
    if payload.password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Invalid password")
    return {"token": ADMIN_TOKEN}


@api_router.get("/admin/verify")
async def admin_verify(_: bool = Depends(require_admin)):
    return {"ok": True}


# ---------------- Models ----------------
class Profile(BaseModel):
    name: str = "Farzeen Soha"
    headline: str = "Software Engineer"
    bio: str = "I love designing, building, and interacting — whether with people or computers."
    email: str = "sohafarzeen@gmail.com"
    linkedin: str = "https://www.linkedin.com/in/farzeen-soha-b858aa274"
    location: str = ""
    resume_url: str = ""


class IdItem(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))


class HeroImage(IdItem):
    image: str  # data URI or URL
    alt: str = ""
    order: int = 0


class Experience(IdItem):
    company: str
    role: str
    year: str = ""
    tech_stack: List[str] = []
    description: str = ""
    order: int = 0


class Education(IdItem):
    institution: str
    degree: str = ""
    year: str = ""
    grade: str = ""
    recognition: str = ""
    description: str = ""
    order: int = 0


class Event(IdItem):
    title: str
    photo: str = ""  # data URI / URL
    certificate_link: str = ""
    description: str = ""  # markdown
    order: int = 0


class Certification(IdItem):
    title: str
    issuer: str = ""
    image: str = ""  # data URI / URL
    link: str = ""
    year: str = ""
    order: int = 0


class Project(IdItem):
    title: str
    description: str = ""
    tech_stack: List[str] = []
    repo_url: str = ""
    demo_url: str = ""
    image: str = ""
    order: int = 0


class Skill(IdItem):
    name: str
    category: str = "General"
    order: int = 0


# ---------------- Helpers ----------------
COLLECTIONS = {
    "hero-images": "hero_images",
    "experiences": "experiences",
    "education": "education",
    "events": "events",
    "certifications": "certifications",
    "projects": "projects",
    "skills": "skills",
}

MODEL_MAP = {
    "hero-images": HeroImage,
    "experiences": Experience,
    "education": Education,
    "events": Event,
    "certifications": Certification,
    "projects": Project,
    "skills": Skill,
}


async def list_docs(collection_name: str):
    docs = await db[collection_name].find({}, {"_id": 0}).sort("order", 1).to_list(1000)
    return docs


# ---------------- Profile ----------------
@api_router.get("/profile")
async def get_profile():
    doc = await db.profile.find_one({"_id": "singleton"}, {"_id": 0})
    if not doc:
        default = Profile().model_dump()
        await db.profile.insert_one({"_id": "singleton", **default})
        return default
    return doc


@api_router.put("/profile")
async def update_profile(payload: Profile, _: bool = Depends(require_admin)):
    data = payload.model_dump()
    await db.profile.update_one({"_id": "singleton"}, {"$set": data}, upsert=True)
    return data


@api_router.get("/health")
async def health():
    return {"status": "ok", "time": datetime.now(timezone.utc).isoformat()}


# ---------------- Generic CRUD per section ----------------
@api_router.get("/{section}")
async def list_section(section: str):
    if section not in COLLECTIONS:
        raise HTTPException(404, "Unknown section")
    return await list_docs(COLLECTIONS[section])


@api_router.post("/{section}")
async def create_item(section: str, body: dict, _: bool = Depends(require_admin)):
    if section not in COLLECTIONS:
        raise HTTPException(404, "Unknown section")
    Model = MODEL_MAP[section]
    body.pop("_id", None)
    item = Model(**body)
    doc = item.model_dump()
    await db[COLLECTIONS[section]].insert_one(dict(doc))
    return doc


@api_router.put("/{section}/{item_id}")
async def update_item(section: str, item_id: str, body: dict, _: bool = Depends(require_admin)):
    if section not in COLLECTIONS:
        raise HTTPException(404, "Unknown section")
    body.pop("_id", None)
    body.pop("id", None)
    res = await db[COLLECTIONS[section]].update_one({"id": item_id}, {"$set": body})
    if res.matched_count == 0:
        raise HTTPException(404, "Item not found")
    doc = await db[COLLECTIONS[section]].find_one({"id": item_id}, {"_id": 0})
    return doc


@api_router.delete("/{section}/{item_id}")
async def delete_item(section: str, item_id: str, _: bool = Depends(require_admin)):
    if section not in COLLECTIONS:
        raise HTTPException(404, "Unknown section")
    res = await db[COLLECTIONS[section]].delete_one({"id": item_id})
    if res.deleted_count == 0:
        raise HTTPException(404, "Item not found")
    return {"deleted": True}


# ---------------- Seed ----------------
SEED_HERO_IMAGES = [
    "https://static.prod-images.emergentagent.com/jobs/3d15a842-77ee-435d-a2cb-c91ac8172f46/images/c7920063ad12008eb7e1434439617629f9f8a74820b5bac57e183fee51be26b4.png",
    "https://static.prod-images.emergentagent.com/jobs/3d15a842-77ee-435d-a2cb-c91ac8172f46/images/c0cc368a93881ff94cd696e0d1f06611bea04f487461d67283b67c82b16e54bb.png",
]


@app.on_event("startup")
async def seed_data():
    # Profile
    if not await db.profile.find_one({"_id": "singleton"}):
        await db.profile.insert_one({"_id": "singleton", **Profile().model_dump()})

    # Hero images
    if await db.hero_images.count_documents({}) == 0:
        for i, url in enumerate(SEED_HERO_IMAGES):
            await db.hero_images.insert_one(HeroImage(image=url, alt=f"Hero {i+1}", order=i).model_dump())

    # Experiences
    if await db.experiences.count_documents({}) == 0:
        seed_exp = [
            Experience(company="Tech Studio Labs", role="Software Developer", year="2024 — Present",
                       tech_stack=["React", "FastAPI", "MongoDB", "AWS"],
                       description="Building immersive web experiences end-to-end. Owning UI architecture and API design.",
                       order=0),
            Experience(company="Innovate Solutions", role="Software Engineer Intern", year="2023",
                       tech_stack=["Node.js", "TypeScript", "PostgreSQL"],
                       description="Delivered internal tooling that cut release time by 40% and led mentorship for new joiners.",
                       order=1),
        ]
        for e in seed_exp:
            await db.experiences.insert_one(e.model_dump())

    if await db.education.count_documents({}) == 0:
        seed_edu = [
            Education(institution="University of Engineering", degree="B.Tech, Computer Science",
                      year="2020 — 2024", grade="CGPA 9.1", recognition="Dean's List",
                      description="Specialised in human-computer interaction and distributed systems.", order=0),
        ]
        for e in seed_edu:
            await db.education.insert_one(e.model_dump())

    if await db.events.count_documents({}) == 0:
        seed_events = [
            Event(title="Keynote — Women in Tech Summit",
                  photo="https://images.unsplash.com/photo-1642521684111-d5464d8fef88?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODh8MHwxfHNlYXJjaHwzfHx3b21hbiUyMHNwZWFraW5nJTIwYXQlMjB0ZWNoJTIwY29uZmVyZW5jZSUyMHBhbmVsJTIwYXVkaWVuY2V8ZW58MHx8fHwxNzc4Njg0NjYyfDA&ixlib=rb-4.1.0&q=85",
                  description="Spoke on **building inclusive engineering teams** to an audience of 800+.", order=0),
            Event(title="Panel — Modern Frontend Architecture",
                  photo="https://images.unsplash.com/photo-1700651691401-b6775c93f5a4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODh8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNwZWFraW5nJTIwYXQlMjB0ZWNoJTIwY29uZmVyZW5jZSUyMHBhbmVsJTIwYXVkaWVuY2V8ZW58MHx8fHwxNzc4Njg0NjYyfDA&ixlib=rb-4.1.0&q=85",
                  description="Discussed **React Server Components**, edge rendering and DX trade-offs.", order=1),
        ]
        for e in seed_events:
            await db.events.insert_one(e.model_dump())

    if await db.certifications.count_documents({}) == 0:
        seed_certs = [
            Certification(title="AWS Certified Cloud Practitioner", issuer="Amazon Web Services", year="2024",
                          image="https://images.unsplash.com/photo-1523475496153-3d6cc0f0bf18?w=800",
                          link="#", order=0),
            Certification(title="Meta Front-End Developer", issuer="Meta / Coursera", year="2023",
                          image="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
                          link="#", order=1),
            Certification(title="MongoDB Developer Associate", issuer="MongoDB University", year="2024",
                          image="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800",
                          link="#", order=2),
        ]
        for c in seed_certs:
            await db.certifications.insert_one(c.model_dump())

    if await db.projects.count_documents({}) == 0:
        seed_projects = [
            Project(title="Aurora — Realtime Collab Editor",
                    description="A live multiplayer markdown editor with CRDT sync, presence and offline-first writes.",
                    tech_stack=["React", "Yjs", "WebSockets", "Node"],
                    repo_url="https://github.com/", demo_url="", order=0),
            Project(title="Glide — Travel Booking PWA",
                    description="A snappy travel discovery PWA with personalised recommendations and offline maps.",
                    tech_stack=["Next.js", "TypeScript", "Mapbox"],
                    repo_url="https://github.com/", demo_url="", order=1),
            Project(title="Atelier — Design Tokens Studio",
                    description="A visual studio for managing multi-brand design tokens with on-the-fly theme preview.",
                    tech_stack=["React", "Zustand", "Tailwind"],
                    repo_url="https://github.com/", demo_url="", order=2),
        ]
        for p in seed_projects:
            await db.projects.insert_one(p.model_dump())

    if await db.skills.count_documents({}) == 0:
        skills = [
            ("React", "Frontend"), ("TypeScript", "Frontend"), ("Tailwind CSS", "Frontend"),
            ("Framer Motion", "Frontend"), ("FastAPI", "Backend"), ("Node.js", "Backend"),
            ("MongoDB", "Database"), ("PostgreSQL", "Database"), ("AWS", "Cloud"),
            ("Figma", "Design"), ("UI/UX", "Design"), ("Public Speaking", "Soft Skills"),
        ]
        for i, (name, cat) in enumerate(skills):
            await db.skills.insert_one(Skill(name=name, category=cat, order=i).model_dump())

    logger.info("Seed complete. Admin token initialised.")


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
