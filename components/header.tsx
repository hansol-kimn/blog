import Link from "next/link";

export default function Header() {
  const NavItems = [
    { label: "홈", href: "#" },
    { label: "포스트", href: "#" },
    { label: "포트폴리오", href: "#" },
    { label: "연락하기", href: "#" },
  ];
  return (
    <div className=" w-full h-full ">
      <div className="mx-auto max-w-7xl border-b border-b-[#171717]">
        <nav className="flex justify-center items-center gap-13 p-6">
          {NavItems.map((navItem) => {
            return (
              <p key={navItem.label} className="">
                <Link className="hover:font-semibold p-2 pb-1.5 hover:border-b hover:border-b-[#171717]" href={navItem.href}>
                  {navItem.label}
                </Link>
              </p>
            );
          })}
        </nav>
        <div className="p-18">
          <h1 className="text-7xl font-extrabold leading-tight">{"배달\n시켜먹고싶다"}</h1>
        </div>
      </div>
    </div>
  );
}
