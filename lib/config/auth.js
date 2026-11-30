import { SignJWT, jwtVerify } from "jose";

const getSecret = () => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not configured.");
  }

  return new TextEncoder().encode(secret);
};

export async function createAdminToken(admin) {
  return await new SignJWT({
    email: admin.email,
    role: "admin",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(admin._id.toString())
    .setIssuedAt()
    .setExpirationTime("1d")
    .sign(getSecret());
}

export async function verifyAdminToken(token) {
  try {
    const { payload } = await jwtVerify(token, getSecret(), {
      algorithms: ["HS256"],
    });

    if (payload.role !== "admin" || !payload.sub) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}