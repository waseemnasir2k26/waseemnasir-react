import { ArticlePage, articleMetadata, otherPosts } from "../_article";
import { getPost } from "../posts";
import { body } from "../_content/clinic-assistant-questions";

const post = getPost("questions-before-buying-whatsapp-booking-assistant-clinic")!;

export const metadata = articleMetadata(post);

export default function ClinicAssistantQuestionsPost() {
  return (
    <ArticlePage
      post={post}
      body={body}
      related={[
        ...otherPosts(post.slug),
        ["/book", "Book a free 30-minute automation audit"],
      ]}
    />
  );
}
