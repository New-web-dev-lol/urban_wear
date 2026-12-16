
import Navbar from './Navbar'
import Footer from './Footer'
import { MessageCircle } from 'lucide-react'

function Layout({ children }) {
  const message = "Hi! Welcome to UrbanWear 👋 I'd like to make an enquiry. Can you help me?"

  const whatsappLink = `https://wa.me/254705762053?text=${encodeURIComponent(message)}`

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#222321]">
      <Navbar />

      <main>{children}</main>

      <Footer />

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with UrbanWear on WhatsApp"
        className="fixed bottom-6 right-6 z-50  flex items-center gap-2 rounded-full bg-green-500 px-5 py-3 text-white shadow-lg transition hover:bg-green-600"
      >
        <MessageCircle size={22} />
        <span className="font-semibold">WhatsApp</span>
      </a>
    </div>
  )
}

export default Layout
