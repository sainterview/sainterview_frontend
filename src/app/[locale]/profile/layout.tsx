import Image from 'next/image'
import logo from '@/assets/logos/logo.png'



export default function Layout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <main className='w-full bg-black p-10 '>
            <div className='w-full flex items-center justify-center'>
                <Image src={logo} alt="logo" width={300} className='' />
            </div>
            <div className='md:px-10 bg-white rounded-2xl min-h-96 h-full max-w-screen-xl mx-auto mt-4'>
            {children}
            </div>
        </main>
    )
}
