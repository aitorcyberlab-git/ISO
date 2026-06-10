import logging
from typing import List, Optional

from core.database import get_db
from dependencies.auth import get_bearer_token
from core.auth import decode_access_token, AccessTokenError
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from services.local_auth import LocalAuthService
from sqlalchemy.ext.asyncio import AsyncSession

router = APIRouter(prefix="/api/v1/local-auth", tags=["local-auth"])
logger = logging.getLogger(__name__)


# --- Schemas ---

class LoginRequest(BaseModel):
    username: str
    password: str


class LoginResponse(BaseModel):
    token: str
    user: "UserOut"


class UserOut(BaseModel):
    id: int
    username: str
    display_name: Optional[str] = None
    email: Optional[str] = None
    role: str
    is_active: bool

    class Config:
        from_attributes = True


class CreateUserRequest(BaseModel):
    username: str
    password: str
    display_name: Optional[str] = ""
    email: Optional[str] = ""
    role: Optional[str] = "user"


class UpdateUserRequest(BaseModel):
    display_name: Optional[str] = None
    email: Optional[str] = None
    role: Optional[str] = None
    is_active: Optional[bool] = None
    password: Optional[str] = None


# --- Helpers ---

async def get_local_current_user(token: str = Depends(get_bearer_token)):
    """Validate token and ensure it's a local auth token."""
    try:
        payload = decode_access_token(token)
    except AccessTokenError as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail=exc.message)

    auth_type = payload.get("auth_type")
    if auth_type != "local":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid authentication type")

    return payload


async def get_local_admin_user(payload: dict = Depends(get_local_current_user)):
    """Ensure current local user is admin."""
    if payload.get("role") != "admin":
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Admin access required")
    return payload


# --- Endpoints ---

@router.post("/login", response_model=LoginResponse)
async def login(data: LoginRequest, db: AsyncSession = Depends(get_db)):
    """Authenticate with username and password."""
    service = LocalAuthService(db)
    user = await service.authenticate(data.username, data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
        )
    token = await service.issue_token(user)
    return LoginResponse(
        token=token,
        user=UserOut(
            id=user.id,
            username=user.username,
            display_name=user.display_name,
            email=user.email,
            role=user.role,
            is_active=user.is_active,
        ),
    )


@router.get("/me")
async def get_me(
    payload: dict = Depends(get_local_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Get current local user info."""
    service = LocalAuthService(db)
    # Extract user id from sub (format: local_<id>)
    sub = payload.get("sub", "")
    user_id_str = sub.replace("local_", "") if sub.startswith("local_") else sub
    try:
        user_id = int(user_id_str)
    except (ValueError, TypeError):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")

    user = await service.get_user_by_id(user_id)
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

    return UserOut(
        id=user.id,
        username=user.username,
        display_name=user.display_name,
        email=user.email,
        role=user.role,
        is_active=user.is_active,
    )


@router.get("/users", response_model=List[UserOut])
async def list_users(
    _admin: dict = Depends(get_local_admin_user),
    db: AsyncSession = Depends(get_db),
):
    """List all users (admin only)."""
    service = LocalAuthService(db)
    users = await service.get_all_users()
    return [
        UserOut(
            id=u.id,
            username=u.username,
            display_name=u.display_name,
            email=u.email,
            role=u.role,
            is_active=u.is_active,
        )
        for u in users
    ]


@router.post("/users", response_model=UserOut, status_code=status.HTTP_201_CREATED)
async def create_user(
    data: CreateUserRequest,
    _admin: dict = Depends(get_local_admin_user),
    db: AsyncSession = Depends(get_db),
):
    """Create a new user (admin only)."""
    service = LocalAuthService(db)
    try:
        user = await service.create_user(
            username=data.username,
            password=data.password,
            display_name=data.display_name or "",
            email=data.email or "",
            role=data.role or "user",
        )
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))

    return UserOut(
        id=user.id,
        username=user.username,
        display_name=user.display_name,
        email=user.email,
        role=user.role,
        is_active=user.is_active,
    )


@router.put("/users/{user_id}", response_model=UserOut)
async def update_user(
    user_id: int,
    data: UpdateUserRequest,
    _admin: dict = Depends(get_local_admin_user),
    db: AsyncSession = Depends(get_db),
):
    """Update a user (admin only)."""
    service = LocalAuthService(db)
    user = await service.update_user(
        user_id=user_id,
        display_name=data.display_name,
        email=data.email,
        role=data.role,
        is_active=data.is_active,
        password=data.password,
    )
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

    return UserOut(
        id=user.id,
        username=user.username,
        display_name=user.display_name,
        email=user.email,
        role=user.role,
        is_active=user.is_active,
    )


@router.delete("/users/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_user(
    user_id: int,
    _admin: dict = Depends(get_local_admin_user),
    db: AsyncSession = Depends(get_db),
):
    """Delete a user (admin only)."""
    service = LocalAuthService(db)
    try:
        deleted = await service.delete_user(user_id)
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    if not deleted:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")