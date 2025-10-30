import Image from 'next/image';
import Link from 'next/link';

const menuList=[
    {
        id:1,
        name:"Feed",
        link:"/",
        icon:"home.svg",
    },
    // {
    //     id:2,
    //     name:"Explore",
    //     link:"/",
    //     icon:"explore.svg",
    // },
    {
        id:3,
        name:"Clubs & Communities",
        link:"/clubs",
        icon:"community.svg",
        
    },
  
   
    {
        id:4,
        name:"Team up",
        link:"/teammatefinder",
        icon:"explore.svg",
    },

     {
        id:5,
        name:"Chats",
        link:"/chatbox",
        icon:"message.svg",
    },

    {
        id:6,
        name:"Profile",
        link:"/profile",
        icon:"profile.svg",
    },
    {
        id:7,
        name:"More",
        link:"/more",
        icon:"more.svg",
    },
]

const LeftBar =() =>{
    return(
        <div className="h-screen sticky top-0 flex flex-col pt-2 pb-8">
            {/* User */}
            <div className="flex items-center justify-between mt-4">
                
                <div className='flex items-center gap-2'>
                    {/* user display */}
                    <div className='w-10 h-10 relative rounded-full overflow-hidden'>
                        <Image src="/general/User_Image.png" alt='Username' fill/>
                    </div>
                    <div className='hidden xxl:flex flex-col '>
                        <span className='font-bold'>User Name</span>
                        <span className='text-sm text-Muted_text'>@User_ID</span>
                    </div>
 
                </div>
                {/* More  */}
                <div className='hidden xxl:block cursor-pointer font-bold'>
                    ॰॰॰
                </div>
                
            </div>
            {/* LOGO MENU */}
            <div className="flex flex-col gap-4 text-lg items-center xxl:items-start mt-10">
                

                <div className="flex flex-col gap-2">
                    {menuList.map(item=>(
                        <Link href={item.link} className='p-2 rounded-full  hover:bg-[#181818] flex items-center gap-4' key={item.id}>
                            <Image src={`icons/${item.icon}`} alt={item.name} width={24} height={24} />
                            <span className="hidden xxl:inline">{item.name}</span>
                        </Link> 
                        

                    ))}


                    
                </div>
               
            </div>

            
        </div>
    )
}

export default LeftBar;