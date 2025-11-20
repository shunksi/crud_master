export default function Navbar({onOpen}){
    return (
        <>
        <div className="navbar bg-base-100 shadow-sm">
             <div className="navbar-start"> 
             <a className="btn btn-ghost text-xl">CyberSolo</a>
        </div>
             <div className="flex gap-2">
             <input type="text" placeholder="Search" className="input input-bordered w-48 md:w-auto" />
        </div>
            <div className="navbar-end">
            <a className="btn btn-primary" onClick={onOpen}>Add Client</a>
            </div>
        </div>
    </>
    )
}
