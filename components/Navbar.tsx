import { SignedIn, UserButton } from '@clerk/nextjs'

import Image from 'next/image'
import Link from 'next/link'
import MobileNav from './MobileNav'
import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex flex-between fixed z-50 w-full bg-dark-1 px-6 py-4 lg:px-10'>
      <Link href="/" className='flex items-center'>
        <Image
          src="/icons/baselogo2.png"
          width={32}
          height={32}
          alt='base logo'
          className='max-sm:size-16'
        />
      </Link>

      <div className='flex-between gap-5'>
        <SignedIn>
          <UserButton />
        </SignedIn>

        <MobileNav />
      </div>
    </nav>
  )
}

export default Navbar