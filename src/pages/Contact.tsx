import { useState } from "react"

const ContactPage = () => {

    const [name, setName] = useState("john");
    const [email, setEmail] = useState("john@email.com");
    const [message, setMessage] = useState("lorem ipsum...");

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log({ name, email, message })
    }

    return (
        <section className='w-full py-10'>
            <div className="container">
                <h1 className="text-2xl font-bold mb-4">Contact Us</h1>
                <form onSubmit={onSubmit} className="form space-y-4 max-w-xl">
                    <div className="form-field flex flex-col gap-0.5">
                        <label>Name</label>
                        <input value={name} onChange={(e) => setName(e.target.value)} type="text" className="p-4 border border-gray-300 rounded h-10" />
                    </div>
                    <div className="form-field flex flex-col gap-0.5">
                        <label>Email</label>
                        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="p-4 border border-gray-300 rounded h-10" />
                    </div>
                    <div className="form-field flex flex-col gap-0.5">
                        <label>Message</label>
                        <textarea value={message} onChange={(e) => setMessage(e.target.value)} className="p-4 min-h-25 border border-gray-300 rounded h-10"></textarea>
                    </div>
                    <div className="form-field">
                        <button type="submit" className="bg-blue-600 py-2 px-4 rounded text-white hover:bg-blue-800 cursor-pointer">Submit</button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default ContactPage