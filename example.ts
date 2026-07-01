interface Employee {
  id: number;
  name: string;
  email: string;
  role: string;           // ← Added this
  experience?: number;
  isActive: boolean;
  salary: number;
  skills: string[];
}

const emp1: Employee = {
  id: 101,
  name: "Janani",
  email: "janani@example.com",
  role: "Intern",           // ← Added this
  experience: 1,
  isActive: true,
  salary: 23000,
  skills: ["Python", "Java"]
};

function printEmployeeInfo(employee: Employee): void {
  console.log(`Employee: ${employee.name} (${employee.role})`);
  console.log(`Email: ${employee.email}`);
  console.log(`Salary: ₹${employee.salary}`);
  
  if (employee.experience) {
    console.log(`Experience: ${employee.experience} years`);
  }
  
  console.log(`Skills: ${employee.skills.join(", ")}`);
  console.log("-------------------------------");
}

printEmployeeInfo(emp1);