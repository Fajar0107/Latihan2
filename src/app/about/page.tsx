import Navbar from "../components/Navbar"

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="p-6">
        <h2 className="text-3xl font-bold mb-4">Tentang Digiars</h2>
        <p className="text-lg">
          Digiars lahir dari kebutuhan akan sistem pengarsipan digital yang modern,
          aman, dan mudah digunakan. Kami berkomitmen untuk membantu organisasi,
          perusahaan, dan individu dalam mengelola dokumen penting secara efisien.
        </p>
        <p className="mt-4">
          Misi kami adalah mendukung transformasi digital di Indonesia dengan
          menghadirkan layanan arsip digital yang terpercaya.
        </p>
      </main>
    </>
  )
}
