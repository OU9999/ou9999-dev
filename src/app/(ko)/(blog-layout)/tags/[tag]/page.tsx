import { ContentHeader } from "@/components/content-header/content-header";
import { PostBox } from "@/components/main-section/post-box";
import {
  getAllPosts,
  getPostsFromParamsByTag,
  type TagParams,
} from "@/utils/post-util";
import { defaultLocale } from "@/i18n/config";
import { createPageMetadata, siteTitle } from "@/constant/meta-data";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

interface ITagPageProps {
  params: Promise<TagParams>;
}

export const generateMetadata = async ({
  params,
}: ITagPageProps): Promise<Metadata> => {
  const slug = decodeURIComponent((await params).tag);
  const title = `${slug.toUpperCase()} | ${siteTitle}`;

  return createPageMetadata({
    title,
    locale: defaultLocale,
    pathname: `/tags/${encodeURIComponent(slug)}`,
  });
};

export const generateStaticParams = async (): Promise<TagParams[]> => {
  const tags = new Set<string>();

  getAllPosts(defaultLocale).forEach((post) => {
    post.tags.forEach((tag) => tags.add(tag));
  });

  return Array.from(tags).map((tag) => ({
    tag: encodeURIComponent(tag),
  }));
};

const TagPage = async ({ params }: ITagPageProps) => {
  const resolvedParams = await params;
  const posts = getPostsFromParamsByTag(resolvedParams, defaultLocale);
  const tag = decodeURIComponent(resolvedParams.tag).toUpperCase();
  const t = await getTranslations({ locale: defaultLocale, namespace: "TagPage" });

  return (
    <>
      <ContentHeader
        title={t("headerTitle", { tag })}
        text={t("headerText")}
        locale={defaultLocale}
        main
      />
      <section className="w-full bg-transparent px-6 pb-12 pt-6 text-google-paper md:pb-16 md:pt-8">
        <div className="mx-auto w-full max-w-[1320px]">
          <div className="mb-6 flex items-baseline justify-between gap-4 md:mb-8">
            <h2 className="font-brand text-lg font-normal leading-[26px] text-current md:text-[22px] md:leading-[30px]">
              {t("heading")}
            </h2>
            <p className="font-sans text-sm leading-[22px] text-google-muted">
              {t("postCount", { count: posts.length })}
            </p>
          </div>
          <div className="grid w-full grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 md:gap-x-8 md:gap-y-16 xl:grid-cols-3">
            {posts.map((post) => (
              <PostBox
                key={"post" + post._id}
                title={post.title}
                tags={post.tags}
                description={post.description}
                date={post.date}
                thumbnail={post.thumbnail}
                slug={post.slugAsParams}
                locale={defaultLocale}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default TagPage;
