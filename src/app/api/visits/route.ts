import { BetaAnalyticsDataClient } from "@google-analytics/data";
import { GoogleAuth } from "google-auth-library";
import { NextResponse } from "next/server";


function getAnalyticsClient() {
  const encodedCredentials =
    process.env.GA4_SERVICE_ACCOUNT_JSON_BASE64;

  if (!encodedCredentials) {
    throw new Error("GA4 credentials are not configured.");
  }

  const credentials = JSON.parse(
    Buffer.from(encodedCredentials, "base64").toString("utf8")
  );

  if (!credentials.client_email || !credentials.private_key) {
    throw new Error("Invalid GA4 service account credentials.");
  }

  const auth = new GoogleAuth({
    credentials: {
      client_email: credentials.client_email,
      private_key: credentials.private_key,
    },
    scopes: ["https://www.googleapis.com/auth/analytics.readonly"],
  });

  return new BetaAnalyticsDataClient({ auth });
}

export async function GET() {
  try {
    const propertyId = process.env.GA4_PROPERTY_ID;

    if (!propertyId || !/^\d+$/.test(propertyId)) {
      throw new Error("GA4 property ID is not configured correctly.");
    }

    const analytics = getAnalyticsClient();

    const [report] = await analytics.runReport({
      property: `properties/${propertyId}`,
      dateRanges: [
        {
          startDate: "2015-08-14",
          endDate: "today",
        },
      ],
      metrics: [{ name: "sessions" }],
    });

    const total = Number(
      report.rows?.[0]?.metricValues?.[0]?.value ?? 0
    );

    if (!Number.isSafeInteger(total) || total < 0) {
      throw new Error("GA4 returned an invalid sessions total.");
    }

    return NextResponse.json(
      { total },
      {
        headers: {
          "Cache-Control":
            "public, s-maxage=300, stale-while-revalidate=600",
        },
      }
    );
  } catch (error) {
    console.error(
      "GA4 visits report failed:",
      error instanceof Error ? error.message : "Unknown error"
    );

    return NextResponse.json(
      { error: "Visit count is temporarily unavailable." },
      { status: 503 }
    );
  }
}
