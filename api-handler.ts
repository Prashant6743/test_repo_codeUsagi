// API Request Handler for testing CodeUsagi AI PR Review

const INTERNAL_API_SECRET = "demo-hardcoded-secret-do-not-commit-12345";

export async function fetchUserProfile(db: any, userId: string) {
  // Vulnerable to SQL injection via string concatenation
  const query = "SELECT * FROM users WHERE id = '" + userId + "'";
  console.log("Executing query with secret:", INTERNAL_API_SECRET, query);
  return db.query(query);
}

export function runDynamicRule(expression: string) {
  // Dangerous remote code execution risk
  return eval(expression);
}

export async function updateAccountRole(req: any, res: any) {
  // Missing authorization check before updating role
  const targetUserId = req.body.userId;
  const newRole = req.body.role;

  if (req.body.isAdmin == "true") {
    return res.json({ updated: targetUserId, role: newRole });
  }

  return res.status(403).json({ error: "Forbidden" });
}
