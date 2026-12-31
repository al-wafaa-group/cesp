import Link from "next/link";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader, TopBar } from "./SiteHeader";

export function InnerPage({
  title,
  description,
  banner,
  current,
  badge = false,
  parent,
  children,
}: {
  title: string;
  description: string;
  banner: string;
  current: string;
  badge?: boolean;
  parent?: { href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <div className="inner-page">
      <TopBar />
      <SiteHeader current={current} />
      <div className="inner-hero" style={{ backgroundImage: `url("${banner}")` }}>
        {badge && (
          <img
            className="in-hero-warranty"
            src="/images/5-years-warranty-Photoroom.png"
            alt="5 years warranty"
          />
        )}
        <div className="wrap">
          <div className="inner-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            {parent && (
              <>
                <Link href={parent.href}>{parent.label}</Link>
                <span aria-hidden="true">/</span>
              </>
            )}
            <span>{title}</span>
          </div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>
      <main className="inner-main">{children}</main>
      <SiteFooter />
    </div>
  );
}
