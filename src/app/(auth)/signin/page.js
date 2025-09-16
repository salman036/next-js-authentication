"use client"
import AuthInput from "@/components/common/AuthInput";
import Button from "@/components/common/Button";
import Parent from "@/components/common/Parent";
import SubmitButon from "@/components/common/SubmitButton";


import {signIn} from "next-auth/react";

import { useRouter } from "next/navigation"

const SignIn = () => {

    const {replace} = useRouter();
    const handleLogin = async (e) => {
        e.preventDefault();
        
        const res = await signIn("credentials", {
            email:"test@example.com",
            password: "password123",
            redirect: false
        })
        console.log("res ", res)
        if (res?.error) {
            console.log("Login failed:", res.error); 
        } else {
           replace("/email-verification")
        }
    }
  return (
    <div className="flex h-screen">
      <div className="w-100 flex items-center justify-center">
        <div className="w-100 max-w-md">
          <h2 className="text-3xl text-[#374151] font-bold">
            Create an account
          </h2>
          {/* <Button /> */}
          <Parent />
          
        
          <h3 className="text-[#6B7280] font-semibold">
            Already have an account?{" "}
            <a href="/signup" className="underline text-[#374151]">
              Sign up
            </a>{" "}
          </h3>
          <form  onSubmit={handleLogin} className="space-y-4 mt-[46px]">
            <div>
              <AuthInput
                type="email"
                id="email"
                placeholder="Enter your email"
              />
            </div>
            <div className="mt-[23px]">
              <AuthInput
                type="password"
                id="password"
                placeholder="Enter your password"
              />
            </div>
            <div className="mt-[35px]">
              <SubmitButon type="submit" title={"Continue"} />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
