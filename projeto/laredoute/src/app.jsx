import React from "react";
import Header from "./components/header/header";
import Router from "preact-router";
import Index from "./pages/index";
import Banner from "./components/banner";
import OfertaCasaBannerContent from "./components/banner/oferta-casa";
import NovidadesModaMulher from "./components/banner/novidades-moda-mulher";
import ObterApp from "./components/banner/download-app";

export function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex lg:flex-row flex-col lg:justify-end gap-4 shadow-sm border-gray-200 border-b w-full h-full">
        <div className="flex-1">
          <Banner>
            <NovidadesModaMulher />
          </Banner>
        </div>
        <div className="hidden lg:flex flex-shrink-0 px-8">
          <ObterApp />
        </div>
      </div>
      <Header />
      <Banner>
        <OfertaCasaBannerContent />
      </Banner>
      <main className="">
        <Router>
          <Index path="/" />
        </Router>
      </main>
    </div>
  );
}
