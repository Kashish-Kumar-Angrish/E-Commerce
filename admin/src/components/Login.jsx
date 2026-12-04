import { useRef } from "react";
import Button from "./Button"
import axios from "axios";
import { BackendURL } from "../config";
import { toast } from "react-toastify";


const Login = ({ setToken }) => {

    const email = useRef(null);
    const password = useRef(null);

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {

            const emailValue = email.current.value;
            const passwordValue = password.current.value;

            const response = await axios.post(BackendURL + "/api/user/admin", { email: emailValue, password: passwordValue });

            if (response.data.success) {
                setToken(response.data.token);
            } else {
                toast.error(response.data.message);
            }

        } catch (err) {
            console.log(err);
            toast.error("Something went wrong");
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">

            <div className="bg-white shadow-md rounded-lg px-8 py-6 max-w-md">
                <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>
                <form onSubmit={onSubmitHandler} className="flex flex-col">
                    <div className="mb-3 min-w-72">
                        <p className="text-sm font-medium text-gray-700 mb-2">Email Address :</p>
                        <input ref={email} className="rounded-md w-full px-3 py-2 border border-gray-300 outline-none" type="email" placeholder="your @email" required />
                    </div>
                    <div className="mb-3 min-w72">
                        <p className="text-sm font-medium text-gray-700 mb-2">Password :</p>
                        <input ref={password} className="rounded-md w-full px-3 py-2 border border-gray-300 outline-none" type="password" placeholder="your password" required />
                    </div>
                    <Button value="Login" type="submit" />
                </form>
            </div>

        </div>
    )
}

export default Login