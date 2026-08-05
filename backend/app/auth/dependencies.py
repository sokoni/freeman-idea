from typing import List
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from app.auth.security import decode_token
from app.schemas import UserResponse

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login")

# In-memory store for registered users fallback (replaces DB queries when standalone)
DEMO_USER_DB = {
    "student@state.edu": {
        "id": "std_101",
        "university_id": "uni_001",
        "email": "student@state.edu",
        "full_name": "Jordan Davis",
        "role": "student",
        "is_verified": True,
        "is_active": True,
        "password_hash": "$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeg6Lruj3vjPGga31lW" # "password123"
    },
    "staff@state.edu": {
        "id": "stf_202",
        "university_id": "uni_001",
        "email": "staff@state.edu",
        "full_name": "Dr. Sarah Jenkins",
        "role": "staff",
        "is_verified": True,
        "is_active": True,
        "password_hash": "$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeg6Lruj3vjPGga31lW"
    },
    "admin@state.edu": {
        "id": "adm_303",
        "university_id": "uni_001",
        "email": "admin@state.edu",
        "full_name": "Dean Robert Vance",
        "role": "institution_admin",
        "is_verified": True,
        "is_active": True,
        "password_hash": "$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeg6Lruj3vjPGga31lW"
    },
    "sysadmin@pathway.ai": {
        "id": "sys_404",
        "university_id": None,
        "email": "sysadmin@pathway.ai",
        "full_name": "Platform Administrator",
        "role": "platform_admin",
        "is_verified": True,
        "is_active": True,
        "password_hash": "$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeg6Lruj3vjPGga31lW"
    }
}

async def get_current_user(token: str = Depends(oauth2_scheme)) -> UserResponse:
    """Extract and verify current user from OAuth2 JWT token."""
    payload = decode_token(token)
    if not payload or payload.get("type") != "access":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired authentication token",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    email = payload.get("sub")
    if not email or email not in DEMO_USER_DB:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User session invalid or user deleted",
        )
    
    user_dict = DEMO_USER_DB[email]
    return UserResponse(
        id=user_dict["id"],
        email=user_dict["email"],
        full_name=user_dict["full_name"],
        role=user_dict["role"],
        university_id=user_dict.get("university_id"),
        is_verified=user_dict["is_verified"],
        is_active=user_dict["is_active"]
    )

def require_roles(allowed_roles: List[str]):
    """Role-Based Access Control (RBAC) dependency factory."""
    async def role_checker(current_user: UserResponse = Depends(get_current_user)) -> UserResponse:
        if current_user.role not in allowed_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Access denied. Requires one of roles: {allowed_roles}",
            )
        return current_user
    return role_checker
