import Navbar from "../components/Navbar"

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="p-6">
        <h2 className="text-3xl font-bold mb-4">Kontak Digiars</h2>
        <p className="text-lg">Hubungi kami melalui:</p>
        <ul className="mt-4 space-y-2">
          <li>Email: support@digiars.com</li>
          <li>Telepon: (021) 123-4567</li>
          <li>Alamat: Jl. Teknologi No. 10, Jakarta</li>
        </ul>
      </main>
    </>
  )
}
