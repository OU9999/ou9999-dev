import { ContentHeader } from "@/components/content-header/content-header";
import { GiscusComment } from "@/components/main-section/giscus-comment";
import { Mdx } from "@/components/main-section/mdx-components";
import {
  getAllPosts,
  getPostComponent,
  getPostFromParamsBySlug,
  type PostParams,
} from "@/utils/post-util";
import { createPostMetadata, siteTitle } from "@/constant/meta-data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

const postProseClassName =
  "mx-auto w-full max-w-[624px] pb-20 pt-12 prose prose-google prose-img:mb-0 prose-p:mx-0 prose-p:my-0 prose-p:mt-7 prose-p:max-w-none prose-p:text-base prose-p:font-normal prose-p:leading-7 prose-p:text-google-paper prose-li:text-base prose-li:leading-7 prose-headings:mx-0 prose-headings:max-w-none prose-headings:break-keep prose-headings:[overflow-wrap:anywhere] prose-headings:font-sans prose-headings:font-normal prose-headings:text-google-paper prose-h2:mb-0 prose-h2:mt-12 prose-h2:text-[26px] prose-h2:leading-9 prose-h3:mb-0 prose-h3:mt-12 prose-h3:text-[22px] prose-h3:leading-8 prose-ul:mx-0 prose-ul:max-w-none prose-ol:mx-0 prose-ol:max-w-none prose-blockquote:mx-0 prose-blockquote:max-w-none prose-blockquote:border-l-0 prose-blockquote:pl-0 prose-blockquote:not-italic prose-blockquote:font-normal prose-blockquote:text-google-paper prose-a:text-google-paper prose-a:underline prose-a:decoration-google-paper/50 prose-a:underline-offset-4 prose-a:transition-colors hover:prose-a:text-white prose-quoteless prose-strong:text-google-paper prose-video:mb-0 md:pb-28 md:pt-16 md:prose-p:text-[17px] md:prose-p:leading-[30px] md:prose-li:text-[17px] md:prose-li:leading-[30px] md:prose-h2:mt-16 md:prose-h2:text-[30px] md:prose-h2:leading-[42px] md:prose-h3:mt-16 md:prose-h3:text-[24px] md:prose-h3:leading-[34px]";

interface IPostPageProps {
  params: Promise<PostParams>;
}

export const generateMetadata = async ({
  params,
}: IPostPageProps): Promise<Metadata> => {
  const post = getPostFromParamsBySlug(await params, "en");

  if (!post) {
    return {};
  }

  const title = `${post.title} | ${siteTitle}`;
  const thumbnail = `/imgs/openGraph/${post.thumbnail}.png`;

  return createPostMetadata({
    title,
    description: post.description,
    image: thumbnail,
    locale: "en",
    pathname: `/p/${post.slugAsParams}`,
    publishedTime: post.date,
    tags: post.tags,
  });
};

export const generateStaticParams = async (): Promise<PostParams[]> => {
  const posts = await getAllPosts("en");
  return posts.map((page) => ({
    title: page.slugAsParams,
  }));
};

const PostPage = async ({ params }: IPostPageProps) => {
  const post = getPostFromParamsBySlug(await params, "en");

  if (!post) {
    notFound();
  }

  const MdxComponent = await getPostComponent(post.slugAsParams, "en");

  return (
    <>
      <article className="w-full overflow-x-hidden bg-transparent px-6 text-google-paper">
        <div className="mx-auto w-full max-w-[976px]">
          <ContentHeader
            title={post.title}
            text={post.description}
            img={post.thumbnail}
            tags={post.tags}
            date={post.date}
            locale="en"
          />
          <div className={postProseClassName}>
            <Mdx Component={MdxComponent} />
          </div>
        </div>
      </article>
      <div className="w-full bg-transparent px-6">
        <div className="mx-auto w-full max-w-[976px]">
          <div className="mx-auto w-full max-w-[624px]">
            <GiscusComment locale="en" />
          </div>
        </div>
      </div>
    </>
  );
};

export default PostPage;
