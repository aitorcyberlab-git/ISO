import logging
from datetime import datetime, timezone

from sqlalchemy import delete, func, select
from sqlalchemy.ext.asyncio import AsyncSession

from core.database import Base
from models.companies import Companies

logger = logging.getLogger(__name__)


class CompaniesService:
    """Service for managing companies CRUD operations."""

    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_list(
        self,
        skip: int = 0,
        limit: int = 20,
        query_dict: dict = None,
        sort: str = None,
        user_id: str = None,
    ):
        """Get a paginated list of companies with optional filtering and sorting."""
        stmt = select(Companies)

        if user_id:
            stmt = stmt.where(Companies.user_id == user_id)

        if query_dict:
            for field, value in query_dict.items():
                if hasattr(Companies, field) and value is not None:
                    col = getattr(Companies, field)
                    if isinstance(value, dict):
                        for op, val in value.items():
                            if op == "eq":
                                stmt = stmt.where(col == val)
                            elif op == "like":
                                stmt = stmt.where(col.ilike(f"%{val}%"))
                            elif op == "in":
                                stmt = stmt.where(col.in_(val))
                    else:
                        stmt = stmt.where(col == value)

        # Sorting
        if sort:
            if sort.startswith("-"):
                field_name = sort[1:]
                if hasattr(Companies, field_name):
                    stmt = stmt.order_by(getattr(Companies, field_name).desc())
            else:
                if hasattr(Companies, sort):
                    stmt = stmt.order_by(getattr(Companies, sort))
        else:
            stmt = stmt.order_by(Companies.id.desc())

        # Count
        count_stmt = select(func.count()).select_from(stmt.subquery())
        total_result = await self.db.execute(count_stmt)
        total = total_result.scalar() or 0

        # Pagination
        stmt = stmt.offset(skip).limit(limit)
        result = await self.db.execute(stmt)
        items = result.scalars().all()

        return {
            "items": items,
            "total": total,
            "skip": skip,
            "limit": limit,
        }

    async def get_by_id(self, item_id: int, user_id: str = None):
        """Get a single company by ID."""
        stmt = select(Companies).where(Companies.id == item_id)
        if user_id:
            stmt = stmt.where(Companies.user_id == user_id)
        result = await self.db.execute(stmt)
        return result.scalar_one_or_none()

    async def create(self, data: dict, user_id: str = None):
        """Create a new company."""
        now = datetime.now(timezone.utc)
        data["user_id"] = user_id or ""
        data["created_at"] = now
        data["updated_at"] = now
        item = Companies(**data)
        self.db.add(item)
        await self.db.commit()
        await self.db.refresh(item)
        return item

    async def update(self, item_id: int, data: dict, user_id: str = None):
        """Update an existing company."""
        stmt = select(Companies).where(Companies.id == item_id)
        if user_id:
            stmt = stmt.where(Companies.user_id == user_id)
        result = await self.db.execute(stmt)
        item = result.scalar_one_or_none()

        if not item:
            return None

        data["updated_at"] = datetime.now(timezone.utc)
        for key, value in data.items():
            if hasattr(item, key) and value is not None:
                setattr(item, key, value)

        await self.db.commit()
        await self.db.refresh(item)
        return item

    async def delete(self, item_id: int, user_id: str = None):
        """Delete a company by ID."""
        stmt = select(Companies).where(Companies.id == item_id)
        if user_id:
            stmt = stmt.where(Companies.user_id == user_id)
        result = await self.db.execute(stmt)
        item = result.scalar_one_or_none()

        if not item:
            return False

        await self.db.delete(item)
        await self.db.commit()
        return True