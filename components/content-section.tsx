import Image from "next/image";
import BlogContent from "./blog_content";
import Link from "next/link";

export default function ContentSection() {
  const DummyItems = [
    {
      id: "01",
      title: "blog post 01",
      tages: ["javascript"],
      titleImage: "/title_image01.jpg",
      createAt: "2026-03-07",
      description: "javascript 공부는 끝이 없다.",
    },
    {
      id: "02",
      title: "blog post 02",
      tages: ["javascript", "typescript"],
      titleImage: "/title_image02.jpg",
      createAt: "2026-03-07",
      description: "typescript 공부도 끝이 없다.",
    },
    {
      id: "03",
      title: "blog post 03",
      tages: ["react"],
      titleImage: "/title_image03.jpg",
      createAt: "2026-03-07",
      description: "react 공부도 끝이 없다.",
    },
  ];
  return (
    <div className="">
      <div className="mx-auto max-w-7xl p-18 flex gap-15">
        <div className="max-w-2/3 w-full flex flex-col gap-12">
          {DummyItems.map((item) => {
            return (
              <div key={item.id}>
                <Link href={`/article/${item.id}`} className="flex justify-between gap-20 group">
                  <div>
                    <h2 className="text-[20px] font-medium pb-1 group-hover:text-accent smooth_animation">{item.title}</h2>
                    <p className="text-base text-[#797881]">{item.description}</p>

                    <div className="flex gap-1.5 pt-3">
                      {item.tages.map((tag) => {
                        return (
                          <span key={tag} className="text-[12px] rounded-sm px-2 py-0.5 bg-accent/50">
                            {tag}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                  <Image
                    src={item.titleImage}
                    alt={item.title + "썸네일 이미지"}
                    width={220}
                    height={120}
                    className="w-55 h-30 rounded-lg aspect-video object-cover"
                  />
                </Link>
              </div>
            );
          })}
        </div>
        <div className="bg-accent/70 grow flex-auto ">추천하는 글 모아보기</div>
      </div>
    </div>
  );
}
