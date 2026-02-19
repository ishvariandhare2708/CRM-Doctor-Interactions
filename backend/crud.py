from sqlalchemy.orm import Session
import models
import schemas


def create_interaction(db: Session, interaction: schemas.InteractionCreate):
    followup_text = f"""
Dear Dr. {interaction.doctor_name},

I wanted to follow up on our discussion at {interaction.hospital}.
As discussed: {interaction.discussion}

Please let me know if you have any questions.

Best regards,
Medical Representative
"""

    db_interaction = models.Interaction(
        doctor_name=interaction.doctor_name,
        hospital=interaction.hospital,
        discussion=interaction.discussion,
        followup=followup_text
    )

    db.add(db_interaction)
    db.commit()
    db.refresh(db_interaction)
    return db_interaction


def get_interactions(db: Session):
    return db.query(models.Interaction).all()

