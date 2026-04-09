'use client'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { MdDeleteOutline, MdOutlineDelete } from "react-icons/md";
import NavBar from '@/components/NavBar';
import FooterGrid from '@/components/Footer';
import { FaPlus } from 'react-icons/fa';
import Link from 'next/link';

export default function GalleryPage() {
  const [images, setImages] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false);


  const fetchData = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/gallery`)
      setImages(res.data.data || [])
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let ia = localStorage.getItem("IA");
    setIsAdmin(ia);
    fetchData();
  }, [])

  const handleDelete = async (id) => {
    const confirmDelete = confirm('Delete this image?')

    if (!confirmDelete) return

    try {
      await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/deleteimg`, {
        id,
      })

      fetchData()

    } catch (err) {
    }
  }

  return (
    <section className="w-full bg-[#215152]">

      <NavBar />

      {
        isAdmin && <button
          onClick={() => { }}
          className="text-white border-white cursor-pointer hover:text-white hover:bg-[#215152] border flex items-center justify-center gap-3 font-semibold px-4 py-3 rounded-2xl  transition"
        >
          Add images <FaPlus />
        </button>
      }

      <div className="bg-[#215152] my-10 text-white text-center py-5 md:py-16 px-4">
        {
          isAdmin && <Link href={'/addimg'}
            onClick={() => { }}
            className="text-white w-fit m-10 md:mb-0 ms-auto me-10 border-white cursor-pointer hover:text-white hover:bg-[#215152] border flex items-center justify-center gap-3 font-semibold px-4 py-3 rounded-2xl  transition"
          >
            Add images <FaPlus />
          </Link>
        }
        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          Our Gallery
        </h1>

        <p className="max-w-2xl mx-auto text-gray-200">
          Capturing moments of impact, growth, and community through sports.
        </p>
      </div>


      <div className="bg-gray-100 text-center py-10 px-4">
        <p className="max-w-3xl mx-auto text-gray-700 leading-relaxed">
          Every image tells a story of transformation. From grassroots training sessions to community events,
          these moments reflect the spirit of empowerment and teamwork that drives our mission.
        </p>
      </div>

      <div className="bg-gray-100 px-4 pb-16">
        {loading ? (
          <p className="text-center text-gray-600">Loading...</p>
        ) : (
          <div className="max-w-6xl mx-auto grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

            {images.map((item, index) => (
              <div
                key={index}
                className="relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition group"
              >
                {isAdmin && (
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="absolute top-2 right-2 z-10 bg-white/90 hover:bg-red-500 hover:text-white text-gray-700 p-2 rounded-full shadow transition"
                  >
                    <MdOutlineDelete size={20} />
                  </button>
                )}

                <div onClick={() => setSelected(item)} className="cursor-pointer">

                  <div className="relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title || 'gallery'}
                      className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
                    />

                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                      <span className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-lg text-sm">
                        View
                      </span>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-teal-900">
                      {item.title || 'Khel Foundation'}
                    </h3>
                  </div>

                </div>
              </div>
            ))}

          </div>
        )}
      </div>

      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-6 max-w-xl w-full shadow-xl relative"
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              ✕
            </button>

            <img
              src={selected.image}
              alt="preview"
              className="w-full max-h-[400px] object-contain rounded-lg mb-4"
            />

            <h3 className="text-center text-teal-900 font-semibold">
              {selected.title || 'Khel Foundation'}
            </h3>
          </div>
        </div>
      )}

      <FooterGrid />

    </section>
  )
}