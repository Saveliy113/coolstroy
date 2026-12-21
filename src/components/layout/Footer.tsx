import { CONTACTS, MAIN_INFO } from "@/content/content";
import { Container } from "./Container";
import { SpiritLevel } from "./SpiritLevel";

export function Footer() {
  const year = 2026;
  const brandName =
    MAIN_INFO.companyName.charAt(0).toUpperCase() +
    MAIN_INFO.companyName.slice(1);

  return (
    <footer className="py-md">
      <Container size="shell">
        <SpiritLevel
          leftLabel={`© ${year} ${brandName} · ${CONTACTS.location}`}
          rightLabel="Все права защищены"
        />
      </Container>
    </footer>
  );
}
