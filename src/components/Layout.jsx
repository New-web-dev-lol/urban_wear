
import Navbar from './Navbar'
import Footer from './Footer'

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#222321]">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}

export default Layout
