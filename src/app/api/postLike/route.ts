import { NextResponse } from "next/server";
import { ApolloClient, InMemoryCache, gql } from "@apollo/client";
import { getLocale } from "next-intl/server";
import { getCookie } from "@/app/utils/helper/helper";

const BASE_URL =
  (process.env.NEXT_APP_API_BASE_URL as string) ||
  (process.env.td_api as string);

const client = new ApolloClient({
  uri: `${BASE_URL}/graphql`,
  cache: new InMemoryCache(),
});

export async function POST(req: Request) {
  const lang = getCookie("NEXT_LOCALES") || (await getLocale());
  const data = await req.json();

  try {
    const query = gql`
      mutation {
        update_posts_item(
          id: "${data.postId}"
          data: { likes: ${data.like == true ? 1 : 0} }
        ) {
          id
        }
      }
    `;

    const result = await client.mutate({
      mutation: query,
    });

    return new Response(JSON.stringify({ success: true, data: result.data }), {
      status: 200,
    });
  } catch (error) {
    console.error("Error in API:", error);
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}
