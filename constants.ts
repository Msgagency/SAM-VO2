
import { LightingStyle, CameraPerspective, AspectRatio, ControllerSlider, SamVOVoice } from './types';

export const LIGHTING_STYLES: { value: LightingStyle; label: string }[] = [
  { value: 'Natural Light', label: 'Natural Light' },
  { value: 'Studio Light', label: 'Studio Light' },
  { value: 'Golden Hour', label: 'Golden Hour' },
  { value: 'Blue Hour', label: 'Blue Hour' },
  { value: 'Cinematic', label: 'Cinematic' },
  { value: 'Dramatic', label: 'Dramatic' },
];

export const CAMERA_PERSPECTIVES: { value: CameraPerspective; label: string }[] = [
  { value: 'Front View', label: 'Front View' },
  { value: 'Top View', label: 'Top View' },
  { value: 'Side View', label: 'Side View' },
  { value: '45° Angle', label: '45° Angle' },
  { value: 'Close-up', label: 'Close-up' },
  { value: 'Macro Shot', label: 'Macro Shot' },
];

export const ASPECT_RATIOS: { value: AspectRatio; label: string }[] = [
  { value: '16:9', label: 'Landscape (16:9)' },
  { value: '9:16', label: 'Portrait (9:16)' },
  { value: '4:3', label: 'Classic (4:3)' },
  { value: '3:4', label: 'Classic Portrait (3:4)' },
  { value: '1:1', label: 'Square (1:1)' },
];

// --- New constants for Photoshoot Director ---
export const MAX_SHOT_SELECTION = 6;

export const SHOT_TYPES: { category: string; types: string[] }[] = [
  {
    category: 'Shot Angle',
    types: [
        'Close-Up', 'Medium Shot', 'Full Shot', 'High Angle',
        'Low Angle', 'Dutch Angle', 'Top-Down Shot', 'Macro Shot',
        'Eye-Level Shot', 'Worm\'s-Eye View', 'Detailed Texture Shot', 'Symmetrical Front-On',
        'Dynamic 3/4 Angle', 'Hero Shot (Slightly Low Angle)'
    ]
  },
  {
    category: 'Product in Action / Use Case',
    types: [
        'Lifestyle: Model Interacting with Product',
        'Dynamic Motion Shot (Pouring/Spraying)',
        'Close-up on Product Usage',
        'Product in its Intended Setting (e.g., Kitchen, Gym)',
        'Product as part of a Daily Routine',
        'With hands, showing usage',
        'On a creative desk',
        'In a travel setting (e.g., backpack)',
        'As part of a flat lay composition',
        'During a fitness activity',
        'In a cozy home environment',
        'Unboxing experience',
        'On Cafe Table (Hands Nearby)',
        'Held by Model (Close-up)',
    ]
  },
  {
    category: 'Environment & Style',
    types: [
        'On a Modern Kitchen Counter', 'On a Sandy Beach', 'On a Rustic Wooden Table', 'In a Lush Green Forest',
        'On a windowsill (morning light)', 'In nature (with dew drops)', 'Splash Shot',
        'Minimalist Studio (Gradient Background)', 'On a Marble Surface', 'Floating in Mid-Air (Surreal)', 'Amidst Urban Cityscape (Bokeh)',
        'On a bed of flowers', 'With Geometric Shapes & Shadows', 'Neon-lit Cyberpunk Setting', 'Luxury Velvet Background',
        'Submerged in Water', 'Industrial Concrete Background', 'Packaging Shot'
    ]
  }
];

