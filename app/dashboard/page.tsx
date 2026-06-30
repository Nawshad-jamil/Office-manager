"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";

const supabase = createClient();

export default function Home() {
  const [name, setName] = useState("");
  const [duty, setDuty] = useState("");
  const [salary, setSalary] = useState("");

  const [employees, setEmployees] = useState<any[]>([]);

  async function addEmployee() {

  if (!name || !duty || !salary) {
    alert("সব তথ্য দিন");
    return;
  }

  const { data: userData, error: userError } = await supabase.auth.getUser();

  const user = userData?.user;

  if (userError || !user) {
    alert("User not logged in");
    return;
  }

  const { error } = await supabase
    .from("employees")
    .insert([
      {
        name,
        duty,
        salary,
        user_id: user.id,
      },
    ]);

  if (error) {
    console.log("INSERT ERROR:", error);
    alert(error.message);
    return;
  }

  setName("");
  setDuty("");
  setSalary("");

  alert("Data saved successfully");

  getEmployees();
}

  async function getEmployees() {

    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from("employees")
      .select("*")
      .eq("user_id", user.id);

    if (error) {
      console.log(error);
      return;
    }

    setEmployees(data || []);
  }

  useEffect(() => {
    getEmployees();
  }, []);

  return (
    <div className="min-h-screen bg-yellow-50 p-8">

  <div className="max-w-3xl mx-auto bg-white p-8 rounded-3xl shadow-xl">

    <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
      Employee Manager
    </h1>

    <input
      placeholder="Employee Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      className="w-full p-3 border rounded-xl mb-4 outline-none focus:ring-2 focus:ring-blue-500"
    />

    <input
      placeholder="Duty"
      value={duty}
      onChange={(e) => setDuty(e.target.value)}
      className="w-full p-3 border rounded-xl mb-4 outline-none focus:ring-2 focus:ring-blue-500"
    />

    <input
      placeholder="Salary"
      value={salary}
      onChange={(e) => setSalary(e.target.value)}
      className="w-full p-3 border rounded-xl mb-6 outline-none focus:ring-2 focus:ring-blue-500"
    />

    <button
      onClick={addEmployee}
      className="w-full bg-blue-600 text-white p-3 rounded-xl font-semibold hover:bg-blue-700 transition"
    >
      Add Employee
    </button>

    <hr className="my-8" />

    <div className="grid gap-5">

      {employees.map((employee) => (
        <div
          key={employee.id}
          className="border p-5 rounded-2xl shadow-md hover:shadow-lg transition bg-gray-50"
        >
          <h3 className="text-xl font-bold text-gray-800">
            {employee.name}
          </h3>

          <p className="text-gray-600 mt-2">
            Duty: {employee.duty}
          </p>

          <p className="text-green-600 font-semibold">
            Salary: {employee.salary} ৳
          </p>
        </div>
      ))}

    </div>

  </div>

</div>
  );
}