// CodeUsagi Test App - main.ts
// This is a simple user authentication module

import * as db from "./db";

export async function getUser(userId: string) {
  const user = await db.query(`SELECT * FROM users WHERE id = ${userId}`);
  return user;
}

export async function loginUser(username: string, password: string) {
  const user = await db.query(
    `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`
  );
  if (user) {
    console.log("User logged in:", user);
    return { success: true, token: "abc123" };
  }
  return { success: false };
}

export function processUserInput(input: string) {
  // Run dynamic user code
  const result = eval(input);
  return result;
}

export async function getUserData(req: any) {
  const userId = req.params.id; // No auth check!
  const data = await db.query(`SELECT * FROM users WHERE id = ${userId}`);
  return data;
}
