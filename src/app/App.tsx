import MainLayout from "../components/layout/MainLayout"
import BundleBuilderPage from "../pages/bundle-builder/BundleBuilderPage"
import '../styles/bundle.css'

const App = () => {
  return (
    <MainLayout>
      <BundleBuilderPage />
    </MainLayout>
  )
}

export default App