import hashlib
import logging
import os
from datetime import datetime, timezone
from typing import Optional

from core.auth import create_access_token
from core.config import settings
from core.database import db_manager
from models.local_users import LocalUser
from sqlalchemy import select, delete
from sqlalchemy.ext.asyncio import AsyncSession

logger = logging.getLogger(__name__)

MASTER_USERNAME = "ADMINISTRATOR"
MASTER_PASSWORD = "@720167-Pcline+"


def hash_password(password: str) -> str:
    """Hash password using SHA-256 with salt."""
    salt = "iso27001_platform_salt_v1"
    return hashlib.sha256(f"{salt}{password}".encode()).hexdigest()


def verify_password(password: str, hashed: str) -> bool:
    """Verify password against hash."""
    return hash_password(password) == hashed


class LocalAuthService:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def authenticate(self, username: str, password: str) -> Optional[LocalUser]:
        """Authenticate a local user by username and password."""
        result = await self.db.execute(
            select(LocalUser).where(LocalUser.username == username, LocalUser.is_active == True)
        )
        user = result.scalar_one_or_none()
        if not user:
            return None
        if not verify_password(password, user.password_hash):
            return None
        # Update last login
        user.last_login = datetime.now(timezone.utc)
        await self.db.commit()
        await self.db.refresh(user)
        return user

    async def issue_token(self, user: LocalUser) -> str:
        """Issue a JWT token for a local user."""
        try:
            expires_minutes = int(getattr(settings, "jwt_expire_minutes", 480))
        except (TypeError, ValueError):
            expires_minutes = 480

        claims = {
            "sub": f"local_{user.id}",
            "email": user.email or "",
            "role": user.role,
            "name": user.display_name or user.username,
            "username": user.username,
            "auth_type": "local",
        }
        token = create_access_token(claims, expires_minutes=expires_minutes)
        return token

    async def create_user(
        self,
        username: str,
        password: str,
        display_name: str = "",
        email: str = "",
        role: str = "user",
    ) -> LocalUser:
        """Create a new local user."""
        # Check if username already exists
        result = await self.db.execute(
            select(LocalUser).where(LocalUser.username == username)
        )
        existing = result.scalar_one_or_none()
        if existing:
            raise ValueError(f"Username '{username}' already exists")

        user = LocalUser(
            username=username,
            password_hash=hash_password(password),
            display_name=display_name or username,
            email=email,
            role=role,
            is_active=True,
        )
        self.db.add(user)
        await self.db.commit()
        await self.db.refresh(user)
        return user

    async def update_user(
        self,
        user_id: int,
        display_name: Optional[str] = None,
        email: Optional[str] = None,
        role: Optional[str] = None,
        is_active: Optional[bool] = None,
        password: Optional[str] = None,
    ) -> Optional[LocalUser]:
        """Update an existing local user."""
        result = await self.db.execute(
            select(LocalUser).where(LocalUser.id == user_id)
        )
        user = result.scalar_one_or_none()
        if not user:
            return None

        if display_name is not None:
            user.display_name = display_name
        if email is not None:
            user.email = email
        if role is not None:
            user.role = role
        if is_active is not None:
            user.is_active = is_active
        if password is not None:
            user.password_hash = hash_password(password)

        await self.db.commit()
        await self.db.refresh(user)
        return user

    async def delete_user(self, user_id: int) -> bool:
        """Delete a local user (cannot delete master admin)."""
        result = await self.db.execute(
            select(LocalUser).where(LocalUser.id == user_id)
        )
        user = result.scalar_one_or_none()
        if not user:
            return False
        if user.username == MASTER_USERNAME:
            raise ValueError("Cannot delete the master administrator account")
        await self.db.delete(user)
        await self.db.commit()
        return True

    async def get_all_users(self) -> list:
        """Get all local users."""
        result = await self.db.execute(
            select(LocalUser).order_by(LocalUser.id)
        )
        return list(result.scalars().all())

    async def get_user_by_id(self, user_id: int) -> Optional[LocalUser]:
        """Get a user by ID."""
        result = await self.db.execute(
            select(LocalUser).where(LocalUser.id == user_id)
        )
        return result.scalar_one_or_none()


async def seed_master_user():
    """Seed the master ADMINISTRATOR user if it doesn't exist."""
    if "MGX_IGNORE_INIT_DB" in os.environ:
        logger.info("Ignore seeding master user (MGX_IGNORE_INIT_DB is set)")
        return

    try:
        async with db_manager.async_session_maker() as db:
            result = await db.execute(
                select(LocalUser).where(LocalUser.username == MASTER_USERNAME)
            )
            existing = result.scalar_one_or_none()
            if not existing:
                master = LocalUser(
                    username=MASTER_USERNAME,
                    password_hash=hash_password(MASTER_PASSWORD),
                    display_name="Administrador",
                    email="admin@platform.local",
                    role="admin",
                    is_active=True,
                )
                db.add(master)
                await db.commit()
                logger.info("Master ADMINISTRATOR user seeded successfully")
            else:
                logger.info("Master ADMINISTRATOR user already exists")
    except Exception as e:
        logger.error(f"Failed to seed master user: {e}")