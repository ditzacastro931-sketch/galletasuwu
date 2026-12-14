import type { CookieProduct, PackSize } from '../types/store';

export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBuRU74nXRxJLq2IEBZvwC8OcbvZv5570DqMIRjPr6nMOLULIGW0m3CwspriB3XIu8wZg3DIYQECwuiAxvhU9A1roep99PV4sTJbm3FBtHVlfcvmcZiZADN5OriuF8cBbH_EzNLN2l3aFIeQ8sgc7SfOfOBZ3a1EBm8jLCTCrOpdIGQyRhfYiJe3wiIjMQU1aA0tmT9DuBu86P3rKRAl_hdhyX1LJkY-ZEWxxa-rEfc';

export const HERO_TRAY_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBeWS0R11Ub-nwDj_-LGThmtAoeB6BPYX4rf0cq7hwlND7B_RghnOK-8Nx7xcsvoy7yGZts8N1ihG5iy8nPSW1E_MYoJdP6Qi-cGTWBJlJXXXpZyWLLnG0j-vv_Lyh3n4V3kY0KnYer394NK8wqam3DufHp4NRJroC1P7TlhcZYn4Lwj_DAt2q4135Tj6Diwm_FWECebIEWQVXmyv0lqU3M4QVbVbmu-wBUngwsqLA90Tw5vSXT5yW23Q';

export const SHIPPING_BASE = 2.0;
export const FREE_SHIPPING_THRESHOLD = 5;

export const PACK_OPTIONS: { size: PackSize; label: string; subtitle: string }[] = [
  { size: 4, label: 'Caja de 4', subtitle: 'Clásica de Autor' },
  { size: 6, label: 'Caja de 6', subtitle: 'Envío Gratis Incluido' },
  { size: 12, label: 'Caja de 12', subtitle: 'Colección Obrador' },
];

export const COOKIE_CATALOG: CookieProduct[] = [
  {
    id: 'choc-chips',
    name: 'Chispas de Chocolate',
    price: 23,
    description:
      'Masa tradicional con chispas de chocolate belga y escamas de sal marina.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDDqFxqVVmdQCVxSPvVhtfcbfAtSIcvNLWS5UFxxVOVbK7eu8w5LAJUpgiLqw2BKaY_9JzNPaSEKEEm_fShbdqscKgKerQ91p-16vyqe74WE7EF2mlX8HzM_uR2KqMGLu_9yDFoaCQFHyHZSR-KBQoMiGrY1WFUY4j-DRxM_fE3iDq4z6sTswbnsFRgPOTxoytmsyqt9K0eE8xAi5lIANIZq_AHszVPhIuZvkF050Ji',
    tastingNotes: 'Centro suave, bordes crujientes y contraste salino.',
    bakingTime: '11 min a 190°C',
    weightGrams: 115,
    highlightIngredient: 'Chocolate Belga 70% & Sal de Colima',
  },
  {
    id: 'oreo-suprema',
    name: 'Oreo Suprema',
    price: 23,
    description:
      'Masa oscura de cacao intenso con trozos de galleta Oreo y relleno cremoso de vainilla.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAfKq1Cy9o_TGjU_niy5-faehdzfW7PuMJ07HKynVSG0D48HfAxzKxwBR9M9pAkjdCJC7BUdUVfp1_C7loLLsz2Pv7ku__TZVo9iD0Aiv0eCTR-43D1UWh18zohKcgO5PLQfbDIsYE1Aw3z9G-_ma5sbFaoHTKRX3YORj42O7Sn5eLvfk-iTd3Dk47KkPmuHbsAjPO6LND0Q2TJZuUh0VVJ0e3sSZlOw3E7p954HgTm',
    tastingNotes: 'Cacao profundo holandés con corazón lácteo sedoso.',
    bakingTime: '10 min a 185°C',
    weightGrams: 120,
    highlightIngredient: 'Cacao Alcalino & Vainilla de Papantla',
  },
  {
    id: 'red-velvet',
    name: 'Red Velvet',
    price: 30,
    description:
      'Masa aterciopelada color rubí rellena de un centro cremoso de cheesecake.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB70Xff8sRVzZWJZ4W12r2jNkuw-_vdUSjGNjkdsNlBr_LK41SrUVXtaRXOwc1GijJQIOVW9R5MMbLPDhSNfDooE449e0jI9vw1Sxn5aTGbXDBjU_qE6DgzuUzpXMuAHaY88v-QLd7qOfYx7TlwrNjpGjuEX1z5mG2hKLdsljWSRAEvaIYjKnP0xw7c68S1HX636m_CykvlU-zQQWMlEd-qSx2vzt-K0vR4FtKNU8Qd',
    tastingNotes: 'Textura húmeda con notas ligeras de cacao y queso crema.',
    bakingTime: '12 min a 180°C',
    weightGrams: 130,
    highlightIngredient: 'Centro de Cheesecake Artesanal',
  },
  {
    id: 'smores',
    name: 'Chispas con Bombón',
    price: 30,
    description:
      'Bombón horneado y caramelizado con trozos de chocolate semiamargo derretido.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCrVR3FX9r3HdRMcEwjdY0x20yCcss-509LRij4FYU_7iTqEbunPV-ag_UJ44Rx4fa2AFbbh4JF2oRdU5T3f4pLOZeyy2KZcF0EFbdAFvSf6yDjd4cTnyorFdHiQ9-Ehq1oV81y90aQTXuucmuICfISHaiXd99XLOXcSYtSlOUcDbcV5BOqciHbnMH650VOBg2Ca9WbHq8bByevHpkV9evnfnk0Q7TmjFGImt-wXk4t',
    tastingNotes: 'Malvavisco tostado al soplete sobre masa de mantequilla dorada.',
    bakingTime: '11 min a 190°C',
    weightGrams: 125,
    highlightIngredient: 'Bombón Tostado & Mantequilla Avellanada',
  },
];
