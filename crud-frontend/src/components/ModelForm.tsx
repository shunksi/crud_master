import {useState} from 'react';

type ModelFormProps = {
  isOpen: boolean;
  onClose: () => void;
  mode: Mode;
  onSubmit: () => void;
};

export default function ModelForm({ isOpen, onClose, mode, onSubmit }: ModelFormProps) {
    const [rate, setRate] = useState('')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [job, setJob] = useState('')
    const [status, setStatus] = useState(false)



    const handleStatusChange = (e) => {
        setStatus(e.target.value === "Active");
    }


    const handleSubmit = (e) => {
        e.preventDefault();
        onClose();
    }

  return (
    <dialog className="modal" open={isOpen}>
      <div className="modal-box">
        <h3 className="font-bold text-lg py-4">
          {mode === "edit" ? "Edit Client" : "Client Info"}
        </h3>
          <form className='dialog' onSubmit={handleSubmit}>
          <label className="input input-bordered flex items-center gap-2 mb-3">
              Name
              <input type="text" placeholder="Type here" className="grow" value={name} onChange={(e) => setName(e.target.value)}/>
          </label>
              <label className="input input-bordered flex items-center gap-2 mb-3">
                  Email
            <input type="text" placeholder="Type here" className="grow" value={email} onChange={(e) => setEmail(e.target.value)}/>
          </label>
            <label className="input input-bordered flex items-center gap-2 mb-3">
                      Job
            <input type="text" placeholder="Type here" className="grow" value={job} onChange={(e) => setJob(e.target.value)}/>
          </label>

          <div className="flex mb-4 justify-between my-4">
            <label className="input input-bordered flex items-center gap-2 mb-4 mr-4">
                Rate
            <input type="number" placeholder="Type here" className="grow" value={rate} onChange={(e) => setRate(e.target.value)}/>
          </label>
              <select value={status ? 'Active': 'Inactive'} className="select select-bordered w-full max-w-xs" onChange={handleStatusChange}>
                  <option>Inactive</option>
                  <option>Active</option>
            </select>
          </div>

        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          onClick={onClose}>
          ✕
        </button>

        <button className="btn btn-success" onClick={onSubmit}>
          {mode === "edit" ? "Save Changes" : "Add Client"}
        </button>
              </form>
      </div>
    </dialog>
  );
}


