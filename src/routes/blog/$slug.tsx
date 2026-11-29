import { createFileRoute, notFound } from '@tanstack/react-router';

import { getPost, loadPostContent } from '@/lib/content/posts';
import BlogPostPage from '@/lib/pages/blog-post';
import { buildSeo } from '@/lib/utils/seo';

export const Route = createFileRoute('/blog/$slug')({
  loader: async ({ params }) => {
    const post = getPost(params.slug);
    if (!post) {
      throw notFound();
    }
    // Load the post's MDX chunk before rendering (see BlogPostPage).
    await loadPostContent(post.slug);
    return post;
  },
  head: ({ loaderData: post, params }) =>
    post
      ? buildSeo({
          description: post.summary,
          image: post.image,
          modifiedTime: post.modifiedAt,
          path: `/blog/${post.slug}`,
          publishedTime: post.publishedAt,
          title: post.title,
          type: 'article',
        })
      : buildSeo({ path: `/blog/${params.slug}`, title: 'Post not found' }),
  component: BlogPostRoute,
});

// A hoisted function declaration, so `component: BlogPostRoute` above can use it.
function BlogPostRoute() {
  return <BlogPostPage post={Route.useLoaderData()} />;
}