// --- New constants for Voice Over Studio ---
export const VOICES: { value: string; label: string; description: string; gender: 'Male' | 'Female' }[] = [
  { value: 'Kore', label: 'Kore', description: 'Professional & Clear', gender: 'Female' },
  { value: 'Puck', label: 'Puck', description: 'Energetic & Youthful', gender: 'Male' },
  { value: 'Charon', label: 'Charon', description: 'Deep & Authoritative', gender: 'Male' },
  { value: 'Fenrir', label: 'Fenrir', description: 'Warm & Narrative', gender: 'Male' },
  { value: 'Zephyr', label: 'Zephyr', description: 'Calm & Soothing', gender: 'Male' },
  { value: 'Despina', label: 'Despina', description: 'Clear & Melodic', gender: 'Female' },
  { value: 'Orus', label: 'Orus', description: 'Crisp & Announcer', gender: 'Male' },
  { value: 'Leda', label: 'Leda', description: 'Elegant & Sophisticated', gender: 'Female' },
  { value: 'Gacrux', label: 'Gacrux', description: 'Powerful & Bold', gender: 'Male' },
  { value: 'Umbriel', label: 'Umbriel', description: 'Grounded & Natural', gender: 'Female' },
];

export const SAM_VO_DIALECTS: { label: string; description: string }[] = [
    { label: 'اللهجة المصرية', description: 'صوت خفيف الظل، سريع الوتيرة، مثالي للإعلانات والبرامج الكوميدية.' },
    { label: 'اللهجة السعودية', description: 'يتميز بوضوح، يعكس القوة النوعية السعودية بوضوح واتزان عالي.' },
    { label: 'اللهجة الشامية', description: 'صوت عذب موسيقي، رائع للروايات والقصص الرومانسية والدراما.' },
    { label: 'اللهجة الجزائرية', description: 'لهجة غنية، تمزج بين القوة والنعومة، مثالية للوصول لجمهور المغرب العربي بوضوح.' },
    { label: 'اللهجة المغربية', description: 'إيقاع مميز غني بالتفاصيل، للوصول لجمهور المغرب العربي بذكاء.' },
    { label: 'اللهجة العراقية', description: 'عميق شجي، يحمل قوة التعبير والأصالة الرافدينية العريقة.' },
    { label: 'اللهجة التونسية', description: 'لطيف، منفتح، مثالي للمحتوى الثقافي والاجتماعي المعاصر.' },
    { label: 'خليجية', description: 'أداء هادئ وواثق، يعكس الفخامة والأصالة الخليجية في أبهى صورها.' },
    { label: 'اللهجة السودانية', description: 'لهجة دافئة، مخارج حروف واضحة، تعكس الطيبة والأصالة السودانية.' },
    { label: 'اللهجة اللبنانية', description: 'رقة في الأداء، أناقة في التعبير، مثالية للمحتوى الفني والتجاري الراقي.' },
    { label: 'اللهجة اليمنية', description: 'لهجة عريقة، فصاحة فطرية، تعبر عن عمق التراث العربي الأصيل.' },
    { label: 'فصحى', description: 'لغة الضاد بـ معايير النطق السليم للوثائقيات والتعليم والكتب الصوتية العالمية.' },
];

