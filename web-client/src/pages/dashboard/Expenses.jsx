import React, { useState } from "react";
import { AiOutlineFall, AiOutlineRise } from "react-icons/ai";
import { Bar, BarChart, XAxis, YAxis } from "recharts";
import Modal, { ModalContent, ModalFooter, ModalHeader } from "../../components/modal/Modal";
import InputField from "../../components/input/InputField";
import { Listbox } from "@headlessui/react";
import AddExpenseDialog from "../../components/addExpenseDialog/AddExpenseDialog";

export default function Expenses() {
  const [openAddExpenseDialog, setOpenAddExpenseDialog] = useState(false);

  const handleCloseAddExpenseDialog = () => {
    setOpenAddExpenseDialog(false);
  };

  const handleOpenAddExpenseDialog = () => {
    setOpenAddExpenseDialog(true);
  };

  const data = [
    {
      icon: "😋",
      category: "Lunch",
      date: "15 October 2025",
      amount: {
        currency: "$",
        value: "100",
      },
    },
    {
      icon: "😍",
      category: "Coffee",
      date: "16 October 2025",
      amount: {
        currency: "$",
        value: "200",
      },
    },
    {
      icon: "😍",
      category: "Coffee",
      date: "17 October 2025",
      amount: {
        currency: "$",
        value: "200",
      },
    },
    {
      icon: "😍",
      category: "Movie",
      date: "18 October 2025",
      amount: {
        currency: "$",
        value: "200",
      },
    },
    {
      icon: "😍",
      category: "Coffee",
      date: "16 October 2025",
      amount: {
        currency: "$",
        value: "200",
      },
    },
    {
      icon: "😍",
      category: "Coffee",
      date: "16 October 2025",
      amount: {
        currency: "$",
        value: "200",
      },
    },
    {
      icon: "😍",
      category: "Coffee",
      date: "16 October 2025",
      amount: {
        currency: "$",
        value: "200",
      },
    },
    {
      icon: "😍",
      category: "Coffee",
      date: "16 October 2025",
      amount: {
        currency: "$",
        value: "200",
      },
    },
    {
      icon: "😍",
      category: "Coffee",
      date: "16 October 2025",
      amount: {
        currency: "$",
        value: "200",
      },
    },
    {
      icon: "😍",
      category: "Coffee",
      date: "16 October 2025",
      amount: {
        currency: "$",
        value: "200",
      },
    },
    {
      icon: "😍",
      category: "Coffee",
      date: "16 October 2025",
      amount: {
        currency: "$",
        value: "200",
      },
    },
    {
      icon: "😍",
      category: "Coffee",
      date: "16 October 2025",
      amount: {
        currency: "$",
        value: "200",
      },
    },
    {
      icon: "😍",
      category: "Coffee",
      date: "16 October 2025",
      amount: {
        currency: "$",
        value: "200",
      },
    },
    {
      icon: "😍",
      category: "Coffee",
      date: "16 October 2025",
      amount: {
        currency: "$",
        value: "200",
      },
    },
    {
      icon: "😍",
      category: "Coffee",
      date: "16 October 2025",
      amount: {
        currency: "$",
        value: "200",
      },
    },
  ];

  return (
    <>
      <section>
        <h2 className="text-4xl">Expenses</h2>
      </section>

      <section className="expense-graph pt-3 pb-3">
        <div className="graph-core"></div>
      </section>

      <section className="expenses-list pt-3 pb-3 flex flex-col gap-5">
        <div className=""></div>

        <div className="grid grid-rows-8 grid-cols-2 grid-flow-col">
          {data.map((transaction) => {
            return (
              <div className="flex items-center gap-5 p-3 pl-4 pr-4 rounded-md w-full hover:cursor-pointer hover:bg-bg">
                <div className="icon">
                  <span className="inline-block bg-secondary p-2 rounded-md text-xl">
                    {transaction.icon}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="category">{transaction.category}</div>
                  <div className="date text-xs font-thin tracking-wide">
                    {transaction.date}
                  </div>
                </div>
                <div className="amount ml-auto flex gap-1 bg-bg-light p-1 pl-3 pr-3 rounded-md">
                  <span>
                    <span>{transaction.amount.currency}</span>
                    {transaction.amount.value}
                  </span>
                  {/* <AiOutlineRise className="text-2xl text-primary" /> */}
                  <AiOutlineFall className="text-2xl text-primary" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="show-more flex items-center justify-end">
          <button className="btn-primary">Show More</button>
        </div>
      </section>

      <button className="btn-primary" onClick={handleOpenAddExpenseDialog}>
        Add Expense
      </button>
      <AddExpenseDialog openAddExpenseDialog={openAddExpenseDialog} handleCloseAddExpenseDialog={handleCloseAddExpenseDialog} />
    </>
  );
}
