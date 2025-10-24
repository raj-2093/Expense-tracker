import { useState } from 'react'
import { DrawerToggler } from '../drawer/Drawer'

// const callsToAction = [
//   { name: 'Watch demo', href: '#', icon: PlayCircleIcon },
//   { name: 'Contact sales', href: '#', icon: PhoneIcon },
// ]

export default function Header() {

  return (
    <header className="bg-bg h-16 flex items-center justify-start p-2 pl-5 pr-5 xl:hidden">
      <div>
        <DrawerToggler/>
      </div>
    </header>
  )
}
