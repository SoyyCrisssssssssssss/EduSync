from fastapi import HTTPException
from fastapi import Depends
from fastapi import FastAPI
from database import db
from models.user import User
from fastapi.middleware.cors import CORSMiddleware
from models.task_model import Task
from models.task_model import TaskUpdate
from bson import ObjectId
from ai.ai_service import analyze_tasks
from datetime import datetime, timezone
from pydantic import BaseModel
from auth.auth_handler import (
    hash_password,
    create_token,
    verify_password,
    verify_token
)

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/register")
def register(user: User):

    existing_user = db.users.find_one({
        "email": user.email
    })

    if existing_user:

        return {
            "error": "Email ya registrado"
        }

    hashed_password = hash_password(
        user.password
    )

    user_dict = user.dict()

    user_dict["password"] = hashed_password

    db.users.insert_one(user_dict)

    return {
        "message": "Usuario registrado"
    }

@app.post("/login")
def login(data: dict):

    user = db.users.find_one({
        "email": data["email"]
    })
    if not user:

        raise HTTPException(
            status_code=401,
            detail="Usuario no encontrado"
    )

     

    valid_password = verify_password(
        data["password"],
        user["password"]
    )

    if not valid_password:

        raise HTTPException(
            status_code=401,
            detail="Password incorrecto"
        )

    token = create_token({
        "email": user["email"]
    })

    return {
        "token": token
    }
@app.get("/profile")
def profile(
    payload: dict = Depends(verify_token)
):

    user = db.users.find_one(
        {
            "email": payload["email"]
        },
        {
            "password": 0
        }
        )

    if not user:

        raise HTTPException(
            status_code=404,
            detail="Usuario no encontrado"
        )

    user["_id"] = str(user["_id"])

    return user

class ProfileUpdate(BaseModel):
    name: str
    age: int


@app.put("/profile")
def update_profile(
    data: ProfileUpdate,
    payload: dict = Depends(verify_token)
):

    db.users.update_one(
        {
            "email": payload["email"]
        },
        {
            "$set": {
                "name": data.name,
                "age": data.age
            }
        }
    )

    return {
        "message": "Perfil actualizado"
    }

@app.post("/tasks")
def create_task(
    task: Task,
    payload: dict = Depends(verify_token)
):

    new_task = {
        "title": task.title,
        "completed": False,
        "owner": payload["email"],
        "priority": task.priority,
        "dueDate": task.dueDate,
        "createdAt": datetime.now(timezone.utc).isoformat(),
        "description": task.description,
        "category": task.category,
        
    }

    result = db.tasks.insert_one(new_task)

    new_task["_id"] = str(result.inserted_id)

    return new_task
    
@app.get("/tasks")
def get_tasks(
    payload: dict = Depends(verify_token)
):

    user_tasks = list(
        db.tasks.find(
            {
                "owner": payload["email"]
            }
        )
    )

    for task in user_tasks:
        task["_id"] = str(task["_id"])

    return user_tasks
@app.put("/tasks/{task_id}")
def update_task(
    task_id: str,
    task: TaskUpdate,
    payload: dict = Depends(verify_token)
):

    db.tasks.update_one(
        {
            "_id": ObjectId(task_id),
            "owner": payload["email"]
        },
        {
            "$set": {
                "title": task.title,
                "description": task.description,
                "completed": task.completed,
                "priority": task.priority,
                "category": task.category
            }
        }
    )

    updated_task = db.tasks.find_one(
        {
            "_id": ObjectId(task_id)
        }
    )

    updated_task["_id"] = str(updated_task["_id"])

    return updated_task

@app.delete("/tasks/{task_id}")
def delete_task(
    task_id: str,
    payload: dict = Depends(verify_token)
):

    db.tasks.delete_one(
        {
            "_id": ObjectId(task_id),
            "owner": payload["email"]
        }
    )

    return {
        "message": "Tarea eliminada"
    }

@app.post("/ai/analyze")
def analyze_tasks_endpoint(
    payload: dict = Depends(verify_token)
):

    tasks = list(
        db.tasks.find(
            {
                "owner": payload["email"]
            },
            {
                "_id": 0,
                "owner": 0
            }
        )
    )

    if len(tasks) == 0:
        return {
            "analysis": "No tienes tareas registradas."
        }

    tasks_text = ""
    for i, task in enumerate(tasks, start=1):
        tasks_text += f"""
Tarea {i}
Título: {task.get("title")}
Descripción: {task.get("description")}
Prioridad: {task.get("priority")}
Categoría: {task.get("category")}
Completada: {"Sí" if task.get("completed") else "No"}

"""

    analysis = analyze_tasks(tasks_text)

    return {
        "analysis": analysis
    }

