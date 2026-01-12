"use client";

import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("Home");

  return (
    <main className="w-full overflow-hidden">
      <section className="relative bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-extrabold leading-tight md:text-6xl">
              <span className="text-red-500">{t("hero.highlight")}</span>{" "}
              {t("hero.title1")}
              <br />
              {t("hero.title2")}
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-gray-600 md:mx-0">
              {t("hero.description")}
            </p>

            <button className="mt-8 rounded-md bg-red-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-600">
              {t("hero.button")}
            </button>
          </div>

          <div className="relative hidden md:block">
            <img
              src="/waves.png"
              alt="waves"
              className="-rotate-90 opacity-60 blur-3xl"
            />
          </div>
        </div>
      </section>

      <section className="border-y bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-6 px-6 py-8 md:justify-between">
          {t.raw("brands").map((item: string) => (
            <div key={item} className="text-lg font-semibold text-gray-500 md:text-xl">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-100 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl bg-neutral-900 p-8 md:p-14">
            <div className="grid gap-10 md:grid-cols-2">
              <h2 className="text-3xl font-extrabold leading-tight text-white md:text-4xl">
                {t("help.title1")}
                <br />
                {t("help.title2")}{" "}
                <span className="text-red-500">{t("help.highlight")}</span>
              </h2>

              <ul className="space-y-4 text-sm text-gray-200">
                {t.raw("help.list").map((item: string) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-red-500">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <img
            src="/emails-preview.png"
            alt="emails"
            className="mx-auto rounded-xl shadow-xl"
          />

          <div>
            <h3 className="text-3xl font-extrabold md:text-4xl">
              {t("results.title")}{" "}
              <span className="text-red-500">{t("results.highlight")}</span>
            </h3>

            <ul className="mt-6 space-y-3 text-gray-700">
              <li><strong>{t("results.result")}:</strong> $20K</li>
              <li><strong>{t("results.type")}:</strong> Subscription + eCommerce</li>
              <li><strong>{t("results.company")}:</strong> Lev Haolam</li>
              <li><strong>{t("results.product")}:</strong> Handmade gifts</li>
              <li><strong>{t("results.platform")}:</strong> Klaviyo</li>
            </ul>

            <button className="mt-8 rounded-md border border-red-500 px-6 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-500 hover:text-white">
              {t("results.button")}
            </button>
          </div>
        </div>
      </section>
      
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl rounded-2xl bg-[#212121] p-10 text-white md:p-16">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h1 className="text-4xl font-bold md:text-5xl">
                {t("subscribe.title")}
              </h1>
              <p className="mt-4 text-xl font-bold text-[#F5333F]">
                {t("subscribe.subtitle")}
              </p>
            </div>

            <div className="space-y-6 text-gray-300">
              <p>{t("subscribe.text1")}</p>
              <p>{t("subscribe.text2")}</p>
              <p>{t("subscribe.text3")}</p>

              <div>
                <h3 className="mb-2 font-semibold text-white">
                  {t("subscribe.formTitle")}
                </h3>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    placeholder={t("subscribe.placeholder")}
                    className="h-[53px] flex-1 rounded-md bg-white px-4 text-gray-700"
                  />
                  <button className="h-[53px] rounded-md bg-[#F5333F] px-6 font-semibold">
                    {t("subscribe.button")}
                  </button>
                </div>
                <p className="mt-2 text-xs text-gray-400">
                  {t("subscribe.note")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
