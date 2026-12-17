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

export async function GET(req: Request) {
  const lang = getCookie("NEXT_LOCALES") || (await getLocale());
  try {
    const query = gql`
      query{
      site_settings{
        socials
      }
      static_content_texts{ 
        translations(filter: {languages_code: {code: {_eq: "${lang}"}}}){
          contactus_page_title
          contactus_page_content_title  
          contactus_page_content_text 
          contact_us_subtitle
          contactus_page_intro
          contactus_page_title_2
        }
      }
    }
    `;

    const { data } = await client.query({
      query,
    });

    return NextResponse.json({
      data: data,
    });
  } catch (error) {
    console.error("Error in API:", error);
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}
