import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function NotForProfitLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  )
}
