
import Image from "next/image";

import bottomLine from "../../assets/header/bottom_line.webp";
import blogImage1 from "../../assets/event/blog_full1.jpg";
import blogImage2 from "../../assets/event/blog_full2.jpg";
import blogImage3 from "../../assets/event/blog_center3.jpg";

const blogPosts = [
  {
    id: 1,
    image: blogImage1,
    alt: "Nightclub event and DJ",
  },
  {
    id: 2,
    image: blogImage2,
    alt: "Nightclub music event",
  },
  {
    id: 3,
    image: blogImage3,
    alt: "Nightclub party",
  },
];

export default function RecentBlog() {
  return (
    <section className="bg-black px-5 py-10 text-white sm:hidden">
      <div className="mx-auto max-w-md">

        {/* Heading */}
        <div className="mb-6 flex flex-col items-center">
          <h2 className="text-xs font-medium uppercase tracking-[0.12em]">
            Recent Blog
          </h2>

          <Image
            src={bottomLine}
            alt=""
            className="mt-2 w-16"
          />
        </div>

        {/* Blog posts */}
        <div className="flex flex-col gap-5">
          {blogPosts.map((post) => (
            <article key={post.id}>

              {/* Blog image */}
              <Image
                src={post.image}
                alt={post.alt}
                width={970}
                height={560}
                className="h-auto w-full object-cover"
              />

              {/* Blog title */}
              <h3 className="mt-3 text-[11px] font-medium uppercase">
                More than 20 years of nightlife...
              </h3>

              {/* Blog metadata */}
              <p className="mt-2 text-[9px] text-[var(--color-primary)]">
                By Admin / 3 Comments / 16 Nov 2018
              </p>

              {/* Blog excerpt */}
              <p className="mt-2 text-[10px] leading-[1.7] text-white/80">
                It is a long established fact that a reader will be
                distracted by the readable content of a page when
                looking at its layout.
              </p>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
