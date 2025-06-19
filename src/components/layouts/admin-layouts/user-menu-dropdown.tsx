// 'use client'

// import { logout } from '@/app/[locale]/(auth)/auth/actions'
// import ssoSignOut from '@/libs/sso-signout'
// import { UserContext } from '@/provider/user-context'
// import {
//   Dropdown,
//   DropdownTrigger,
//   DropdownMenu,
//   DropdownItem,
//   Avatar,
//   User,
//   Button,
// } from '@heroui/react'
// import { LogInIcon } from 'lucide-react'
// import Link from 'next/link'
// import { useContext } from 'react'

// export default function UserMenuDropdown() {
//   const user = useContext(UserContext)

//   return (
//     <div className='flex items-center'>
//       <div className='xl:hidden'>
//         {!user?.error ? (
//           <Dropdown
//             classNames={{
//               trigger: 'dark:bg-zinc-700',
//             }}
//             placement='bottom-end'
//           >
//             <DropdownTrigger>
//               <Avatar
//                 isBordered
//                 as='button'
//                 size='sm'
//                 className='transition-transform'
//                 src={user?.data?.email || 'https://placehold.co/40x60?text=U'}
//               />
//             </DropdownTrigger>

//             <DropdownMenu aria-label='Profile Actions' variant='flat'>
//               <DropdownItem key='profile' className='h-14 gap-2' textValue='name'>
//                 <p className='font-semibold'>Signed in as</p>

//                 <p className='font-semibold'>{user?.data?.name || '-'}</p>
//               </DropdownItem>

//               <DropdownItem
//                 onPress={async () => {
//                   logout()

//                   await ssoSignOut()
//                 }}
//                 key='logout'
//                 color='danger'
//                 textValue='logout'
//               >
//                 Log Out
//               </DropdownItem>
//             </DropdownMenu>
//           </Dropdown>
//         ) : (
//           <Button
//             as={Link}
//             href='/auth/login'
//             variant='bordered'
//             color='primary'
//             startContent={<LogInIcon className='w-4' />}
//           >
//             Login
//           </Button>
//         )}
//       </div>

//       <div className='hidden xl:flex'>
//         {!user?.error ? (
//           <Dropdown classNames={{ trigger: 'dark:!bg-zinc-700' }} placement='bottom-start'>
//             <DropdownTrigger>
//               <User
//                 as='button'
//                 avatarProps={{
//                   isBordered: true,
//                   size: 'sm',
//                   src: user?.data?.email || 'https://placehold.co/40x60?text=U',
//                 }}
//                 className='rounded-full bg-primary-50 py-1.5 pl-2.5 pr-4 transition-transform dark:bg-black dark:bg-inherit'
//                 description={user?.data?.active_role.name || '-'}
//                 name={user?.data?.name || 'GUEST'}
//                 classNames={{
//                   name: 'max-w-44 line-clamp-1',
//                   description: 'max-w-44 line-clamp-1',
//                 }}
//               />
//             </DropdownTrigger>

//             <DropdownMenu aria-label='User Actions' variant='flat'>
//               <DropdownItem key='profile' className='h-14 gap-2' textValue='name'>
//                 <p className='text-xs text-zinc-400'>Signed in as</p>

//                 <p className='font-bold'>{user?.data?.name || 'GUEST'}</p>
//               </DropdownItem>

//               <DropdownItem
//                 onPress={async () => {
//                   logout()

//                   await ssoSignOut()
//                 }}
//                 key='logout'
//                 color='danger'
//                 textValue='logout'
//               >
//                 Log Out
//               </DropdownItem>
//             </DropdownMenu>
//           </Dropdown>
//         ) : (
//           <Button
//             as={Link}
//             href='/auth/login'
//             variant='bordered'
//             color='primary'
//             startContent={<LogInIcon className='w-4' />}
//           >
//             Login
//           </Button>
//         )}
//       </div>
//     </div>
//   )
// }
