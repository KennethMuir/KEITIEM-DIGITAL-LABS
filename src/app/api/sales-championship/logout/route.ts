import { NextRequest, NextResponse } from "next/server";
import { destroySalesSession } from "@/lib/sales-championship/session";
import { isAllowedSalesOrigin } from "@/lib/sales-championship/security";

export async function POST(request: NextRequest) {
  if (!isAllowedSalesOrigin(request)) {
    return NextResponse.json(
      { error: "Request origin is not permitted." },
      { status: 403 }
    );
  }

  try {
    await destroySalesSession();

    return NextResponse.json({
      success: true,
      message: "You have been signed out.",
    });
  } catch (error) {
    console.error("Sales Championship logout failed:", {
      name: error instanceof Error ? error.name : "UnknownError",
    });

    return NextResponse.json(
      { error: "Unable to sign out. Please try again." },
      { status: 500 }
    );
  }
}