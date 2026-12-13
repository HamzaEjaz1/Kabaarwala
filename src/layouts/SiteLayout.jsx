import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import PickupBag from '../components/PickupBag'
import ScrollProgress from '../components/ScrollProgress'
import StickyCta from '../components/StickyCta'
import { BagProvider } from '../context/BagContext'

export default function SiteLayout() {
  return (
    <BagProvider>
      <ScrollProgress />
      <Header />
      <Outlet />
      <Footer />
      <PickupBag />
      <StickyCta />
    </BagProvider>
  )
}