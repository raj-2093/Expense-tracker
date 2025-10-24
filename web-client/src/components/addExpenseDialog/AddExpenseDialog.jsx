import React, { useState } from "react";
import Modal, { ModalContent, ModalFooter, ModalHeader } from "../modal/Modal";
import InputField from "../input/InputField";

export default function AddExpenseDialog({
  openAddExpenseDialog,
  handleCloseAddExpenseDialog,
}) {
  const [expenseFields, setExpenseFields] = useState({
    icon: "",
    category: "",
    date: new Date(),
    amount: "",
  });

  const onChange = (e, stateKey) => {
    console.log(`rj_ onChange > statekey - ${stateKey}`);
    setFormValues((val) => {
      let obj = { ...val };
      obj[stateKey] = e.target.value;
      return obj;
    });
  };

  const handleAddExpense = (e) => {
    
  }

  return (
    <Modal open={openAddExpenseDialog} onClose={handleCloseAddExpenseDialog}>
      <ModalHeader>
        <h2 className="modal-title">Add Expense</h2>
      </ModalHeader>
      <ModalContent>
        <div className="flex flex-col gap-3">
          <InputField
            placeholder={"Icon"}
            type={"text"}
            value={expenseFields.icon}
            onChange={(e) => onChange(e, "icon")}
          />
          <InputField
            placeholder={"Category"}
            type={"text"}
            value={expenseFields.category}
            onChange={(e) => onChange(e, "date")}
          />
          <InputField
            placeholder={"Date"}
            type={"text"}
            value={expenseFields.date.toDateString()}
            onChange={(e) => onChange(e, "date")}
          />
          <InputField
            placeholder={"Amount"}
            type={"text"}
            value={expenseFields.amount}
            onChange={(e) => onChange(e, "amount")}
          />
        </div>
      </ModalContent>
      <ModalFooter>
        <div className="flex gap-2 items-center justify-end">
          <button className="btn-primary" onClick={handleAddExpense}>Add</button>
          <button className="btn-primary" onClick={handleCloseAddExpenseDialog}>
            Cancel
          </button>
        </div>
      </ModalFooter>
    </Modal>
  );
}
