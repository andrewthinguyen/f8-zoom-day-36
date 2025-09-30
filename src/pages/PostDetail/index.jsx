import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import Loading from "../../components/Loading";
import styles from "./PostDetail.module.css";

function PostDetail() {
  const params = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`)
      .then((res) => {
        if (!res.ok) {
          navigate("/posts", { replace: true });
          return null;
        }
        return res.json();
      })
      .then((postData) => {
        if (postData) {
          setPost(postData);
        }
      });
  }, [navigate, params.id]);

  useEffect(() => {
    if (!post?.id) return;

    fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}/comments`)
      .then((res) => res.json())
      .then((commentsData) => setComments(commentsData));
  }, [post, params.id]);

  if (!post) return <Loading />;

  return (
    <div className={styles.postDetail}>
      <article className={styles.postCard}>
        <h1 className={styles.postTitle}>Tieu de bai viet: {post.title}</h1>
        <p className={styles.postBody}>Noi dung: {post.body}</p>
      </article>

      <section className={styles.commentsSection}>
        <h2 className={styles.commentsHeading}>Binh luan ve bai viet</h2>
        {!comments && <Loading />}
        {comments && comments.length > 0 ? (
          <ul className={styles.commentsList}>
            {comments.map((comment) => (
              <li key={comment.id} className={styles.commentItem}>
                <p className={styles.commentAuthor}>
                  Nguoi binh luan: <span>{comment.name}</span>
                </p>
                <p className={styles.commentBody}>Noi dung: {comment.body}</p>
                <p className={styles.commentMeta}>ID cua user: {comment.id}</p>
              </li>
            ))}
          </ul>
        ) : null}
        {comments && comments.length === 0 && (
          <p className={styles.emptyState}>Chua co binh luan nao.</p>
        )}
      </section>
    </div>
  );
}

export default PostDetail;
