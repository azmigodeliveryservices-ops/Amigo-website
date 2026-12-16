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

    return env.ASSETS.fetch(request);
  }
};
