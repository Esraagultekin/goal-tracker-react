// Home componentini içe aktarıyoruz.
// Uygulamanın ana sayfası bu component içinde çalışır.
import Home from "./pages/Home";

// App componenti React uygulamasının giriş noktasıdır.
// Şu an sadece Home componentini render eder.
export default function App() {
  return <Home />;
}
