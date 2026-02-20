import { notFound } from "next/navigation";
import { getNewsItem } from "@/lib/news";
export default async function NewsImage({ params }) {
  const newsId = params.id;
  const news = await getNewsItem(newsId);
  if (!news) {
    notFound();
  }
  return <img src={`/images/news/${news.image}`} alt={news.title} />;
}
