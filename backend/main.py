from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
import models
import schemas
import crud
from fastapi.middleware.cors import CORSMiddleware

from database import SessionLocal, engine, Base

Base.metadata.create_all(bind=engine)

app = FastAPI()
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "AI CRM Backend is running successfully"}


# DB dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.post("/interactions", response_model=schemas.InteractionResponse)
def create_interaction(interaction: schemas.InteractionCreate, db: Session = Depends(get_db)):
    return crud.create_interaction(db, interaction)


@app.get("/interactions/{interaction_id}", response_model=schemas.InteractionResponse)
def get_single_interaction(interaction_id: int, db: Session = Depends(get_db)):
    interaction = db.query(models.Interaction).filter(models.Interaction.id == interaction_id).first()
    return interaction

@app.get("/interactions", response_model=list[schemas.InteractionResponse])
def read_interactions(db: Session = Depends(get_db)):
    return crud.get_interactions(db)


@app.delete("/interactions/{interaction_id}")
def delete_interaction(interaction_id: int, db: Session = Depends(get_db)):
    interaction = db.query(models.Interaction).filter(models.Interaction.id == interaction_id).first()
    
    if interaction:
        db.delete(interaction)
        db.commit()
        return {"message": "Interaction deleted successfully"}
    
    return {"error": "Interaction not found"}


@app.put("/interactions/{interaction_id}", response_model=schemas.InteractionResponse)
def update_interaction(interaction_id: int, updated_data: schemas.InteractionCreate, db: Session = Depends(get_db)):
    interaction = db.query(models.Interaction).filter(models.Interaction.id == interaction_id).first()

    if interaction:
        interaction.doctor_name = updated_data.doctor_name
        interaction.hospital = updated_data.hospital
        interaction.discussion = updated_data.discussion

        followup_text = f"""
Dear Dr. {updated_data.doctor_name},

I wanted to follow up on our discussion at {updated_data.hospital}.
As discussed: {updated_data.discussion}

Please let me know if you have any questions.

Best regards,
Medical Representative
"""

        interaction.followup = followup_text

        db.commit()
        db.refresh(interaction)
        return interaction

    return {"error": "Interaction not found"}


