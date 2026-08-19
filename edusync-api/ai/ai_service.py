from ollama import chat
from .prompts import SYSTEM_PROMPT


def format_tasks(tasks):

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

    return tasks_text


def analyze_tasks(tasks_text):

    response = chat(

        model="llama3.1:8b",

        messages=[

            {
                "role": "system",
                "content": SYSTEM_PROMPT
            },

            {
                "role": "user",
                "content":
                f"""
Estas son las tareas del usuario:

{tasks_text}

Analízalas.
"""
            }

        ]

    )

    return response["message"]["content"]


def create_task_plan(tasks_text):

    response = chat(

        model="llama3.1:8b",

        messages=[

            {
                "role": "system",
                "content": """
Eres EduSync AI.

Organiza las tareas del usuario.

Crea un plan de trabajo.

Ordena las tareas por prioridad.

Explica qué debe hacer primero.

No inventes tareas.

Responde únicamente en español.
"""
            },

            {
                "role": "user",
                "content":
                f"""
Estas son mis tareas:

{tasks_text}

Haz un plan de acción para hoy.
"""
            }

        ]

    )

    return response["message"]["content"]