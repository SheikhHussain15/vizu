export default function(){
    return(
        <main>
            <nav className="flex justify-between items-center py-4 px-6 shadow-md">
        <div className="text-2xl font-bold text-indigo-600">EyeWear</div>
        <ul className="hidden md:flex gap-6 text-lg">
          <li className="hover:text-indigo-600 cursor-pointer">Home</li>
          <li className="hover:text-indigo-600 cursor-pointer">Shop</li>
          <li className="hover:text-indigo-600 cursor-pointer">About</li>
          <li className="hover:text-indigo-600 cursor-pointer">Contact</li>
        </ul>
        <div className="cursor-pointer text-lg font-medium">🛒</div>
      </nav>
        </main>
    )
}