interface NavItemI {
    label: string;
    link: string;
}

export const MENU: NavItemI[] = [
    { label: "О нас", link: "/#about" },
    { label: "Услуги", link: "/#services" },
    { label: "Наши работы", link: "/#portfolio" },
    { label: "Прайс", link: "/#price" },
    { label: "Блог", link: "/#blog" },
    { label: "Связаться", link: "/#contact" }
]

export const MAIN_INFO = {
    companyName: "coolstroy",
    description: "Строительная компания. Ремонт квартир, домов и коммерческих помещений в Алматы."
}

export const CONTACTS = {
    location: "Алматы, Казахстан",
    mobilePhone: "+7 771 981 0051",
    whatsappLink: "https://wa.me/77719810051",
    instagramLink: "https://www.instagram.com/coolstroy_ala_kz/",

}