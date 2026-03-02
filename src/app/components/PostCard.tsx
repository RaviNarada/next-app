interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export default function PostCard({ post }: { post: Post }) {
  return (
    <div>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
    </div>
  );
}
