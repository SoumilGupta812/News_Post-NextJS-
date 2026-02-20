import { getNewsItem } from "@/lib/news";
import Link from "next/link";
import { notFound } from "next/navigation";
export default async function NewsDetail({ params }) {
  const newsId = params.id;
  const news = await getNewsItem(newsId);
  if (!news) {
    notFound();
  }
  return (
    <article className="news-article">
      <header>
        <Link href={`/news/${news.slug}/images`}>
          <img src={`/images/news/${news.image}`} alt={news.title} />
        </Link>
        <h1>{news.title}</h1>
        <time dateTime={news.date}>{news.date}</time>
      </header>
      <p>{news.content}</p>
    </article>
  );
}
