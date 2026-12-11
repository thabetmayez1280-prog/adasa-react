
import { FaYoutube, FaGithub, FaLinkedinIn, FaFacebookF } from "react-icons/fa"
import { FaHeart } from "react-icons/fa"


const socials = [
  { name: "YouTube", icon: FaYoutube, href: "https://youtube.com" },
  { name: "GitHub", icon: FaGithub, href: "https://github.com" },
  { name: "LinkedIn", icon: FaLinkedinIn, href: "https://linkedin.com" },
  { name: "Facebook", icon: FaFacebookF, href: "https://facebook.com" },
]


export default function Footer() {

  return (
    <>

      <div className="bg-[#0A0A0A] ">


        <div className='flex mx-auto justify-between w-[80%] text-white p-5 gap-10'>

          <div className='w-[25%]'>

            <div className="flex items-center gap-5 ">
              <div className='flex justify-center items-center bg-amber-400 rounded-2xl w-12 h-12 text-xl font-bold'>
                <span >ع</span>
              </div>
              <h3 className='text-white font-bold text-[20px]'>عدسة</h3>
            </div>

            <p className='my-4 text-white/40 text-[14px]'>
              مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.
            </p>

            <div>
              <div className="flex gap-3">
                {socials.map(({ name, icon: Icon, href }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={name}
                    className="flex justify-center items-center bg-amber-400 rounded-2xl w-12 h-12 text-xl font-bold transition hover:bg-amber-500"
                  >
                    <Icon />
                  </a>
                ))}
              </div>

            </div>
          </div>

          <div className='w-[25%] text-[14px] '>
            <h1 className='text-white font-bold text-[20px] '> ـــــــــــــ استكشف </h1>
            <h3 className="text-white/40  py-3 mt-5">الرئيسية</h3>
            <h3 className="text-white/40  py-3">المدونة</h3>
            <h3 className="text-white/40  py-3">من نحن</h3>

          </div>


          <div className='w-[25%] text-[14px] '>
            <h1 className='text-white font-bold text-[20px] '> ـــــــــــــ التصنيفات </h1>
            <h3 className="text-white/40  py-3 mt-5">اضاءة</h3>
            <h3 className="text-white/40  py-3">برترية</h3>
            <h3 className="text-white/40  py-3">مناظر طبيعية</h3>
            <h3 className="text-white/40  py-3">تقنيات</h3>

          </div>


          <div className='w-[25%] text-[14px] '>
            <h1 className='text-white font-bold text-[20px] '> ـــــــــــــ ابقي علي اطلاع </h1>
            <h3 className="text-white/40  py-3 mt-5">اشترك للحصول على أحدث المقالات والتحديثات. </h3>
            <input type="text" className="bg-[#0A0A0A] border rounded-2xl" placeholder="ادخل بريدك الالكتروني" />
            <button className="bg-[#ED5E0E] px-21 py-3 rounded-2xl mt-2">اشترك</button>
          </div>

        </div>

        <hr className="border border-white/20" />


        <div className="flex w-[80%] mx-auto py-5 justify-between">

          <div className="flex text-white/40 items-center text-[14px]">© 2026 عدسة <h6> <FaHeart className="text-red-500" />
          </h6> صنع بكل  جميع الحقوق محفوظة.</div>
          <div></div>

          <div className="flex text-white/40 gap-5 text-[14px]">

            <h6>سياسات الخصوصية</h6>
            <h6>شروط الخدمة</h6>

          </div>

        </div>

      </div>

    </>
  )
}
