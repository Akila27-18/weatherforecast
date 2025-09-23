import Head from "next/head";

export default function BlogListing({ posts }) {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* SEO Meta Tags */}
      <Head>
        <title>Blog Listing | MyApp</title>
        <meta name="description" content="A list of blogs fetched at request time using SSR." />
        <meta property="og:title" content="Blog Listing | MyApp" />
        <meta property="og:description" content="SEO-friendly blog listing page using Next.js SSR." />
      </Head>

      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-3xl font-bold mb-6 text-center">Blog Posts</h1>

        <ul className="space-y-4">
          {posts.map((post) => (
            <li
              key={post.id}
              className="p-4 border rounded-lg hover:shadow-md transition"
            >
              <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
              <p className="text-gray-600">{post.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// SSR: Fetch data on every request
export async function getServerSideProps() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
  const posts = await res.json();

  return {
    props: { posts },
  };
}
