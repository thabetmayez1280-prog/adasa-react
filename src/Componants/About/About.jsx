import { FaStickyNote, FaUsers, FaFolderOpen, FaPenNib } from 'react-icons/fa'
import blogData from '../Blog/posts.json';

import { FaYoutube, FaGithub, FaLinkedinIn, FaFacebookF } from "react-icons/fa"



const socials = [
    { name: "YouTube", icon: FaYoutube, href: "https://youtube.com" },
    { name: "GitHub", icon: FaGithub, href: "https://github.com" },
    { name: "LinkedIn", icon: FaLinkedinIn, href: "https://linkedin.com" },
]


const stats = [
    { icon: FaStickyNote, value: "50+", label: "مقالة" },
    { icon: FaUsers, value: "10 آلاف+", label: "قارئ" },
    { icon: FaFolderOpen, value: "4", label: "تصنيفات" },
    { icon: FaPenNib, value: "6", label: "كاتب" },
]



export default function About() {
    return (
        <>

            <section className='bg-[#100C0A] mx-auto bg-[linear-gradient(to_right,#ffffff10_1.5px,transparent_1.5px),linear-gradient(to_bottom,#ffffff10_1.5px,transparent_1.5px)]
                                    bg-size-[60px_60px] pt-20'>

                <div className='w-[80%] mx-auto'>
                    <h3 className='w-fit m-auto text-white bg-[#25160B] border border-amber-700 rounded-3xl py-2 px-5 text-[14px]'>
                        من نحن
                    </h3>

                    <h1 className='text-[72px] text-center text-white font-bold mt-5'>
                        مهمتنا هي
                        <span className='text-[#F4A21E]'> الإعلام والإلهام</span> <br />


                    </h1>
                    <p className='text-white/70 text-[24px] mt-10'>مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.</p>


                    <div className="mt-15 pb-15 mx-auto flex w-fit gap-5 text-white">
                        {stats.map(({ icon: Icon, value, label }) => (
                            <div
                                key={label}
                                className="mx-auto flex w-40 flex-col items-center rounded-2xl border border-white/10 bg-[#141414] py-2"
                            >
                                <Icon className="text-[24px] text-[#FE6900]" />
                                <h4 className="py-1 text-[30px] font-bold text-[#FAA11E]">{value}</h4>
                                <span className="text-[14px] text-white/30">{label}</span>
                            </div>
                        ))}
                    </div>

                </div>

            </section>



            <section className='bg-[#100C0A]'>
                <h3 className='w-fit m-auto text-white bg-[#25160B] border border-amber-700 rounded-3xl py-2 px-8 text-[14px]'>
                    فريقتا
                </h3>

                <h1 className='text-[36px] text-center text-white font-bold mt-5'>
                    تعرف على كتابنا

                </h1>
                <p className='text-white/40 text-[18px] mt-5 pb-20 text-center'>فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.

                </p>


                <div className="mx-auto w-[80%] grid grid-cols-1 gap-6 pb-20 sm:grid-cols-2 lg:grid-cols-3 text-white">
                    {blogData?.posts?.map((post) => (
                        <div
                            key={post.id}
                            className="flex flex-col items-center rounded-2xl border border-white/20 bg-[#141414] p-6 text-center text-white"
                        >
                            <img
                                src={post.image}
                                alt={post.name}
                                className="h-32 w-32 rounded-full object-cover"
                            />

                            <h3 className="mt-4 text-xl font-bold ">{post.author.name}</h3>
                            <p className=" text-[#FE6900]">{post.author.role}</p>

                            <div className="mt-4 flex gap-3 ">
                                {socials.map(({ name, icon: Icon, href }) => (
                                    <a
                                        key={name}
                                        href={href}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={name}
                                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 text-white/20 transition hover:border-amber-400 "
                                    >
                                        <Icon className='bg-white/40' />
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

        </>
    )
}
