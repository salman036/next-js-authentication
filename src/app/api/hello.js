export async function GET(request) {
    return new Response(JSON.stringify({ message: "Hello from Next.js App Router API!" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }
  
  export async function POST(request) {
    const body = await request.json();
    return new Response(JSON.stringify({ message: "Data received", data: body }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  }