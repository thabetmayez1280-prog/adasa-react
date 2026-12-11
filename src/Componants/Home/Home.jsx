import { NavLink } from 'react-router-dom'
import blogData from '../Blog/posts.json';



export default function Home() {
    return (

        <>

            <main className='text-center min-h-screen bg-[#0A0A0A]'>

                <section className='mx-auto bg-[linear-gradient(to_right,#ffffff10_1.5px,transparent_1.5px),linear-gradient(to_bottom,#ffffff10_1.5px,transparent_1.5px)]
                                    bg-size-[60px_60px] pt-20'>

                    <h3 className='w-fit m-auto text-white bg-[#25160B] border border-amber-700 rounded-3xl py-2 px-5 text-[14px]'>
                        مرحباً بك في عدسة
                    </h3>

                    <h1 className='text-[72px] text-center text-white font-bold mt-5'>
                        اكتشف <span className='text-[#F4A21E]'>فن</span> <br />
                        التصوير الفوتوغرافي

                    </h1>
                    <p className='text-white/70 text-[24px] mt-10'>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في <br /> التصوير.</p>

                    <div className='mt-15'>
                        <NavLink to='blog' className='text-white font-bold px-8  py-3 text-16 rounded-4xl border border-white/10 mt-10 gap-4 bg-[#EE5F0F] hover:transition-transform hover:duration-300 hover:ease-in-out hover:-translate-y-1' > استكشف المقالات</NavLink>
                        <NavLink to='about' className='text-white font-bold px-8  py-3 text-16 rounded-4xl border border-white/10 ms-4 hover:text-[#F9580E] hover:bg-[#25160B]' >اعرف المزيد</NavLink>
                    </div>


                    <div className='mt-15 pb-15 flex  w-fit gap-5 mx-auto'>
                        <div className='bg-[#141414] border border-white/10 m-auto w-40 py-2 rounded-2xl'>
                            <span className='text-[#FE6900] text-[24px]'> <i class="fa-solid fa-note-sticky"></i> </span>
                            <h4 className='text-[#FAA11E] text-[30px] font-bold py-1'>50+</h4>
                            <span className='text-[14px] text-white/30 '>مقالة</span>
                        </div>                        <div className='bg-[#141414] border border-white/10 m-auto w-40 py-2 rounded-2xl'>
                            <span className='text-[#FE6900] text-[24px]'> <i class="fa-sharp fa-solid fa-people-line"></i> </span>
                            <h4 className='text-[#FAA11E] text-[30px] font-bold py-1'>10 الف+</h4>
                            <span className='text-[14px] text-white/30 '>قاري</span>
                        </div>                        <div className='bg-[#141414] border border-white/10 m-auto w-40 py-2 rounded-2xl'>
                            <span className='text-[#FE6900] text-[24px]'> <i class="fa-solid fa-folder-open"></i> </span>
                            <h4 className='text-[#FAA11E] text-[30px] font-bold py-1'>4</h4>
                            <span className='text-[14px] text-white/30 '>تصنيفات</span>
                        </div>                        <div className='bg-[#141414] border border-white/10 m-auto w-40 py-2 rounded-2xl'>
                            <span className='text-[#FE6900] text-[24px]'> <i class="fa-solid fa-pen-nib"></i> </span>
                            <h4 className='text-[#FAA11E] text-[30px] font-bold py-1'>6</h4>
                            <span className='text-[14px] text-white/30 '>كاتب</span>
                        </div>

                    </div>

                </section>

                <section className='w-[80%] mx-auto mt-20 bg-[#0A0A0A] py-5'>

                    <h4 className='w-fit text-[#FE6900] font-bold bg-[#25160B] border border-amber-700 rounded-3xl py-2 px-5 text-[14px]'>مميز</h4>
                    <h2 className='text-white text-[60px] font-bold  w-fit '>مقالات مختارة</h2>


                    <div className='flex items-center justify-between'>
                        <p className='text-white/50 text-[18px]'>محتوى منتقى لبدء رحلة تعلمك </p>
                        <div className='bg-[#F64B00] w-fit rounded-2xl p-4'>
                            <NavLink />  عرض الكل <span><i class="fa-solid fa-angle-left"></i></span> < NavLink />
                        </div>
                    </div>


                    {blogData?.posts?.slice(0, 3).map((post) =>


                        <div className="flex border border-white/20 rounded-2 mt-5 rounded-2xl">

                            <div className='bg-red w-[50%]'>
                                <img src={post.image}
                                    alt={post.name} />
                            </div>
                            {/* details */}
                            <div className=' text-white p-5 w-[50%] text-right    flex flex-col h-full'>
                                <div className='flex gap-3 text-white/30'>
                                    <h5>{post.readTime}.</h5>
                                    <h5>{post.tags}.</h5>
                                </div>
                                <h2 className='text-[30px] font-bold hover:text-[#F64B00] mt-2'>{post.title}</h2>
                                <p className='text-white/40 py-5'>{post.excerpt}</p>
                                <div className='flex justify-between items-center mt-auto'>
                                    <div className="text-white flex items-center gap-3 mt-5">
                                        <img
                                            src={post.author.avatar}
                                            alt={post.author.name}
                                            className="w-12 h-12 rounded-full object-cover"
                                        />

                                        <div className="text-white font-body">
                                            <h5 className='text-[14px] '>{post.author.name}</h5>
                                            <p className="text-white/30 text-[12px]">{post.author.role}</p>
                                        </div>
                                    </div>
                                    <div className="mt-5  flex justify-center items-center text-2xs">
                                        <div className='flex justify-center items-center text-[14px] text-[#F64B00] font-bold gap-3' >
                                            <span> اقرا المزيد </span>                                            
                                            <i class="fa-solid fa-greater-than"></i>
                                        </div>
                                    </div>
                                </div>

                            </div>

                        </div>

                    )}


                </section>


            </main>


        </>


    )
}
