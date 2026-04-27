from core.database import Base
from sqlalchemy import Column, DateTime, Integer, String


class Action_plans(Base):
    __tablename__ = "action_plans"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True, autoincrement=True, nullable=False)
    user_id = Column(String, nullable=False)
    audit_item_id = Column(String, nullable=False)
    section_name = Column(String, nullable=True)
    control_text = Column(String, nullable=False)
    audit_status = Column(String, nullable=True)
    action_description = Column(String, nullable=False)
    priority = Column(String, nullable=False)
    responsible = Column(String, nullable=True)
    deadline = Column(String, nullable=True)
    status = Column(String, nullable=False)
    notes = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), nullable=True)
    updated_at = Column(DateTime(timezone=True), nullable=True)