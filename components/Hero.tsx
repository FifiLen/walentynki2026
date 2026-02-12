import Link from "next/link";

// Zmień ten link na link do swojej piosenki
// 1. Wejdź na Spotify -> Udostępnij -> Kopiuj link do utworu
// 2. Wklej go tutaj, ale zamień "open.spotify.com/track/" na "open.spotify.com/embed/track/"
const SPOTIFY_EMBED_URL = "https://open.spotify.com/embed/track/2qpacEyFxmbxCpIEqZkqvC?utm_source=generator&theme=0";

export default function Hero() {
  return (
    <div className="relative isolate overflow-hidden bg-valentine-white min-h-screen flex flex-col justify-center">
      <svg
        className="absolute inset-0 -z-10 h-full w-full stroke-valentine-burgundy/10 [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="983e3e4c-de6d-4c3f-8d64-997b3d68845c"
            width={200}
            height={200}
            x="50%"
            y={-1}
            patternUnits="userSpaceOnUse"
          >
            <path d="M.5 200V.5H200" fill="none" />
          </pattern>
        </defs>
        <svg x="50%" y={-1} className="overflow-visible fill-valentine-burgundy/5">
          <path
            d="M-200 0h201v201h-201Z M600 0h201v201h-201Z M-400 600h201v201h-201Z M200 800h201v201h-201Z"
            strokeWidth={0}
          />
        </svg>
        <rect
          width="100%"
          height="100%"
          strokeWidth={0}
          fill="url(#983e3e4c-de6d-4c3f-8d64-997b3d68845c)"
        />
      </svg>
      <div
        className="absolute left-[calc(50%-4rem)] top-10 -z-10 transform-gpu blur-3xl sm:left-[calc(50%-18rem)] lg:left-48 lg:top-[calc(50%-30rem)] xl:left-[calc(50%-24rem)]"
        aria-hidden="true"
      >
        <div
          className="aspect-[1108/632] w-[69.25rem] bg-gradient-to-r from-valentine-burgundy to-[#e11d48] opacity-10"
          style={{
            clipPath:
              "polygon(73.6% 51.7%, 91.7% 11.8%, 100% 46.4%, 97.4% 82.2%, 92.5% 84.9%, 75.7% 64%, 55.3% 47.5%, 46.5% 49.4%, 45% 62.9%, 50.3% 87.2%, 21.3% 64.1%, 0.1% 100%, 5.4% 51.1%, 21.4% 63.9%, 58.9% 0.2%, 73.6% 51.7%)",
          }}
        />
      </div>
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:flex lg:items-center lg:px-8 lg:py-40">
        <div className="mx-auto max-w-2xl flex-shrink-0 lg:mx-0 lg:max-w-xl lg:pt-8">
          <div className="mt-24 sm:mt-32 lg:mt-16">
            <a href="#" className="inline-flex space-x-6">
              <span className="rounded-full bg-valentine-burgundy/10 px-3 py-1 text-sm font-semibold leading-6 text-valentine-burgundy ring-1 ring-inset ring-valentine-burgundy/20">
                14 Lutego 2026
              </span>
            </a>
          </div>
          <h1 className="mt-10 text-4xl font-bold tracking-tight text-valentine-burgundy sm:text-6xl font-melodrama">
            Dla mojej najdroższej Walentynki
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Dziękuję, że jesteś. Każdy dzień z Tobą to najlepszy prezent.
          </p>
          <div className="mt-10 flex items-center gap-x-6">
            <Link
              href="#"
              className="rounded-md bg-valentine-burgundy px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-valentine-burgundy/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-valentine-burgundy"
            >
              Zobacz nasze wspomnienia
            </Link>
            <Link
              href="#"
              className="text-sm font-semibold leading-6 text-gray-900"
            >
              Dlaczego Cię kocham? <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-8 z-10 w-full max-w-sm">
        <div className="rounded-xl overflow-hidden shadow-2xl ring-1 ring-black/5 bg-white">
          <iframe
            style={{ borderRadius: "12px" }}
            src={SPOTIFY_EMBED_URL}
            width="100%"
            height="152"
            frameBorder="0"
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
