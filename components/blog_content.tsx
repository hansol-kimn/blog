import { getPost } from "@/lib/test";
import Image from "next/image";
import Markdown from "./ui/markdown";

export default async function BlogContent() {
  const post = await getPost("260227_00");
  return <Markdown text={post.content}></Markdown>;
}
