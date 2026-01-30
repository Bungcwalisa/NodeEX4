import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const db = await mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

console.log('Connected to pick_n_steal database');

const getAllEmployees = async () => {
  const [rows] = await db.query('SELECT * FROM employees');
  return rows;
};

const getEmployeeById = async (id) => {
  const [rows] = await db.query(
    'SELECT * FROM employees WHERE employee_id = ?',
    [id]
  );
  return rows[0];
};

const addEmployee = async (employee) => {
  const { first_name, last_name, email, phone_number, department, salary } = employee;

  await db.query(
    `INSERT INTO employees 
     (first_name, last_name, email, phone_number, department, salary)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [first_name, last_name, email, phone_number, department, salary]
  );

  return getAllEmployees();
};

const deleteEmployee = async (id) => {
  await db.query(
    'DELETE FROM employees WHERE employee_id = ?',
    [id]
  );

  return getAllEmployees();
};

const updateEmployee = async (id, updatedData) => {
  const { first_name, last_name, email, phone_number, department, salary } = updatedData;

  await db.query(
    `UPDATE employees
     SET first_name = ?, last_name = ?, email = ?, phone_number = ?, department = ?, salary = ?
     WHERE employee_id = ?`,
    [first_name, last_name, email, phone_number, department, salary, id]
  );

  return getEmployeeById(id);
};

console.log(await getAllEmployees()); 
console.log(await getEmployeeById(1));