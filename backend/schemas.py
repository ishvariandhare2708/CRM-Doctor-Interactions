from pydantic import BaseModel

class InteractionCreate(BaseModel):
    doctor_name: str
    hospital: str
    discussion: str

class InteractionResponse(BaseModel):
    id: int
    doctor_name: str
    hospital: str
    discussion: str
    followup: str | None = None

    class Config:
        from_attributes = True

