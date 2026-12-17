import { ApolloClient, InMemoryCache, gql } from "@apollo/client";

const BASE_URL =
  (process.env.NEXT_APP_API_BASE_URL as string) ||
  (process.env.td_api as string);

const client = new ApolloClient({
  uri: `${BASE_URL}/graphql`,
  cache: new InMemoryCache(),
});

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const query = gql`
      mutation {
        create_posts_comments_item(
          data: {
            name: "${data.name}"
            email: "${data.email}"
            comment: "${data.comment}"
            website: "${data.webSite}"
            post_id: "${data.postId}"
            parent: "${data.id}"
          }
        ) {
          id
          name
          email
          website
          post_id
          parent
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
    console.error("Error sending message:", error);
  }
}
