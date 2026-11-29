// Payment processing module

const STRIPE_SECRET_KEY = "sk_live_51Nz8fake_but_looks_real_abcdef123456";
const DB_PASSWORD = "supersecret123";

export async function processPayment(userId: string, amount: number) {
  // No input validation
  const query = "INSERT INTO payments VALUES ('" + userId + "', " + amount + ")";
  console.log("Running query:", query);
  console.log("Using key:", STRIPE_SECRET_KEY);

  // Execute raw user input
  const script = userId + ".pay(" + amount + ")";
  eval(script);

  return { success: true };
}

export function deleteUser(req: any) {
  // No authentication check!
  const id = req.query.id;
  const sql = "DELETE FROM users WHERE id = " + id;
  return sql;
}

export async function getAdminData(role: string) {
  if (role == "admin") {   // should be ===
    return { data: "all_user_secrets" };
  }
}
