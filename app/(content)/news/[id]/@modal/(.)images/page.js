import ModalBackdrop from "@/components/modal-backdrop";
import { notFound } from "next/navigation";
import { getNewsItem } from "@/lib/news";
export default async function InterceptedNewsImage({ params }) {
  const newsId = params.id;
  const news = await getNewsItem(newsId);
  if (!news) {
    notFound();
  }
  return (
    <>
      <ModalBackdrop />
      <dialog open className="modal">
        <div className="fullscreen-image">
          <img src={`/images/news/${news.image}`} alt={news.title} />
        </div>
      </dialog>
    </>
  );
}
