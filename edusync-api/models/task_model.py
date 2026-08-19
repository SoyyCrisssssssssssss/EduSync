from pydantic import BaseModel
from typing import Optional

class Task(BaseModel):
    title: str
    description: Optional[str] = ""
    completed: Optional[bool] = False
    dueDate: Optional[str] = None
    priority: Optional[str] = "Media"
    category: Optional[str] = "Personal"


class TaskUpdate(BaseModel):

    title: Optional[str] = None
    description: Optional[str] = None
    completed: Optional[bool] = None
    priority: Optional[str] = None
    dueDate: Optional[str] = None
    category: Optional[str] = None