export type Language = 'en' | 'ur';

export const translations = {
    en: {
        nav: {
            home: 'Home',
            products: 'Products',
            portfolio: 'Portfolio',
            services: 'Services',
            about: 'About',
            contact: 'Contact',
            getQuote: 'Get Quote',
        },
        hero: {
            title: 'Premium Packaging Solutions',
            subtitle: 'Elevating your brand with luxury rigid boxes and high-quality flex printing.',
            cta: 'View Products',
        },
        stats: {
            projects: 'Projects Completed',
            experience: 'Years Experience',
            clients: 'Happy Clients',
            delivery: 'Fast Delivery',
        },
        footer: {
            about: 'Your trusted partner for all premium printing and packaging solutions in Pakistan.',
            quickLinks: 'Quick Links',
            contactUs: 'Contact Us',
        }
    },
    ur: {
        nav: {
            home: 'ہوم',
            products: 'مصنوعات',
            portfolio: 'پورٹ فولیوں',
            services: 'خدمات',
            about: 'ہمارے بارے میں',
            contact: 'رابطہ کریں',
            getQuote: 'قیمت معلوم کریں',
        },
        hero: {
            title: 'پریمیم پیکیجنگ سلوشنز',
            subtitle: 'لگژری ریجڈ بکس اور اعلیٰ معیار کی فلیکس پرنٹنگ کے ساتھ آپ کے برانڈ کو بہتر بنانا۔',
            cta: 'مصنوعات دیکھیں',
        },
        stats: {
            projects: 'مکمل شدہ پراجیکٹس',
            experience: 'سالوں کا تجربہ',
            clients: 'مطمئن گاہک',
            delivery: 'تیز ترسیل',
        },
        footer: {
            about: 'پاکستان میں تمام پریمیم پرنٹنگ اور پیکیجنگ سلوشنز کے لیے آپ کا قابل اعتماد پارٹنر۔',
            quickLinks: 'فوری لنکس',
            contactUs: 'ہم سے رابطہ کریں',
        }
    }
};

export const useTranslation = (lang: Language) => {
    return translations[lang];
};
