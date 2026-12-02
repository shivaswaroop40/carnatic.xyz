import { NextResponse } from "next/server";


/** No bindings, no context - just confirm the Worker can run a route. */
export async function GET() {
	return NextResponse.json({ pong: true });
}