export const SAM_VO_VOICES: SamVOVoice[] = [
    // Egyptian
    { id: 'hana_eg', label: 'هناء', name: 'Aoede', description: 'صوت نسائي حيوي، مثالي للإعلانات المصرية والمحتوى العصري.', gender: 'Female', age: 'Adult', category: 'إعلاني حيوي', dialect: 'اللهجة المصرية' },
    { id: 'zainab_eg', label: 'زينب', name: 'Kore', description: 'نبرة مصرية دافئة، تناسب البرامج الحوارية والكتب الصوتية.', gender: 'Female', age: 'Adult', category: 'حكواتي دافئ', dialect: 'اللهجة المصرية' },
    { id: 'yusuf_eg', label: 'يوسف', name: 'Charon', description: 'صوت رجالي عميق ومثقف، للأعمال الوثائقية والتقديم الرسمي.', gender: 'Male', age: 'Adult', category: 'وثائقي رسمي', dialect: 'اللهجة المصرية' },
    { id: 'kareem_eg', label: 'كريم', name: 'Fenrir', description: 'نبرة شابة مفعمة بالحيوية، مثالية للألعاب ومنصات التواصل.', gender: 'Male', age: 'Adult', category: 'شبابي نشط', dialect: 'اللهجة المصرية' },
    { id: 'malak_eg', label: 'مالك', name: 'Puck', description: 'صوت إعلاني سريع بلكنة مصرية قوية وجذابة.', gender: 'Male', age: 'Adult', category: 'إعلاني سريع', dialect: 'اللهجة المصرية' },

    // Saudi
    { id: 'najla_sa', label: 'نجلاء', name: 'Aoede', description: 'صوت سعودي رصين، يعكس الفخامة والاتزان في الإعلانات العقارية.', gender: 'Female', age: 'Adult', category: 'فخم ومتزن', dialect: 'اللهجة السعودية' },
    { id: 'nora_sa', label: 'نورة', name: 'Kore', description: 'صوت سعودي عذب، نقي وواضح، مثالي للتقارير الثقافية والاجتماعية.', gender: 'Female', age: 'Adult', category: 'ثقافي نقي', dialect: 'اللهجة السعودية' },
    { id: 'amal_sa', label: 'أمل', name: 'Aoede', description: 'صوت سعودي شبابي مرح، مثالي للإعلانات التجارية ومنصات التواصل الاجتماعي.', gender: 'Female', age: 'Adult', category: 'شبابي إعلاني', dialect: 'اللهجة السعودية' },
    { id: 'aljohara_sa', label: 'الجوهرة', name: 'Kore', description: 'نبرة رسمية قوية، مناسبة للروايات والقصص الوثائقية.', gender: 'Female', age: 'Adult', category: 'وثائقي أنثوي', dialect: 'اللهجة السعودية' },
    { id: 'afnan_sa', label: 'أفنان', name: 'Aoede', description: 'صوت سعودي أنثوي سريع وجذاب للإعلانات والفواصل الدعائية.', gender: 'Female', age: 'Adult', category: 'إعلان وتسويق', dialect: 'اللهجة السعودية' },
    { id: 'muna_sa', label: 'منى', name: 'Kore', description: 'صوت هادئ وطبيعي مناسب للمحتوى الاجتماعي والحوارات الصوتية.', gender: 'Female', age: 'Adult', category: 'بودكاست اجتماعي', dialect: 'اللهجة السعودية' },
    { id: 'haya_sa', label: 'هيا', name: 'Aoede', description: 'صوت غني بالإحساس والأداء مناسب للروايات والقصص الطويلة.', gender: 'Female', age: 'Adult', category: 'روايات صوتية', dialect: 'اللهجة السعودية' },
    { id: 'sara_sa_luxury', label: 'سارة سعودية', name: 'Kore', description: 'نبرة سعودية أنثوية راقية جداً، مخصصة للماركات الفاخرة والمجوهرات.', gender: 'Female', age: 'Adult', category: 'إعلاني فخم', dialect: 'اللهجة السعودية' },
    { id: 'budoor_sa', label: 'بدور', name: 'Aoede', description: 'صوت واضح ومفهوم مناسب للدروس التعليمية والشروحات.', gender: 'Female', age: 'Adult', category: 'تعليم وشروحات', dialect: 'اللهجة السعودية' },
    { id: 'reem_sa', label: 'ريم', name: 'Kore', description: 'صوت سعودي مهني واحترافي، للشركات والمشاريع المؤسسية.', gender: 'Female', age: 'Adult', category: 'احترافي مؤسسي', dialect: 'اللهجة السعودية' },
    { id: 'laila_sa', label: 'ليلى', name: 'Aoede', description: 'نبرة سعودية ناعمة وهادئة، مثالية للتأمل والمحتوى الوجداني.', gender: 'Female', age: 'Adult', category: 'تأمل ووجدان', dialect: 'اللهجة السعودية' },
    { id: 'salma_sa', label: 'سلمى', name: 'Kore', description: 'صوت سعودي إخباري رزين، للبرامج الحوارية واللقاءات.', gender: 'Female', age: 'Adult', category: 'إخباري رزين', dialect: 'اللهجة السعودية' },
    { id: 'jana_sa', label: 'جنى', name: 'Aoede', description: 'صوت طفولي سعودي مرح، للألعاب والمحتوى الترفيهي للأطفال.', gender: 'Female', age: 'Cartoon', category: 'طفولي مرح', dialect: 'اللهجة السعودية' },
    { id: 'alanoud_sa', label: 'العنود', name: 'Kore', description: 'نبرة سعودية قوية وحماسية، مثالية لإعلانات الفعاليات والمهرجانات.', gender: 'Female', age: 'Adult', category: 'حماسي فعاليات', dialect: 'اللهجة السعودية' },
    { id: 'hessa_sa', label: 'حصة', name: 'Charon', description: 'نبرة سعودية وقورة، تعبر عن الأصالة والخبرة، للكتب الصوتية الرسمية.', gender: 'Female', age: 'Elderly', category: 'وقور وأصيل', dialect: 'اللهجة السعودية' },
    { id: 'rami_sa', label: 'رامي', name: 'Charon', description: 'نبرة سعودية واثقة، مثالية للمحتوى القيادي والبودكاست.', gender: 'Male', age: 'Adult', category: 'بودكاست قيادي', dialect: 'اللهجة السعودية' },
    { id: 'sultan_sa', label: 'سلطان', name: 'Fenrir', description: 'صوت رسمي وقوي، يتناسب مع الرؤية والمحتوى الوطني.', gender: 'Male', age: 'Adult', category: 'وطني رسمي', dialect: 'اللهجة السعودية' },
    { id: 'musa_sa', label: 'موسى', name: 'Puck', description: 'نبرة ودودة وقريبة، للإرشادات والخدمات المجتمعية.', gender: 'Male', age: 'Adult', category: 'إرشادي ودود', dialect: 'اللهجة السعودية' },
    { id: 'faisal_sa', label: 'فيصل', name: 'Fenrir', description: 'صوت سعودي حماسي، مثالي للفعاليات الرياضية والوطنية والتغطيات المباشرة.', gender: 'Male', age: 'Adult', category: 'رياضي حماسي', dialect: 'اللهجة السعودية' },
    { id: 'fahad_sa', label: 'فهد', name: 'Charon', description: 'نبرة سعودية رصينة، تعكس الهدوء والثقة، مناسبة جداً للبودكاست الحواري.', gender: 'Male', age: 'Adult', category: 'بودكاست هادئ', dialect: 'اللهجة السعودية' },
    { id: 'saleh_sa', label: 'صالح', name: 'Puck', description: 'صوت سعودي كرتوني فكاهي، مثالي لأفلام الرسوم المتحركة والبرامج التعليمية للأطفال.', gender: 'Male', age: 'Cartoon', category: 'كرتوني مرح', dialect: 'اللهجة السعودية' },

    // Shami
    { id: 'reem_sh', label: 'ريم', name: 'Aoede', description: 'صوت شامي شجي، مثالي للروايات العاطفية والدراما.', gender: 'Female', age: 'Adult', category: 'درامي عاطفي', dialect: 'اللهجة الشامية' },
    { id: 'lina_sh', label: 'لينا', name: 'Kore', description: 'نبرة رقيقة وهادئة، للكتب الصوتية والمحتوى التعليمي.', gender: 'Female', age: 'Adult', category: 'تعليمي هادئ', dialect: 'اللهجة الشامية' },
    { id: 'saif_sh', label: 'سيف', name: 'Charon', description: 'صوت شامي واثق، يتناسب مع البرامج الإخبارية والتحقيقية.', gender: 'Male', age: 'Adult', category: 'إخباري واثق', dialect: 'اللهجة الشامية' },
    { id: 'fadi_sh', label: 'فادي', name: 'Fenrir', description: 'نبرة حيوية، مثالية للإعلانات التجارية الشبابية.', gender: 'Male', age: 'Adult', category: 'إعلاني شبابي', dialect: 'اللهجة الشامية' },

    // Gulf (Khaleeji)
    { id: 'amal_ku', label: 'أمل', name: 'Aoede', description: 'صوت خليجي ناعم، للأناقة والفن والمحتوى الراقي.', gender: 'Female', age: 'Adult', category: 'أنيق وراقي', dialect: 'خليجية' },
    { id: 'khalid_uae', label: 'خالد', name: 'Charon', description: 'نبرة إماراتية قوية، مثالية للمحتوى الاقتصادي والنمو.', gender: 'Male', age: 'Adult', category: 'اقتصادي قوي', dialect: 'خليجية' },

    // Maghrebi
    { id: 'salma_ma', label: 'سلمى', name: 'Aoede', description: 'صوت مغربي عصري، يجمع بين الأصالة والانفتاح.', gender: 'Female', age: 'Adult', category: 'عصري مغاربي', dialect: 'اللهجة المغربية' },
    { id: 'rachid_dz', label: 'رشيد', name: 'Fenrir', description: 'نبرة جزائرية قوية، مثالية للمحتوى الرياضي والتشويقي.', gender: 'Male', age: 'Adult', category: 'رياضي حماسي', dialect: 'اللهجة الجزائرية' },
    { id: 'lina_dz', label: 'لينا', name: 'Kore', description: 'صوت جزائري عصري، للموضة واللايف ستايل.', gender: 'Female', age: 'Adult', category: 'لايف ستايل', dialect: 'اللهجة الجزائرية' },

    // Tunisian
    { id: 'anis_tn', label: 'أنيس', name: 'Charon', description: 'صوت تونسي دافئ، للنقاشات الاجتماعية والكتب.', gender: 'Male', age: 'Adult', category: 'ثقافي دافئ', dialect: 'اللهجة التونسية' },
    { id: 'amira_tn', label: 'أميرة', name: 'Aoede', description: 'نبرة تونسية رقيقة، مثالية للإعلانات الشبابية.', gender: 'Female', age: 'Adult', category: 'شبابي حيوي', dialect: 'اللهجة التونسية' },

    // Iraqi
    { id: 'kadim_iq', label: 'كاظم', name: 'Puck', description: 'نبرة عراقية شجية، تعكس عمق التراث الرافديني.', gender: 'Male', age: 'Adult', category: 'تراثي شجي', dialect: 'اللهجة العراقية' },

    // Sudanese
    { id: 'taj_sd', label: 'تاج', name: 'Puck', description: 'صوت سوداني دافئ، مثالي للمحتوى الإنساني والقصصي.', gender: 'Male', age: 'Adult', category: 'إنساني دافئ', dialect: 'اللهجة السودانية' },
    { id: 'rawia_sd', label: 'راوية', name: 'Aoede', description: 'نبرة سودانية واضحة، للبرامج الإخبارية والتقديم.', gender: 'Female', age: 'Adult', category: 'إخباري واضح', dialect: 'اللهجة السودانية' },

    // Lebanese
    { id: 'elissar_lb', label: 'إليسار', name: 'Kore', description: 'رقة لبنانية في الأداء، مثالية لمحتوى الموضة والجمال.', gender: 'Female', age: 'Adult', category: 'جمال وموضة', dialect: 'اللهجة اللبنانية' },
    { id: 'tony_lb', label: 'طوني', name: 'Charon', description: 'صوت لبناني واثق، للإعلانات والأعمال التجارية.', gender: 'Male', age: 'Adult', category: 'تجاري واثق', dialect: 'اللهجة اللبنانية' },

    // Yemeni
    { id: 'bilal_ye', label: 'بلال', name: 'Puck', description: 'فصاحة يمنية عريقة، مثالية للمحتوى التراثي والثقافي.', gender: 'Male', age: 'Adult', category: 'ثقافي عريق', dialect: 'اللهجة اليمنية' },
    { id: 'arwa_ye', label: 'أروى', name: 'Kore', description: 'صوت يمني أصيل، يعبر عن التراث بروح عصرية.', gender: 'Female', age: 'Adult', category: 'تراثي معاصر', dialect: 'اللهجة اليمنية' },

    // Fusha (Standard)
    { id: 'hassan_fu', label: 'حسن', name: 'Fenrir', description: 'صوت متميز رزين، مثالي للوثائقيات الرسمية والتعليم.', gender: 'Male', age: 'Adult', category: 'رسمي مؤسسي', dialect: 'فصحى' },
    { id: 'mariam_fu', label: 'مريم', name: 'Kore', description: 'نبرة فصحى رقيقة، مخصصة للقصص التعليمية للأطفال.', gender: 'Female', age: 'Adult', category: 'قصصي تعليمي', dialect: 'فصحى' },
    { id: 'sara_fu', label: 'سارة', name: 'Aoede', description: 'صوت دافئ ومريح، مخصص للكتب الصوتية العالمية.', gender: 'Female', age: 'Adult', category: 'كتب صوتية', dialect: 'فصحى' },
    { id: 'zaid_fu', label: 'زيد', name: 'Charon', description: 'نبرة معبرة ومريحة، للروايات الفلسفية والدراما العالمية.', gender: 'Male', age: 'Adult', category: 'روايات فلسفية', dialect: 'فصحى' },
];

