"use client";
import { useState } from "react";
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Login_Page() {
    const [email, setField] = useState("");
    const [password, setPassword] = useState("");

    const router = useRouter();

    const handlename = (e) => {
        setField(e.target.value)
    }
    const handlepassword = (e) => {
        setPassword(e.target.value);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email || !password) {
            return alert("Please Enter Name and Password");

        }

        const savedEmail = localStorage.getItem("email");
        const savedPassword = localStorage.getItem("password");

        if (savedEmail === email && savedPassword === password) {
            router.push('/hone');
            alert("Login Successfully");
        } else {
            alert("Please Enter Valid Name and Password");
        }

        setField("");
        setPassword("");
    }

    return (
        <div className="container mt-5 bg-primary rounded p-5  shadow-lg">
            <h1 className="mb-4 text-light">Login Application</h1>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="exampleInput" className="form-label text-light">Enter Email</label>
                    <input
                        type="text"
                        className="form-control "
                        id="exampleInput"
                        placeholder="Enter your Email"
                        required
                        value={email}
                        name="email"
                        onChange={handlename} />
                    <label htmlFor="enterpassword" className="form-label text-light"> Enter Password</label>
                    <input
                        type="password"
                        className="form-control mb-3 "
                        id="enterpassword"
                        placeholder="Enter your Password"
                        required
                        value={password}
                        name="password"
                        onChange={handlepassword}
                    />
                    <button type="submit" className="btn btn-secondary m-2">Login</button>
                    <Link href="Signup_page" >
                        <button type="submit" className="btn btn-secondary">Signup</button>
                    </Link>
                </div>
            </form>
        </div>

    );

}