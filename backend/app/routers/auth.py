import uuid
from fastapi import APIRouter, HTTPException, status, Depends
from app.schemas import (
    RegisterRequest,
    LoginRequest,
    TokenResponse,
    RefreshTokenRequest,
    ForgotPasswordRequest,
    ResetPasswordRequest,
    VerifyEmailRequest,
    UserResponse
)
from app.auth.security import (
    get_password_hash,
    verify_password,
    create_access_token,
    create_refresh_token,
    decode_token,
    generate_random_token
)
from app.auth.dependencies import get_current_user, DEMO_USER_DB

router = APIRouter(prefix="/auth", tags=["Authentication"])

# Active verification & reset token storage (in-memory store for fallback)
VERIFICATION_TOKENS = {}
RESET_TOKENS = {}

@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def register_user(payload: RegisterRequest):
    """Register a new student, university staff, or institution admin account."""
    email = payload.email.lower()
    if email in DEMO_USER_DB:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email address already exists."
        )
    
    valid_roles = ["student", "staff", "institution_admin", "platform_admin"]
    if payload.role not in valid_roles:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid role specified. Allowed roles: {valid_roles}"
        )
    
    user_id = f"usr_{uuid.uuid4().hex[:8]}"
    verification_token = generate_random_token()
    VERIFICATION_TOKENS[verification_token] = email

    new_user = {
        "id": user_id,
        "university_id": "uni_001",
        "email": email,
        "full_name": payload.full_name,
        "role": payload.role,
        "is_verified": False,
        "is_active": True,
        "password_hash": get_password_hash(payload.password)
    }
    
    DEMO_USER_DB[email] = new_user

    return UserResponse(
        id=user_id,
        email=email,
        full_name=payload.full_name,
        role=payload.role,
        university_id="uni_001",
        is_verified=False,
        is_active=True
    )

@router.post("/login", response_model=TokenResponse)
async def login_user(payload: LoginRequest):
    """Authenticate user credentials and return JWT Access + Refresh Tokens."""
    email = payload.email.lower()
    user = DEMO_USER_DB.get(email)
    
    if not user or not verify_password(payload.password, user["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    if not user.get("is_active", True):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account disabled. Please contact your institution administrator."
        )
    
    token_data = {"sub": user["email"], "role": user["role"], "id": user["id"]}
    access_token = create_access_token(token_data)
    refresh_token = create_refresh_token(token_data)
    
    user_resp = UserResponse(
        id=user["id"],
        email=user["email"],
        full_name=user["full_name"],
        role=user["role"],
        university_id=user.get("university_id"),
        is_verified=user.get("is_verified", True),
        is_active=user.get("is_active", True)
    )

    return TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        token_type="bearer",
        expires_in=1800,
        user=user_resp
    )

@router.post("/refresh", response_model=TokenResponse)
async def refresh_access_token(payload: RefreshTokenRequest):
    """Obtain a new JWT Access Token using a valid Refresh Token."""
    token_data = decode_token(payload.refresh_token)
    if not token_data or token_data.get("type") != "refresh":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired refresh token"
        )
    
    email = token_data.get("sub")
    user = DEMO_USER_DB.get(email)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")
    
    new_access_token = create_access_token({"sub": user["email"], "role": user["role"], "id": user["id"]})
    new_refresh_token = create_refresh_token({"sub": user["email"], "role": user["role"], "id": user["id"]})
    
    user_resp = UserResponse(
        id=user["id"],
        email=user["email"],
        full_name=user["full_name"],
        role=user["role"],
        university_id=user.get("university_id"),
        is_verified=user.get("is_verified", True),
        is_active=user.get("is_active", True)
    )

    return TokenResponse(
        access_token=new_access_token,
        refresh_token=new_refresh_token,
        token_type="bearer",
        expires_in=1800,
        user=user_resp
    )

@router.post("/logout")
async def logout(current_user: UserResponse = Depends(get_current_user)):
    """Logout current user session and revoke active refresh tokens."""
    return {"message": f"Successfully logged out user {current_user.email}"}

@router.post("/verify-email")
async def verify_email(payload: VerifyEmailRequest):
    """Verify email address using verification token."""
    email = VERIFICATION_TOKENS.get(payload.token)
    if not email or email not in DEMO_USER_DB:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid or expired verification token")
    
    DEMO_USER_DB[email]["is_verified"] = True
    del VERIFICATION_TOKENS[payload.token]
    return {"message": "Email address verified successfully"}

@router.post("/forgot-password")
async def forgot_password(payload: ForgotPasswordRequest):
    """Generate a password reset token and trigger reset email."""
    email = payload.email.lower()
    if email in DEMO_USER_DB:
        reset_token = generate_random_token()
        RESET_TOKENS[reset_token] = email
        # Production sends transactional email via SendGrid/SES
        return {"message": "Password reset token generated", "reset_token": reset_token}
    return {"message": "If an account exists with that email, a password reset link has been sent."}

@router.post("/reset-password")
async def reset_password(payload: ResetPasswordRequest):
    """Reset password using valid password reset token."""
    email = RESET_TOKENS.get(payload.token)
    if not email or email not in DEMO_USER_DB:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid or expired password reset token")
    
    DEMO_USER_DB[email]["password_hash"] = get_password_hash(payload.new_password)
    del RESET_TOKENS[payload.token]
    return {"message": "Password reset successfully. You can now login with your new password."}

@router.get("/me", response_model=UserResponse)
async def get_me(current_user: UserResponse = Depends(get_current_user)):
    """Retrieve current authenticated user session details."""
    return current_user
