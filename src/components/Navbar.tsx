"use client";

import { Link, usePathname, useRouter } from "../i18n/navigation";
import { useLocale } from "next-intl";

const Navbar = () => {
  const router = useRouter();
  const locale = useLocale();
  const pathname = usePathname();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = e.target.value as "en" | "ru";

    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <>
    <div className="flex items-center justify-center gap-[10px] pt-[10px] text-[20px]">
      <Link href={pathname} locale="ru">
        RU
      </Link>
      <Link href={pathname} locale="en">
        EN
      </Link>
    </div>
    </>
  );
};

export default Navbar;
