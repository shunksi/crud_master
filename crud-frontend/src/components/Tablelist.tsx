export default function TableList({handleOpen}) {

type Client = {
  id: number;
  name: string;
  email: string;
  job: string;
  rate: string;      // or number if you want to use numbers
  isActive: boolean;
}
    
const clients: Client[] = [
    {id:1, name: "shank", email: "shunkcyber@gmail.com", job: "Fullstack Developer", rate: "100", isActive:true},
    {id:2, name: "wify", email: "shunkcyberswife@gmail.com", job: "Fullstack Developers wife", rate: "150", isActive:false},
    {id:3, name: "baby", email: "shunkcybersbaby@gmail.com", job: "Fullstack baby Developer", rate: "130", isActive:true},
    ]

    return (
        <>
        <div className="overflow-x-auto mt-10">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th></th>
                <th>Name</th>
                <th>Email</th>
                <th>Job</th>
                <th>Rate</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody className="hover:bg-base-300">
                  {/* row 1 */}
                {clients.map((client) =>(
                  <tr>
                    <th>{client.id}</th>
                    <td>{client.name}</td>
                    <td>{client.email}</td>
                    <td>{client.job}</td>
                    <td>{client.rate}</td>
                      <td>
                          <button className={`btn rounded-full w-20 ${client.isActive ? `btn-primary` : `btn-outline btn-primary `}`}>
                              {client.isActive ? 'Active': 'Inactive'}
                          </button>
                      </td>
                      <td>
                          <button onClick={() => handleOpen("edit")} className="btn btn-secondary">Update</button>
                      </td>
                      <td>
                          <button className="btn btn-accent">Delete</button>
                      </td>
                  </tr>
                ))}
                  
            </tbody>
      </table>
    </div>
            </>
    )

}
