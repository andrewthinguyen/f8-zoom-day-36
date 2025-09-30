import styles from "./Loading.module.css";

function Loading() {
  return (
    //thêm phần role và aria để có thể sau này code chuẩn hơn các website hỗ trợ cho người khiếm thị. :D. Tập cho quen dần ạ
    <div className={styles.loading} role="status" aria-busy="true">
      <span className={styles.spinner} aria-hidden="true" />
    </div>
  );
}
export default Loading;
