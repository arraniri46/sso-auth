// 'use client'

// import {
//   Button,
//   Dropdown,
//   DropdownItem,
//   DropdownMenu,
//   DropdownTrigger,
//   Navbar,
//   NavbarBrand,
//   NavbarContent,
//   NavbarItem,
//   NavbarMenu,
//   NavbarMenuItem,
//   NavbarMenuToggle,
// } from '@heroui/react'
// import Link from 'next/link'
// import { useState } from 'react'
// import { NavLink, participantNavLinks, navlinks } from '@/data/navlink'
// import { usePathname } from 'next/navigation'
// import Logo from '../partials/logo'
// import { ThemeSwitcher } from '../partials/theme-switcher'
// import LangSwitcher from '../partials/lang-switcher'
// import ParticipantMenuDropdown from './participant-menu-dropdown'
// import { MeParticipant, UserResponse } from '@/interfaces/user/user-response'
// import Image from 'next/image'
// import { ApiResponse } from '@/interfaces/api-response'
// import { ArrowRight } from 'lucide-react'
// import { logout } from '@/app/[locale]/(auth)/auth/actions'
// import ssoSignOut from '@/libs/sso-signout'

// type Props = {
//   user?: MeParticipant | null
//   platformUser?: ApiResponse<UserResponse | null>
// }

// export default function NavbarGeneral({ user, platformUser }: Props) {
//   // states
//   const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)

//   // pathname
//   const pathname = usePathname()

//   // Check if user is authenticated
//   const isAuthenticated = user && !user.error

//   // Check if platform user is authenticated
//   const isPlatformUserAuthenticated = platformUser && !platformUser.error

//   // Determine which nav links to show based on authentication status
//   const currentNavLinks = isAuthenticated ? participantNavLinks : navlinks

//   return (
//     <Navbar
//       isMenuOpen={isMenuOpen}
//       onMenuOpenChange={setIsMenuOpen}
//       maxWidth='2xl'
//       height={'5rem'}
//       isBlurred
//       shouldHideOnScroll
//       className='bg-white/70 dark:bg-zinc-800/70'
//     >
//       <NavbarContent>
//         <NavbarMenuToggle
//           aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
//           className='lg:hidden'
//         />

//         <NavbarBrand>
//           <Link href={isAuthenticated ? '/' : '/'}>
//             <Logo />
//           </Link>
//         </NavbarBrand>
//         <div className='lg:hidden'>
//           <ThemeSwitcher />
//           <LangSwitcher />
//         </div>

//         {isPlatformUserAuthenticated ? (
//           <div className='lg:hidden'>
//             <Button
//               as={Link}
//               href='/admin'
//               color='primary'
//               endContent={<ArrowRight className='w-4' />}
//             >
//               Dashboard
//             </Button>
//           </div>
//         ) : (
//           <>
//             {isAuthenticated ? (
//               <div>
//                 <Dropdown className='lg:hidden' placement='bottom-end'>
//                   <DropdownTrigger className='lg:hidden'>
//                     <Image
//                       src={(() => {
//                         switch (user?.gender) {
//                           case 'MALE':
//                             return 'https://avatar.iran.liara.run/public/boy'
//                           case 'FEMALE':
//                             return 'https://avatar.iran.liara.run/public/girl'
//                           default:
//                             return 'https://avatar.iran.liara.run/public/'
//                         }
//                       })()}
//                       alt='Profile'
//                       width={42}
//                       height={42}
//                     />
//                   </DropdownTrigger>

//                   <DropdownMenu aria-label='Profile Actions' variant='flat'>
//                     <DropdownItem key='profile' className='h-14 gap-2' textValue='name'>
//                       <p className='font-semibold'>Signed in as</p>

//                       <p className='font-semibold'>{user?.full_name || '-'}</p>
//                     </DropdownItem>
//                     <DropdownItem
//                       onPress={async () => {
//                         await logout()

//                         await ssoSignOut()
//                       }}
//                       key='logout'
//                       color='danger'
//                       textValue='logout'
//                     >
//                       Log Out
//                     </DropdownItem>
//                   </DropdownMenu>
//                 </Dropdown>
//               </div>
//             ) : (
//               <div className='lg:hidden'>
//                 <Button as={Link} href='/auth/login/participant' color='primary'>
//                   Masuk
//                 </Button>
//               </div>
//             )}
//           </>
//         )}
//       </NavbarContent>

//       <NavbarContent className='hidden gap-4 lg:flex' justify='end'>
//         {currentNavLinks.map((navLink: NavLink, index: number) => (
//           <NavbarItem key={`navLink-${index}`}>
//             <Link
//               className={`${pathname === navLink.path ? 'border-b-4 border-secondary' : ''}`}
//               color='foreground'
//               href={navLink.path}
//             >
//               {navLink.name}
//             </Link>
//           </NavbarItem>
//         ))}

//         <div className='flex items-center gap-2'>
//           <NavbarItem className='hidden bg-gradient-to-t lg:flex'>
//             <ThemeSwitcher />
//           </NavbarItem>

//           <NavbarItem className='hidden bg-gradient-to-t lg:flex'>
//             <LangSwitcher />
//           </NavbarItem>
//           <NavbarItem>
//             <>
//               {isPlatformUserAuthenticated ? (
//                 <div>
//                   <Button
//                     as={Link}
//                     href='/admin'
//                     color='primary'
//                     endContent={<ArrowRight className='w-4' />}
//                   >
//                     Platform Dashboard
//                   </Button>
//                 </div>
//               ) : (
//                 <>
//                   {!isAuthenticated ? (
//                     <div className='flex items-center gap-2.5'>
//                       <Button as={Link} href='/auth/register/participant' variant='bordered'>
//                         Daftar
//                       </Button>

//                       <Button as={Link} href='/auth/login/participant' color='primary'>
//                         Masuk
//                       </Button>
//                     </div>
//                   ) : (
//                     <ParticipantMenuDropdown user={user} />
//                   )}
//                 </>
//               )}
//             </>
//           </NavbarItem>
//         </div>
//       </NavbarContent>

//       {/* mobile navigation links */}
//       <NavbarMenu className='flex flex-col gap-8 bg-white/80 pt-8 backdrop-blur dark:bg-zinc-800/80'>
//         {currentNavLinks.map((navLink: NavLink, index: number) => (
//           <NavbarMenuItem onClick={() => setIsMenuOpen(false)} key={`navLink-mobile-${index}`}>
//             <Link
//               className={`${pathname === navLink.path ? 'border-b-4 border-secondary' : ''} w-full text-2xl uppercase italic`}
//               color={
//                 // eslint-disable-next-line no-nested-ternary
//                 index === 2
//                   ? 'primary'
//                   : index === currentNavLinks.length - 1
//                     ? 'danger'
//                     : 'foreground'
//               }
//               href={navLink.path}
//             >
//               {navLink.name}
//             </Link>
//           </NavbarMenuItem>
//         ))}

//         <NavbarMenuItem className='mt-8'>{/* <ThemeSwitcher /> */}</NavbarMenuItem>
//       </NavbarMenu>
//     </Navbar>
//   )
// }
