import { Button } from "@headlessui/react";
import React, { useState } from "react";
import { MdClose, MdDehaze } from "react-icons/md";
import { Link } from "react-router-dom";
import { useMain } from "../../context/main/MainProvider";

export default function Drawer() {
  const { toggleDrawer, isDrawerOpen } = useMain();

  return (
    <div className="drawer-wrapper">
      <div
        className={`h-full w-full max-w-md overflow-visible flex-col bg-bg items-stretch justify-stretch fixed transition-all duration-1000 ${
          isDrawerOpen ? "left-0 flex" : "left-[-500px]"
        } top-0 xl:left-0 xl:flex xl:relative xl:w-[22%] xl:min-w-sm xl:max-w-lg`}
      >
        <div className={`close absolute right-5 top-3 xl:hidden`}>
          <Button
            className={"p-2 rounded-sm hover:cursor-pointer bg-bg-light"}
            onClick={() => {
              toggleDrawer();
            }}
          >
            {isDrawerOpen ? <MdClose /> : <MdDehaze />}
          </Button>
        </div>
        <div className="p-6">
          <div>Expense Track kar</div>
        </div>
        <div className="flex flex-col items-center justify-center gap-4 p-3 pl-5 pr-5">
          <div className="w-full">
            <Link to={"/dashboard"} className="bg-bg w-full inline-block p-3 border rounded-md border-border-muted hover:border-border hover:bg-bg-light" onClick={()=>toggleDrawer()}>
              Dashboard
            </Link>
          </div>
          <div className="w-full">
            <Link to={"/dashboard/expenses"} className="bg-bg w-full inline-block p-3 border rounded-md border-border-muted hover:border-border hover:bg-bg-light" onClick={()=>toggleDrawer()}>
              Expenses
            </Link>
          </div>
          <div className="w-full">
            <Link to={""} className="bg-bg w-full inline-block p-3 border rounded-md border-border-muted hover:border-border hover:bg-bg-light" onClick={()=>toggleDrawer()}>
              Incomes
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DrawerToggler() {
  const { toggleDrawer, isDrawerOpen } = useMain();

  return (
    <div className="drawer-toggler xl:hidden">
        <Button
          className={"p-2 rounded-sm hover:cursor-pointer bg-bg-light"}
          onClick={() => {
            toggleDrawer();
          }}
        >
          {isDrawerOpen ? <MdClose /> : <MdDehaze />}
        </Button>
      </div>
  )
}
