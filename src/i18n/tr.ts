// Tüm kullanıcı arayüzü metinlerinin tek kaynağı.
// Aşama 1: yalnızca iskelet sayfaların metinleri. İleride locale bazlı genişler.

export const tr = {
  site: {
    // Çalışma adı — nihai marka kararı bekleniyor.
    name: 'Erişilebilir Emlak',
    description:
      'Herkes için tasarlanmış, önceliği engelli bireylerin konut ihtiyaçları olan erişilebilir emlak platformu.',
  },
  nav: {
    skipToContent: 'İçeriğe atla',
  },
  home: {
    heading: 'Evi değil, yaşamı erişilebilir arayın.',
  },
  dev: {
    components: {
      title: 'Bileşen Galerisi',
      intro:
        'Erişilebilir bileşen çekirdeğinin geliştirme ve test vitrini. Bu sayfa normal production ortamında kapalıdır ve site navigasyonunda yer almaz.',
      contexts: {
        onBackground: 'Ana zemin üzerinde',
        onSurface: 'İkincil zemin (surface) üzerinde',
      },
      sections: {
        button: 'Button',
        icon: 'Icon',
        statusBadge: 'StatusBadge',
        disclosureSection: 'DisclosureSection',
      },
      button: {
        primaryMd: 'Primary buton',
        primaryLg: 'Büyük primary buton',
        secondary: 'Secondary buton',
        danger: 'Danger buton',
        ghost: 'Ghost buton',
        disabled: 'Devre dışı buton',
      },
      icon: {
        sizeSm: 'Küçük (sm)',
        sizeMd: 'Orta (md)',
        sizeLg: 'Büyük (lg)',
        decorative: 'Dekoratif örnek',
        meaningful: 'Anlamlı örnek',
        searchLabel: 'Arama simgesi',
      },
      statusBadge: {
        success: 'Doğrulandı',
        warning: 'Doğrulama bekliyor',
        error: 'Reddedildi',
        info: 'İlan veren beyanı',
        neutral: 'Bilinmiyor',
      },
      disclosure: {
        closedSummary: 'Kapalı örnek — klavyeyle açın',
        closedContent: 'Bu içerik native details/summary davranışıyla açıldı.',
        openSummary: 'Başlangıçta açık örnek',
        openContent:
          "Bu içerik, open attribute'u sayesinde başlangıçtan itibaren görünür.",
      },
    },
  },
} as const
