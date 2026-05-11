import { useEffect } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AppShell } from "@/components/layout/AppShell"
import { ProtectedRoute } from "@/components/layout/ProtectedRoute"
import { Home } from "@/pages/Home"
import { Movie } from "@/pages/Movie"
import { Search } from "@/pages/Search"
import { Lists } from "@/pages/Lists"
import { Profile } from "@/pages/Profile"
import { Feed } from "@/pages/Feed"
import { SignIn } from "@/pages/SignIn"
import { SignUp } from "@/pages/SignUp"
import { CollectionPage } from "@/pages/Collection"
import { NotFound } from "@/pages/NotFound"
import { useAuthStore } from "@/store/auth"
import { useListsStore } from "@/store/lists"

function App() {
  const init = useAuthStore((s) => s.init)
  const ensureDefaults = useListsStore((s) => s.ensureDefaults)

  useEffect(() => {
    init()
    ensureDefaults()
  }, [init, ensureDefaults])

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<Movie />} />
          <Route path="/search" element={<Search />} />
          <Route path="/collection/:id" element={<CollectionPage />} />
          <Route
            path="/lists"
            element={
              <ProtectedRoute>
                <Lists />
              </ProtectedRoute>
            }
          />
          <Route
            path="/feed"
            element={
              <ProtectedRoute>
                <Feed />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
