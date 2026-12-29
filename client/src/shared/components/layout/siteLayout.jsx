import { Outlet } from 'react-router-dom'
import Footer from './footer'
import Header from './header'

// Website header and footer around the public and sign-up pages. The application form and the
// dashboard have their own navigation, so their routes stay outside this layout.
const SiteLayout = ({ header, footer }) => (
  <>
    <Header data={header} />
    <Outlet />
    <Footer data={footer} />
  </>
)

export default SiteLayout
