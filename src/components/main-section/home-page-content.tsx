import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { ContentHeader } from "@/components/content-header/content-header";
import { PostBox } from "@/components/main-section/post-box";
import type { AppLocale } from "@/i18n/config";
import { getAllPosts } from "@/utils/post-util";

interface HomePageContentProps {
  locale: AppLocale;
  homeBrush?: ReactNode;
}

const HomePageContent = async ({ locale, homeBrush }: HomePageContentProps) => {
  const t = await getTranslations({ locale, namespace: "HomePage" });
  const posts = getAllPosts(locale);

  return (
    <>
      <ContentHeader
        title={t("heroTitle")}
        text={t("heroText")}
        locale={locale}
        brandBrush
        brandBrushMark={homeBrush}
        main
      />
      <section className="w-full bg-transparent px-6 pb-12 pt-6 text-google-paper md:pb-16 md:pt-8">
        <div className="mx-auto w-full max-w-[1320px]">
          <div className="mb-6 flex items-baseline justify-between gap-4 md:mb-8">
            <h2 className="font-brand text-lg font-normal leading-[26px] text-current md:text-[22px] md:leading-[30px]">
              {t("latestArticles")}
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
                locale={locale}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export { HomePageContent };
