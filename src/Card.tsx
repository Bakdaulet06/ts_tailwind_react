import { useState } from "react"

type User = {
    name: string,
    age: number,
    isOnline?: boolean
}

const s: User[] = [
    {
        name: "Bake",
        age: 25,
        isOnline: false 
    },
    {
        name: "Sake",
        age: 23,
        isOnline: true
    }
]
export default function Card(){
    const [users, setUsers] = useState<User[]>(s)
    return(
        <>
        {users.map((user, index) => 
            <div className={`w-[500px] mx-auto mt-5 flex flex-col rounded-xl shadow ${user.isOnline ? "bg-green-500" : "bg-red-500"}`} key={index}>
                <div className="p-5">
                    <h3 className="font-bold text-xl">Optimizing your workflow</h3>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Debitis nulla totam deleniti error inventore neque saepe amet velit alias vitae atque, corporis nostrum. Nihil neque molestiae quaerat culpa reprehenderit doloribus.</p>
                </div>
                <div className="flex flex-col justify-between p-5 gap-5 items-start sm:flex-row sm:gap-0 sm:items-center">
                    <div className="flex gap-5 items-center">
                        <div className="w-10 h-10 bg-black rounded-full"></div>
                        <p>{user.name} {user.age}</p>
                    </div>
                    <div className="flex gap-5">
                        <button className="rounded-md bg-blue-400 px-5 py-1 text-white">Save</button>
                        <button className="rounded-md px-5 py-1 shadow">Read More</button>
                    </div>
                </div>
            </div> 
        )} 
        </>
    )
}