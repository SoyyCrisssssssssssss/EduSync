from passlib.context import CryptContext
from jose import jwt
from datetime import datetime, timedelta

from fastapi.security import OAuth2PasswordBearer
from fastapi import Depends, HTTPException

SECRET_KEY = "mi_clave_secreta"

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="login"
)

# HASH PASSWORD
def hash_password(password: str):

    return pwd_context.hash(password)

# VERIFY PASSWORD
def verify_password(
    plain_password,
    hashed_password
):

    return pwd_context.verify(
        plain_password,
        hashed_password
    )

# CREATE TOKEN
def create_token(data: dict):

    to_encode = data.copy()
    from datetime import datetime

    print(datetime.utcnow())

    expire = datetime.utcnow() + timedelta(days=365)

    to_encode.update({
        "exp": expire
    })

    token = jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm="HS256"
    )

    return token

# VERIFY TOKEN
def verify_token(
    token: str = Depends(oauth2_scheme)
):

    print("TOKEN RECIBIDO:", token)

    try:

        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=["HS256"]
        )

        print("PAYLOAD:", payload)

        return payload

    except Exception as e:

        print("ERROR JWT:", e)
        print("UTC ACTUAL:", datetime.utcnow())
        print("PAYLOAD:", payload)

        raise HTTPException(
            status_code=401,
            detail="Token inválido"
        )