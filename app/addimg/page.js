'use client'
import React, { useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'

export default function AddImagePage() {
    const router = useRouter()

    const [title, setTitle] = useState('')
    const [file, setFile] = useState(null)
    const [loading, setLoading] = useState(false)

   const handleSubmit = async (e) => {
  e.preventDefault()

  if (!file) {
    toast.error('Please select an image')
    return
  }

  try {
    setLoading(true)

    const data = new FormData()
    data.append('image', file)

    const cloudRes = await axios.post(
      `https://api.imgbb.com/1/upload?key=7b9be9818d1db5672cf33fb9f0d47fa5`,
      data
    )

    const imageUrl = cloudRes.data.data.url
    console.log("url :", imageUrl);

    await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/addimg`,
      {
        title,
        image: imageUrl,
      }
    )

    toast.success('Image added successfully ')
    router.push('/gallery')

  } catch (err) {
    console.log(err)
    toast.error('Upload failed ')
  } finally {
    setLoading(false)
  }
}

    return (
        <section className="min-h-screen bg-gray-50 px-4 py-10 flex items-center justify-center">

            <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl p-8">

                {/* 🎯 TITLE */}
                <h2 className="text-2xl md:text-3xl font-bold text-[#215152] mb-6 text-center">
                    Add Image to Gallery
                </h2>

                {/* FORM */}
                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* TITLE INPUT */}
                    <div>
                        <label className="block text-sm text-gray-600 mb-1">
                            Image Title
                        </label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter image title"
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#215152]"
                            required
                        />
                    </div>

                    {/* FILE INPUT */}
                    <div>
                        <label className="block text-sm text-gray-600 mb-1">
                            Upload Image
                        </label>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setFile(e.target.files[0])}
                            className="w-full border rounded-lg p-2 cursor-pointer"
                            required
                        />
                    </div>

                    {/* PREVIEW */}
                    {file && (
                        <div className="mt-3">
                            <img
                                src={URL.createObjectURL(file)}
                                alt="preview"
                                className="w-full h-auto object-cover rounded-lg"
                            />
                        </div>
                    )}

                    {/* BUTTON */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#215152] hover:bg-[#163f3f] text-white py-3 rounded-lg font-semibold transition"
                    >
                        {loading ? 'Uploading...' : 'Upload Image'}
                    </button>

                </form>

            </div>

        </section>
    )
}