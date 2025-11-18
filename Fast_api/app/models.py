
from sqlalchemy import Column, Integer, String, LargeBinary, DateTime
from database import Base

class Usuario(Base):
    __tablename__ = "usuarios"

    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(100))
    huella_template = Column(LargeBinary)
    created_at = Column(DateTime)
