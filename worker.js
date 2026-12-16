export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        ok: true,
        service: "AZMIGO"
      });
    }

    if (url.pathname === "/api/bookings") {
      if (request.method !== "POST") {
        return Response.json(
          { error: "Method not allowed" },
          { status: 405 }
        );
      }

      try {
        const data = await request.json();

        const required = [
          "name",
          "phone",
          "service",
          "pickup",
          "destination"
        ];

        for (const field of required) {
          if (
            typeof data[field] !== "string" ||
            !data[field].trim()
          ) {
            return Response.json(
             { error: "Missing or invalid " + field },
              { status: 400 }
            );
          }
        }

        const id = "AZ-" + crypto.randomUUID();

        await env.DB.prepare(`
          INSERT INTO bookings (
            id, name, phone, service,
            pickup, destination, payment,
            notes, status
          )
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).bind(
          id,
          data.name.trim(),
          data.phone.trim(),
          data.service.trim(),
          data.pickup.trim(),
          data.destination.trim(),
          data.payment || "",
          data.notes || "",
          "Pending"
        ).run();

        return Response.json({
          success: true,
          message: "Booking received",
          bookingId: id,
          status: "Pending"
        }, { status: 201 });

      } catch (error) {
        return Response.json({
          success: false,
          error: "Unable to save booking"
        }, { status: 500 });
      }
    }
if (url.pathname === "/api/register") {
      if (request.method !== "POST") {
        return Response.json(
          { error: "Method not allowed" },
          { status: 405 }
        );
      }

      try {
        const data = await request.json();

        const name = String(data.name || "").trim();
        const phone = String(data.phone || "").trim();
        const email = String(data.email || "").trim().toLowerCase();
        const password = String(data.password || "");

       if (!name || !phone || !email || password.length < 8) {
          return Response.json(
            { error: "Complete all fields. Password must be at least 8 characters." },
            { status: 400 }
          );
        }

        const existing = await env.DB.prepare(
          "SELECT id FROM customers WHERE email = ?"
        ).bind(email).first();

        if (existing) {
          return Response.json(
            { error: "Email already registered" },
            { status: 409 }
          );
        }

        const salt = crypto.getRandomValues(new Uint8Array(16));

const passwordKey = await crypto.subtle.importKey(
  "raw",
  new TextEncoder().encode(password),
  "PBKDF2",
  false,
  ["deriveBits"]
);

const derivedBits = await crypto.subtle.deriveBits(
  {
    name: "PBKDF2",
    salt,
    iterations: 310000,
    hash: "SHA-256"
  },
  passwordKey,
  256
);

const toHex = bytes =>
  Array.from(bytes)
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");

const passwordStored = toHex(salt) + ":" +
  toHex(new Uint8Array(derivedBits));

        const customerId = crypto.randomUUID();

        await env.DB.prepare(`
          INSERT INTO customers (id, name, phone, email, password_hash)
          VALUES (?, ?, ?, ?, ?)
        `).bind(
          customerId,
          name,
          phone,
          email,
          passwordStored
        ).run();

        return Response.json({
          success: true,
          message: "Account created successfully"
        }, { status: 201 });

      } catch (error) {
        console.error("Registration error:', error);
        return Response.json(
          { error: "Unable to create account" },
          { status: 500 }
        );
      }
    }
    return env.ASSETS.fetch(request);
  }
};