// --- Constants for Controller Studio ---
export const CONTROLLER_SLIDERS: ControllerSlider[] = [
    // Face Category
    { id: 'smile', label: 'Smile', value: 0, min: -1, max: 1, step: 0.1, category: 'Face' },
    { id: 'frown', label: 'Frown', value: 0, min: 0, max: 1, step: 0.1, category: 'Face' },
    { id: 'mouth_open', label: 'Mouth Open', value: 0, min: 0, max: 1, step: 0.1, category: 'Face' },
    { id: 'wink_left', label: 'Wink Left', value: 0, min: 0, max: 1, step: 0.1, category: 'Face' },
    { id: 'wink_right', label: 'Wink Right', value: 0, min: 0, max: 1, step: 0.1, category: 'Face' },
    { id: 'eyebrow_raise', label: 'Eyebrow Raise', value: 0, min: -1, max: 1, step: 0.1, category: 'Face' },
    { id: 'squint', label: 'Squint', value: 0, min: 0, max: 1, step: 0.1, category: 'Face' },
    { id: 'eye_direction', label: 'Eye Direction', value: 0, min: -1, max: 1, step: 0.1, category: 'Face' },
    { id: 'age', label: 'Age', value: 0, min: -1, max: 1, step: 0.1, category: 'Face' },
    
    // Head Category
    { id: 'head_pitch', label: 'Head Pitch (Up/Down)', value: 0, min: -1, max: 1, step: 0.1, category: 'Head' },
    { id: 'head_yaw', label: 'Head Yaw (Left/Right)', value: 0, min: -1, max: 1, step: 0.1, category: 'Head' },
    { id: 'head_roll', label: 'Head Roll', value: 0, min: -1, max: 1, step: 0.1, category: 'Head' },

    // Body Category
    { id: 'body_turn', label: 'Body Turn', value: 0, min: -1, max: 1, step: 0.1, category: 'Body' },
    { id: 'shoulder_shrug', label: 'Shoulder Shrug', value: 0, min: 0, max: 1, step: 0.1, category: 'Body' },

    // Retouch Category
    { id: 'skin_smooth', label: 'Skin Smoothing', value: 0, min: 0, max: 1, step: 0.1, category: 'Retouch' },
    { id: 'brightness', label: 'Brightness', value: 0, min: -1, max: 1, step: 0.1, category: 'Retouch' },
    { id: 'contrast', label: 'Contrast', value: 0, min: -1, max: 1, step: 0.1, category: 'Retouch' },
    { id: 'sharpness', label: 'Sharpness', value: 0, min: 0, max: 1, step: 0.1, category: 'Retouch' },
];
