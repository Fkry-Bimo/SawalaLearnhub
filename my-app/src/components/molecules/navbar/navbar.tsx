import React from 'react'

const Navbar = (props: {
    menuItems:{ label: string; href?: string}[];
}) => {
    const {menuItems} = props;
  return (
    <nav className='h-[100px] flex items-center justify-center'>
        <ul className='flex gap-[100px] '>
            {menuItems.map((item, index)=>(
                <li key={index}>
                    {item.href ?(
                        <a href={item.href} className="relative hover:text-gray-600 transition duration-300 ease-in-out">
                            {item.label}
                            <span className='absolute left-0 bottom-0 w-0 h-[2px] bg-[#AB2DB4] transition-all duration-300 ease-in-out hover:w-full'></span>
                        </a>
                    ):(
                        item.label
                    )}
                </li>
            ))}
        </ul>
    </nav>
  )
}

export default Navbar