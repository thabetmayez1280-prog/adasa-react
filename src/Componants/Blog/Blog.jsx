import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import blogData from './posts.json'

const categories = ["جميع المقالات", "إضاءة", "بورتريه", "مناظر طبيعية", "تقنيات", "معدات"]

export default function Blog() {
  const [active, setActive] = useState("جميع المقالات")

  const filteredPosts =
    active === "جميع المقالات"
      ? blogData.posts
      : blogData.posts.filter((post) => post.category === active)

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-center">
      <section className="mx-auto bg-[#0A0A0A] bg-[linear-gradient(to_right,#ffffff10_1.5px,transparent_1.5px),linear-gradient(to_bottom,#ffffff10_1.5px,transparent_1.5px)] bg-size-[60px_60px] pt-20 pb-10 text-center">
        <h3 className="m-auto w-fit rounded-3xl border border-amber-700 bg-[#25160B] px-5 py-2 text-[14px] text-white">
          مرحباً بك في عدسة
        </h3>
        <h1 className="mt-5 text-center text-[72px] font-bold text-white">
          استكشف <span className="text-[#F4A21E]">مقالاتنا</span>
        </h1>
        <p className="mt-10 text-[24px] text-white/50">
          اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
        </p>
      </section>

      <section className="mx-auto mt-10 w-[80%] py-5">
        <div className="flex items-center justify-between gap-4">
          <input
            type="search"
            placeholder="ابحث في المقالات"
            className="rounded-2xl border border-[#874416] bg-[#161616] px-4 py-2 text-white"
          />

          <ul className="flex flex-wrap gap-6">
            {categories.map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => setActive(cat)}
                  className={`cursor-pointer rounded-2xl border p-2 transition hover:border-amber-600 ${
                    active === cat
                      ? "border-amber-600 text-white"
                      : "border-white/20 text-white/50"
                  }`}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-5 flex text-white/50">
          عرض {filteredPosts.length} مقالات{active !== "جميع المقالات" && ` في ${active}`}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              className="rounded-2xl border border-white/10 bg-[#161616] p-5 text-right"
            >
              <img
                src={post.image}
                alt={post.title}
                className="h-56 w-full rounded-xl object-cover"
              />
              <div className="my-4 flex gap-5 text-white/30">
                <h5>{post.date}</h5>
                <h5>{post.readTime}</h5>
              </div>

              <h2 className="mb-3 text-xl font-bold text-white">{post.title}</h2>
              <p className="mb-5 text-white/30">{post.excerpt}</p>
              <hr className="border-white/10" />

              <div className="flex items-center justify-between">
                <div className="mt-5 flex items-center gap-3 text-white">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <h5 className="text-[14px]">{post.author.name}</h5>
                    <p className="text-[12px] text-white/30">{post.author.role}</p>
                  </div>
                </div>

                <NavLink
                  to={`/blog/${post.slug}`}
                  className="mt-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#2D1C0B] text-[#FF6900]"
                >
                  ‹
                </NavLink>
              </div>
            </div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <p className="mt-10 text-white/40">لا توجد مقالات في هذا التصنيف</p>
        )}
      </section>
    </main>
  )
}