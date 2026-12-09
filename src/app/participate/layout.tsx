
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "شاركنا | تأملات وسط الضباب",
  description:
    "شاركنا سؤالك أو استفسارك أو فكرتك حول موضوعات الموقع وحلقات القناة.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function ParticipateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
