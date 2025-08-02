"use client";
import { useState } from "react";
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function signup_page() {
    const [field, setField] = useState({ name: "", email: "", password: "" });

    const router = useRouter();

    const handlename = (e) => {
        const { name, value } = e.target;
        setField((pre) => ({ ...pre, [name]: value }));
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!field.name || !field.email || !field.password) {
            return alert("Please Enter Name , Email and Password");
        }
        if (typeof window !== "undefined") {
            localStorage.setItem("email", field.email);
            localStorage.setItem("password", field.password);
            router.push('/Login_Page');
        }
        else {
            return alert("Local Storage is cnot available");
        }

 setField({name:"" , email:"" ,  password:""})       
    }

    return (
        <div className="container mt-5 bg-primary rounded p-5  shadow-lg">
            <h1 className="mb-4 text-light">Signup </h1>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="exampleInput" className="form-label text-light">Enter Name</label>
                    <input
                        type="text"
                        className="form-control "
                        id="exampleInput"
                        placeholder="Enter your name"
                        required
                        value={field.name}
                        name="name"
                        onChange={handlename} />
                    <label htmlFor="enterpasswo" className="form-label text-light"> Enter Email</label>
                    <input
                        type="email"
                        className="form-control mb-3 "
                        id="enterpasswo"
                        placeholder="Enter your Email"
                        required
                        value={field.email}
                        name="email"
                        onChange={handlename}
                    />
                    <label htmlFor="enterpassword" className="form-label text-light"> Enter Password</label>

                    <input
                        type="password"
                        className="form-control mb-3 "
                        id="enterpassword"
                        placeholder="Enter your Password"
                        required
                        value={field.password}
                        name="password"
                        onChange={handlename}
                    />
                    <button type="submit" className="btn btn-secondary m-2">Signup</button>
                  <Link href="/Login_Page" >
                    <button type="submit" className="btn btn-secondary">
                        Sign in
                    </button>
                    </Link>
                
                </div>
            </form>
        </div>

    );

}