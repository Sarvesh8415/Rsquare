from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import logging

logging.basicConfig(level=logging.INFO)

app = FastAPI()

origins = ["http://localhost:3000"]   

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

 
expenses = []
expense_id_counter = 1
 
class Expense(BaseModel):
    amount: float
    category: str
    date: str   

class ExpenseOut(Expense):
    id: int

@app.get("/expenses", response_model=List[ExpenseOut])
def get_expenses():
    return expenses


@app.get("/expenses/summary")
def summary():
    total = sum(e["amount"] for e in expenses)
    breakdown = {}
    for e in expenses:
        breakdown[e["category"]] = breakdown.get(e["category"], 0) + e["amount"]
    return {"total": total, "breakdown": breakdown}


@app.post("/expenses", response_model=ExpenseOut)
def add_expense(expense: Expense):
    global expense_id_counter
    new_expense = {"id": expense_id_counter, **expense.dict()}
    expenses.append(new_expense)
    expense_id_counter += 1

    logging.info(f"Current Expenses: {expenses}")

    return new_expense


@app.get("/")
def root():
    return {"message": "Expense Tracker Backend is running!"}
