import React, { useState } from 'react'
import { FaXmark } from 'react-icons/fa6'

export default function Modal({
    open,
    onClose,
    width,
    height,
    children
}) {
    const handleOuterClick = (e) => {
        const dialogCore = document.querySelector(".modal-core");

        if (!dialogCore.contains(e.target)) {
            onClose();
        }
    }

  return (
    <div className={`fixed top-0 left-0 w-full h-full bg-black/40 backdrop-blur-xs items-center justify-center ${open?'flex':'hidden'}`} onClick={handleOuterClick}>
      <div className={`modal-core flex flex-col rounded-xl relative border bg-bg-light border-border pt-4 pb-4 shadow w-1/2 h-4/5 w-[${width}] h-[${height}]`}>
        {children}
      </div>
    </div>
  )
}

export function ModalHeader({children}) {
    return (
        <div className="modal-header border-b border-border pb-3 pl-4 pr-8">
            {children}
        </div>
    )
}
export function ModalFooter({children}) {
    return (
        <div className="modal-footer border-t border-border pt-3 pl-4 pr-8">
            {children}
        </div>
    )
}
export function ModalContent({children}) {
    return (
        <div className="flex flex-col grow modal-content max-h-[500px] overflow-y-auto p-8">
            {children}
        </div>
    )
}
