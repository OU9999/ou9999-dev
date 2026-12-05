import { PostPageContent } from "@/components/main-section/post-page-content";
import {
  getAllPosts,
  getPostFromParamsBySlug,
  type PostParams,
} from "@/utils/post-util";
import { defaultLocale } from "@/i18n/config";
import { createPostMetadata, siteTitle } from "@/constant/meta-data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface IPostPageProps {
  params: Promise<PostParams>;
}

export const generateMetadata = async ({
  params,
}: IPostPageProps): Promise<Metadata> => {
  const post = getPostFromParamsBySlug(await params, defaultLocale);

  if (!post) {
    return {};
  }

  const title = `${post.title} | ${siteTitle}`;
  const thumbnail = `/imgs/openGraph/${post.thumbnail}.png`;

  return createPostMetadata({
    title,
    description: post.description,
    image: thumbnail,
    locale: defaultLocale,
    pathname: `/p/${post.slugAsParams}`,
    publishedTime: post.date,
    tags: post.tags,
  });
};

export const generateStaticParams = async (): Promise<PostParams[]> => {
  const posts = await getAllPosts(defaultLocale);
  return posts.map((page) => ({
    title: page.slugAsParams,
  }));
};

const PostPage = async ({ params }: IPostPageProps) => {
  const post = getPostFromParamsBySlug(await params, defaultLocale);

  if (!post) {
    notFound();
  }

  return <PostPageContent post={post} locale={defaultLocale} />;
};

export default PostPage;
